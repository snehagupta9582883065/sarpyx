import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog | Web Development, SEO & Digital Marketing Insights - Sarpyx",
  description: "Expert articles on web development, app development, SEO, ecommerce, digital marketing, and growth. Tactical advice for building and scaling online businesses.",
  keywords: ["web development blog", "SEO tips", "digital marketing insights", "ecommerce advice", "startup growth", "tech stack"],
  openGraph: {
    title: "Blog | Sarpyx Web Development & Digital Marketing Insights",
    description: "Articles on web development, SEO, and digital marketing for business growth.",
  },
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children
}
