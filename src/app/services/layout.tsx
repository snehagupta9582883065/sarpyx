import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Services | Web Development, SEO, Ecommerce & Brand Design - Sarpyx",
  description: "Sarpyx services: web development, mobile app development, ecommerce & Shopify, SEO, PPC, social media marketing, logo design, UI/UX, and brand identity. Full-service digital agency.",
  keywords: ["web development", "app development", "ecommerce development", "Shopify", "SEO services", "PPC", "digital marketing", "logo design", "UI/UX design", "brand identity"],
  openGraph: {
    title: "Services | Sarpyx Web Development, SEO & Design",
    description: "Web development, app development, ecommerce, SEO, and brand design services.",
  },
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children
}
