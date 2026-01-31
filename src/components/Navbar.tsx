"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence, useScroll } from "framer-motion"
import { Menu, X, Cpu, ChevronDown, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { ProposalModal } from "@/components/ProposalModal"

const navLinks = [
    { name: "Services", href: "/services", hasMegaMenu: true },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Our Approach", href: "/our-approach" },
    { name: "Team", href: "/team" },
    { name: "Blog", href: "/blog" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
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
        ]
    },
    {
        category: "Marketing",
        items: [
            { name: "Digital Marketing", href: "/marketing/digital-marketing" },
            { name: "SEO Services", href: "/marketing/seo" },
            { name: "PPC Management", href: "/marketing/ppc" },
            { name: "Social Media Marketing", href: "/marketing/social-media" },
            { name: "Email Marketing", href: "/marketing/email-marketing" },
        ]
    },
    {
        category: "Design",
        items: [
            { name: "Graphic Designing", href: "/design/graphic-design" },
            { name: "Logo Design", href: "/design/logo-design" },
            { name: "UI/UX Design", href: "/design/ui-ux" },
            { name: "Brand Identity", href: "/design/branding" },
            { name: "Brochure Design", href: "/design/brochure" },
        ]
    }
]

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [activeMenu, setActiveMenu] = useState<string | null>(null)
    const pathname = usePathname()

    const { scrollYProgress } = useScroll();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 40)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <>
            <header
                className="fixed top-0 left-0 right-0 z-[100] w-full font-sans"
                onMouseLeave={() => setActiveMenu(null)}
            >
                {/* Scroll Progress Bar */}
                <motion.div
                    className="h-[3px] bg-[#00b5ad] origin-left absolute bottom-0 left-0 right-0 z-[110]"
                    style={{ scaleX: scrollYProgress }}
                />

                {/* Main Nav */}
                <div className={cn(
                    "bg-white/80 backdrop-blur-xl border-b border-slate-100 transition-all duration-500 py-3 px-6 shadow-sm relative",
                    isScrolled ? "py-2 shadow-lg" : "py-5"
                )}>
                    <nav className="max-w-[1400px] mx-auto flex items-center justify-between">
                        <Link href="/" className="flex items-center active:scale-95 transition-transform">
                            <img
                                src="/sarpyx-logo.png"
                                alt="Sarpyx Digital Solutions"
                                className="h-14 w-auto object-contain"
                            />
                        </Link>

                        {/* Desktop Links */}
                        <div className="hidden lg:flex items-center gap-8 h-full">
                            {navLinks.map((link) => (
                                <div
                                    key={link.name}
                                    className="relative h-full flex items-center"
                                    onMouseEnter={() => link.hasMegaMenu && setActiveMenu(link.name)}
                                >
                                    <Link
                                        href={link.href}
                                        className={cn(
                                            "flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.2em] transition-all py-2 border-b-2 border-transparent group",
                                            (pathname === link.href || activeMenu === link.name) ? "text-[#00b5ad]" : "text-slate-500 hover:text-slate-900"
                                        )}
                                    >
                                        {link.name}
                                        {link.hasMegaMenu && <ChevronDown size={12} className={cn("transition-transform duration-300", activeMenu === link.name ? "rotate-180" : "")} />}
                                    </Link>
                                </div>
                            ))}
                        </div>

                        <div className="flex items-center gap-6">
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="hidden lg:block bg-[#00134d] hover:bg-[#00b5ad] text-white font-black py-4 px-10 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl shadow-[#00134d]/20 text-[10px] uppercase tracking-[0.2em]"
                            >
                                Get My Free Proposal
                            </button>
                            <button
                                className="lg:hidden text-slate-900"
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            >
                                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                            </button>
                        </div>
                    </nav>

                    {/* Mega Menu */}
                    <AnimatePresence>
                        {activeMenu === "Services" && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                transition={{ duration: 0.3, ease: "circOut" }}
                                className="absolute top-full left-0 w-full bg-white border-b border-slate-100 shadow-2xl z-50 overflow-hidden"
                                onMouseEnter={() => setActiveMenu("Services")}
                                onMouseLeave={() => setActiveMenu(null)}
                            >
                                <div className="max-w-[1400px] mx-auto p-12">
                                    <div className="flex justify-between items-start mb-10 pb-8 border-b border-slate-100">
                                        <div>
                                            <h3 className="text-3xl font-black text-slate-950 uppercase tracking-tighter">OUR EXPERTISE</h3>
                                            <p className="text-slate-500 text-sm mt-2 font-medium">Revenue-driving strategies for global enterprise and ambitious startups.</p>
                                        </div>
                                        <Link href="/services" className="text-[#00b5ad] font-black text-xs uppercase tracking-[0.2em] flex items-center gap-2 hover:gap-4 transition-all">
                                            View All Services <ArrowRight size={16} />
                                        </Link>
                                    </div>
                                    <div className="grid grid-cols-3 gap-16">
                                        {servicesData.map((section) => (
                                            <div key={section.category}>
                                                <h4 className="text-[11px] font-black text-[#00b5ad] uppercase tracking-[0.3em] mb-8 flex items-center gap-3">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-[#00b5ad]" />
                                                    {section.category}
                                                </h4>
                                                <ul className="space-y-4">
                                                    {section.items.map((item) => (
                                                        <li key={item.name}>
                                                            <Link href={item.href} className="text-slate-500 hover:text-slate-900 hover:translate-x-2 transition-all inline-block font-bold text-[15px]">
                                                                {item.name}
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                    {/* Bottom highlight */}
                                    <div className="mt-12 p-6 bg-slate-50 rounded-3xl flex items-center justify-between border border-slate-100">
                                        <div className="flex items-center gap-6">
                                            <div className="w-12 h-12 bg-[#00134d] rounded-full flex items-center justify-center text-white font-black text-xs">GO</div>
                                            <div>
                                                <span className="font-black text-slate-950 block uppercase tracking-tight">Ready to grow?</span>
                                                <span className="text-xs text-slate-500 font-medium">Get a custom strategy built for your business needs.</span>
                                            </div>
                                        </div>
                                        <button onClick={() => setIsModalOpen(true)} className="px-8 py-3 bg-white border border-slate-200 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-900 hover:border-[#00b5ad] hover:text-[#00b5ad] transition-all">
                                            Request Proposal →
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="fixed inset-0 top-[100px] bg-white z-[90] lg:hidden p-8 overflow-y-auto"
                        >
                            <div className="flex flex-col gap-6">
                                {navLinks.map((link) => (
                                    <div key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-xl font-bold uppercase text-slate-900 border-b border-slate-100 pb-4 block"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            {link.name}
                                        </Link>
                                        {link.hasMegaMenu && (
                                            <div className="pl-4 mt-4 space-y-6">
                                                {servicesData.map(section => (
                                                    <div key={section.category}>
                                                        <p className="text-xs font-bold text-slate-400 uppercase mb-2">{section.category}</p>
                                                        <ul className="space-y-2 border-l-2 border-slate-100 pl-4">
                                                            {section.items.map(item => (
                                                                <li key={item.name}>
                                                                    <Link
                                                                        href={item.href}
                                                                        className="text-slate-600 block py-1 hover:text-[#00b5ad] transition-colors"
                                                                        onClick={() => setIsMobileMenuOpen(false)}
                                                                    >
                                                                        {item.name}
                                                                    </Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                                <button
                                    onClick={() => {
                                        setIsMobileMenuOpen(false)
                                        setIsModalOpen(true)
                                    }}
                                    className="bg-[#00134d] text-white font-bold w-full py-4 mt-4 rounded-full text-xs uppercase tracking-widest hover:bg-[#00b5ad] transition-colors"
                                >
                                    Get My Free Proposal
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            <ProposalModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    )
}
