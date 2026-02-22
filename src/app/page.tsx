"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { ProposalModal } from "@/components/ProposalModal"
import { HomeContactForm } from "@/components/HomeContactForm"
import { ArrowRight, Palette, Code2, Megaphone, Mail, MapPin, ShoppingCart } from "lucide-react"

const fadeUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } } }
const staggerParent = { initial: {}, animate: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }

const heroRotatingWords = [
  "Web Development",
  "Digital Marketing",
  "Brand Design",
  "Ecommerce",
]

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [rotatingIndex, setRotatingIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRotatingIndex((prev) => (prev + 1) % heroRotatingWords.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-sarpyx-dark text-gray-900 dark:text-white overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-28 pb-20 sm:pt-32 sm:pb-24 md:pt-36 md:pb-28 lg:pt-44 lg:pb-32 overflow-x-hidden overflow-y-visible">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-100 via-white/80 to-gray-50 dark:from-sarpyx-dark dark:via-slate-900/50 dark:to-sarpyx-dark" />
        {/* Logo gradient background - light mode only */}
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(26,47,92,0.04)_0%,transparent_50%,rgba(46,204,183,0.05)_100%)] dark:opacity-0 dark:pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_30%_30%,rgba(46,204,183,0.06)_0%,transparent_60%)] dark:opacity-0 dark:pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_70%_70%,rgba(26,47,92,0.04)_0%,transparent_60%)] dark:opacity-0 dark:pointer-events-none" />
        {/* Soft background elements - light mode only */}
        <div className="absolute inset-0 dark:opacity-0 dark:pointer-events-none overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-72 h-72 rounded-full bg-[#2ECCB7]/10 blur-3xl" />
          <div className="absolute top-40 right-1/4 w-64 h-64 rounded-full bg-[#1A2F5C]/8 blur-3xl" />
          <div className="absolute bottom-32 left-1/3 w-80 h-80 rounded-full bg-[#2563a8]/6 blur-3xl" />
          <div className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full bg-[#2ECCB7]/8 blur-3xl" />
          {/* Additional elements */}
          <div className="absolute top-28 right-[15%] w-24 h-24 rounded-2xl border border-[#2ECCB7]/15 rotate-12" />
          <div className="absolute bottom-40 left-[10%] w-20 h-20 rounded-2xl border border-[#1A2F5C]/12 -rotate-6" />
          <div className="absolute top-1/3 left-[8%] w-3 h-3 rounded-full bg-[#2ECCB7]/25" />
          <div className="absolute top-2/3 right-[12%] w-4 h-4 rounded-full bg-[#2563a8]/20" />
          <div className="absolute bottom-1/4 left-[20%] w-2 h-2 rounded-full bg-[#1A2F5C]/20" />
          <div className="absolute top-1/4 right-[25%] w-2 h-2 rounded-full bg-[#2ECCB7]/20" />
          <div className="absolute top-1/2 left-[5%] w-16 h-px bg-gradient-to-r from-transparent via-[#2ECCB7]/20 to-transparent" />
          <div className="absolute bottom-1/3 right-[5%] w-20 h-px bg-gradient-to-l from-transparent via-[#1A2F5C]/15 to-transparent" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] opacity-50 dark:opacity-30" />

        <motion.div
          className="max-w-[1200px] mx-auto px-4 sm:px-6 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] relative z-10 text-center overflow-visible"
          initial="initial"
          animate="animate"
          variants={staggerParent}
        >
          <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8 px-2">
            <div className="h-px w-6 sm:w-8 bg-sarpyx-orange/50 shrink-0" />
            <span className="text-sarpyx-orange text-[10px] sm:text-xs font-medium uppercase tracking-[0.15em] sm:tracking-[0.2em] text-center">Web Development · SEO · Design Agency</span>
            <div className="h-px w-6 sm:w-8 bg-sarpyx-orange/50 shrink-0" />
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-4xl min-[480px]:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-serif leading-[1.3]"
          >
            Your partner in{" "}
            <span className="inline-block min-w-[200px] min-[480px]:min-w-[240px] sm:min-w-[280px] text-center overflow-visible pb-3">
              <AnimatePresence mode="wait">
                <motion.span
                  key={rotatingIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="inline-block bg-gradient-to-r from-[#1A2F5C] via-[#2563a8] to-[#2ECCB7] bg-clip-text text-transparent pb-2 overflow-visible"
                >
                  {heroRotatingWords[rotatingIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-[85vw] sm:max-w-xl md:max-w-2xl mx-auto mb-10 sm:mb-12 leading-[1.7] sm:leading-relaxed pb-1 px-1"
          >
            Full-service digital agency delivering web development, app development, ecommerce & Shopify solutions, SEO, digital marketing, and brand design for businesses ready to grow online.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-sm sm:max-w-none mx-auto">
            <motion.button
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto min-h-[48px] px-8 py-4 rounded-lg border-2 border-gray-900 dark:border-white text-gray-900 dark:text-white font-medium hover:bg-gray-900 dark:hover:bg-white hover:text-white dark:hover:text-sarpyx-dark transition-colors active:scale-[0.98]"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Start Your Project
            </motion.button>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
              <Link
                href="/portfolio"
                className="w-full sm:w-auto min-h-[48px] px-8 py-4 rounded-lg bg-gray-200/80 dark:bg-slate-700/50 text-gray-900 dark:text-white font-medium hover:bg-gray-300 dark:hover:bg-slate-600/50 transition-colors border border-gray-300 dark:border-slate-600/50 inline-flex items-center justify-center active:scale-[0.98]"
              >
                View Showcase
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section - aligned with Navbar submenu */}
      <section className="py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] overflow-x-hidden" aria-labelledby="services-heading">
        <motion.div
          className="max-w-[1400px] mx-auto"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerParent}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 mb-12 sm:mb-16">
            <motion.div variants={fadeUp}>
              <p className="text-sarpyx-orange text-xs font-semibold uppercase tracking-[0.2em] mb-3 sm:mb-4">Our Services</p>
              <h2 id="services-heading" className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-serif leading-[1.2] pb-1">
                Development, Marketing & Design—all under one roof.
              </h2>
            </motion.div>
            <motion.div variants={fadeUp} className="flex items-end">
              <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg leading-relaxed lg:text-right">
                From custom web and app development to SEO, ecommerce, and brand design—we help businesses build, market, and grow their digital presence.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                icon: Code2,
                iconBg: "bg-sarpyx-orange/20",
                iconColor: "text-sarpyx-orange",
                title: "Development",
                desc: "Custom web development, mobile app development, ecommerce and Shopify solutions, and ongoing website maintenance. Built for scale and performance.",
                services: ["Web Development", "App Development", "Ecommerce Solutions", "Shopify Development", "Website Maintenance"],
                href: "/services",
              },
              {
                icon: Megaphone,
                iconBg: "bg-sarpyx-purple/20",
                iconColor: "text-sarpyx-purple-light",
                title: "Marketing",
                desc: "Digital marketing that drives results. SEO, PPC, social media, and email marketing to grow your audience and convert leads into customers.",
                services: ["SEO Services", "Digital Marketing", "PPC Management", "Social Media Marketing", "Email Marketing"],
                href: "/services",
              },
              {
                icon: Palette,
                iconBg: "bg-sarpyx-green/20",
                iconColor: "text-sarpyx-green-light",
                title: "Design",
                desc: "Logo design, UI/UX, brand identity, graphic design, and brochure design. Visual identities that stand out and resonate with your audience.",
                services: ["Logo Design", "UI/UX Design", "Brand Identity", "Graphic Design", "Brochure Design"],
                href: "/services",
              },
            ].map((card) => (
              <motion.div
                key={card.title}
                variants={fadeUp}
                className="group bg-white dark:bg-sarpyx-dark-card rounded-2xl p-6 sm:p-8 border border-gray-200 dark:border-white/5 hover:border-sarpyx-orange/30 shadow-sm dark:shadow-none transition-all duration-300 relative overflow-hidden"
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-sarpyx-orange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className={`w-10 h-10 rounded-lg ${card.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 relative z-10`}>
                  <card.icon className={`w-5 h-5 ${card.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-sarpyx-orange transition-colors duration-300 relative z-10">{card.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4 relative z-10">{card.desc}</p>
                <ul className="space-y-2 relative z-10 mb-6">
                  {card.services.map((s) => (
                    <li key={s} className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-sarpyx-orange" />
                      {s}
                    </li>
                  ))}
                </ul>
                <Link href={card.href} className="inline-flex items-center gap-2 text-sarpyx-orange text-sm font-medium group-hover:gap-3 transition-all relative z-10">
                  Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Featured: Ecommerce + Shopify highlight */}
          <motion.div
            variants={fadeUp}
            className="mt-4 sm:mt-6 group bg-white dark:bg-sarpyx-dark-card rounded-2xl p-6 sm:p-8 border border-gray-200 dark:border-white/5 hover:border-sarpyx-orange/20 shadow-sm dark:shadow-none transition-all duration-300 relative overflow-hidden"
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 sm:gap-6">
              <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-sarpyx-orange/20 flex items-center justify-center shrink-0">
                  <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 text-sarpyx-orange" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-1">Ecommerce & Shopify Development</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm max-w-xl">
                    Launch or scale your online store with custom ecommerce solutions and expert Shopify development. Increase sales with optimized checkout, integrations, and mobile-first design.
                  </p>
                </div>
              </div>
              <Link href="/development/shopify" className="inline-flex items-center gap-2 text-sarpyx-orange font-medium hover:gap-3 transition-all shrink-0">
                Explore Ecommerce <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-14 sm:py-16 md:py-20 border-y border-gray-200 dark:border-white/5 overflow-hidden bg-white/50 dark:bg-transparent px-4 sm:px-6 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))]" aria-label="Company achievements">
        <motion.div
          className="max-w-[1400px] mx-auto"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerParent}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
            {[
              { value: "50+", label: "Web & App Projects Delivered", color: "text-sarpyx-green-light" },
              { value: "100+", label: "Brands Built & Marketed", color: "text-sarpyx-purple-light" },
              { value: "150+", label: "Happy Clients", color: "text-sarpyx-green-light" },
              { value: "15+", label: "Years Digital Experience", color: "text-sarpyx-purple-light" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="text-center group"
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              >
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-1 sm:mb-2 group-hover:text-sarpyx-orange transition-colors duration-300">{stat.value}</div>
                <div className={`text-[10px] sm:text-xs md:text-sm font-medium uppercase tracking-wider ${stat.color} leading-tight px-1`}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Latest Work - Case Study */}
      <section className="py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] overflow-hidden" aria-labelledby="portfolio-heading">
        <motion.div
          className="max-w-[1400px] mx-auto"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerParent}
        >
          <motion.p variants={fadeUp} className="text-sarpyx-orange text-xs font-semibold uppercase tracking-[0.2em] mb-3 sm:mb-4">Our Work</motion.p>
          <motion.h2 id="portfolio-heading" variants={fadeUp} className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-serif mb-8 sm:mb-12">Web Development & Design Case Studies</motion.h2>

          <motion.div variants={fadeUp} className="relative rounded-xl sm:rounded-2xl overflow-hidden border border-gray-200 dark:border-white/5 group shadow-lg">
            <Link href="/portfolio" className="block">
              <div className="aspect-[4/3] sm:aspect-[21/9] md:aspect-[3/1] bg-gradient-to-br from-slate-700 via-slate-600 to-slate-800 dark:from-slate-900 dark:via-slate-800 dark:to-sarpyx-dark relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_70%_50%,rgba(46,204,183,0.15),transparent_50%)] group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_30%_70%,rgba(168,85,247,0.12),transparent_50%)] group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] opacity-50" />

                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 md:p-8 lg:p-12 bg-gradient-to-t from-black/85 to-transparent group-hover:from-black/90 transition-colors duration-300">
                  <span className="inline-block px-3 py-1 rounded-full bg-sarpyx-orange/20 text-sarpyx-orange text-[10px] sm:text-xs font-semibold mb-2 sm:mb-4">Ecommerce & SEO</span>
                  <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white mb-1 sm:mb-2 group-hover:text-sarpyx-orange transition-colors duration-300">
                    Ecommerce store redesign with SEO optimization—conversion-focused web development.
                  </h3>
                  <p className="text-gray-400 text-sm sm:text-base mb-3 sm:mb-6 max-w-2xl">
                    Custom Shopify development, UI/UX redesign, and SEO strategy that increased organic traffic and online sales for a growing retail brand.
                  </p>
                  <span className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg border-2 border-white text-white text-sm sm:text-base font-medium group-hover:bg-white group-hover:text-sarpyx-dark transition-all w-fit">
                    View Portfolio <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Process Section */}
      <section className="py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] overflow-hidden" aria-labelledby="process-heading">
        <motion.div
          className="max-w-[1400px] mx-auto"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerParent}
        >
          <motion.h2 id="process-heading" variants={fadeUp} className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-center mb-3 sm:mb-4">How We Work</motion.h2>
          <motion.p variants={fadeUp} className="text-gray-600 dark:text-gray-400 text-center max-w-2xl mx-auto mb-10 sm:mb-12 md:mb-16 text-sm sm:text-base px-2">From discovery to launch—a proven process for web development, marketing, and design projects.</motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-6">
            {[
              { step: "01", title: "Discovery", desc: "We understand your business goals, target audience, and requirements for web, app, or marketing projects." },
              { step: "02", title: "Strategy", desc: "A clear roadmap for development, SEO, or design—aligned with your budget and timeline." },
              { step: "03", title: "Design & Build", desc: "UI/UX design, development, or marketing execution—with regular updates and feedback loops." },
              { step: "04", title: "Launch & Grow", desc: "Deployment, SEO optimization, ongoing maintenance, and support to scale your digital presence." },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="text-center group"
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white dark:bg-sarpyx-dark-card border border-gray-200 dark:border-white/5 flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:border-sarpyx-orange/40 group-hover:scale-110 transition-all duration-300 shadow-sm">
                  <span className="text-sarpyx-orange font-bold text-base sm:text-lg">{item.step}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3 group-hover:text-sarpyx-orange transition-colors duration-300">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Contact Form */}
      <section className="py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] overflow-hidden">
        <motion.div
          className="max-w-[1200px] mx-auto"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerParent}
        >
          <motion.div
            variants={fadeUp}
            className="bg-white dark:bg-sarpyx-dark-card rounded-xl sm:rounded-2xl border border-gray-200 dark:border-white/5 overflow-hidden group hover:border-sarpyx-orange/20 transition-colors duration-300 shadow-lg"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left - Content */}
              <div className="p-6 sm:p-8 md:p-10 lg:p-16">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-serif mb-3 sm:mb-4">
                  Let&apos;s build something <span className="text-sarpyx-orange">great.</span>
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg mb-6 sm:mb-8 lg:mb-10">
                  Tell us about your project. We typically respond within 24 hours.
                </p>
                <div className="space-y-4 sm:space-y-6">
                  <a href="mailto:Ishu@sarpyx.com" className="flex items-center gap-3 sm:gap-4 group/contact hover:text-sarpyx-orange transition-colors flex-wrap sm:flex-nowrap">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-sarpyx-orange/20 flex items-center justify-center shrink-0 group-hover/contact:bg-sarpyx-orange/30 transition-colors">
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-sarpyx-orange" />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300 text-sm sm:text-base break-all">Ishu@sarpyx.com</span>
                  </a>
                  <div className="flex items-start sm:items-center gap-3 sm:gap-4 group/contact">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-sarpyx-green/20 flex items-center justify-center shrink-0 group-hover/contact:bg-sarpyx-green/30 transition-colors">
                      <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-sarpyx-green-light" />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300 text-sm sm:text-base">Jaypee Aman, Noida sector 151</span>
                  </div>
                </div>
              </div>

              {/* Right - Form */}
              <div className="p-6 sm:p-8 md:p-10 lg:p-16 bg-gray-50 dark:bg-slate-900/30 overflow-visible relative">
                <HomeContactForm />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <Footer />
      <ProposalModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  )
}
