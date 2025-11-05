import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Link as LinkIcon, Copy, Check, ExternalLink, Loader2 } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Link } from "@shared/schema";

export default function Home() {
  const [url, setUrl] = useState("");
  const [shortenedLink, setShortenedLink] = useState<Link | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { toast } = useToast();

  const { data: recentLinks, isLoading: isLoadingLinks } = useQuery<Link[]>({
    queryKey: ["/api/links"],
  });

  const shortenMutation = useMutation({
    mutationFn: async (originalUrl: string) => {
      const response = await apiRequest("POST", "/api/shorten", { originalUrl });
      return await response.json();
    },
    onSuccess: (data) => {
      setShortenedLink(data);
      setUrl("");
      queryClient.invalidateQueries({ queryKey: ["/api/links"] });
      toast({
        title: "تم إنشاء الرابط المختصر!",
        description: "يمكنك نسخه الآن ومشاركته",
      });
    },
    onError: () => {
      toast({
        title: "حدث خطأ",
        description: "تأكد من إدخال رابط صحيح",
        variant: "destructive",
      });
    },
  });

  const handleShorten = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    shortenMutation.mutate(url);
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    toast({
      title: "تم النسخ!",
      description: "تم نسخ الرابط إلى الحافظة",
    });
  };

  const shortUrl = shortenedLink
    ? `${window.location.origin}/${shortenedLink.shortCode}`
    : "";

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Hero Section */}
      <div className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiIG9wYWNpdHk9IjAuMSIvPjwvc3ZnPg==')] opacity-30" />
        
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 backdrop-blur-sm mb-6">
            <LinkIcon className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">بدون تسجيل • مجاني • سريع</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-l from-primary to-primary/60 bg-clip-text text-transparent">
            قصّر روابطك بسهولة
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8">
            حوّل الروابط الطويلة إلى روابط قصيرة وسهلة المشاركة في ثوانٍ
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 -mt-20 relative z-20 pb-24">
        {/* URL Shortener Form */}
        <Card className="shadow-xl border-0 bg-card/95 backdrop-blur-sm">
          <CardContent className="p-8">
            <form onSubmit={handleShorten} className="space-y-4">
              <div className="relative">
                <Input
                  data-testid="input-url"
                  type="url"
                  placeholder="الصق الرابط الطويل هنا..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="h-16 text-lg pr-4 pl-32 font-mono"
                  disabled={shortenMutation.isPending}
                  required
                />
                <Button
                  data-testid="button-shorten"
                  type="submit"
                  className="absolute left-2 top-2 h-12"
                  disabled={shortenMutation.isPending || !url.trim()}
                >
                  {shortenMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 ml-2 animate-spin" />
                      جارٍ التقصير...
                    </>
                  ) : (
                    "قصّر الآن"
                  )}
                </Button>
              </div>
            </form>

            {/* Result Display */}
            {shortenedLink && (
              <div className="mt-6 p-6 rounded-lg bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-muted-foreground mb-2">الرابط المختصر</p>
                    <div className="flex items-center gap-2">
                      <a
                        data-testid="link-shortened"
                        href={shortUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-2xl font-mono font-semibold text-primary hover:underline truncate block"
                      >
                        {shortUrl}
                      </a>
                      <ExternalLink className="w-5 h-5 text-primary flex-shrink-0" />
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    data-testid="button-copy"
                    onClick={() => handleCopy(shortUrl, "main")}
                    variant="default"
                    className="flex-1"
                  >
                    {copiedId === "main" ? (
                      <>
                        <Check className="w-4 h-4 ml-2" />
                        تم النسخ
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 ml-2" />
                        نسخ الرابط
                      </>
                    )}
                  </Button>
                  
                  <Button
                    data-testid="button-new"
                    onClick={() => setShortenedLink(null)}
                    variant="outline"
                  >
                    رابط جديد
                  </Button>
                </div>

                <div className="mt-4 pt-4 border-t border-primary/10">
                  <p className="text-sm text-muted-foreground truncate">
                    <span className="font-medium">الرابط الأصلي:</span> {shortenedLink.originalUrl}
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <Card className="text-center hover-elevate active-elevate-2 transition-all">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <LinkIcon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">بدون تسجيل</h3>
              <p className="text-sm text-muted-foreground">
                قصّر روابطك مباشرة بدون الحاجة لإنشاء حساب
              </p>
            </CardContent>
          </Card>

          <Card className="text-center hover-elevate active-elevate-2 transition-all">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">سريع وفوري</h3>
              <p className="text-sm text-muted-foreground">
                احصل على رابطك المختصر في أقل من ثانية
              </p>
            </CardContent>
          </Card>

          <Card className="text-center hover-elevate active-elevate-2 transition-all">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">تتبع النقرات</h3>
              <p className="text-sm text-muted-foreground">
                راقب عدد النقرات على روابطك المختصرة
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Links */}
        {recentLinks && recentLinks.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-6">الروابط الأخيرة</h2>
            <div className="space-y-3">
              {recentLinks.slice(0, 5).map((link) => (
                <Card key={link.id} className="hover-elevate active-elevate-2 transition-all">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <a
                          data-testid={`link-item-${link.shortCode}`}
                          href={`/${link.shortCode}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono font-medium text-primary hover:underline block truncate"
                        >
                          {window.location.origin}/{link.shortCode}
                        </a>
                        <p className="text-sm text-muted-foreground truncate mt-1">
                          {link.originalUrl}
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-4 flex-shrink-0">
                        <div className="text-center">
                          <p className="text-sm font-medium" data-testid={`text-clicks-${link.shortCode}`}>
                            {link.clicks}
                          </p>
                          <p className="text-xs text-muted-foreground">نقرة</p>
                        </div>
                        
                        <Button
                          data-testid={`button-copy-${link.shortCode}`}
                          onClick={() => handleCopy(`${window.location.origin}/${link.shortCode}`, link.shortCode)}
                          variant="ghost"
                          size="icon"
                        >
                          {copiedId === link.shortCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {isLoadingLinks && (
          <div className="mt-16 text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto text-muted-foreground" />
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t py-8 mt-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center text-sm text-muted-foreground">
            <p>خدمة مجانية لتقصير الروابط • الروابط لا تنتهي صلاحيتها أبداً</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
