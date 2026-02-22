import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service | Sarpyx Web Development & Digital Agency",
  description: "Terms of Service for Sarpyx website and digital services. Web development, SEO, and digital marketing terms.",
  openGraph: {
    title: "Terms of Service - Sarpyx",
    description: "Terms governing use of Sarpyx website and digital services.",
  },
}

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children
}
