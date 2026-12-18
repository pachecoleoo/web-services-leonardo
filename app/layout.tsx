import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { siteDescription, siteName, siteUrl } from "@/lib/seo";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  applicationName: siteName,
  title: {
    default: "Leonardo Web Services | Diseño, Desarrollo y Marketing Web",
    template: "%s | Leonardo Web Services",
  },
  description: siteDescription,
  keywords: [
    "Leonardo Web Services",
    "desarrollo web",
    "diseño web",
    "sitios web a medida",
    "sistemas a medida",
    "experiencia de usuario",
    "SEO",
    "marketing web",
    "Neuquén",
    "Argentina",
  ],
  alternates: siteUrl ? { canonical: "/" } : undefined,
  robots: {
    index: Boolean(siteUrl),
    follow: Boolean(siteUrl),
    googleBot: {
      index: Boolean(siteUrl),
      follow: Boolean(siteUrl),
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName,
    title: "Leonardo Web Services | Ideas que se hacen realidad",
    description: siteDescription,
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Leonardo Web Services | Diseño y Desarrollo Web",
    description: siteDescription,
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={spaceGrotesk.variable}>{children}</body>
    </html>
  );
}
