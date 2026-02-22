import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Graphic Design | Marketing Collateral & Visual Assets - Sarpyx",
  description: "Graphic design: marketing collateral, social media graphics, infographics, print design. Professional visuals for your brand.",
  keywords: ["graphic design", "marketing design", "visual design", "infographics", "design agency"],
}

export default function GraphicDesignLayout({ children }: { children: React.ReactNode }) {
  return children
}
