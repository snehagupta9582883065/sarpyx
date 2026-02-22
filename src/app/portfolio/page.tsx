"use client"

import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { Reveal } from "@/components/Animations/Reveal"
import { ArrowRight, ExternalLink, Code2, Smartphone, Megaphone, Palette, Mail, Search } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

// Portfolio Data Structured for Startups
const portfolioCategories = [
    {
        id: "web-dev",
        title: "Web Development",
        description: "Custom web development: responsive websites, web apps, and scalable platforms built with Next.js, React, and modern tech stacks.",
        icon: Code2,
        projects: [
            {
                title: "SaaS Dashboard MVP",
                subtitle: "Analytics Platform",
                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
                tags: ["Next.js", "Tailwind", "Rapid Prototype"],
                link: "#"
            },
            {
                title: "DTC Brand Launch",
                subtitle: "E-Commerce Experience",
                image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop",
                tags: ["Shopify", "Conversion Optimization", "Launch"],
                link: "#"
            }
        ]
    },
    {
        id: "app-dev",
        title: "App Development",
        description: "Mobile app development: cross-platform apps with React Native and Flutter for iOS and Android.",
        icon: Smartphone,
        projects: [
            {
                title: "Fitness Tracker V1",
                subtitle: "Health & Wellness",
                image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop",
                tags: ["Flutter", "Cross-Platform", "MVP"],
                link: "#"
            },
            {
                title: "On-Demand Delivery",
                subtitle: "Logistics Prototype",
                image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop",
                tags: ["React Native", "Geolocation", "Beta Launch"],
                link: "#"
            }
        ]
    },
    {
        id: "digital-marketing",
        title: "Growth Marketing",
        description: "Digital marketing and growth: PPC, social media, content marketing, and user acquisition strategies.",
        icon: Megaphone,
        projects: [
            {
                title: "Seed Round Launch",
                subtitle: "Go-To-Market Strategy",
                image: "https://images.unsplash.com/photo-1533750516457-a7f992034fec?q=80&w=2076&auto=format&fit=crop",
                tags: ["PPC", "User Acquisition", "Growth Hacking"],
                link: "#"
            },
            {
                title: "Social Community Build",
                subtitle: "Brand Awareness",
                image: "https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=2031&auto=format&fit=crop",
                tags: ["Instagram", "Content", "Engagement"],
                link: "#"
            }
        ]
    },
    {
        id: "graphic-design",
        title: "Brand Identity",
        description: "Brand identity and graphic design: logo design, visual systems, and marketing collateral.",
        icon: Palette,
        projects: [
            {
                title: "Tech Startup Identity",
                subtitle: "Visual Language",
                image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop",
                tags: ["Logo", "Color System", "Pitch Deck"],
                link: "#"
            },
            {
                title: "Product Launch Assets",
                subtitle: "Marketing Collateral",
                image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop",
                tags: ["Social Assets", "Banners", "Presentation"],
                link: "#"
            }
        ]
    },
    {
        id: "seo",
        title: "Search Visibility",
        description: "SEO services: local SEO, content strategy, keyword optimization, and organic traffic growth.",
        icon: Search,
        projects: [
            {
                title: "Local Business Scale",
                subtitle: "SEO Foundation",
                image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=2074&auto=format&fit=crop",
                tags: ["Local SEO", "Optimization", "Traffic Growth"],
                link: "#"
            },
            {
                title: "Content Strategy",
                subtitle: "Blog & Keywords",
                image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2076&auto=format&fit=crop",
                tags: ["Content Plan", "Writing", "Ranking"],
                link: "#"
            }
        ]
    }
]

