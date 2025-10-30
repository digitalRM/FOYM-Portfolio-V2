import { Inter, Geist } from "next/font/google";
import Banner from "@/components/sections/999 - banner";
import "./globals.css";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({ subsets: ["latin"] });

export const viewport = {
  themeColor: "#FFFFFF",
};

export const metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Portfolio Template – Designer & Developer",
    template: "%s | Portfolio Template",
  },
  description:
    "A clean portfolio template for designers and developers. Built with Next.js and Tailwind CSS.",
  keywords: [
    "portfolio template",
    "next.js",
    "tailwind css",
    "react",
    "frontend",
  ],
  authors: [{ name: "Example" }],
  creator: "Example",
  publisher: "Example",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Portfolio Template – Designer & Developer",
    description:
      "A clean portfolio template for designers and developers. Built with Next.js and Tailwind CSS.",
    url: "https://example.com",
    siteName: "Portfolio Template",
    images: [
      {
        url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&h=900&q=80",
        width: 1600,
        height: 900,
        alt: "Portfolio Template – Designer & Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio Template – Designer & Developer",
    description:
      "A clean portfolio template for designers and developers. Built with Next.js and Tailwind CSS.",
    images: [
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&h=900&q=80",
    ],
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
  alternates: {
    canonical: "https://example.com",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <Script id="schema-org" type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://example.com/#website",
              "name": "Portfolio Template",
              "url": "https://example.com",
              "description": "A clean portfolio template for designers and developers.",
              "inLanguage": "en-US"
            }
          `}
        </Script>
      </head>
      <body
        style={{ background: "#FFF" }}
        className={`${geistSans.className} antialiased`}
      >
        <Banner />
        {children}
      </body>
    </html>
  );
}
