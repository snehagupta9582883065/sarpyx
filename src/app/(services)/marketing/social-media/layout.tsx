import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Social Media Marketing | Instagram, LinkedIn & Facebook - Sarpyx",
  description: "Social media marketing: content creation, community management, influencer marketing, paid social. Build brand awareness and engagement.",
  keywords: ["social media marketing", "Instagram marketing", "LinkedIn marketing", "Facebook ads", "social media agency"],
}

export default function SocialMediaLayout({ children }: { children: React.ReactNode }) {
  return children
}
