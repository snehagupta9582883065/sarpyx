import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Our Approach | Agile Web Development & Product Methodology - Sarpyx",
  description: "Sarpyx methodology: product discovery, rapid prototyping, agile development for web & app projects. Build MVPs fast. Web development, SEO, and design done right.",
  keywords: ["agile development", "product methodology", "MVP development", "rapid prototyping", "web development process", "startup development"],
  openGraph: {
    title: "Our Approach | Agile Web & App Development - Sarpyx",
    description: "Product discovery, rapid prototyping, agile development. Build fast, learn faster.",
  },
}

export default function OurApproachLayout({ children }: { children: React.ReactNode }) {
  return children
}
