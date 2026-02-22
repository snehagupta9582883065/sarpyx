"use client"

import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { Reveal } from "@/components/Animations/Reveal"
import { ArrowRight, Code2, Megaphone, PenTool, Globe, Smartphone, Box, Shield, Zap, Search, Share2, Mail, Layout, Layers, Image, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

// --- Data ---
const services = [
    {
        id: "01",
        title: "Development",
        subtitle: "Engineering Excellence",
        description: "Custom web development, mobile app development, ecommerce, Shopify, and website maintenance. Scalable solutions built with Next.js, React, and modern tech stacks.",
        color: "bg-sarpyx-orange",
        lightColor: "bg-sarpyx-orange/10 dark:bg-sarpyx-orange/20",
        textColor: "text-sarpyx-orange",
        items: [
            { name: "Web Development", href: "/development/web-development", icon: Globe },
            { name: "App Development", href: "/development/app-development", icon: Smartphone },
            { name: "Ecommerce", href: "/development/ecommerce", icon: Box },
            { name: "Shopify", href: "/development/shopify", icon: Layout },
            { name: "Maintenance", href: "/development/maintenance", icon: Shield },
        ]
    },
    {
        id: "02",
        title: "Marketing",
        subtitle: "Growth & Acquisition",
        description: "SEO services, PPC management, digital marketing, social media, and email marketing. Data-driven strategies to grow visibility, traffic, and revenue.",
        color: "bg-sarpyx-orange",
        lightColor: "bg-sarpyx-orange/10 dark:bg-sarpyx-orange/20",
        textColor: "text-sarpyx-orange",
        items: [
            { name: "Digital Marketing", href: "/marketing/digital-marketing", icon: Megaphone },
            { name: "SEO Services", href: "/marketing/seo", icon: Search },
            { name: "PPC Management", href: "/marketing/ppc", icon: Zap },
            { name: "Social Media", href: "/marketing/social-media", icon: Share2 },
            { name: "Email Marketing", href: "/marketing/email-marketing", icon: Mail },
        ]
    },
    {
        id: "03",
        title: "Design",
        subtitle: "Visual Identity",
        description: "Logo design, UI/UX design, brand identity, graphic design, and brochure design. Visual identities that communicate your brand and build trust.",
        color: "bg-sarpyx-orange",
        lightColor: "bg-sarpyx-orange/10 dark:bg-sarpyx-orange/20",
        textColor: "text-sarpyx-orange",
        items: [
            { name: "Graphic Design", href: "/design/graphic-design", icon: Image },
            { name: "Logo Design", href: "/design/logo-design", icon: PenTool },
            { name: "UI/UX Design", href: "/design/ui-ux", icon: Layout },
            { name: "Branding", href: "/design/branding", icon: Layers },
            { name: "Brochure", href: "/design/brochure", icon: Image },
        ]
    }
]

// --- Visual Components (Iconscapes) ---

function DevVisual() {
    return (
        <div className="relative w-full h-[400px] md:h-full min-h-[400px] bg-gradient-to-br from-gray-50 to-white dark:from-sarpyx-dark-card dark:to-sarpyx-dark rounded-2xl overflow-hidden border border-gray-200 dark:border-white/5 shadow-inner">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.2]" />

            {/* Floating Elements */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-1/4 bg-white dark:bg-sarpyx-dark-card p-6 rounded-2xl shadow-xl border border-gray-200 dark:border-white/5 z-10"
            >
                <Code2 size={48} className="text-sarpyx-orange" />
            </motion.div>

            <motion.div
                animate={{ y: [0, 30, 0], x: [0, 10, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-1/3 right-1/4 bg-sarpyx-orange p-8 rounded-full shadow-xl shadow-sarpyx-orange/30 z-20"
            >
                <Zap size={40} className="text-white" />
            </motion.div>

            {/* Glass Card */}
            <div className="absolute bottom-12 left-12 right-12 bg-white/80 dark:bg-sarpyx-dark-card/80 backdrop-blur-md p-6 rounded-xl border border-gray-200/50 dark:border-white/10 shadow-lg">
                <div className="flex items-center gap-4">
                    <div className="h-2 w-2 rounded-full bg-sarpyx-orange animate-pulse" />
                    <div className="h-2 w-24 bg-gray-200 dark:bg-white/20 rounded-full" />
                </div>
                <div className="mt-4 space-y-2">
                    <div className="h-2 w-full bg-gray-100 dark:bg-white/10 rounded-full" />
                    <div className="h-2 w-3/4 bg-gray-100 dark:bg-white/10 rounded-full" />
                </div>
            </div>
        </div>
    )
}

function MarketingVisual() {
    return (
        <div className="relative w-full h-[400px] md:h-full min-h-[400px] bg-gradient-to-br from-gray-50 to-white dark:from-sarpyx-dark-card dark:to-sarpyx-dark rounded-2xl overflow-hidden border border-gray-200 dark:border-white/5 shadow-inner">
            <div className="absolute top-0 right-0 w-64 h-64 bg-sarpyx-orange/10 rounded-full blur-3xl -mr-16 -mt-16" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-gray-50/50 dark:bg-white/5 rounded-full blur-3xl -ml-20 -mb-20" />

            <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-sarpyx-dark-card p-8 rounded-3xl shadow-xl border border-sarpyx-orange/20 z-10"
            >
                <Megaphone size={64} className="text-sarpyx-orange" />
            </motion.div>

            {/* Orbiting Elements */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 w-[280px] h-[280px] -translate-x-1/2 -translate-y-1/2 border border-dashed border-sarpyx-orange/30 rounded-full"
            >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-sarpyx-dark-card p-3 rounded-full shadow-lg text-sarpyx-orange">
                    <Share2 size={24} />
                </div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white dark:bg-sarpyx-dark-card p-3 rounded-full shadow-lg text-sarpyx-orange">
                    <Search size={24} />
                </div>
            </motion.div>
        </div>
    )
}

function DesignVisual() {
    return (
        <div className="relative w-full h-[400px] md:h-full min-h-[400px] bg-gradient-to-br from-gray-50 to-white dark:from-sarpyx-dark-card dark:to-sarpyx-dark rounded-2xl overflow-hidden border border-gray-200 dark:border-white/5 shadow-inner">
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.4]" />
            <div className="absolute inset-12 border-2 border-gray-200 dark:border-white/10 rounded-xl" />
            <div className="absolute top-12 left-12 w-16 h-16 border-t-2 border-l-2 border-sarpyx-orange/20 rounded-tl-xl" />
            <div className="absolute bottom-12 right-12 w-16 h-16 border-b-2 border-r-2 border-sarpyx-orange/20 rounded-br-xl" />

            <motion.div
                animate={{ rotate: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/3 right-1/4 z-10"
            >
                <div className="bg-white dark:bg-sarpyx-dark-card p-6 rounded-2xl shadow-xl border border-gray-200 dark:border-white/5 rotate-12">
                    <PenTool size={40} className="text-sarpyx-orange" />
                </div>
            </motion.div>

            <motion.div
                animate={{ rotate: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-1/3 left-1/4 z-10"
            >
                <div className="bg-sarpyx-orange p-6 rounded-2xl shadow-xl rotate-[-12deg]">
                    <Layers size={40} className="text-white" />
                </div>
            </motion.div>
        </div>
    )
}

// --- Main Page Component ---
export default function ServicesPageV4() {
    return (
        <main className="min-h-screen bg-gray-50 dark:bg-sarpyx-dark text-gray-900 dark:text-white transition-colors duration-300">
            <Navbar />

            {/* --- Hero Section --- */}
            <section className="pt-28 pb-16 sm:pt-32 sm:pb-24 px-6 relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-sarpyx-orange/5 dark:bg-sarpyx-orange/10 rounded-[100%] blur-[120px] -z-10" />

                <div className="container max-w-[1400px] mx-auto text-center">
                    <Reveal width="100%">
                        <div className="flex items-center justify-center gap-3 mb-8 sm:mb-10">
                            <div className="h-px w-6 sm:w-8 bg-sarpyx-orange/50" />
                            <span className="text-sarpyx-orange text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em]">World Class Expertise</span>
                            <div className="h-px w-6 sm:w-8 bg-sarpyx-orange/50" />
                        </div>
                    </Reveal>

                    <Reveal width="100%" delay={0.1}>
                        <h1 className="text-4xl min-[480px]:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-serif text-gray-900 dark:text-white mb-6 sm:mb-8 leading-[1.2]">
                            Transforming Ideas Into <br />
                            <span className="text-sarpyx-orange">Digital Reality</span>
                        </h1>
                    </Reveal>

                    <Reveal width="100%" delay={0.2}>
                        <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                            Custom web development, mobile app development, ecommerce & Shopify, SEO, PPC, social media marketing, logo design, UI/UX, and brand identity. Full-service digital agency for business growth.
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* --- Staggered Services Sections --- */}
            <div className="pb-32 space-y-32">
                {services.map((category, index) => (
                    <section key={category.title} className="px-6 relative group" id={category.id === "01" ? "development" : category.id === "02" ? "marketing" : "design"}>
                        <div className="container max-w-[1400px] mx-auto">
                            <div className={`flex flex-col lg:flex-row gap-12 lg:gap-24 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>

                                {/* Visual Side (Iconscape) */}
                                <div className="w-full lg:w-1/2">
                                    <Reveal width="100%" delay={0.2}>
                                        {category.id === "01" && <DevVisual />}
                                        {category.id === "02" && <MarketingVisual />}
                                        {category.id === "03" && <DesignVisual />}
                                    </Reveal>
                                </div>

                                {/* Content Side */}
                                <div className="w-full lg:w-1/2">
                                    <Reveal width="100%">
                                        <div className="flex items-center gap-4 mb-6">
                                            <span className={`text-5xl font-black ${category.lightColor} ${category.textColor} px-6 py-3 rounded-3xl border border-gray-200 dark:border-white/10`}>
                                                {category.id}
                                            </span>
                                            <div className="h-px bg-gray-200 dark:bg-white/10 flex-grow" />
                                        </div>

                                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-gray-900 dark:text-white mb-4">
                                            {category.title}
                                        </h2>
                                        <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-8 sm:mb-10">
                                            {category.description}
                                        </p>

                                        {/* Service List */}
                                        <div className="space-y-3">
                                            {category.items.map((item, i) => (
                                                <Link key={item.name} href={item.href} className="group/item block">
                                                    <div className="flex items-center justify-between p-5 rounded-2xl hover:bg-gray-50 dark:hover:bg-sarpyx-dark-card transition-all duration-300 border border-transparent hover:border-gray-200 dark:hover:border-white/10 shadow-sm hover:shadow-md">
                                                        <div className="flex items-center gap-5">
                                                            <div className={`w-12 h-12 rounded-xl ${category.lightColor} flex items-center justify-center ${category.textColor} group-hover/item:bg-sarpyx-orange group-hover/item:text-white transition-all duration-500`}>
                                                                <item.icon size={22} />
                                                            </div>
                                                            <span className="text-lg font-bold text-gray-900 dark:text-white group-hover/item:text-sarpyx-orange transition-colors">
                                                                {item.name}
                                                            </span>
                                                        </div>
                                                        <div className="w-10 h-10 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-400 dark:text-gray-500 group-hover/item:border-sarpyx-orange group-hover/item:bg-sarpyx-orange group-hover/item:text-white transition-all duration-500">
                                                            <ArrowUpRight size={16} />
                                                        </div>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    </Reveal>
                                </div>
                            </div>
                        </div>
                    </section>
                ))}
            </div>

            {/* --- CTA --- */}
            <section className="py-24 bg-sarpyx-orange relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.05]" />
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-white/5 rounded-full blur-3xl" />

                <div className="container max-w-4xl mx-auto px-6 text-center relative z-10">
                    <Reveal width="100%">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-white mb-6 sm:mb-8">
                            Your Vision. Our Code.
                        </h2>
                        <p className="text-white/90 text-base sm:text-lg md:text-xl mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed">
                            Get a free proposal for web development, app development, ecommerce, SEO, or design. Schedule a consultation today.
                        </p>
                        <Link href="/contact" className="bg-white text-sarpyx-orange hover:bg-gray-50 py-4 sm:py-5 px-10 sm:px-12 text-xs sm:text-sm font-black shadow-xl inline-flex items-center gap-4 uppercase tracking-[0.2em] rounded-lg group transition-colors">
                            Schedule a Consultation <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform duration-300" />
                        </Link>
                    </Reveal>
                </div>
            </section>

            <Footer />
        </main>
    )
}
