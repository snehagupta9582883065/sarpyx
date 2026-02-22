"use client"

import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { Reveal } from "@/components/Animations/Reveal"
import { ArrowRight, Target, Lightbulb, Zap, BarChart3, Rocket } from "lucide-react"
import Link from "next/link"

const steps = [
    {
        icon: Target,
        title: "01. Product Discovery",
        description: "We validate your idea before writing code. Define your audience, problem, and MVP scope for web, app, ecommerce, or marketing projects.",
        bg: "bg-sarpyx-orange/10",
        color: "text-sarpyx-orange"
    },
    {
        icon: Lightbulb,
        title: "02. Rapid Prototyping",
        description: "High-fidelity prototypes for websites, apps, and ecommerce. Test UI/UX and user flows before full development—fast iteration, real feedback.",
        bg: "bg-sarpyx-orange/10",
        color: "text-sarpyx-orange"
    },
    {
        icon: Zap,
        title: "03. Agile Development",
        description: "Agile development with Next.js, React, React Native. Scalable web and app code, SEO-friendly architecture, and continuous deployment.",
        bg: "bg-sarpyx-orange/10",
        color: "text-sarpyx-orange"
    },
    {
        icon: Rocket,
        title: "04. Launch & Growth",
        description: "Launch strategy plus SEO, digital marketing, and growth. Data-driven user acquisition for your web or ecommerce product.",
        bg: "bg-sarpyx-orange/10",
        color: "text-sarpyx-orange"
    }
]

export default function OurApproachPage() {
    return (
        <main className="min-h-screen bg-gray-50 dark:bg-sarpyx-dark text-gray-900 dark:text-white transition-colors duration-300">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-28 pb-12 sm:pt-32 sm:pb-20 px-6">
                <div className="container max-w-[1400px] mx-auto text-center">
                    <Reveal width="100%">
                        <div className="flex items-center justify-center gap-3 mb-6">
                            <div className="h-px w-6 sm:w-8 bg-sarpyx-orange/50" />
                            <span className="text-sarpyx-orange text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em]">Startup Methodology</span>
                            <div className="h-px w-6 sm:w-8 bg-sarpyx-orange/50" />
                        </div>
                    </Reveal>

                    <Reveal width="100%" delay={0.1}>
                        <h1 className="text-4xl min-[480px]:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-serif text-gray-900 dark:text-white mb-6 sm:mb-8 leading-[1.2]">
                            From Idea to <br />
                            <span className="text-sarpyx-orange">Market Leader.</span>
                        </h1>
                    </Reveal>

                    <Reveal width="100%" delay={0.2}>
                        <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                            From web development to app development, ecommerce to SEO—we use agile sprints, rapid prototyping, and lean principles to ship products that drive growth.
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* Steps Grid */}
            <section className="py-16 sm:py-20 px-6 bg-white/50 dark:bg-white/5">
                <div className="container max-w-[1400px] mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-stretch">
                        {steps.map((step, i) => (
                            <Reveal key={i} delay={i * 0.1} className="h-full">
                                <div className="bg-white dark:bg-sarpyx-dark-card p-6 sm:p-8 md:p-12 rounded-3xl border border-gray-200 dark:border-white/5 shadow-sm hover:shadow-xl transition-all duration-300 group h-full flex flex-col">
                                    <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl shrink-0 ${step.bg} ${step.color} flex items-center justify-center mb-6 sm:mb-8 group-hover:scale-110 transition-transform`}>
                                        <step.icon className="w-7 h-7 sm:w-8 sm:h-8" />
                                    </div>
                                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold font-serif text-gray-900 dark:text-white mb-3 sm:mb-4 shrink-0">{step.title}</h3>
                                    <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed flex-1 min-h-0">
                                        {step.description}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Philosophy Section */}
            <section className="py-16 sm:py-20 md:py-24 px-6 border-y border-gray-200 dark:border-white/5">
                <div className="container max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 items-center">
                    <Reveal width="100%">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-gray-900 dark:text-white mb-6 leading-tight">
                            Build fast. <br />
                            <span className="text-sarpyx-orange">Learn faster.</span>
                        </h2>
                        <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed max-w-xl">
                            Startups die because they build things nobody wants. We focus on validating assumptions early. By combining rapid development with user-centric design, we ensure you're building the right product for the right market.
                        </p>
                        <ul className="space-y-4 mb-10">
                            {[
                                "Lean Startup Principles",
                                "Weekly Development Sprints",
                                "Direct Founder-to-Engineer Access",
                                "Scalable Architecture Day One"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 font-bold text-gray-900 dark:text-white text-sm sm:text-base">
                                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-sarpyx-orange/10 flex items-center justify-center text-sarpyx-orange">
                                        <ArrowRight size={12} />
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <Link href="/portfolio" className="bg-sarpyx-orange hover:bg-sarpyx-orange-dark text-white py-3.5 sm:py-4 px-8 sm:px-10 text-base sm:text-lg font-medium rounded-lg inline-flex transition-colors">
                            See What We Build
                        </Link>
                    </Reveal>

                    <Reveal width="100%" delay={0.2}>
                        {/* Abstract Visual Representation */}
                        <div className="relative aspect-square bg-sarpyx-dark rounded-3xl overflow-hidden p-6 sm:p-10 md:p-12 flex flex-col justify-between text-white shadow-2xl border border-white/5">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-sarpyx-orange rounded-full blur-[80px] -mr-20 -mt-20 opacity-60"></div>
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-slate-900 rounded-full blur-[80px] -ml-20 -mb-20"></div>

                            <div className="relative z-10">
                                <Rocket className="w-10 h-10 sm:w-12 sm:h-12 mb-4 sm:mb-6 opacity-80" />
                                <div className="text-4xl sm:text-5xl md:text-6xl font-black mb-1 sm:mb-2">10x</div>
                                <div className="text-sm sm:text-lg md:text-xl font-medium opacity-80 uppercase tracking-widest leading-snug">Faster Time-to-Market</div>
                            </div>

                            <div className="relative z-10 grid grid-cols-2 gap-3 sm:gap-4 mt-8 sm:mt-12 bg-white/10 p-4 sm:p-6 rounded-2xl backdrop-blur-sm border border-white/10">
                                <div>
                                    <div className="text-2xl sm:text-3xl font-black">2-4</div>
                                    <div className="text-[10px] sm:text-xs opacity-70 uppercase tracking-widest">Weeks to MVP</div>
                                </div>
                                <div>
                                    <div className="text-2xl sm:text-3xl font-black">100%</div>
                                    <div className="text-[10px] sm:text-xs opacity-70 uppercase tracking-widest">Code Ownership</div>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="py-16 sm:py-20 bg-white dark:bg-sarpyx-dark-card/50">
                <div className="container max-w-4xl mx-auto px-6 text-center">
                    <Reveal width="100%">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-gray-900 dark:text-white mb-6 sm:mb-8 leading-tight">
                            Got an idea? Let's validate it.
                        </h2>
                        <Link href="/contact" className="bg-sarpyx-orange hover:bg-sarpyx-orange-dark text-white py-3.5 sm:py-4 px-8 sm:px-12 text-base sm:text-lg font-medium rounded-lg inline-flex shadow-xl hover:-translate-y-0.5 transition-all">
                            Book a Strategy Session
                        </Link>
                    </Reveal>
                </div>
            </section>

            <Footer />
        </main>
    )
}
