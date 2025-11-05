import { type Link, type InsertLink } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createLink(link: InsertLink): Promise<Link>;
  getLinkByShortCode(shortCode: string): Promise<Link | undefined>;
  getAllLinks(): Promise<Link[]>;
  incrementClicks(shortCode: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private links: Map<string, Link>;

  constructor() {
    this.links = new Map();
  }

  async createLink(insertLink: InsertLink): Promise<Link> {
    const id = randomUUID();
    const shortCode = this.generateShortCode();
    const link: Link = {
      ...insertLink,
      id,
      shortCode,
      clicks: 0,
      createdAt: new Date(),
    };
    this.links.set(shortCode, link);
    return link;
  }

  async getLinkByShortCode(shortCode: string): Promise<Link | undefined> {
    return this.links.get(shortCode);
  }

  async getAllLinks(): Promise<Link[]> {
    return Array.from(this.links.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async incrementClicks(shortCode: string): Promise<void> {
    const link = this.links.get(shortCode);
    if (link) {
      link.clicks++;
      this.links.set(shortCode, link);
    }
  }

  private generateShortCode(): string {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let code = "";
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    // Check if code already exists, regenerate if needed
    if (this.links.has(code)) {
      return this.generateShortCode();
    }
    return code;
  }
}

export const storage = new MemStorage();
