import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "PPC Management | Google Ads & Paid Search - Sarpyx",
  description: "PPC management: Google Ads, Bing Ads, display advertising, remarketing. Maximize ROI on ad spend. Instant traffic and qualified leads.",
  keywords: ["PPC management", "Google Ads", "paid search", "pay per click", "advertising management"],
}

export default function PpcLayout({ children }: { children: React.ReactNode }) {
  return children
}
