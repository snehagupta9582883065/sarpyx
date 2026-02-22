"use client"

import { useState, useRef, useEffect } from "react"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { ProposalModal } from "@/components/ProposalModal"
import { Reveal } from "@/components/Animations/Reveal"
import { ArrowRight, Mail, Phone, MapPin, MessageSquare, Plus, Minus, Send, ChevronDown } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const projectTypes = [
    "Looking for Web Development",
    "Looking for App Development",
    "Looking for SEO / Marketing",
    "Looking for Design / Branding",
    "Other / General Partnership"
]

const faqs = [
    {
        question: "What services do you specialize in?",
        answer: "Sarpyx offers web development, mobile app development, ecommerce & Shopify development, SEO services, PPC management, social media marketing, email marketing, logo design, UI/UX design, and brand identity—all designed for business growth."
    },
    {
        question: "How does your pricing model work?",
        answer: "We build custom solutions tailored to your goals. Typically, we work on a project basis for development and a retainer model for ongoing marketing and growth partnerships. Contact us for a custom quote."
    },
    {
        question: "Do you work with startups or only enterprise?",
        answer: "We partner with ambitious brands of all sizes. From seed-stage startups looking for rapid MVPs to Fortune 500 companies needing enterprise-grade scalability, we have the team to deliver."
    },
    {
        question: "What is your typical project timeline?",
        answer: "Timelines vary by scope. A custom website usually takes 4-8 weeks, while complex web applications can take 3-6 months. We work in agile sprints to ensure you see progress every week."
    }
]

function FAQItem({ question, answer }: { question: string, answer: string }) {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="border-b border-gray-200 dark:border-white/5 last:border-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full py-4 sm:py-6 flex items-center justify-between text-left group"
            >
                <span className={`text-sm sm:text-lg font-bold text-gray-900 dark:text-white group-hover:text-sarpyx-orange transition-colors ${isOpen ? 'text-sarpyx-orange' : ''}`}>
                    {question}
                </span>
                <span className={`shrink-0 ml-4 p-1.5 sm:p-2 rounded-full transition-all duration-300 ${isOpen ? 'bg-sarpyx-orange/10 text-sarpyx-orange rotate-180' : 'bg-gray-50 dark:bg-white/5 text-gray-400 group-hover:bg-sarpyx-orange/10 group-hover:text-sarpyx-orange'}`}>
                    {isOpen ? <Minus className="w-4 h-4 sm:w-[18px] sm:h-[18px]" /> : <Plus className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />}
                </span>
            </button>
            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100 pb-4 sm:pb-6' : 'max-h-0 opacity-0'}`}
            >
                <p className="text-xs sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed font-medium">
                    {answer}
                </p>
            </div>
        </div>
    )
}

