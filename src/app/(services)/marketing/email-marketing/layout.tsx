import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Email Marketing | Automation & Newsletter Campaigns - Sarpyx",
  description: "Email marketing: automation flows, newsletters, lead nurturing, abandoned cart. High-ROI email campaigns to retain and convert customers.",
  keywords: ["email marketing", "email automation", "newsletter", "marketing automation", "email campaigns"],
}

export default function EmailMarketingLayout({ children }: { children: React.ReactNode }) {
  return children
}
