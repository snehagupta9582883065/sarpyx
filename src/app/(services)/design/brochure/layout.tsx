import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Brochure Design | Company Profiles & Catalogs - Sarpyx",
  description: "Brochure design: company profiles, product catalogs, tri-fold brochures, sales sheets. Print-ready marketing materials.",
  keywords: ["brochure design", "catalog design", "company profile", "print design", "marketing materials"],
}

export default function BrochureLayout({ children }: { children: React.ReactNode }) {
  return children
}
