import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "UI/UX Design | User Experience & Interface Design - Sarpyx",
  description: "UI/UX design: user research, wireframing, prototyping, usability testing. Create digital products that users love. Figma, responsive design.",
  keywords: ["UI design", "UX design", "user experience", "interface design", "product design"],
}

export default function UiUxLayout({ children }: { children: React.ReactNode }) {
  return children
}
