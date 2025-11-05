import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLinkSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Create a shortened link
  app.post("/api/shorten", async (req, res) => {
    try {
      const validatedData = insertLinkSchema.parse(req.body);
      const link = await storage.createLink(validatedData);
      res.json(link);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          error: "بيانات غير صحيحة", 
          details: error.errors 
        });
      } else {
        res.status(500).json({ error: "حدث خطأ في الخادم" });
      }
    }
  });

  // Get all links (recent first)
  app.get("/api/links", async (_req, res) => {
    try {
      const links = await storage.getAllLinks();
      res.json(links);
    } catch (error) {
      res.status(500).json({ error: "حدث خطأ في الخادم" });
    }
  });

  // Redirect to original URL
  app.get("/:shortCode", async (req, res, next) => {
    try {
      const { shortCode } = req.params;
      
      // Skip Vite dev assets, API routes, static files, and external resources
      if (shortCode.startsWith("@") ||       // Vite internals like /@vite/client
          shortCode.startsWith("api") ||     // API routes
          shortCode.startsWith("node_modules") ||
          shortCode.startsWith("css") ||     // CSS files (including Google Fonts)
          shortCode === "src" ||             // Source files
          shortCode === "assets" ||
          shortCode.includes(".") ||         // Any file with extension
          req.url.includes("?")) {           // Query parameters (external resources)
        return next();  // Let other handlers process this
      }

      const link = await storage.getLinkByShortCode(shortCode);
      
      if (!link) {
        return res.status(404).json({ error: "الرابط غير موجود" });
      }

      // Increment click counter
      await storage.incrementClicks(shortCode);

      // Redirect to original URL
      res.redirect(301, link.originalUrl);
    } catch (error) {
      res.status(500).json({ error: "حدث خطأ في الخادم" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
