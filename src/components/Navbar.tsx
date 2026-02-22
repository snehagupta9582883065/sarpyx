"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence, Variants } from "framer-motion"
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Plus,
  Layers,
  Briefcase,
  Target,
  Users,
  BookOpen,
  Info,
  Mail,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Sparkles
} from "lucide-react"
import { cn } from "@/lib/utils"
import { ProposalModal } from "@/components/ProposalModal"
import { ThemeToggle } from "@/components/ThemeToggle"

const navLinks = [
  { name: "Services", href: "/services", hasMegaMenu: true, icon: Layers },
  { name: "Portfolio", href: "/portfolio", icon: Briefcase },
  { name: "Our Approach", href: "/our-approach", icon: Target },
  { name: "Team", href: "/team", icon: Users },
  { name: "Blog", href: "/blog", icon: BookOpen },
  { name: "About", href: "/about", icon: Info },
  { name: "Contact", href: "/contact", icon: Mail },
]

const servicesData = [
  {
    category: "Development",
    items: [
      { name: "Web Development", href: "/development/web-development" },
      { name: "App Development", href: "/development/app-development" },
      { name: "Ecommerce Solutions", href: "/development/ecommerce" },
      { name: "Shopify Development", href: "/development/shopify" },
      { name: "Website Maintenance", href: "/development/maintenance" },
    ],
  },
  {
    category: "Marketing",
    items: [
      { name: "Digital Marketing", href: "/marketing/digital-marketing" },
      { name: "SEO Services", href: "/marketing/seo" },
      { name: "PPC Management", href: "/marketing/ppc" },
      { name: "Social Media Marketing", href: "/marketing/social-media" },
      { name: "Email Marketing", href: "/marketing/email-marketing" },
    ],
  },
  {
    category: "Design",
    items: [
      { name: "Graphic Designing", href: "/design/graphic-design" },
      { name: "Logo Design", href: "/design/logo-design" },
      { name: "UI/UX Design", href: "/design/ui-ux" },
      { name: "Brand Identity", href: "/design/branding" },
      { name: "Brochure Design", href: "/design/brochure" },
    ],
  },
]

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null)
  const pathname = usePathname()

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
    if (!isMobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
    document.body.style.overflow = "unset"
  }

  // Animation variants
  const menuVariants: Variants = {
    closed: { x: "100%", transition: { type: "tween", duration: 0.3 } },
    open: {
      x: 0,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 200,
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants: Variants = {
    closed: { opacity: 0, x: 20 },
    open: { opacity: 1, x: 0 }
  }

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-[100] w-full bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl border-b border-gray-200 dark:border-zinc-800 shadow-sm transition-all duration-300"
        onMouseLeave={() => setActiveMenu(null)}
      >
        <nav className="max-w-[1400px] mx-auto flex items-center justify-between py-4 sm:py-5 px-4 sm:px-6 lg:px-8 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))]">
          <Link href="/" className="flex items-center shrink-0" onClick={closeMobileMenu}>
            <img
              src="/sarpyx-logo.png"
              alt="Sarpyx"
              className="h-9 sm:h-10 w-auto object-contain dark:brightness-0 dark:invert opacity-95 hover:opacity-100 transition-opacity"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => link.hasMegaMenu && setActiveMenu(link.name)}
              >
                <Link
                  href={link.href}
                  className={cn(
                    "flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-wider transition-colors py-2 group",
                    pathname === link.href || activeMenu === link.name
                      ? "text-sarpyx-orange"
                      : "text-gray-700 dark:text-gray-300 hover:text-sarpyx-orange dark:hover:text-sarpyx-orange"
                  )}
                >
                  {link.name}
                  {link.hasMegaMenu && (
                    <ChevronDown
                      size={14}
                      className={cn("transition-transform duration-300", activeMenu === link.name && "rotate-180")}
                    />
                  )}
                </Link>
              </div>
            ))}
          </div>

          {/* Support Actions */}
          <div className="flex items-center gap-3 sm:gap-4">
            <ThemeToggle />
            <button
              onClick={() => setIsModalOpen(true)}
              className="hidden md:flex bg-sarpyx-orange hover:bg-sarpyx-orange-dark text-white font-bold py-2.5 px-6 rounded-lg transition-all active:scale-95 text-xs uppercase tracking-widest shadow-lg shadow-sarpyx-orange/20"
            >
              Start Your Project
            </button>
            <button
              className="lg:hidden flex items-center justify-center w-11 h-11 rounded-xl text-gray-700 dark:text-white bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 transition-colors shadow-sm active:scale-90"
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>

        {/* Services Mega Menu (Desktop) */}
        <AnimatePresence>
          {activeMenu === "Services" && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="absolute top-full left-0 right-0 bg-white dark:bg-zinc-900 border-t border-gray-200 dark:border-zinc-800 shadow-2xl z-50 hidden lg:block"
              onMouseEnter={() => setActiveMenu("Services")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <div className="max-w-[1400px] mx-auto px-8 py-12">
                <div className="flex justify-between items-end mb-12 pb-8 border-b border-gray-200 dark:border-zinc-800">
                  <div className="space-y-2">
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white font-serif">Our Expertise</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-base max-w-md">Premium digital solutions tailored for exponential growth and market leadership.</p>
                  </div>
                  <Link
                    href="/services"
                    className="text-sarpyx-orange font-bold text-sm uppercase tracking-widest flex items-center gap-3 hover:translate-x-2 transition-transform"
                    onClick={() => setActiveMenu(null)}
                  >
                    All Services <ArrowRight size={18} />
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-16">
                  {servicesData.map((section) => (
                    <div key={section.category}>
                      <h4 className="text-[11px] font-bold text-sarpyx-orange uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-sarpyx-orange shadow-lg shadow-sarpyx-orange/40" />
                        {section.category}
                      </h4>
                      <ul className="space-y-4">
                        {section.items.map((item) => (
                          <li key={item.name}>
                            <Link
                              href={item.href}
                              className="text-gray-600 dark:text-gray-400 hover:text-sarpyx-orange dark:hover:text-sarpyx-orange transition-all text-[15px] font-medium block group"
                            >
                              <span className="relative">
                                {item.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-sarpyx-orange transition-all group-hover:w-full" />
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-12 p-8 bg-gray-50 dark:bg-zinc-800/50 rounded-2xl flex items-center justify-between border border-gray-200 dark:border-zinc-700/50">
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sarpyx-orange to-sarpyx-orange-dark flex items-center justify-center text-white font-black text-lg shadow-xl shadow-sarpyx-orange/20">
                      SX
                    </div>
                    <div>
                      <span className="font-bold text-xl text-gray-900 dark:text-white block mb-1">Elevate Your Presence</span>
                      <span className="text-gray-600 dark:text-gray-400">Scale your business with our data-driven digital strategies.</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-8 py-4 rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 text-gray-900 dark:text-white text-sm font-bold uppercase tracking-widest hover:border-sarpyx-orange hover:text-sarpyx-orange transition-all active:scale-95 shadow-sm"
                  >
                    Get Stated Now →
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="lg:hidden">
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMobileMenu}
              className="fixed inset-0 bg-black/70 backdrop-blur-md z-[990]"
            />

            {/* Menu Drawer */}
            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed top-0 right-0 bottom-0 w-[90%] sm:w-[80%] max-w-[450px] bg-white dark:bg-zinc-950 z-[1000] shadow-2xl flex flex-col border-l border-gray-200 dark:border-zinc-800"
            >
              {/* Subtle Decorative Background */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05] overflow-hidden">
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-sarpyx-orange rounded-full blur-[100px]" />
                <div className="absolute bottom-24 -left-24 w-72 h-72 bg-sarpyx-orange rounded-full blur-[100px]" />
              </div>

              {/* Menu Header */}
              <div className="relative p-4 border-b border-gray-100 dark:border-zinc-800 flex items-center justify-between">
                <Link href="/" onClick={closeMobileMenu}>
                  <img src="/sarpyx-logo.png" alt="Sarpyx" className="h-7 w-auto dark:brightness-0 dark:invert" />
                </Link>
                <button
                  onClick={closeMobileMenu}
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-50 dark:bg-white/5 text-gray-500 dark:text-gray-400 hover:text-sarpyx-orange transition-colors active:scale-90"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Menu Links */}
              <div className="relative flex-1 overflow-y-auto px-5 py-6">
                <div className="flex flex-col gap-0.5">
                  {navLinks.map((link) => (
                    <motion.div key={link.name} variants={itemVariants} className="flex flex-col">
                      <div className="flex items-center justify-between py-0 px-0.5">
                        <Link
                          href={link.href}
                          className={cn(
                            "flex items-center gap-3 text-base font-bold py-2 transition-all",
                            pathname === link.href
                              ? "text-sarpyx-orange"
                              : "text-slate-900 dark:text-white hover:text-sarpyx-orange"
                          )}
                          onClick={closeMobileMenu}
                        >
                          <span className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                            pathname === link.href
                              ? "bg-sarpyx-orange/10 text-sarpyx-orange"
                              : "bg-gray-50 dark:bg-white/5 text-gray-400"
                          )}>
                            <link.icon size={16} />
                          </span>
                          {link.name}
                        </Link>
                        {link.hasMegaMenu && (
                          <button
                            onClick={() => setOpenSubmenu(openSubmenu === link.name ? null : link.name)}
                            className={cn(
                              "w-9 h-9 flex items-center justify-center rounded-lg transition-all",
                              openSubmenu === link.name
                                ? "bg-sarpyx-orange text-white"
                                : "text-gray-400 hover:text-sarpyx-orange bg-gray-50 dark:bg-white/5"
                            )}
                          >
                            <ChevronDown
                              size={16}
                              className={cn("transition-transform duration-500", openSubmenu === link.name && "rotate-180")}
                            />
                          </button>
                        )}
                      </div>

                      {/* Submenu Accordion */}
                      {link.hasMegaMenu && (
                        <motion.div
                          initial={false}
                          animate={{
                            height: openSubmenu === link.name ? "auto" : 0,
                            opacity: openSubmenu === link.name ? 1 : 0,
                            marginTop: openSubmenu === link.name ? 4 : 0,
                            marginBottom: openSubmenu === link.name ? 4 : 0
                          }}
                          className="overflow-hidden"
                        >
                          <div className="p-4 space-y-5 bg-gray-50 dark:bg-zinc-900/50 rounded-xl border border-gray-100 dark:border-zinc-800">
                            {servicesData.map((section) => (
                              <div key={section.category}>
                                <h4 className="text-[8px] font-black text-sarpyx-orange uppercase tracking-[0.2em] mb-3 flex items-center gap-1.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-sarpyx-orange" />
                                  {section.category}
                                </h4>
                                <ul className="space-y-2.5">
                                  {section.items.map((item) => (
                                    <li key={item.name}>
                                      <Link
                                        href={item.href}
                                        className="text-gray-600 dark:text-gray-400 hover:text-sarpyx-orange dark:hover:text-white text-[13px] font-semibold flex items-center justify-between group transition-colors"
                                        onClick={closeMobileMenu}
                                      >
                                        {item.name}
                                        <ArrowRight size={12} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-sarpyx-orange" />
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Menu Footer */}
              <div className="relative p-6 border-t border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-950">
                <motion.button
                  variants={itemVariants}
                  onClick={() => {
                    closeMobileMenu()
                    setIsModalOpen(true)
                  }}
                  className="w-full bg-sarpyx-orange hover:bg-sarpyx-orange-dark text-white font-black py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 shadow-xl shadow-sarpyx-orange/20 transition-all active:scale-[0.98] mb-6 text-[11px] uppercase tracking-widest"
                >
                  <Sparkles size={14} />
                  Start Your Project
                  <ArrowRight size={14} />
                </motion.button>

                <motion.div variants={itemVariants} className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="h-px flex-1 bg-gray-100 dark:bg-zinc-800" />
                    <p className="text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em]">Connect</p>
                    <span className="h-px flex-1 bg-gray-100 dark:bg-zinc-800" />
                  </div>
                  <div className="flex justify-center items-center gap-6">
                    {[
                      { icon: Facebook, name: "FB" },
                      { icon: Twitter, name: "TW" },
                      { icon: Linkedin, name: "LI" },
                      { icon: Instagram, name: "IG" }
                    ].map((app) => (
                      <a
                        key={app.name}
                        href="#"
                        className="text-gray-500 dark:text-gray-400 hover:text-sarpyx-orange transition-all transform hover:-translate-y-1 active:scale-90"
                        title={app.name}
                      >
                        <app.icon size={18} />
                      </a>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ProposalModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
