import type { Metadata } from "next";
import { Inter, Outfit, Syne, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sarpyx | Web Development, Digital Marketing & Design Agency",
  description: "Full-service digital agency: web development, app development, Shopify & ecommerce, SEO, PPC, social media marketing, logo design, UI/UX, and brand identity. Transform your business with Sarpyx.",
  keywords: ["web development", "app development", "ecommerce solutions", "Shopify development", "SEO services", "digital marketing", "PPC management", "logo design", "UI/UX design", "brand identity", "graphic design"],
  openGraph: {
    title: "Sarpyx | Web Development, Digital Marketing & Design Agency",
    description: "Full-service digital agency: web development, app development, Shopify & ecommerce, SEO, PPC, social media marketing, logo design, UI/UX, and brand identity.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Sarpyx",
    description: "Full-service digital agency offering web development, app development, ecommerce & Shopify, SEO, digital marketing, and brand design.",
    url: "https://sarpyx.com",
    areaServed: "Worldwide",
    serviceType: [
      "Web Development",
      "App Development",
      "Ecommerce Solutions",
      "Shopify Development",
      "Website Maintenance",
      "Digital Marketing",
      "SEO Services",
      "PPC Management",
      "Social Media Marketing",
      "Email Marketing",
      "Logo Design",
      "UI/UX Design",
      "Brand Identity",
      "Graphic Design",
      "Brochure Design"
    ],
  }

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} ${syne.variable} ${playfair.variable} font-sans antialiased`} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('sarpyx-theme');var d=window.matchMedia('(prefers-color-scheme:dark)').matches;var r=t==='light'||t==='dark'?t:(d?'dark':'light');document.documentElement.classList.toggle('dark',r==='dark');})();`,
          }}
        />
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
