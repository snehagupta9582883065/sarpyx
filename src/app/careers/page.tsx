import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { Reveal } from "@/components/Animations/Reveal"
import Link from "next/link"
import { ArrowRight, Briefcase, Heart, Zap, Globe, Coffee, Users } from "lucide-react"

export default function Careers() {
    return (
        <main className="min-h-screen bg-gray-50 dark:bg-sarpyx-dark text-gray-900 dark:text-white transition-colors duration-300 selection:bg-sarpyx-orange/10 selection:text-sarpyx-orange">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-28 pb-16 sm:pt-32 sm:pb-24 px-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gray-100 dark:bg-white/5 rounded-full blur-[120px] -z-10 opacity-70" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-sarpyx-orange/5 rounded-full blur-[100px] -z-10 opacity-60" />

                <div className="container max-w-[1400px] mx-auto text-center">
                    <Reveal width="100%">
                        <div className="flex items-center justify-center gap-3 mb-6 sm:mb-8">
                            <div className="h-px w-6 sm:w-8 bg-sarpyx-orange/50" />
                            <span className="text-sarpyx-orange text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em]">We are Hiring</span>
                            <div className="h-px w-6 sm:w-8 bg-sarpyx-orange/50" />
                        </div>
                    </Reveal>

                    <Reveal delay={0.1} width="100%">
                        <h1 className="text-4xl min-[480px]:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-serif text-gray-900 dark:text-white mb-6 sm:mb-8 leading-[1.2]">
                            Build the Future <br />
                            <span className="text-sarpyx-orange">With Us.</span>
                        </h1>
                    </Reveal>

                    <Reveal delay={0.2} width="100%">
                        <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed mb-8 sm:mb-12">
                            Join Sarpyx—work on web development, app development, SEO, digital marketing, and brand design. Remote and hybrid roles available.
                        </p>
                    </Reveal>

                    <Reveal delay={0.3} width="100%">
                        <Link href="#openings" className="btn-sarpyx btn-action py-3.5 sm:py-4 px-8 sm:px-10 text-base sm:text-lg inline-flex items-center gap-3">
                            View Open Roles <ArrowRight className="w-5 h-5" />
                        </Link>
                    </Reveal>
                </div>
            </section>

            {/* Values Grid */}
            <section className="py-20 px-6 bg-white dark:bg-sarpyx-dark-card/50 border-y border-gray-200 dark:border-white/5">
                <div className="container max-w-[1400px] mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                        {[
                            { icon: Zap, title: "Innovation First", desc: "We challenge the status quo and push boundaries." },
                            { icon: Heart, title: "People Focused", desc: "We care about our team's growth and well-being." },
                            { icon: Globe, title: "Global Impact", desc: "Work on projects that reach millions of users worldwide." }
                        ].map((item, i) => (
                            <Reveal key={i} delay={i * 0.1} width="100%">
                                <div className="bg-white dark:bg-sarpyx-dark-card p-10 rounded-2xl border border-gray-200 dark:border-white/5 shadow-sm hover:shadow-lg transition-all duration-300 text-center flex flex-col items-center h-full">
                                    <div className="w-14 h-14 bg-sarpyx-orange/10 rounded-xl flex items-center justify-center text-sarpyx-orange mb-6">
                                        <item.icon size={28} />
                                    </div>
                                    <h3 className="text-xl font-bold font-serif text-gray-900 dark:text-white mb-4">{item.title}</h3>
                                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                                        {item.desc}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Openings Section */}
            <section id="openings" className="py-24 px-6">
                <div className="container max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <Reveal width="100%">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-gray-900 dark:text-white mb-4 sm:mb-6">Current Openings</h2>
                        </Reveal>
                        <Reveal delay={0.1} width="100%">
                            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400">Open roles in web development, design, digital marketing, and operations.</p>
                        </Reveal>
                    </div>

                    <div className="space-y-6">
                        {[
                            { role: "Senior Frontend Developer", dept: "Engineering", type: "Remote" },
                            { role: "UX/UI Designer", dept: "Design", type: "Hybrid" },
                            { role: "Digital Marketing Strategist", dept: "Marketing", type: "On-site" },
                            { role: "Project Manager", dept: "Operations", type: "Remote" },
                        ].map((job, i) => (
                            <Reveal key={i} delay={i * 0.1} width="100%">
                                <Link href={`/contact?apply=${encodeURIComponent(job.role)}`} className="block group">
                                    <div className="group flex flex-col md:flex-row items-center justify-between p-8 bg-white dark:bg-sarpyx-dark-card border border-gray-200 dark:border-white/5 rounded-2xl hover:border-sarpyx-orange hover:shadow-lg transition-all duration-300 cursor-pointer">
                                        <div className="flex items-center gap-6 w-full md:w-auto mb-6 md:mb-0">
                                            <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-white/5 flex items-center justify-center text-gray-400 group-hover:bg-sarpyx-orange group-hover:text-white transition-colors">
                                                <Briefcase size={20} />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-sarpyx-orange transition-colors">{job.role}</h3>
                                                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 mt-1 font-bold">
                                                    <span>{job.dept}</span>
                                                    <span className="w-1 h-1 bg-gray-300 dark:bg-gray-600 rounded-full"></span>
                                                    <span>{job.type}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 text-sarpyx-orange font-black text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                                            Apply Now <ArrowRight size={16} />
                                        </div>
                                    </div>
                                </Link>
                            </Reveal>
                        ))}
                    </div>

                    <Reveal delay={0.5} width="100%">
                        <div className="mt-20 p-12 bg-sarpyx-dark rounded-3xl text-center text-white relative overflow-hidden border border-white/5">
                            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-sarpyx-orange/10 rounded-full blur-[80px] -z-0 translate-x-1/2 -translate-y-1/2" />
                            <div className="relative z-10">
                                <h3 className="text-3xl font-bold font-serif mb-4">Don't see the right fit?</h3>
                                <p className="text-gray-300 mb-8 max-w-xl mx-auto text-lg font-bold">
                                    We're always open to meeting amazing people. Send us your resume and tell us why you'd be a great addition to Sarpyx.
                                </p>
                                <Link href="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-sarpyx-orange text-white font-black rounded-lg hover:bg-sarpyx-orange-dark transition-colors shadow-lg uppercase tracking-widest text-xs">
                                    Contact Us <ArrowRight className="ml-2 w-5 h-5" />
                                </Link>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <Footer />
        </main>
    )
}
