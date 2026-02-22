import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy | Sarpyx Web Development & Digital Agency",
  description: "Sarpyx Privacy Policy. How we collect, use, and protect your data when you use our web development, SEO, and digital marketing services.",
  openGraph: {
    title: "Privacy Policy - Sarpyx",
    description: "How Sarpyx protects your privacy and data.",
  },
}

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children
}
