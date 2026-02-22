import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Sarpyx | Web Development, SEO & Digital Marketing Agency",
  description: "Sarpyx is a full-service digital agency specializing in web development, app development, ecommerce, Shopify, SEO, PPC, and brand design. 15+ years helping businesses grow online.",
  keywords: ["digital agency", "web development agency", "SEO agency", "app development", "ecommerce development", "brand design", "digital marketing"],
  openGraph: {
    title: "About Sarpyx | Web Development, SEO & Digital Marketing Agency",
    description: "Full-service digital agency: web development, app development, ecommerce, Shopify, SEO, PPC, and brand design for ambitious businesses.",
  },
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children
}
