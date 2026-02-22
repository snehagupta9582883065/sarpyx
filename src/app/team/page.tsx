"use client"

import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { motion } from "framer-motion"
import { Linkedin, Twitter, Mail, ChevronRight, Sparkles } from "lucide-react"
import Link from "next/link"
import { Reveal } from "@/components/Animations/Reveal"

// --- Data ---
const leaders = [
    {
        name: "Mr. Ankit Pachauri",
        role: "Founder & CEO",
        bio: "Ankit Pachauri leads execution across web development, app development, ecommerce, and digital marketing projects. He ensures quality delivery, client success, and rigorous standards in every engagement.",
        expertise: ["Operational Excellence", "Product Execution", "Client Success"],
        quote: "Excellence is a habit, not an act.",
        image: "/teams/ankit.jpeg",
        social: { linkedin: "#", twitter: "#", email: "mailto:ankit@sarpyx.com" }
    },
    {
        name: "Mr. Ishu Pachauri",
        role: "Co-Founder",
        bio: "Ishu Pachauri drives Sarpyx strategy for web development, SEO, and digital transformation. Combining technical expertise with market insights to deliver growth-focused solutions for clients worldwide.",
        expertise: ["Strategic Vision", "Global Scalability", "Tech Innovation"],
        quote: "Innovation is about empowering people.",
        image: "/teams/arpit.jpeg",
        social: { linkedin: "#", twitter: "#", email: "mailto:ishu@sarpyx.com" }
    },
]

function LeaderRow({ leader, index }: { leader: typeof leaders[0], index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group py-12 border-b border-gray-200 dark:border-white/5 hover:bg-white/5 dark:hover:bg-white/5 transition-colors duration-300"
        >
            <div className="container max-w-4xl mx-auto px-6 flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">

                {/* Visual - Fixed Dimension Portrait - ALWAYS CONSISTENT */}
                <div className="shrink-0">
                    <div className="w-40 h-56 md:w-48 md:h-64 rounded-2xl overflow-hidden bg-white dark:bg-sarpyx-dark-card shadow-sm ring-1 ring-gray-200 dark:ring-white/10 group-hover:ring-sarpyx-orange transition-all duration-300">
                        <img
                            src={leader.image}
                            alt={leader.name}
                            className="w-full h-full object-cover object-top"
                        />
                    </div>
                </div>

                {/* Content - Main Information */}
                <div className="flex-1 min-w-0 flex flex-col justify-center py-2 items-center md:items-start">
                    <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 mb-3 items-center md:items-start">
                        <h3 className="text-xl font-bold font-serif text-gray-900 dark:text-white group-hover:text-sarpyx-orange transition-colors">
                            {leader.name}
                        </h3>
                        <span className="text-sarpyx-orange font-medium text-xs tracking-widest uppercase bg-sarpyx-orange/10 px-2 py-1 rounded-md">
                            {leader.role}
                        </span>
                    </div>

                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm md:text-base max-w-3xl mb-4 group-hover:text-gray-500 transition-colors">
                        {leader.bio}
                    </p>

                    {/* Expertise Pills */}
                    <div className="flex flex-wrap gap-2 mt-auto justify-center md:justify-start">
                        {leader.expertise.map(skill => (
                            <span key={skill} className="text-[10px] uppercase font-bold tracking-wider text-gray-400 border border-gray-200 dark:border-white/10 rounded px-2 py-1 bg-white dark:bg-sarpyx-dark-card">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Action / Socials */}
                <div className="shrink-0 flex items-center gap-4 self-center md:self-center pt-2 md:pt-0">
                    <div className="flex gap-3">
                        {Object.entries(leader.social).map(([platform, link]) => (
                            <Link
                                key={platform}
                                href={link}
                                className="w-8 h-8 flex items-center justify-center rounded-full bg-white dark:bg-sarpyx-dark-card border border-gray-200 dark:border-white/10 text-gray-400 hover:border-sarpyx-orange hover:text-sarpyx-orange transition-all"
                            >
                                {platform === 'linkedin' && <Linkedin size={14} />}
                                {platform === 'twitter' && <Twitter size={14} />}
                                {platform === 'email' && <Mail size={14} />}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

export default function TeamPage() {
    return (
        <main className="bg-gray-50 dark:bg-sarpyx-dark min-h-screen flex flex-col text-gray-900 dark:text-white transition-colors duration-300">
            <Navbar />

            {/* --- Header --- */}
            <section className="pt-28 pb-16 sm:pt-32 sm:pb-24 px-6 relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-sarpyx-orange/10 rounded-[100%] blur-[120px] -z-10" />

                <div className="container max-w-[1400px] mx-auto text-center">
                    <Reveal width="100%">
                        <div className="flex items-center justify-center gap-3 mb-8 sm:mb-10">
                            <div className="h-px w-6 sm:w-8 bg-sarpyx-orange/50" />
                            <span className="text-sarpyx-orange text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em]">People Behind the Strategy</span>
                            <div className="h-px w-6 sm:w-8 bg-sarpyx-orange/50" />
                        </div>
                    </Reveal>

                    <Reveal width="100%" delay={0.1}>
                        <h1 className="text-4xl min-[480px]:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-serif text-gray-900 dark:text-white mb-6 sm:mb-8 leading-[1.2] max-w-5xl mx-auto">
                            Our Leadership
                        </h1>
                    </Reveal>

                    <Reveal width="100%" delay={0.2}>
                        <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                            The experts behind our web development, app development, SEO, and digital marketing services—building digital excellence since day one.
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* --- List View --- */}
            <section className="flex-1">
                {leaders.map((leader, i) => (
                    <LeaderRow key={i} leader={leader} index={i} />
                ))}
            </section>

            {/* --- Premium Footer CTA --- */}
            <section className="py-24 px-6 relative overflow-hidden bg-white dark:bg-sarpyx-dark-card/50">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-sarpyx-orange/5 rounded-full blur-[100px] pointer-events-none -z-10" />

                <div className="container max-w-4xl mx-auto text-center relative z-10">
                    <Reveal width="100%">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sarpyx-orange/5 border border-sarpyx-orange/20 text-sarpyx-orange text-xs font-bold uppercase tracking-widest mb-8 cursor-default">
                            <Sparkles size={14} className="fill-sarpyx-orange" />
                            We are hiring
                        </div>
                    </Reveal>

                    <Reveal width="100%" delay={0.1}>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-gray-900 dark:text-white mb-6 sm:mb-8 leading-tight">
                            Ready to make an <br />
                            <span className="text-sarpyx-orange">Impact?</span>
                        </h2>
                    </Reveal>

                    <Reveal width="100%" delay={0.2}>
                        <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed">
                            Join a team of visionaries, creators, and problem solvers. We are always looking for exceptional talent to help us build the future.
                        </p>
                    </Reveal>

                    <Reveal width="100%" delay={0.3}>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="/careers" className="w-full sm:w-auto px-8 py-4 bg-sarpyx-orange text-white font-bold rounded-lg hover:bg-sarpyx-orange-dark transition-all shadow-lg hover:shadow-sarpyx-orange/20 hover:-translate-y-1 flex items-center justify-center gap-2">
                                Explore Careers <ChevronRight size={18} />
                            </Link>
                            <Link href="/contact" className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-sarpyx-dark-card text-gray-900 dark:text-white font-bold rounded-lg border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/5 transition-all hover:-translate-y-1 flex items-center justify-center">
                                Contact Us
                            </Link>
                        </div>
                    </Reveal>
                </div>
            </section>

            <Footer />
        </main >
    )
}
