import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import dynamic from "next/dynamic";
import "./globals.css";

const TerminalWidget = dynamic(() => import("@/components/terminal-widget").then((mod) => mod.TerminalWidget), {
  ssr: false,
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rigel-mampusti-portfolio.vercel.app";

const themeInitScript = `(function(){try{var t=window.localStorage.getItem("theme");var d=t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d)}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — Network Engineer | IT Support | Cavite, Philippines`,
    template: `%s | ${profile.name}`,
  },
  description:
    "Rigel Kent L. Mampusti — IT graduate and Network/Systems Engineer based in Dasmariñas, Cavite, Philippines. Hands-on experience in Cisco switching, wireless AP upgrades, fiber-optic cabling, and ITSM. Available for Network Engineer and Systems Support roles.",
  keywords: [
    "Network Engineer",
    "IT Support",
    "Systems Support",
    "Systems Engineer",
    "IT Infrastructure",
    "Cavite Philippines",
    "Dasmarinas Cavite",
    "Mapua University",
    "Cisco",
    "LAN WAN",
    "Fiber Optic",
    "Rigel Kent Mampusti",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  publisher: profile.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: siteUrl,
    siteName: `${profile.name} — Portfolio`,
    title: `${profile.name} — Network Engineer | IT Support | Cavite, Philippines`,
    description:
      "Network/Systems Engineer based in Dasmariñas, Cavite — Cisco, LAN/WAN, fiber, and ITSM experience. View skills, experience, projects, and contact details.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${profile.name} — Network Engineer Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Network Engineer | Cavite, Philippines`,
    description:
      "IT Infrastructure portfolio — Cisco, LAN/WAN, wireless & fiber deployment. Based in Dasmariñas, Cavite.",
    images: ["/og-image.png"],
    creator: "@Ash-huee",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f9fc" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1120" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} bg-background font-sans text-ink antialiased`}
      >
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-signal focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <Navbar />
          <main id="main-content" className="min-h-[calc(100vh-8.5rem)]" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <TerminalWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
