import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Careers | Web Development, Design & Marketing Jobs - Sarpyx",
  description: "Join Sarpyx—hiring web developers, UI/UX designers, digital marketers, and SEO specialists. Build the future of digital with a full-service agency.",
  keywords: ["web developer jobs", "design agency careers", "digital marketing jobs", "SEO jobs", "Sarpyx careers"],
  openGraph: {
    title: "Careers at Sarpyx | Web Development & Digital Marketing Jobs",
    description: "Join our team of web developers, designers, and digital marketers.",
  },
}

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return children
}
