import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Portfolio | Web Development, Ecommerce, SEO & Design Case Studies - Sarpyx",
  description: "View Sarpyx case studies: web development, app development, ecommerce & Shopify, digital marketing, SEO, and brand design projects that drive business growth.",
  keywords: ["web development portfolio", "ecommerce case studies", "SEO examples", "app development projects", "brand design portfolio", "digital agency work"],
  openGraph: {
    title: "Portfolio | Sarpyx Web Development & Design Case Studies",
    description: "Web development, ecommerce, SEO, and brand design case studies from Sarpyx digital agency.",
  },
}

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children
}
