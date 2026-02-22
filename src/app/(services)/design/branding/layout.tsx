import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Brand Identity | Brand Strategy & Visual Identity - Sarpyx",
  description: "Brand identity services: brand strategy, visual identity, brand guidelines, naming. Comprehensive brand systems for businesses.",
  keywords: ["brand identity", "brand strategy", "visual identity", "brand guidelines", "brand design"],
}

export default function BrandingLayout({ children }: { children: React.ReactNode }) {
  return children
}
