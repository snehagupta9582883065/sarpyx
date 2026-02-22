"use client"

import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { Reveal } from "@/components/Animations/Reveal"
import { ArrowRight, CheckCircle2, ChevronRight, Zap } from "lucide-react"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export interface ServiceFeature {
    title: string
    description: string
    icon?: React.ElementType
}

export interface ServiceProcessStep {
    title: string
    description: string
}

export interface ServiceLayoutProps {
    title: string
    subtitle: string
    description: string
    heroImage?: string
    features: ServiceFeature[]
    process: ServiceProcessStep[]
    benefits: string[]
    ctaText?: string
}

function FeatureCard({ feature, index }: { feature: ServiceFeature, index: number }) {
    return (
        <div className="group relative h-full flex flex-col p-8 rounded-2xl bg-white dark:bg-sarpyx-dark-card border border-gray-200 dark:border-white/10 shadow-sm hover:shadow-xl dark:shadow-none dark:hover:border-sarpyx-orange/30 dark:hover:shadow-sarpyx-orange/5 transition-all duration-500 overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-sarpyx-orange/5 dark:bg-sarpyx-orange/10 rounded-bl-[100px] -mr-8 -mt-8 transition-transform duration-500 group-hover:scale-150" />

            <div className="relative z-10 flex flex-col flex-1 min-h-0">
                <div className="w-14 h-14 rounded-2xl bg-sarpyx-orange flex items-center justify-center text-white mb-6 shadow-lg shadow-sarpyx-orange/20 dark:shadow-sarpyx-orange/10 group-hover:scale-110 transition-transform duration-500 shrink-0">
                    {feature.icon ? <feature.icon size={26} /> : <Zap size={26} />}
                </div>

                <h3 className="text-xl font-bold font-serif text-gray-900 dark:text-white mb-3 group-hover:text-sarpyx-orange transition-colors shrink-0">
                    {feature.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-medium flex-1 min-h-0">
                    {feature.description}
                </p>
            </div>
        </div>
    )
}

export function ServiceLayout({
    title,
    subtitle,
    description,
    features,
    process,
    benefits,
    ctaText = "Start Your Project"
}: ServiceLayoutProps) {
    const targetRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start end", "end start"]
    })

    const y = useTransform(scrollYProgress, [0, 1], [100, -100])

    return (
        <main className="min-h-screen bg-gray-50 dark:bg-sarpyx-dark text-gray-900 dark:text-white transition-colors duration-300">
            <Navbar />

            {/* --- Hero Section --- */}
            <section className="pt-28 pb-16 sm:pt-32 sm:pb-24 px-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-sarpyx-orange/5 dark:bg-sarpyx-orange/10 rounded-full blur-[120px] -z-10 opacity-60" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#1A2F5C]/5 dark:bg-[#1A2F5C]/10 rounded-full blur-[100px] -z-10 opacity-40" />

                <div className="container max-w-[1400px] mx-auto text-center">
                    <Reveal width="100%">
                        <div className="flex items-center justify-center gap-3 mb-6 sm:mb-8">
                            <div className="h-px w-6 sm:w-8 bg-sarpyx-orange/50" />
                            <span className="text-sarpyx-orange text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em]">{subtitle}</span>
                            <div className="h-px w-6 sm:w-8 bg-sarpyx-orange/50" />
                        </div>
                    </Reveal>

                    <Reveal width="100%" delay={0.1}>
                        <h1 className="text-4xl min-[480px]:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-serif text-gray-900 dark:text-white mb-6 sm:mb-8 leading-[1.2] max-w-5xl mx-auto">
                            {title}
                        </h1>
                    </Reveal>

                    <Reveal width="100%" delay={0.2}>
                        <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed mb-8 sm:mb-12">
                            {description}
                        </p>
                    </Reveal>

                    <Reveal width="100%" delay={0.3}>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="/contact" className="bg-sarpyx-orange hover:bg-sarpyx-orange-dark text-white py-3.5 sm:py-4 px-8 sm:px-10 text-base sm:text-lg font-medium rounded-lg w-full sm:w-auto transition-colors">
                                Get a Quote
                            </Link>
                            <Link href="/portfolio" className="py-3.5 sm:py-4 px-8 sm:px-10 text-base sm:text-lg font-bold text-sarpyx-orange hover:bg-sarpyx-orange/10 dark:hover:bg-sarpyx-orange/20 rounded-lg transition-colors w-full sm:w-auto flex items-center justify-center gap-2">
                                View Our Work <ChevronRight size={18} />
                            </Link>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* --- Key Features Grid --- */}
            <section className="py-16 sm:py-20 md:py-24 px-6 bg-white/50 dark:bg-sarpyx-dark-card/30 border-y border-gray-200 dark:border-white/5">
                <div className="container max-w-[1400px] mx-auto">
                    <div className="text-center mb-12 sm:mb-16 md:mb-20">
                        <Reveal width="100%">
                            <span className="text-sarpyx-orange text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-3 sm:mb-4 block">Why Choose Us</span>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-gray-900 dark:text-white">Engineered for Growth</h2>
                        </Reveal>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
                        {features.map((feature, i) => (
                            <Reveal key={i} delay={i * 0.1} className="h-full">
                                <FeatureCard feature={feature} index={i} />
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- Process Section --- */}
            <section className="py-16 sm:py-20 md:py-24 lg:py-32 px-6 overflow-hidden" ref={targetRef}>
                <div className="container max-w-[1400px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-20 items-center">
                        {/* Left: Process Timeline */}
                        <div>
                            <Reveal width="100%">
                                <span className="text-sarpyx-orange text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-3 sm:mb-4 block">Our Process</span>
                                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-gray-900 dark:text-white mb-8 sm:mb-12">How We Deliver Results</h2>
                            </Reveal>

                            <div className="space-y-8 sm:space-y-10 md:space-y-12 relative border-l-2 border-gray-200 dark:border-white/10 pl-6 sm:pl-10 ml-3 sm:ml-4">
                                {process.map((step, i) => (
                                    <Reveal key={i} delay={i * 0.1} width="100%">
                                        <div className="relative">
                                            <span className="absolute -left-[25px] sm:-left-[49px] top-1.5 w-4 sm:h-6 sm:w-6 h-4 rounded-full bg-gray-50 dark:bg-sarpyx-dark-card border-[3px] sm:border-4 border-sarpyx-orange" />
                                            <h3 className="text-lg sm:text-xl font-bold font-serif text-gray-900 dark:text-white mb-2 sm:mb-3">{step.title}</h3>
                                            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 font-medium leading-relaxed">{step.description}</p>
                                        </div>
                                    </Reveal>
                                ))}
                            </div>
                        </div>

                        {/* Right: Benefits Card */}
                        <div className="relative mt-8 lg:mt-0">
                            <motion.div style={{ y }} className="relative z-10">
                                <Reveal delay={0.2}>
                                    <div className="bg-sarpyx-orange text-white p-8 sm:p-10 md:p-12 lg:p-14 rounded-3xl shadow-2xl relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-[80px]" />

                                        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold font-serif mb-6 sm:mb-8">What You Get</h3>
                                        <ul className="space-y-4 sm:space-y-6">
                                            {benefits.map((benefit, i) => (
                                                <li key={i} className="flex items-start gap-3 sm:gap-4">
                                                    <div className="mt-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white/90 flex items-center justify-center shrink-0">
                                                        <CheckCircle2 size={12} className="text-sarpyx-orange" />
                                                    </div>
                                                    <span className="text-base sm:text-lg md:text-xl font-bold leading-tight text-white/95">{benefit}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="mt-8 sm:mt-10 md:mt-12 pt-8 sm:pt-10 border-t border-white/20">
                                            <Link href="/contact" className="inline-flex items-center gap-2 text-white font-bold hover:translate-x-2 transition-transform text-sm sm:text-base">
                                                {ctaText} <ArrowRight size={18} />
                                            </Link>
                                        </div>
                                    </div>
                                </Reveal>
                            </motion.div>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-sarpyx-orange/10 dark:bg-sarpyx-orange/5 rounded-full blur-3xl -z-10" />
                        </div>
                    </div>
                </div>
            </section>

            {/* --- Final CTA --- */}
            <section className="py-16 sm:py-20 md:py-24 bg-sarpyx-orange relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.05]" />
                <div className="container max-w-4xl mx-auto px-6 text-center relative z-10">
                    <Reveal width="100%">
                        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-serif mb-4 sm:mb-6 leading-tight">
                            Ready to Scale?
                        </h2>
                        <p className="text-white/90 text-base sm:text-lg md:text-xl leading-relaxed mb-8 sm:mb-10 max-w-2xl mx-auto">
                            Let&apos;s discuss how our {title} services can grow your business.
                        </p>
                        <Link href="/contact" className="bg-white text-sarpyx-orange hover:bg-gray-50 py-3.5 sm:py-4 px-8 sm:px-12 text-base sm:text-lg font-medium shadow-xl rounded-lg inline-flex items-center gap-2 transition-colors">
                            Get Your Free Proposal <ArrowRight size={20} />
                        </Link>
                    </Reveal>
                </div>
            </section>

            <Footer />
        </main>
    )
}
