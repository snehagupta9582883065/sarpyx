"use client"

import Link from "next/link"
import { Cpu, Facebook, Twitter, Linkedin, Instagram } from "lucide-react"

const footerLinks = {
    Services: [
        { name: "Web Development", href: "/development/web-development" },
        { name: "App Development", href: "/development/app-development" },
        { name: "Digital Marketing", href: "/marketing/digital-marketing" },
        { name: "SEO Services", href: "/marketing/seo" },
        { name: "Graphic Design", href: "/design/graphic-design" },
        { name: "Brand Identity", href: "/design/branding" },
    ],
    Company: [
        { name: "About Us", href: "/about" },
        { name: "Our Team", href: "/team" },
        { name: "Our Approach", href: "/our-approach" },
        { name: "Careers", href: "/careers" },
        { name: "Contact", href: "/contact" },
    ],
    Resources: [
        { name: "Portfolio", href: "/portfolio" },
        { name: "Blog", href: "/blog" },
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
    ]
}

export function Footer() {
    return (
        <footer className="bg-[#f8fafc] text-slate-900 pt-20 pb-10 border-t border-slate-200">
            <div className="max-w-[1400px] mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-slate-200">

                    {/* Brand Column */}
                    <div className="lg:col-span-4 space-y-10">
                        <Link href="/" className="flex items-center active:scale-95 transition-transform">
                            <img
                                src="/sarpyx-logo.png"
                                alt="Sarpyx Digital Solutions"
                                className="h-14 w-auto object-contain"
                            />
                        </Link>
                        <p className="text-slate-500 leading-relaxed max-w-sm font-medium">
                            Driving revenue and business growth through data-driven digital marketing solutions. Partner with a team that cares about your results.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-[#00134d] hover:text-white hover:border-[#00134d] hover:-translate-y-1 transition-all duration-300">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-12">
                        {Object.entries(footerLinks).map(([title, links]) => (
                            <div key={title}>
                                <h4 className="text-[10px] font-black text-[#00134d] uppercase tracking-[0.4em] mb-10">{title}</h4>
                                <ul className="space-y-5">
                                    {links.map((link) => (
                                        <li key={link.name}>
                                            <Link href={link.href} className="text-slate-400 hover:text-[#00b5ad] hover:translate-x-1 transition-all inline-block font-bold text-sm">
                                                {link.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                    <p>© 2026 Sarpyx Digital Solutions. All Performance Engineered.</p>
                    <div className="flex gap-8">
                        <Link href="/privacy" className="hover:text-[#00b5ad] transition-colors">Privacy</Link>
                        <Link href="/terms" className="hover:text-[#00b5ad] transition-colors">Terms</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
