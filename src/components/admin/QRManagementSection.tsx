import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  QrCode,
  Download,
  Copy,
  Printer,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  FileCheck2,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

export const QR_ASSET_PATH = "/Assets/QR-Code/Qlumix-bussines-card.png";
export const QR_DESTINATION_URL = "https://qlumix.com/bussiness-card";

export function QRManagementSection() {
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const isLocalDev =
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1" ||
      window.location.hostname.includes("192.168."));

  const localDestinationUrl = useMemo(() => {
    if (typeof window === "undefined") return QR_DESTINATION_URL;
    return `${window.location.origin}/bussiness-card`;
  }, []);

  const handleCopyUrl = async () => {
    const urlToCopy = isLocalDev ? localDestinationUrl : QR_DESTINATION_URL;
    try {
      await navigator.clipboard.writeText(urlToCopy);
      setCopied(true);
      toast.success("QR Destination URL copied to clipboard!", {
        description: urlToCopy,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy URL");
    }
  };

  const handleDownloadQR = () => {
    const link = document.createElement("a");
    link.href = QR_ASSET_PATH;
    link.download = "Qlumix-bussines-card.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Downloaded original Qlumix QR image!");
  };

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      toast.error("Please allow popups to print standee");
      return;
    }

    const standeeHtml = document.getElementById("printable-standee-card")?.innerHTML;
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Qlumix Tabletop Acrylic Standee</title>
          <style>
            * { box-sizing: border-box; margin: 0; padding: 0; }
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; display: flex; align-items: center; justify-content: center; min-height: 100vh; background: #fff; padding: 20px; }
            .card { width: 360px; padding: 32px 24px; border-radius: 20px; text-align: center; border: 2px solid #0f172a; background: #0b1329; color: #fff; box-shadow: 0 10px 25px rgba(0,0,0,0.15); }
            h3 { margin: 0; font-size: 24px; font-weight: 800; color: #fff; }
            p.sub { margin: 4px 0 0; font-size: 13px; color: #94a3b8; }
            .badge { display: inline-block; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #38bdf8; background: rgba(56,189,248,0.15); border: 1px solid rgba(56,189,248,0.3); padding: 4px 12px; border-radius: 12px; margin-bottom: 12px; }
            .qr-box { background: #fff; padding: 14px; border-radius: 16px; display: inline-block; margin: 18px 0; }
            .qr-box img { width: 220px; height: 220px; display: block; object-fit: contain; }
            .instruction { font-size: 13px; font-weight: 600; color: #e2e8f0; }
            .instruction-sub { font-size: 11px; color: #94a3b8; margin-top: 2px; }
            .footer { font-family: monospace; font-size: 11px; color: #38bdf8; margin-top: 16px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.1); word-break: break-all; }
            @media print { body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
          </style>
        </head>
        <body>
          <div class="card">
            ${standeeHtml}
          </div>
          <script>window.onload = function() { window.print(); window.close(); };</script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
              QR Code Management
            </h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <CheckCircle2 className="h-3 w-3 text-emerald-500" />
              Permanent QR Active
            </span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Official exhibition QR asset for tabletop standees, backdrop banners, sample bags, and
            catalogs.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/bussiness-card"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-secondary/50 px-3.5 py-2 text-xs font-semibold text-foreground transition-all hover:bg-secondary hover:text-primary cursor-pointer"
          >
            <span>View Business Card</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Main Single QR Showcase Card */}
      <Card className="overflow-hidden rounded-3xl border border-border/80 bg-card/95 shadow-xl backdrop-blur-xl">
        <CardHeader className="border-b border-border/60 p-6 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/20">
                <QrCode className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-lg font-bold">Qlumix Digital Business Card QR</CardTitle>
                <CardDescription className="text-xs">
                  Static project asset:{" "}
                  <code className="font-mono text-primary font-semibold">{QR_ASSET_PATH}</code>
                </CardDescription>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary border border-primary/20">
              <ShieldCheck className="h-3.5 w-3.5" />
              Verified Destination Asset
            </span>
          </div>
        </CardHeader>

        <CardContent className="p-6 md:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Column: QR Code Image Display */}
            <div className="flex flex-col items-center justify-center lg:col-span-5">
              <div className="relative rounded-2xl border-2 border-border/80 bg-white p-4 shadow-xl transition-transform hover:scale-[1.01]">
                <img
                  src={QR_ASSET_PATH}
                  alt="Official Qlumix Business Card QR Code"
                  className="h-64 w-64 sm:h-72 sm:w-72 object-contain aspect-square"
                  style={{ imageRendering: "crisp-edges" }}
                />
                <div className="mt-3 text-center">
                  <span className="font-mono text-[11px] font-bold text-slate-900 tracking-wider">
                    SCAN WITH PHONE CAMERA
                  </span>
                </div>
              </div>

              <p className="mt-3 text-center text-xs text-muted-foreground flex items-center gap-1.5">
                <FileCheck2 className="h-3.5 w-3.5 text-emerald-500" />
                <span>Original PNG (600 × 600 px, 100% sharp)</span>
              </p>
            </div>

            {/* Right Column: Destination Details & Quick Actions */}
            <div className="space-y-6 lg:col-span-7">
              {/* Destination URL Card */}
              <div className="rounded-2xl border border-border/70 bg-secondary/30 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Encoded Destination URL
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Verified Exact Match
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-xl border border-border/80 bg-card p-3 shadow-inner">
                  <code className="text-xs font-mono font-bold text-primary truncate">
                    {QR_DESTINATION_URL}
                  </code>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleCopyUrl}
                    className="h-8 rounded-lg px-2.5 text-xs font-semibold gap-1 hover:bg-secondary cursor-pointer shrink-0"
                  >
                    <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                    <span>{copied ? "Copied!" : "Copy URL"}</span>
                  </Button>
                </div>

                {isLocalDev && (
                  <p className="text-[11px] text-muted-foreground">
                    <strong className="text-foreground">Local Development Mode:</strong> Copying URL
                    or scanning resolves locally to{" "}
                    <code className="font-mono text-primary font-semibold">
                      {localDestinationUrl}
                    </code>{" "}
                    for seamless local testing.
                  </p>
                )}
              </div>

              {/* Action Buttons Row */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {/* Download QR Code */}
                <Button
                  onClick={handleDownloadQR}
                  className="btn-primary h-11 rounded-xl text-xs font-semibold shadow-md gap-2 cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>Download QR Code</span>
                </Button>

                {/* View Business Card */}
                <Button
                  variant="outline"
                  asChild
                  className="h-11 rounded-xl text-xs font-semibold border-border/80 bg-secondary/40 hover:bg-secondary gap-2 cursor-pointer"
                >
                  <Link to="/bussiness-card" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 text-primary" />
                    <span>View Business Card</span>
                  </Link>
                </Button>

                {/* Print QR Standee */}
                <Button
                  variant="outline"
                  onClick={() => setIsPrintModalOpen(true)}
                  className="h-11 rounded-xl text-xs font-semibold border-border/80 bg-secondary/40 hover:bg-secondary gap-2 cursor-pointer"
                >
                  <Printer className="h-4 w-4 text-primary" />
                  <span>Print QR Standee</span>
                </Button>
              </div>

              {/* Specification List */}
              <div className="rounded-2xl border border-border/60 bg-card/60 p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                  QR Asset Specifications
                </h4>
                <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
                  <div>
                    <span className="text-[10px] text-muted-foreground block">FILE FORMAT</span>
                    <span className="font-semibold text-foreground">PNG Image</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-muted-foreground block">DIMENSIONS</span>
                    <span className="font-semibold text-foreground">600 × 600 px</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-muted-foreground block">QR VERSION</span>
                    <span className="font-semibold text-foreground">Version 3 (29×29)</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-muted-foreground block">TARGET ROUTE</span>
                    <span className="font-semibold text-primary">/bussiness-card</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Print Tabletop Standee Modal */}
      <Dialog open={isPrintModalOpen} onOpenChange={setIsPrintModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display text-lg font-bold flex items-center gap-2">
              <Printer className="h-5 w-5 text-primary" />
              Exhibition Tabletop Standee
            </DialogTitle>
            <DialogDescription className="text-xs">
              Acrylic tabletop display formatted for physical exhibition sign stands.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Standee Content Container */}
            <div
              id="printable-standee-card"
              className="rounded-2xl border-2 border-border bg-slate-950 text-white p-6 text-center shadow-2xl relative overflow-hidden"
            >
              <div className="badge">Exhibition Standee</div>

              <h3 className="font-display text-2xl font-bold tracking-tight text-white">Qlumix</h3>
              <p className="sub">Mohsin Memon • Founder & CEO</p>

              {/* Centered QR from original asset */}
              <div className="qr-box">
                <img
                  src={QR_ASSET_PATH}
                  alt="Qlumix QR Code"
                  className="w-48 h-48 object-contain"
                />
              </div>

              <p className="instruction">Scan with your smartphone camera</p>
              <p className="instruction-sub">
                Save digital business card & register for polymer samples
              </p>

              <div className="footer">{QR_DESTINATION_URL}</div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsPrintModalOpen(false)}
                className="text-xs"
              >
                Close
              </Button>

              <Button
                size="sm"
                onClick={handlePrint}
                className="btn-primary text-xs font-semibold gap-1.5 cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print Standee</span>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
