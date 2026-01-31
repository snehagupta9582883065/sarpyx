"use client"

import { useState } from "react"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { Reveal } from "@/components/Animations/Reveal"
import { ArrowRight, Mail, Phone, MapPin, MessageSquare, Plus, Minus, Send } from "lucide-react"

const faqs = [
    {
        question: "What services do you specialize in?",
        answer: "We offer a full suite of digital services including high-performance Web Development, Mobile App Development, SEO, PPC, and comprehensive Digital Marketing strategies designed for revenue growth."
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
        <div className="border-b border-slate-100 last:border-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full py-6 flex items-center justify-between text-left group"
            >
                <span className={`text-lg font-bold text-slate-950 group-hover:text-[#00134d] transition-colors ${isOpen ? 'text-[#00134d]' : ''}`}>
                    {question}
                </span>
                <span className={`p-2 rounded-full transition-all duration-300 ${isOpen ? 'bg-[#00b5ad]/10 text-[#00134d] rotate-180' : 'bg-slate-50 text-slate-400 group-hover:bg-[#00b5ad]/10 group-hover:text-[#00134d]'}`}>
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                </span>
            </button>
            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-48 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}
            >
                <p className="text-slate-500 leading-relaxed font-medium">
                    {answer}
                </p>
            </div>
        </div>
    )
}

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-white selection:bg-[#00b5ad]/10 selection:text-[#00134d]">
            <Navbar />

            {/* Background Decorations */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                <div className="absolute top-0 right-[-10%] w-[600px] h-[600px] bg-slate-50 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 left-[-10%] w-[500px] h-[500px] bg-[#00b5ad]/5 rounded-full blur-[100px]" />
            </div>

            <section className="pt-32 pb-20 px-6 relative z-10">
                <div className="container max-w-[1400px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
                        {/* Left Info */}
                        <div className="lg:sticky lg:top-32">
                            <Reveal width="100%">
                                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-50 border border-slate-100 text-[#00134d] text-[11px] font-black uppercase tracking-widest mb-6">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00b5ad] opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00134d]"></span>
                                    </span>
                                    Contact Us
                                </div>
                                <h1 className="heading-xl mb-8">
                                    Let's Growth <br />
                                    <span className="text-[#00b5ad]">
                                        Together.
                                    </span>
                                </h1>
                                <p className="text-xl text-slate-500 leading-relaxed font-bold mb-12 max-w-xl uppercase tracking-tight">
                                    Ready to scale your revenue? Our team is ready to audit your digital presence and build your custom growth strategy.
                                </p>
                            </Reveal>

                            <Reveal delay={0.2} width="100%">
                                <div className="space-y-6">
                                    {[
                                        { icon: Phone, title: "Call Us", desc: "Mon-Fri from 8am to 5pm.", val: "+91 9758950611", link: "tel:+919758950611" },
                                        { icon: Mail, title: "Email Us", desc: "Speak to our friendly team.", val: "Ishu@sarpyx.com", link: "mailto:Ishu@sarpyx.com" },
                                        { icon: MapPin, title: "Visit Us", desc: "Visit our office HQ.", val: "Jaypee Aman, Noida sector 151", link: "#" }
                                    ].map((item, i) => (
                                        <div key={i} className="group flex items-start gap-6 p-6 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-[#00b5ad] cursor-pointer">
                                            <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-[#00134d] shrink-0 group-hover:bg-[#00134d] group-hover:text-white transition-all duration-500">
                                                <item.icon size={24} />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-black mb-1 group-hover:text-[#00134d] transition-colors uppercase tracking-tight">{item.title}</h3>
                                                <p className="text-slate-500 text-sm mb-1 font-bold">{item.desc}</p>
                                                <a href={item.link} className="text-lg font-black text-slate-950 uppercase tracking-tighter">{item.val}</a>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Reveal>
                        </div>

                        {/* Right Form */}
                        <div className="relative">
                            <Reveal width="100%" delay={0.1}>
                                <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-slate-100 relative overflow-hidden">
                                    {/* Form Decoration */}
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-slate-50 to-transparent rounded-bl-[100px] pointer-events-none" />

                                    <div className="relative z-10">
                                        <h2 className="text-3xl font-black mb-2 text-slate-950 uppercase tracking-tighter">Send us a message</h2>
                                        <p className="text-slate-500 mb-10 font-bold uppercase tracking-tight text-sm">We'll analyze your request and get back to you within 24 hours.</p>

                                        <form className="space-y-6">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div className="space-y-2 group">
                                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-focus-within:text-[#00134d] transition-colors">First Name</label>
                                                    <input type="text" className="w-full px-4 py-4 rounded-xl bg-slate-50 border border-transparent focus:bg-white focus:border-[#00b5ad]/30 focus:ring-4 focus:ring-[#00b5ad]/5 transition-all outline-none font-bold text-slate-950 uppercase tracking-tight" placeholder="John" />
                                                </div>
                                                <div className="space-y-2 group">
                                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-focus-within:text-[#00134d] transition-colors">Last Name</label>
                                                    <input type="text" className="w-full px-4 py-4 rounded-xl bg-slate-50 border border-transparent focus:bg-white focus:border-[#00b5ad]/30 focus:ring-4 focus:ring-[#00b5ad]/5 transition-all outline-none font-bold text-slate-950 uppercase tracking-tight" placeholder="Doe" />
                                                </div>
                                            </div>

                                            <div className="space-y-2 group">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-focus-within:text-[#00134d] transition-colors">Email Address</label>
                                                <input type="email" className="w-full px-4 py-4 rounded-xl bg-slate-50 border border-transparent focus:bg-white focus:border-[#00b5ad]/30 focus:ring-4 focus:ring-[#00b5ad]/5 transition-all outline-none font-bold text-slate-950 uppercase tracking-tight" placeholder="john@company.com" />
                                            </div>

                                            <div className="space-y-2 group">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-focus-within:text-[#00134d] transition-colors">Project Type</label>
                                                <select className="w-full px-4 py-4 rounded-xl bg-slate-50 border border-transparent focus:bg-white focus:border-[#00b5ad]/30 focus:ring-4 focus:ring-[#00b5ad]/5 transition-all outline-none font-bold text-slate-950 uppercase tracking-tight appearance-none cursor-pointer">
                                                    <option>Looking for Web Development</option>
                                                    <option>Looking for App Development</option>
                                                    <option>Looking for SEO / Marketing</option>
                                                    <option>Looking for Design / Branding</option>
                                                    <option>Other / General Partnership</option>
                                                </select>
                                            </div>

                                            <div className="space-y-2 group">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-focus-within:text-[#00134d] transition-colors">Message</label>
                                                <textarea rows={4} className="w-full px-4 py-4 rounded-xl bg-slate-50 border border-transparent focus:bg-white focus:border-[#00b5ad]/30 focus:ring-4 focus:ring-[#00b5ad]/5 transition-all outline-none font-bold text-slate-950 uppercase tracking-tight resize-none" placeholder="Tell us about your project goals..." />
                                            </div>

                                            <button className="w-full btn-sarpyx btn-action py-5 shadow-xl shadow-[#00b5ad]/10 flex items-center justify-center gap-4 hover:-translate-y-1 transition-transform group uppercase tracking-[0.2em] text-[10px] font-black rounded-full">
                                                Send Message <Send size={18} className="group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform" />
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-24 bg-slate-50 border-t border-slate-200 relative z-10">
                <div className="container max-w-[1000px] mx-auto px-6">
                    <div className="text-center mb-16">
                        <Reveal width="100%">
                            <h2 className="heading-lg mb-4 uppercase">Common Questions</h2>
                            <p className="text-lg text-slate-500 font-bold uppercase tracking-tight">Everything you need to know before we start.</p>
                        </Reveal>
                    </div>

                    <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-100">
                        {faqs.map((faq, i) => (
                            <Reveal key={i} delay={i * 0.1}>
                                <FAQItem question={faq.question} answer={faq.answer} />
                            </Reveal>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <p className="text-slate-500 font-bold uppercase tracking-tight">
                            Still have questions? <a href="mailto:Ishu@sarpyx.com" className="text-[#00134d] font-black underline hover:text-[#00b5ad] transition-colors">Chat with our support team</a>
                        </p>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    )
}
