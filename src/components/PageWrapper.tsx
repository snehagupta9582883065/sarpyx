"use client"

import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"

export function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-sarpyx-dark text-gray-900 dark:text-white transition-colors duration-300">
      <Navbar />
      {children}
      <Footer />
    </main>
  )
}