export default function PortfolioPage() {
    return (
        <main className="min-h-screen bg-gray-50 dark:bg-sarpyx-dark text-gray-900 dark:text-white transition-colors duration-300">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 px-6">
                <div className="container max-w-[1400px] mx-auto text-center">
                    <Reveal width="100%">
                        <div className="flex items-center justify-center gap-3 mb-6">
                            <div className="h-px w-6 sm:w-8 bg-sarpyx-orange/50" />
                            <span className="text-sarpyx-orange text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em]">Selected Work</span>
                            <div className="h-px w-6 sm:w-8 bg-sarpyx-orange/50" />
                        </div>
                    </Reveal>

                    <Reveal width="100%" delay={0.1}>
                        <h1 className="text-4xl min-[480px]:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-serif text-gray-900 dark:text-white mb-6 sm:mb-8 leading-[1.2]">
                            Crafting Digital <br />
                            <span className="text-sarpyx-orange">Products.</span>
                        </h1>
                    </Reveal>

                    <Reveal width="100%" delay={0.2}>
                        <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                            Explore our web development, app development, ecommerce, digital marketing, SEO, and brand design projects. Real results for real businesses.
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* Categories & Projects */}
            <div className="pb-32 space-y-24 md:space-y-32">
                {portfolioCategories.map((category, catIndex) => (
                    <section key={category.id} className="container max-w-[1400px] mx-auto px-6">
                        {/* Category Header */}
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-gray-200 dark:border-white/5 pb-8 gap-6">
                            <div className="flex-1 min-w-0">
                                <Reveal width="100%">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 rounded-xl bg-sarpyx-orange/10 flex items-center justify-center text-sarpyx-orange">
                                            <category.icon size={24} />
                                        </div>
                                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-gray-900 dark:text-white">{category.title}</h2>
                                    </div>
                                    <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed">{category.description}</p>
                                </Reveal>
                            </div>
                            <Reveal delay={0.2}>
                                <Link
                                    href="/contact"
                                    className="hidden md:inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white dark:bg-sarpyx-dark-card border border-gray-200 dark:border-white/10 text-sarpyx-orange font-black uppercase tracking-wider text-xs shadow-sm hover:bg-sarpyx-orange hover:text-white hover:border-sarpyx-orange hover:shadow-md transition-all group whitespace-nowrap"
                                >
                                    Start a Project <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </Reveal>
                        </div>

                        {/* Projects Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                            {category.projects.map((project, projIndex) => (
                                <Reveal key={projIndex} delay={projIndex * 0.1}>
                                    <div className="group cursor-pointer">
                                        <div className="relative overflow-hidden rounded-2xl mb-6 aspect-[16/10] bg-gray-200 dark:bg-white/5">
                                            <div className="absolute inset-0 bg-black/5 group-hover:bg-sarpyx-orange/10 transition-colors z-10 duration-500" />
                                            <img
                                                src={project.image}
                                                alt={`${project.title} - ${project.subtitle} | Sarpyx ${category.title} case study`}
                                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                            />

                                            {/* Floating Info */}
                                            <div className="absolute bottom-6 left-6 z-20 flex flex-wrap gap-2">
                                                {project.tags.map(tag => (
                                                    <span key={tag} className="px-3 py-1 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm shadow-sm rounded-full text-[10px] font-black text-gray-900 dark:text-white uppercase tracking-wide">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-sarpyx-orange transition-colors">
                                                    {project.title}
                                                </h3>
                                                <p className="text-gray-600 dark:text-gray-400 font-bold">
                                                    {project.subtitle}
                                                </p>
                                            </div>
                                            <div className="w-10 h-10 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-400 group-hover:bg-sarpyx-orange group-hover:text-white group-hover:border-sarpyx-orange transition-all">
                                                <ExternalLink size={18} />
                                            </div>
                                        </div>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </section>
                ))}
            </div>

            {/* Bottom CTA */}
            <section className="py-20 bg-white dark:bg-sarpyx-dark-card/50 border-t border-gray-200 dark:border-white/5">
                <div className="container max-w-4xl mx-auto px-6 text-center">
                    <Reveal width="100%">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-gray-900 dark:text-white mb-6 sm:mb-8">
                            Let's build something amazing.
                        </h2>
                        <Link href="/contact" className="btn-sarpyx btn-action py-4 sm:py-5 px-10 sm:px-12 text-lg sm:text-xl inline-flex shadow-xl hover:-translate-y-1 transition-transform">
                            Get Your Proposal
                        </Link>
                    </Reveal>
                </div>
            </section>

            <Footer />
        </main>
    )
}
