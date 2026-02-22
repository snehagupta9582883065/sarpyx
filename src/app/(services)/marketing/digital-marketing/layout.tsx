import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Digital Marketing Services | SEO, PPC & Growth - Sarpyx",
  description: "Full-service digital marketing: SEO, PPC, social media, content strategy. Data-driven campaigns to grow traffic, leads, and revenue.",
  keywords: ["digital marketing", "online marketing", "marketing agency", "growth marketing", "digital strategy"],
}

export default function DigitalMarketingLayout({ children }: { children: React.ReactNode }) {
  return children
}
