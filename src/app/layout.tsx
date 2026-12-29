import type { Metadata, Viewport } from "next";
import "@fontsource/great-vibes";
import CapacitorBridge from "@/components/CapacitorBridge";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import LaunchCeremony from "@/components/LaunchCeremony";
import ScrollReveal from "@/components/ScrollReveal";
import { bootScript } from "@/lib/launch";
import { site } from "@/lib/site";
import "./globals.css";
import "@/styles/shared.css";
import "@/styles/luxe.css";
import "@/styles/launch.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // lets the Android app draw edge-to-edge; safe areas handled in CSS
  themeColor: "#4a90e2",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Custom Cakes in ${site.city}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  icons: { icon: "/PBC_Logo-icon.png", apple: "/PBC_Logo-apple.png" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    title: `${site.name} | Custom Cakes in ${site.city}`,
    description: site.description,
    images: [{ url: "/og-banner.jpg", width: 1200, height: 600, alt: `${site.name} cakes` }],
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description, images: ["/og-banner.jpg"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=AW-18336374228"></script>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());",
          }}
        />
        {/* lets the CSS hide scroll-reveal elements only when JavaScript is actually running */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* re-launch ceremony: decides before the first paint whether the curtains are shown (see src/lib/launch.ts) */}
        <script dangerouslySetInnerHTML={{ __html: bootScript() }} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to main content</a>
        {children}
        <FloatingWhatsApp />
        <ScrollReveal />
        <CapacitorBridge />
        <LaunchCeremony />
      </body>
    </html>
  );
}