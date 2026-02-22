import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Custom Web Development | React, Next.js & Responsive Websites - Sarpyx",
  description: "Professional web development services: custom websites, web apps, React, Next.js. Fast, SEO-optimized, scalable. Get a quote from Sarpyx.",
  keywords: ["web development", "custom website", "React development", "Next.js", "responsive web design", "web application"],
}

export default function WebDevelopmentLayout({ children }: { children: React.ReactNode }) {
  return children
}
