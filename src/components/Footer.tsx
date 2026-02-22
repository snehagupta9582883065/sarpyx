"use client"

import Link from "next/link"
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react"

const footerLinks = {
  Services: [
    { name: "Web Development", href: "/development/web-development" },
    { name: "App Development", href: "/development/app-development" },
    { name: "Digital Marketing", href: "/marketing/digital-marketing" },
    { name: "SEO Services", href: "/marketing/seo" },
    { name: "Graphic Design", href: "/design/graphic-design" },
    { name: "Brand Identity", href: "/design/branding" },
  ],
  Company: [
    { name: "About Us", href: "/about" },
    { name: "Our Team", href: "/team" },
    { name: "Our Approach", href: "/our-approach" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/contact" },
  ],
  Resources: [
    { name: "Portfolio", href: "/portfolio" },
    { name: "Blog", href: "/blog" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-zinc-900 border-t border-gray-200 dark:border-white/5 pt-12 sm:pt-16 md:pt-20 pb-8 sm:pb-10 px-4 sm:px-6 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))]">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-8 pb-10 sm:pb-16 border-b border-gray-200 dark:border-white/5">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6 sm:space-y-8">
            <Link href="/" className="inline-block">
              <img
                src="/sarpyx-logo.png"
                alt="Sarpyx"
                className="h-9 sm:h-10 w-auto object-contain dark:brightness-0 dark:invert opacity-95"
              />
            </Link>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-sm text-sm">
              We craft high-performance digital products and design experiences that push boundaries and drive growth.
            </p>
            <div className="flex gap-2 sm:gap-3">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-11 h-11 sm:w-10 sm:h-10 rounded-lg bg-gray-200 dark:bg-white/5 border border-gray-200 dark:border-white/5 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-sarpyx-orange hover:text-white hover:border-sarpyx-orange transition-all active:scale-95"
                  aria-label={`Social link ${i + 1}`}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns - single column on mobile for better readability */}
          <div className="lg:col-span-8 grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-xs font-semibold text-sarpyx-orange uppercase tracking-wider mb-4 sm:mb-6 flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-sarpyx-orange" />
                  {title}
                </h4>
                <ul className="space-y-3 sm:space-y-4">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors text-sm block py-1.5 sm:py-0"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-10 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4 text-center md:text-left">
          <p className="text-gray-600 dark:text-gray-500 text-xs sm:text-sm">© 2026 Sarpyx Studio. All rights reserved.</p>
          <div className="flex items-center gap-6 text-sm text-gray-600 dark:text-gray-500">
            <Link href="/privacy" className="hover:text-sarpyx-orange transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-sarpyx-orange transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
