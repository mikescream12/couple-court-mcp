import type { Metadata } from "next";
import type { ReactNode } from "react";
import { MCP_ORIGIN } from "@/lib/config";

export const metadata: Metadata = {
  metadataBase: new URL(MCP_ORIGIN),
  title: "Couple Court: AI Judge connector (MCP)",
  description: "Free connector that lets AI assistants hand petty arguments to Couple Court's AI judge for a funny, fictional verdict. Entertainment only.",
  openGraph: { title: "Couple Court: AI Judge connector", description: "A playful AI judge for your assistant. Entertainment only.", images: ["/icon512.png"] },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#16121f", color: "#f4efe6", fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif", lineHeight: 1.6 }}>
        <style>{`a{color:#f5c542}code,pre{background:#241d36;border-radius:8px}code{padding:2px 6px}pre{padding:14px;overflow:auto}main{max-width:760px;margin:0 auto;padding:32px 20px 64px}h1{font-size:2rem;margin:.2em 0}h2{margin-top:2em;border-bottom:1px solid #3a3052;padding-bottom:6px}li{margin:.3em 0}.pill{display:inline-block;background:#f5c542;color:#16121f;border-radius:999px;padding:2px 12px;font-weight:700;font-size:.8rem}.card{background:#1f1930;border:1px solid #3a3052;border-radius:12px;padding:14px 18px;margin:12px 0}footer{margin-top:3em;color:#a99fc0;font-size:.9rem}`}</style>
        <main>{children}</main>
      </body>
    </html>
  );
}
