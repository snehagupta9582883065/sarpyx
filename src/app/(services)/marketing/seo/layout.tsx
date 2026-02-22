import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "SEO Services | Organic Search & Google Rankings - Sarpyx",
  description: "SEO services: keyword research, technical SEO, on-page optimization, link building, local SEO. Rank higher on Google. Sustainable organic growth.",
  keywords: ["SEO services", "search engine optimization", "Google ranking", "organic traffic", "SEO agency"],
}

export default function SeoLayout({ children }: { children: React.ReactNode }) {
  return children
}
