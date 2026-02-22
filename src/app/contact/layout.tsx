import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Sarpyx | Get Free Proposal - Web Development, SEO & Design",
  description: "Get a free proposal for web development, app development, ecommerce, SEO, digital marketing, or brand design. Sarpyx responds within 24 hours. Noida, India.",
  keywords: ["contact Sarpyx", "web development quote", "SEO proposal", "digital marketing agency contact", "design agency India"],
  openGraph: {
    title: "Contact Sarpyx | Web Development, SEO & Design Agency",
    description: "Get a free proposal for web development, SEO, and digital marketing. 24-hour response.",
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
