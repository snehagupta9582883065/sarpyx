import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Mobile App Development | iOS, Android & React Native - Sarpyx",
  description: "Mobile app development: iOS, Android, React Native, Flutter. Native and cross-platform apps. Sarpyx builds apps users love.",
  keywords: ["mobile app development", "iOS app", "Android app", "React Native", "Flutter", "app development agency"],
}

export default function AppDevelopmentLayout({ children }: { children: React.ReactNode }) {
  return children
}
