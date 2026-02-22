import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Our Team | Web Development, SEO & Design Leadership - Sarpyx",
  description: "Meet the Sarpyx leadership driving web development, app development, SEO, digital marketing, and brand design. Experienced digital agency founders.",
  keywords: ["digital agency team", "web development experts", "SEO specialists", "design team", "agency leadership"],
  openGraph: {
    title: "Our Team | Sarpyx Digital Agency Leadership",
    description: "Meet the experts behind Sarpyx web development, SEO, and design services.",
  },
}

export default function TeamLayout({ children }: { children: React.ReactNode }) {
  return children
}