export default function ContactPage() {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isProjectDropdownOpen, setIsProjectDropdownOpen] = useState(false)
    const [selectedProject, setSelectedProject] = useState(projectTypes[0])
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSubmitted, setIsSubmitted] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsProjectDropdownOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsSubmitting(true)

        const formData = new FormData(e.currentTarget)
        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            projectType: selectedProject,
            message: formData.get("message")
        }

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            })

            if (response.ok) {
                setIsSubmitted(true)
            } else {
                console.error("Failed to send message")
                alert("Something went wrong. Please try again.")
            }
        } catch (error) {
            console.error("Error submitting form:", error)
            alert("Connection error. Please check your internet.")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <>
            <ProposalModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            <main className="min-h-screen bg-gray-50 dark:bg-sarpyx-dark text-gray-900 dark:text-white transition-colors duration-300 overflow-x-hidden">
                <Navbar />

                <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                    <div className="absolute top-0 right-[-10%] w-[600px] h-[600px] bg-sarpyx-orange/5 dark:bg-sarpyx-orange/10 rounded-full blur-[100px]" />
                    <div className="absolute bottom-0 left-[-10%] w-[500px] h-[500px] bg-[#1A2F5C]/5 dark:bg-[#1A2F5C]/10 rounded-full blur-[100px]" />
                </div>

                <section className="pt-28 pb-12 sm:pt-32 sm:pb-20 px-4 sm:px-6 relative z-10 overflow-hidden">
                    <div className="container max-w-[1400px] mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24 items-start">
                            {/* Left Info */}
                            <div className="lg:sticky lg:top-32">
                                <Reveal width="100%">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="h-px w-6 sm:w-8 bg-sarpyx-orange/50" />
                                        <span className="text-sarpyx-orange text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em]">Contact Us</span>
                                        <div className="h-px w-6 sm:w-8 bg-sarpyx-orange/50" />
                                    </div>
                                    <h1 className="text-3xl min-[480px]:text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-serif text-gray-900 dark:text-white mb-6 sm:mb-8 leading-[1.2]">
                                        Let&apos;s Grow <br />
                                        <span className="text-sarpyx-orange">Together.</span>
                                    </h1>
                                    <p className="text-sm sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-8 sm:mb-12 max-w-xl">
                                        Ready to scale? Get a free proposal for web development, app development, ecommerce, SEO, or digital marketing. Our team responds within 24 hours.
                                    </p>
                                </Reveal>

                                <Reveal delay={0.2} width="100%">
                                    <div className="space-y-4 sm:space-y-6">
                                        {[
                                            { icon: Phone, title: "Call Us", desc: "Mon-Fri from 8am to 5pm.", val: "+91 9758950611", link: "tel:+919758950611" },
                                            { icon: Mail, title: "Email Us", desc: "Speak to our friendly team.", val: "Ishu@sarpyx.com", link: "mailto:Ishu@sarpyx.com" },
                                            { icon: MapPin, title: "Visit Us", desc: "Visit our office HQ.", val: "Jaypee Aman, Noida sector 151", link: "#" }
                                        ].map((item, i) => (
                                            <div key={i} className="group flex items-start gap-4 sm:gap-6 p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white dark:bg-sarpyx-dark-card border border-gray-200 dark:border-white/5 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-sarpyx-orange cursor-pointer">
                                                <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gray-50 dark:bg-white/5 flex items-center justify-center text-sarpyx-orange shrink-0 group-hover:bg-sarpyx-orange group-hover:text-white transition-all duration-500">
                                                    <item.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                                                </div>
                                                <div className="min-w-0">
                                                    <h3 className="text-base sm:text-xl font-bold mb-0.5 group-hover:text-sarpyx-orange transition-colors text-gray-900 dark:text-white">{item.title}</h3>
                                                    <p className="text-gray-500 dark:text-gray-400 text-[10px] sm:text-sm mb-1 font-semibold">{item.desc}</p>
                                                    <a href={item.link} className="text-sm sm:text-lg font-black text-gray-900 dark:text-white uppercase tracking-tighter truncate block">{item.val}</a>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </Reveal>
                            </div>

                            {/* Right Form */}
                            <div className="relative">
                                <Reveal width="100%" delay={0.1}>
                                    <div className="bg-white dark:bg-sarpyx-dark-card p-6 min-[480px]:p-8 md:p-12 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-xl border border-gray-200 dark:border-white/5 relative overflow-visible">
                                        {/* Form Decoration */}
                                        <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-bl from-slate-50 dark:from-white/5 to-transparent rounded-bl-[60px] sm:rounded-bl-[100px] pointer-events-none" />

                                        <div className="relative z-10">
                                            <AnimatePresence mode="wait">
                                                {!isSubmitted ? (
                                                    <motion.div
                                                        key="form"
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: -10 }}
                                                    >
                                                        <h2 className="text-xl md:text-3xl font-bold font-serif mb-2 text-gray-900 dark:text-white">Send us a message</h2>
                                                        <p className="text-gray-500 dark:text-gray-400 mb-8 sm:mb-10 text-xs sm:text-sm leading-relaxed">We&apos;ll analyze your request and get back to you within 24 hours.</p>

                                                        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                                                            <div className="space-y-1 group">
                                                                <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 group-focus-within:text-sarpyx-orange transition-colors">Full Name</label>
                                                                <input required name="name" type="text" className="w-full px-4 py-3 sm:py-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-transparent focus:bg-white dark:focus:bg-white/5 focus:border-sarpyx-orange/50 focus:ring-4 focus:ring-sarpyx-orange/10 transition-all outline-none font-bold text-gray-900 dark:text-white uppercase tracking-tight text-sm" placeholder="John Doe" />
                                                            </div>

                                                            <div className="space-y-1 group">
                                                                <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 group-focus-within:text-sarpyx-orange transition-colors">Email Address</label>
                                                                <input required name="email" type="email" className="w-full px-4 py-3 sm:py-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-transparent focus:bg-white dark:focus:bg-white/5 focus:border-sarpyx-orange/50 focus:ring-4 focus:ring-sarpyx-orange/10 transition-all outline-none font-bold text-gray-900 dark:text-white uppercase tracking-tight text-sm" placeholder="john@company.com" />
                                                            </div>

                                                            <div className="space-y-1 group relative" ref={dropdownRef}>
                                                                <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 group-focus-within:text-sarpyx-orange transition-colors">Project Type</label>

                                                                <button
                                                                    type="button"
                                                                    onClick={() => setIsProjectDropdownOpen(!isProjectDropdownOpen)}
                                                                    className="w-full px-4 py-3 sm:py-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-transparent hover:border-sarpyx-orange/30 focus:border-sarpyx-orange/50 transition-all outline-none font-bold text-gray-900 dark:text-white uppercase tracking-tight text-sm flex items-center justify-between text-left group/btn"
                                                                >
                                                                    <span className="truncate">{selectedProject}</span>
                                                                    <ChevronDown size={18} className={`text-gray-400 group-hover/btn:text-sarpyx-orange transition-transform duration-300 ${isProjectDropdownOpen ? 'rotate-180' : ''}`} />
                                                                </button>

                                                                <AnimatePresence>
                                                                    {isProjectDropdownOpen && (
                                                                        <motion.div
                                                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                                            transition={{ duration: 0.2 }}
                                                                            className="absolute left-0 right-0 top-full mt-2 z-50 bg-white dark:bg-sarpyx-dark-card border border-gray-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl"
                                                                        >
                                                                            <div className="py-2">
                                                                                {projectTypes.map((type) => (
                                                                                    <button
                                                                                        key={type}
                                                                                        type="button"
                                                                                        onClick={() => {
                                                                                            setSelectedProject(type)
                                                                                            setIsProjectDropdownOpen(false)
                                                                                        }}
                                                                                        className={`w-full px-5 py-3.5 text-left text-xs sm:text-sm font-bold transition-colors flex items-center justify-between group/item ${selectedProject === type
                                                                                            ? 'bg-sarpyx-orange text-white'
                                                                                            : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-sarpyx-orange'
                                                                                            }`}
                                                                                    >
                                                                                        {type}
                                                                                        {selectedProject === type && (
                                                                                            <motion.div layoutId="active-check" className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                        )}
                                                                                    </button>
                                                                                ))}
                                                                            </div>
                                                                        </motion.div>
                                                                    )}
                                                                </AnimatePresence>
                                                            </div>

                                                            <div className="space-y-1 group">
                                                                <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 group-focus-within:text-sarpyx-orange transition-colors">Message</label>
                                                                <textarea required name="message" rows={4} className="w-full px-4 py-3 sm:py-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-transparent focus:bg-white dark:focus:bg-white/5 focus:border-sarpyx-orange/50 focus:ring-4 focus:ring-sarpyx-orange/10 transition-all outline-none font-bold text-gray-900 dark:text-white uppercase tracking-tight resize-none text-sm min-h-[100px]" placeholder="Tell us about your project goals..." />
                                                            </div>

                                                            <button
                                                                type="submit"
                                                                disabled={isSubmitting}
                                                                className="w-full bg-sarpyx-orange hover:bg-sarpyx-orange-dark text-white py-4 sm:py-5 shadow-xl flex items-center justify-center gap-3 sm:gap-4 hover:-translate-y-1 transition-all group uppercase tracking-[0.2em] text-[10px] sm:text-xs font-black rounded-lg active:scale-95 relative z-30 disabled:opacity-50 disabled:cursor-not-allowed"
                                                            >
                                                                {isSubmitting ? "Sending..." : "Send Message"}
                                                                {!isSubmitting && <Send size={16} className="group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform" />}
                                                            </button>
                                                        </form>
                                                    </motion.div>
                                                ) : (
                                                    <motion.div
                                                        key="success"
                                                        initial={{ opacity: 0, scale: 0.9 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        className="text-center py-12"
                                                    >
                                                        <div className="w-20 h-20 bg-sarpyx-orange/10 rounded-full flex items-center justify-center mx-auto mb-6 text-sarpyx-orange">
                                                            <motion.div
                                                                initial={{ scale: 0 }}
                                                                animate={{ scale: 1 }}
                                                                transition={{ type: "spring", stiffness: 200, damping: 10 }}
                                                            >
                                                                <MessageSquare size={40} />
                                                            </motion.div>
                                                        </div>
                                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Message Sent!</h3>
                                                        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-[280px] mx-auto">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                                                        <button
                                                            onClick={() => setIsSubmitted(false)}
                                                            className="text-sarpyx-orange font-bold text-xs uppercase tracking-widest hover:underline"
                                                        >
                                                            Send another message
                                                        </button>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    </div>
                                </Reveal>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="py-16 sm:py-24 bg-white/50 dark:bg-white/5 border-t border-gray-200 dark:border-white/5 relative z-10 overflow-hidden">
                    <div className="container max-w-[1000px] mx-auto px-4 sm:px-6">
                        <div className="text-center mb-12 sm:mb-16">
                            <Reveal width="100%">
                                <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-gray-900 dark:text-white mb-3 sm:mb-4">Common Questions</h2>
                                <p className="text-sm sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed">Everything you need to know before we start.</p>
                            </Reveal>
                        </div>

                        <div className="bg-white dark:bg-sarpyx-dark-card rounded-2xl sm:rounded-[2.5rem] p-4 sm:p-8 md:p-12 shadow-sm border border-gray-200 dark:border-white/5">
                            {faqs.map((faq, i) => (
                                <Reveal key={i} delay={i * 0.1}>
                                    <FAQItem question={faq.question} answer={faq.answer} />
                                </Reveal>
                            ))}
                        </div>

                        <div className="text-center mt-10 sm:mt-12 px-4">
                            <p className="text-xs sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                                Still have questions? <a href="mailto:Ishu@sarpyx.com" className="text-sarpyx-orange font-black underline hover:text-sarpyx-orange-dark transition-colors">Chat with our support team</a>
                            </p>
                        </div>
                    </div>
                </section>

                <Footer />
            </main>
        </>
    )
}
