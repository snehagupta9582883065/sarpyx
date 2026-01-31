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
        description: "We validate your idea before writing a single line of code. We identify your core audience, define the problem, and map out the MVP features.",
        bg: "bg-slate-50",
        color: "text-[#00134d]"
    },
    {
        icon: Lightbulb,
        title: "02. Rapid Prototyping",
        description: "See your vision come to life in days, not months. We build high-fidelity interactive prototypes to test user flows and gather early feedback.",
        bg: "bg-slate-50",
        color: "text-[#00b5ad]"
    },
    {
        icon: Zap,
        title: "03. Agile Development",
        description: "We build fast and iterate often. Utilizing modern tech stacks (Next.js, React Native), we ship scalable code that's ready for high growth.",
        bg: "bg-slate-50",
        color: "text-[#00134d]"
    },
    {
        icon: Rocket,
        title: "04. Launch & Growth",
        description: "Go live with confidence. We handle the launch strategy and immediately transition into data-driven growth hacking to acquire users.",
        bg: "bg-slate-50",
        color: "text-[#00b5ad]"
    }
]

export default function OurApproachPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-6">
                <div className="container max-w-[1400px] mx-auto text-center">
                    <Reveal width="100%">
                        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-50 border border-slate-100 text-[#00134d] text-[11px] font-extrabold uppercase tracking-widest mb-6">
                            Startup Methodology
                        </div>
                    </Reveal>

                    <Reveal width="100%" delay={0.1}>
                        <h1 className="heading-xl mb-8">
                            From Idea to  <br />
                            <span className="text-[#00b5ad]">
                                Market Leader.
                            </span>
                        </h1>
                    </Reveal>

                    <Reveal width="100%" delay={0.2}>
                        <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-bold">
                            We don't just build software; we build businesses. Our agile process is designed for speed, flexibility, and finding product-market fit fast.
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* Steps Grid */}
            <section className="py-20 px-6 bg-slate-50/50">
                <div className="container max-w-[1400px] mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                        {steps.map((step, i) => (
                            <Reveal key={i} delay={i * 0.1}>
                                <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group h-full">
                                    <div className={`w-16 h-16 rounded-2xl ${step.bg} ${step.color} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                                        <step.icon size={32} />
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-black text-slate-950 mb-4 uppercase tracking-tighter">{step.title}</h3>
                                    <p className="text-lg text-slate-500 leading-relaxed font-bold">
                                        {step.description}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Philosophy Section */}
            <section className="py-24 px-6 border-y border-slate-100">
                <div className="container max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <Reveal width="100%">
                        <h2 className="heading-lg mb-6">
                            Build fast. <br />
                            <span className="text-[#00b5ad]">Learn faster.</span>
                        </h2>
                        <p className="text-lg text-slate-500 mb-8 leading-relaxed font-bold">
                            Startups die because they build things nobody wants. We focus on validating assumptions early. By combining rapid development with user-centric design, we ensure you're building the right product for the right market.
                        </p>
                        <ul className="space-y-4 mb-10">
                            {[
                                "Lean Startup Principles",
                                "Weekly Development Sprints",
                                "Direct Founder-to-Engineer Access",
                                "Scalable Architecture Day One"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 font-black text-slate-950 uppercase tracking-tight">
                                    <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[#00b5ad]">
                                        <ArrowRight size={12} />
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <Link href="/portfolio" className="btn-sarpyx btn-action py-4 px-8 inline-flex">
                            See What We Build
                        </Link>
                    </Reveal>

                    <Reveal width="100%" delay={0.2}>
                        {/* Abstract Visual Representation */}
                        <div className="relative aspect-square bg-[#00134d] rounded-3xl overflow-hidden p-12 flex flex-col justify-between text-white shadow-2xl">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00b5ad] rounded-full blur-[80px] -mr-20 -mt-20"></div>
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-slate-900 rounded-full blur-[80px] -ml-20 -mb-20"></div>

                            <div className="relative z-10">
                                <Rocket size={48} className="mb-6 opacity-80" />
                                <div className="text-6xl font-black mb-2">10x</div>
                                <div className="text-xl font-medium opacity-80 uppercase tracking-widest">Faster Time-to-Market</div>
                            </div>

                            <div className="relative z-10 grid grid-cols-2 gap-4 mt-12 bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
                                <div>
                                    <div className="text-3xl font-black">2-4</div>
                                    <div className="text-xs opacity-70 uppercase tracking-widest">Weeks to MVP</div>
                                </div>
                                <div>
                                    <div className="text-3xl font-black">100%</div>
                                    <div className="text-xs opacity-70 uppercase tracking-widest">Code Ownership</div>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="py-20 bg-slate-50">
                <div className="container max-w-4xl mx-auto px-6 text-center">
                    <Reveal width="100%">
                        <h2 className="heading-lg mb-8">
                            Got an idea? Let's validate it.
                        </h2>
                        <Link href="/contact" className="btn-sarpyx btn-action py-5 px-12 text-xl inline-flex shadow-xl hover:-translate-y-1 transition-transform">
                            Book a Strategy Session
                        </Link>
                    </Reveal>
                </div>
            </section>

            <Footer />
        </main>
    )
}
