"use client"

import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { Reveal } from "@/components/Animations/Reveal"
import { ArrowRight, Trophy, Target, Heart, Users } from "lucide-react"
import Link from "next/link"

const stats = [
    { label: "Revenue Generated", value: "$3B+" },
    { label: "Projects Delivered", value: "1,500+" },
    { label: "Team Members", value: "500+" },
    { label: "Awards Won", value: "150+" },
]

const values = [
    {
        icon: Target,
        title: "Results First",
        desc: "We prioritize tangible business outcomes over vanity metrics. If it doesn't drive revenue, we don't do it."
    },
    {
        icon: Trophy,
        title: "Excellence",
        desc: "Good isn't enough. We strive for world-class execution in every line of code and every pixel designed."
    },
    {
        icon: Users,
        title: "Collaboration",
        desc: "We consider ourselves an extension of your team. Transparent, communicative, and aligned with your goals."
    }
]

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-gray-50 dark:bg-sarpyx-dark text-gray-900 dark:text-white transition-colors duration-300 overflow-x-hidden">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-28 pb-12 sm:pt-32 sm:pb-20 px-6">
                <div className="container max-w-[1400px] mx-auto text-center">
                    <Reveal width="100%">
                        <div className="flex items-center justify-center gap-3 mb-6">
                            <div className="h-px w-6 sm:w-8 bg-sarpyx-orange/50" />
                            <span className="text-sarpyx-orange text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em]">About Sarpyx</span>
                            <div className="h-px w-6 sm:w-8 bg-sarpyx-orange/50" />
                        </div>
                    </Reveal>

                    <Reveal width="100%" delay={0.1}>
                        <h1 className="text-4xl min-[480px]:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-serif text-gray-900 dark:text-white mb-6 sm:mb-8 leading-[1.2]">
                            We Engineer <br />
                            <span className="text-sarpyx-orange">Digital Success</span>
                        </h1>
                    </Reveal>

                    <Reveal width="100%" delay={0.2}>
                        <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                            Sarpyx is a full-service digital agency delivering web development, mobile app development, ecommerce & Shopify solutions, SEO, PPC, digital marketing, and brand design for ambitious businesses worldwide.
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* Image Grid */}
            <section className="py-8 sm:py-12 px-6">
                <div className="container max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
                    <div className="md:col-span-8 aspect-[4/3] sm:aspect-auto md:h-[600px] lg:h-[700px] rounded-2xl sm:rounded-[2.5rem] overflow-hidden relative group">
                        <img
                            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
                            alt="Sarpyx digital agency team collaborating on web development and design projects"
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                        />
                        <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 text-white">
                            <h3 className="text-xl sm:text-2xl font-bold font-serif">Our Headquarters</h3>
                            <p className="text-sm sm:text-base opacity-80">New York City, NY</p>
                        </div>
                    </div>
                    <div className="hidden md:flex flex-col gap-6 md:col-span-4">
                        <div className="flex-1 rounded-[2.5rem] overflow-hidden relative group">
                            <img
                                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop"
                                alt="Sarpyx team strategy session for digital marketing and SEO campaigns"
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                            />
                        </div>
                        <div className="flex-1 rounded-[2.5rem] overflow-hidden relative group">
                            <img
                                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2032&auto=format&fit=crop"
                                alt="Sarpyx design team reviewing UI/UX and brand identity projects"
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 sm:py-20 bg-sarpyx-orange text-white overflow-hidden">
                <div className="container max-w-[1400px] mx-auto px-6">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 text-center">
                        {stats.map((stat, i) => (
                            <Reveal key={i} delay={i * 0.1}>
                                <div className="p-4 sm:p-6">
                                    <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-2 sm:mb-4">{stat.value}</div>
                                    <div className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-white/90 leading-tight">{stat.label}</div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-16 sm:py-24 md:py-32 px-6">
                <div className="container max-w-[1400px] mx-auto">
                    <div className="text-center mb-12 sm:mb-16 md:mb-20">
                        <Reveal width="100%">
                            <span className="text-sarpyx-orange text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-3 sm:mb-4 block">Our Values</span>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-gray-900 dark:text-white">What Drives Us</h2>
                        </Reveal>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-12">
                        {values.map((item, i) => (
                            <Reveal key={i} delay={i * 0.1}>
                                <div className="text-center p-8 sm:p-10 md:p-12 rounded-[30px] sm:rounded-[40px] bg-white dark:bg-sarpyx-dark-card border border-gray-200 dark:border-white/5 hover:shadow-2xl hover:shadow-sarpyx-orange/10 transition-all duration-700 group h-full flex flex-col items-center">
                                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl sm:rounded-3xl bg-gray-50 dark:bg-white/5 flex items-center justify-center text-sarpyx-orange shadow-sm mb-6 sm:mb-8 group-hover:bg-sarpyx-orange group-hover:text-white transition-all duration-500 shrink-0">
                                        <item.icon className="w-8 h-8 sm:w-9 sm:h-9" />
                                    </div>
                                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">{item.title}</h3>
                                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm sm:text-base">{item.desc}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 sm:py-24 md:py-32 px-6 border-t border-gray-200 dark:border-white/5">
                <div className="container max-w-4xl mx-auto text-center">
                    <Reveal width="100%">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-gray-900 dark:text-white mb-6 sm:mb-8 leading-tight">Want to join the team?</h2>
                        <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 sm:mb-12 leading-relaxed max-w-2xl mx-auto">Join our team of web developers, designers, and digital marketers building the future of online business.</p>
                        <Link href="/careers" className="bg-sarpyx-orange hover:bg-sarpyx-orange-dark text-white py-3.5 sm:py-4 px-8 sm:px-10 text-sm sm:text-base font-bold inline-flex uppercase tracking-[0.1em] sm:tracking-[0.2em] rounded-lg transition-all hover:-translate-y-0.5 shadow-lg">
                            View Open Positions
                        </Link>
                    </Reveal>
                </div>
            </section>

            <Footer />
        </main>
    )
}
