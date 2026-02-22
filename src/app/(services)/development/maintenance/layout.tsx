import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Website Maintenance | Security, Updates & Support - Sarpyx",
  description: "Website maintenance: security updates, uptime monitoring, backups, content updates. Keep your site fast and secure. Monthly plans available.",
  keywords: ["website maintenance", "web maintenance", "site updates", "security updates", "website support"],
}

export default function MaintenanceLayout({ children }: { children: React.ReactNode }) {
  return children
}
