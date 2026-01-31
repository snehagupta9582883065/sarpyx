"use client"

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent, useInView } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Animations/Reveal";
import {
  ArrowRight,
  Smartphone,
  Palette,
  Mail,
  Search,
  CheckCircle2,
  Star,
  Globe,
  ChevronDown,
  Cpu,
  Zap,
  Terminal,
  ShieldCheck,
  Binary,
  Activity
} from "lucide-react";
import Link from "next/link";
import { ProposalModal } from "@/components/ProposalModal";

const Counter = ({ value, duration = 2 }: { value: number, duration?: number }) => {
  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const totalFrames = Math.round(duration * 60);
      let frame = 0;

      const counter = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        const currentCount = Math.round(end * progress);

        if (frame === totalFrames) {
          clearInterval(counter);
          setCount(end);
        } else {
          setCount(currentCount);
        }
      }, 1000 / 60);

      return () => clearInterval(counter);
    }
  }, [isInView, value, duration]);

  return <span ref={nodeRef}>{count}</span>;
};

const DesignProcessScroll = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  /* 
     Update transform to finish at 85% of scroll, creating a "dwell" 
     for the last item so it locks into center before unpinning.
  */
  const x = useTransform(scrollYProgress, [0, 0.85], ["0vw", "-400vw"]);

  const [activeStep, setActiveStep] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setActiveStep(Math.round(latest * steps.length));
  });

  const steps = [
    {
      titleLine1: "UI/UX &",
      titleLine2: "Brand Design",
      step: "01",
      desc: "Engineering premium visual identities and intuitive user journeys that resonate with your target market.",
      icon: Palette,
      stat: "100% RETENTION",
      sub: "DESIGN_ENGINEERING",
      outcomes: ["Brand Identity Systems", "High-Fidelity UI", "User Experience Audits"],
      accent: "from-[#00b5ad]/20 to-emerald-400/20"
    },
    {
      titleLine1: "Web & Store",
      titleLine2: "Development",
      step: "02",
      desc: "High-performance web ecosystems and ecommerce solutions built for velocity, scale, and conversion.",
      icon: Globe,
      stat: "sub-100ms LOAD",
      sub: "PRODUCTION_ELITE",
      outcomes: ["Next.js Architectures", "Ecommerce Solutions", "Custom API Systems"],
      accent: "from-blue-500/10 to-[#00b5ad]/20"
    },
    {
      titleLine1: "Mobile App",
      titleLine2: "Engineering",
      step: "03",
      desc: "Cross-platform mobile experiences that deliver native performance and seamless hardware integration.",
      icon: Smartphone,
      stat: "MAX PERFORMANCE",
      sub: "MOBILE_SYSTEMS",
      outcomes: ["iOS & Android Build", "Native Performance", "Mobile-First UX"],
      accent: "from-indigo-500/10 to-[#00b5ad]/20"
    },
    {
      titleLine1: "SEO & Growth",
      titleLine2: "Strategy",
      step: "04",
      desc: "Data-driven marketing and search optimization engineered to dominate rankings and accelerate growth.",
      icon: Search,
      stat: "10X TRAFFIC",
      sub: "GROWTH_ALGORITHMS",
      outcomes: ["Technical SEO Audits", "Growth Vectoring", "Search Dominance"],
      accent: "from-[#00b5ad]/20 to-slate-400/20"
    },
    {
      titleLine1: "Digital Marketing",
      titleLine2: "Operations",
      step: "05",
      desc: "Full-stack marketing operations including PPC, Social Media, and Email automation for maximum ROI.",
      icon: Zap,
      stat: "340% ROI",
      sub: "MARKETING_LOGISTICS",
      outcomes: ["Social Media Ops", "PPC Management", "Email Automation"],
      accent: "from-emerald-400/20 to-[#00b5ad]/20"
    }
  ];

  return (
    <section ref={targetRef} className="relative h-[500vh] bg-white overflow-clip">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">

        {/* Cinematic Background Layer */}
        <div className="absolute inset-0 bg-white" />
        <div className="absolute inset-0 bg-[radial-gradient(#00b5ad_1px,transparent_1px)] [background-size:64px_64px] opacity-[0.05]" />

        {/* Moving Cinematic Auras */}
        <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-[#00b5ad]/5 rounded-full blur-[180px] mix-blend-multiply animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[60%] h-[60%] bg-[#00134d]/5 rounded-full blur-[180px] mix-blend-multiply transition-all duration-[10000ms]" />

        <motion.div style={{ x }} className="flex h-full items-center w-[500%] relative z-30">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="w-screen shrink-0 px-6 md:px-[8%] flex flex-col items-center justify-center relative min-h-screen">

                {/* Normalized Background Phase Marker */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-slate-100 pointer-events-none select-none tracking-tighter opacity-10">
                  {s.step}
                </div>

                <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 items-center relative z-10">

                  {/* Left Side: Professional Visual Showcase */}
                  <div className="md:col-span-6 relative order-2 md:order-1 flex justify-center py-12">
                    <Reveal delay={0.2}>
                      <div className="relative w-full aspect-square max-w-[450px] flex items-center justify-center">
                        {/* Layered Glass Compositions */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${s.accent} rounded-[4rem] blur-2xl opacity-50 animate-pulse`} />

                        {/* Large Stylized Ring */}
                        <div className="absolute inset-0 border-[0.5px] border-slate-100 rounded-full animate-[spin_30s_linear_infinite]" />
                        <div className="absolute inset-16 border-[0.5px] border-[#00b5ad]/10 rounded-full animate-[spin_20s_linear_infinite_reverse]" />

                        {/* Central Glass Showcase Card */}
                        <div className="relative w-64 h-64 md:w-80 md:h-80 bg-white/40 backdrop-blur-3xl border border-white/50 rounded-[3.5rem] shadow-2xl flex flex-col items-center justify-center p-12 overflow-hidden group">
                          {/* Inner Accent Light */}
                          <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#00b5ad]/10 rounded-full blur-3xl group-hover:bg-[#00b5ad]/20 transition-colors duration-700" />

                          <div className="w-20 h-20 md:w-24 md:h-24 rounded-[2rem] bg-[#00134d] flex items-center justify-center text-white mb-6 shadow-xl shadow-[#00134d]/20 group-hover:bg-[#00b5ad] transition-colors duration-500">
                            <Icon size={36} strokeWidth={1.5} className="md:w-10 md:h-10" />
                          </div>

                          <div className="text-center">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.5em] mb-2 block">Service Category</span>
                            <span className="text-6xl font-black text-[#00134d] leading-none tracking-tighter italic">0{i + 1}</span>
                          </div>

                          {/* Corner Technical Accents */}
                          <div className="absolute top-6 left-6 w-3 h-3 border-t-2 border-l-2 border-[#00b5ad]/30" />
                          <div className="absolute top-6 right-6 w-3 h-3 border-t-2 border-r-2 border-[#00b5ad]/30" />
                          <div className="absolute bottom-6 left-6 w-3 h-3 border-b-2 border-l-2 border-[#00b5ad]/30" />
                          <div className="absolute bottom-6 right-6 w-3 h-3 border-b-2 border-r-2 border-[#00b5ad]/30" />
                        </div>

                        {/* Floating Context Cards */}
                        <motion.div
                          animate={{ y: [0, -10, 0] }}
                          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                          className="absolute -top-4 right-0 p-5 bg-[#00134d] rounded-2xl shadow-xl border border-white/10"
                        >
                          <span className="text-[8px] font-black text-[#00b5ad] uppercase tracking-widest block mb-1">Impact Metric</span>
                          <span className="text-xl font-black text-white">{s.stat}</span>
                        </motion.div>

                        <motion.div
                          animate={{ y: [0, 10, 0] }}
                          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                          className="absolute -bottom-4 left-0 p-5 bg-white rounded-2xl shadow-xl border border-slate-100"
                        >
                          <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#00d993]" />
                            <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Active Ops</span>
                          </div>
                          <span className="text-sm font-black text-slate-900 mt-1 block tracking-tight">Enterprise Ready</span>
                        </motion.div>
                      </div>
                    </Reveal>
                  </div>

                  {/* Right Side: Professional Normalized Content */}
                  <div className="md:col-span-6 order-1 md:order-2">
                    <div className="max-w-xl">
                      <Reveal>
                        <div className="flex items-center gap-6 mb-8">
                          <div className="w-12 h-px bg-[#00b5ad]" />
                          <span className="text-[10px] font-black text-[#00b5ad] uppercase tracking-[0.6em] leading-none">{s.sub}</span>
                        </div>
                      </Reveal>

                      <Reveal delay={0.1}>
                        <h3 className="heading-xl text-slate-950 mb-8 tracking-tighter">
                          <span className="text-[#00b5ad] block mb-1">{s.titleLine1}</span>
                          <span className="block uppercase">{s.titleLine2}</span>
                        </h3>
                      </Reveal>

                      <Reveal delay={0.2}>
                        <p className="text-base md:text-lg text-slate-500 font-medium tracking-tight leading-relaxed mb-10 max-w-lg">
                          {s.desc}
                        </p>
                      </Reveal>

                      {/* Service Outcomes */}
                      <Reveal delay={0.3}>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {s.outcomes.map((outcome, oi) => (
                            <div key={oi} className="group p-4 bg-slate-50 border border-slate-100 rounded-xl hover:bg-white hover:shadow-lg hover:border-[#00b5ad]/20 transition-all">
                              <div className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-md bg-[#00134d] text-white flex items-center justify-center group-hover:bg-[#00b5ad] transition-colors">
                                  <CheckCircle2 size={12} />
                                </div>
                                <span className="text-[10px] font-black text-slate-900 uppercase tracking-tight">{outcome}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </Reveal>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Professional Progress Tracking Line */}
        <div className="absolute bottom-16 left-0 w-full px-12 z-40 flex items-center gap-8">
          <span className="text-[9px] font-black text-[#00134d] uppercase tracking-[0.4em] shrink-0">Service_Ecosystem</span>
          <div className="h-0.5 flex-grow bg-slate-100 rounded-full overflow-hidden relative">
            <motion.div
              style={{ scaleX: scrollYProgress }}
              className="h-full bg-[#00b5ad] origin-left"
            />
          </div>
          <div className="flex gap-4 shrink-0">
            {steps.map((_, index) => (
              <div key={index} className={`w-1 h-1 rounded-full transition-all duration-500 ${index <= activeStep ? 'bg-[#00b5ad] scale-150' : 'bg-slate-200'}`} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-white text-slate-900 selection:bg-[#00b5ad]/10 selection:text-[#00134d] font-sans">
      <Navbar />

      {/* Section 1: Hero (Growth-Focused) */}
      <section className="relative pt-24 lg:pt-40 overflow-hidden bg-white mesh-gradient-refined min-h-screen pb-0 mb-0">
        {/* Advanced Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] opacity-30"></div>
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-slate-50 rounded-full blur-[100px] opacity-50 animate-pulse"></div>

        <div className="max-w-[1400px] mx-auto px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="flex items-center gap-3 mb-6 group cursor-default">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00d993] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00b5ad]"></span>
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#00134d] transition-colors group-hover:text-[#00b5ad]">The Future of Digital Velocity</span>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="heading-xl mb-8">
                  <span className="text-gradient">WE BUILD</span> <br />
                  <span className="text-gradient-emerald">INNOVATION</span> <br />
                  THAT DISRUPTS.
                </h1>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-lg md:text-xl text-slate-500 mb-8 max-w-2xl leading-relaxed tracking-tight font-medium">
                  <span className="text-[#00134d] font-black">Sarpyx</span> is a high-velocity production studio engineering the next generation of market-disrupting digital ecosystems.
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="flex flex-wrap gap-8 items-center">
                  <button onClick={() => setIsModalOpen(true)} className="btn-sarpyx btn-primary btn-glow text-xs shadow-2xl flex items-center gap-4 group">
                    BUILD MY VISION <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-300" />
                  </button>
                  <div className="flex items-center gap-6 px-8 border-l border-slate-200">
                    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-[#00b5ad] shadow-sm relative overflow-hidden">
                      <Cpu size={20} className="animate-pulse" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest leading-none mb-1">Ecosystem Expertise</p>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">BUILT ON GLOBAL INDUSTRY STANDARDS</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
            {/* Collage Simulation: Technical Command Center */}
            <div className="lg:col-span-5 relative hidden lg:block perspective-1000">
              <div className="grid grid-cols-2 gap-6 relative">
                <div className="space-y-6">
                  {/* Card 1: Architectures (The Brain) */}
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    whileHover={{ rotateX: 5, rotateY: 5, scale: 1.02 }}
                    className="h-64 glass-card rounded-[32px] p-8 flex flex-col justify-end group cursor-default shadow-2xl animate-float-slow relative overflow-hidden tech-grid"
                  >
                    <div className="scanline" />
                    <div className="bracket-corner bracket-tl" />
                    <div className="bracket-corner bracket-tr" />
                    <div className="absolute top-6 left-8 flex items-center gap-2">
                      <div className="text-[9px] font-mono text-[#00b5ad] opacity-40">SYS_LINK: 0x4F2</div>
                      <div className="w-1 h-1 rounded-full bg-[#00d993] animate-pulse" />
                    </div>
                    <div className="w-14 h-14 bg-[#00134d] shadow-lg shadow-[#00134d]/20 rounded-2xl mb-6 flex items-center justify-center text-white relative z-10">
                      <Cpu size={24} className="animate-pulse" />
                    </div>
                    <p className="font-black text-slate-950 text-xl leading-tight relative z-10 uppercase tracking-tighter">Next-Gen <br /> Architectures</p>
                    <div className="mt-4 flex gap-1 relative z-10">
                      {[1, 2, 3, 4, 5].map(i => <div key={i} className="h-0.5 w-4 bg-[#00b5ad]/20 rounded-full" />)}
                    </div>
                  </motion.div>

                  {/* Card 2: Velocity (Engine) */}
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    whileHover={{ rotateX: -5, rotateY: 5, scale: 1.05 }}
                    className="h-48 bg-[#00b5ad] rounded-[32px] p-8 text-white flex flex-col justify-between shadow-xl shadow-[#00b5ad]/20 group cursor-default animate-float-medium relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 p-4 font-mono text-[8px] opacity-40">LATENCY: 12ms</div>
                    <div className="text-4xl font-black flex items-end gap-2">
                      10X <Zap size={20} className="text-[#00d993] mb-2 animate-bounce" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-2">Greater Velocity</p>
                      <div className="flex gap-1">
                        <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-white"
                            animate={{ width: ["0%", "100%"] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                <div className="space-y-6 pt-16">
                  {/* Card 3: Market Disruption (Terminal) */}
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    whileHover={{ rotateX: 5, rotateY: -5, scale: 1.05 }}
                    className="h-48 bg-slate-950 rounded-[32px] p-8 text-white flex flex-col justify-between shadow-2xl group cursor-default animate-float-slow relative overflow-hidden border border-white/5"
                  >
                    <div className="absolute inset-0 tech-grid opacity-20" />
                    <div className="flex justify-between items-start z-10">
                      <div className="text-[10px] font-mono text-[#00d993]">DEPLOY_ROOT_ACTIVE</div>
                      <ShieldCheck size={16} className="text-[#00d993] opacity-50" />
                    </div>
                    <div>
                      <div className="text-2xl font-black leading-tight z-10 mb-2">MARKET <br /> DISRUPTION</div>
                      <div className="flex gap-4 items-center">
                        <div className="flex gap-1">
                          <div className="w-1 h-1 bg-[#00d993] rounded-full" />
                          <div className="w-1 h-1 bg-[#00d993] rounded-full opacity-50" />
                          <div className="w-1 h-1 bg-[#00d993] rounded-full opacity-20" />
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Card 4: MVP Deployment (The Core) */}
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    whileHover={{ rotateX: -5, rotateY: -5, scale: 1.02 }}
                    className="h-64 glass-card rounded-[32px] p-8 flex flex-col justify-end group cursor-default shadow-2xl animate-float-medium relative overflow-hidden border border-slate-100 tech-grid"
                  >
                    <div className="bracket-corner bracket-bl" />
                    <div className="bracket-corner bracket-br" />
                    <div className="absolute top-8 right-8">
                      <Binary size={20} className="text-slate-200" />
                    </div>
                    <div className="w-14 h-14 bg-white border border-slate-100 rounded-2xl mb-6 flex items-center justify-center text-[#00b5ad] shadow-sm relative z-10">
                      <Terminal size={28} className="animate-pulse-soft" />
                    </div>
                    <p className="font-black text-slate-950 text-xl leading-tight relative z-10 uppercase tracking-tighter">Hyper-Rapid <br /> MVP Launch</p>
                    <div className="mt-4 flex gap-2 relative z-10">
                      <div className="text-[8px] font-mono p-1 bg-slate-50 border border-slate-200 rounded text-slate-400">V_CORE: 0.99</div>
                      <div className="text-[8px] font-mono p-1 bg-slate-50 border border-slate-200 rounded text-slate-400">SYNC: 100%</div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-4">
          <span className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-300">Scroll</span>
          <div className="w-px h-16 bg-slate-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-[#00b5ad] animate-[scroll_2s_infinite]" />
          </div>
        </div>
      </section>

      {/* Section 2: Core Expertise (Horizontal Scroll) */}
      <DesignProcessScroll />

      {/* Section 3: Featured Work (Large Grid) */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-12">
            <div className="max-w-2xl">
              <Reveal>
                <h2 className="heading-xl text-slate-950 mb-6">CASE <br /> STUDIES.</h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-2xl text-slate-500 font-medium tracking-tight border-l-4 border-[#00b5ad] pl-8">From strategy to market leadership â€” see how we deliver results.</p>
              </Reveal>
            </div>
            <Link href="/portfolio" className="btn-sarpyx btn-outline group">
              VIEW ALL PROJECTS <ArrowRight size={14} className="ml-3 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Reveal width="100%">
              <div className="group relative aspect-[16/11] bg-slate-100 rounded-[48px] overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-700">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 z-10" />
                <div className="absolute bottom-16 left-16 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 z-20">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="px-3 py-1 rounded-full bg-[#00b5ad] text-[9px] font-black uppercase tracking-widest text-white">SaaS</span>
                    <span className="px-3 py-1 rounded-full bg-white/10 text-[9px] font-black uppercase tracking-widest text-white backdrop-blur-md">Cloud</span>
                  </div>
                  <h3 className="text-4xl font-black text-white leading-none tracking-tighter">Scaling TechNova <br /> <span className="text-[#00b5ad]">by 240%.</span></h3>
                </div>
                {/* Visual Placeholder */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426')] bg-cover bg-center grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 opacity-40 group-hover:opacity-100" />
              </div>
            </Reveal>
            <Reveal width="100%" delay={0.1}>
              <div className="group relative aspect-[16/11] bg-slate-900 rounded-[48px] overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-700">
                <div className="absolute inset-0 bg-gradient-to-t from-[#00134d]/90 via-[#00134d]/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 z-10" />
                <div className="absolute bottom-16 left-16 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 z-20">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="px-3 py-1 rounded-full bg-white text-[9px] font-black uppercase tracking-widest text-[#00134d]">Retail</span>
                    <span className="px-3 py-1 rounded-full bg-[#00b5ad]/20 text-[9px] font-black uppercase tracking-widest text-[#00b5ad] backdrop-blur-md">Global</span>
                  </div>
                  <h3 className="text-4xl font-black text-white leading-none tracking-tighter">LuxeBranding <br /> <span className="text-[#00b5ad]">Optimization.</span></h3>
                </div>
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=2632')] bg-cover bg-center grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 opacity-40 group-hover:opacity-100" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 4: Website Design Process (Steps) - STICKY SCROLL LAYOUT */}
      <section className="py-24 bg-slate-950 text-white relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-500/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2" />
        </div>
        <div className="max-w-[1400px] mx-auto px-6 relative">

          <div className="flex flex-col lg:flex-row gap-20">
            {/* Sticky Left Column: Context & Title */}
            <div className="lg:w-1/3">
              <div className="sticky top-32">
                <Reveal>
                  <div className="inline-block px-4 py-2 rounded-full border border-[#00b5ad]/20 bg-[#00b5ad]/5 mb-6">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#00b5ad]">The Blueprint</span>
                  </div>
                  <h2 className="heading-xl mb-6">OUR WINNING <br /> <span className="text-[#00b5ad]">PROCESS.</span></h2>
                </Reveal>
                <Reveal delay={0.1}>
                  <p className="text-xl text-slate-400 font-medium leading-relaxed max-w-sm mb-12">
                    A systematic approach to digital dominance. We don't just build; we engineer outcomes through a rigorous, six-stage pipeline refined by years of elite deployments.
                  </p>
                </Reveal>

                {/* Decorative Tech Elements */}
                <Reveal delay={0.2}>
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-md max-w-xs">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-mono text-slate-400">SYS_STATUS</span>
                      <span className="text-[10px] font-mono text-[#00d993]">OPTIMAL</span>
                    </div>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-2/3 bg-[#00b5ad] animate-[pulse_3s_infinite]" />
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>

            {/* Scrollable Right Column: The Steps Pipeline */}
            <div className="lg:w-2/3 space-y-8">
              {[
                { step: "01", title: "Strategic Discovery", desc: "We deconstruct your market position and define ruthless objectives for dominance.", icon: "INIT_VECTOR" },
                { step: "02", title: "Architecture & Planning", desc: "Mapping the information hierarchy and technical infrastructure for scale.", icon: "BLUEPRINT_A" },
                { step: "03", title: "High-Fidelity Design", desc: "Crafting a world-class visual identity that commands authority and trust.", icon: "VISUAL_CORE" },
                { step: "04", title: "Full-Stack Development", desc: "Clean, performant code architecture built on the modern Sarpyx Stack.", icon: "SYSTEM_BUILD" },
                { step: "05", title: "Rigorous QA Testing", desc: "Stress-testing every interaction across devices to ensure zero failure rate.", icon: "STRESS_TEST" },
                { step: "06", title: "Global Deployment", desc: "Synchronized launch sequence with real-time performance monitoring.", icon: "LIFT_OFF" }
              ].map((p, i) => (
                <Reveal key={i} delay={i * 0.1} width="100%">
                  <div className="relative group p-10 md:p-12 rounded-[32px] border border-white/5 bg-white/5 backdrop-blur-sm hover:bg-[#00b5ad]/10 hover:border-[#00b5ad]/30 transition-all duration-500 flex flex-col md:flex-row gap-8 md:items-center overflow-hidden">

                    {/* Glass Reflection */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                    {/* Number Badge */}
                    <div className="w-20 h-20 rounded-2xl bg-[#00134d] flex items-center justify-center border border-white/10 shadow-2xl relative shrink-0 group-hover:scale-110 transition-transform duration-500">
                      <span className="text-3xl font-black text-white">{p.step}</span>
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#00b5ad] rounded-full border-2 border-slate-950" />
                    </div>

                    <div className="flex-grow relative z-10">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-[10px] font-mono text-[#00b5ad] tracking-widest px-2 py-1 rounded bg-[#00b5ad]/10 border border-[#00b5ad]/20">{p.icon}</span>
                      </div>
                      <h3 className="text-3xl font-black text-white mb-3 group-hover:text-[#00b5ad] transition-colors">{p.title}</h3>
                      <p className="text-slate-400 text-lg leading-relaxed font-medium group-hover:text-slate-300 transition-colors">{p.desc}</p>
                    </div>

                    {/* Animated Arrow */}
                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#00b5ad] group-hover:border-[#00b5ad] group-hover:text-white transition-all duration-500">
                      <ArrowRight size={20} className="-rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                    </div>

                    {/* Active Glow Corner */}
                    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[#00b5ad] rounded-full blur-[60px] opacity-0 group-hover:opacity-20 transition-opacity duration-700" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Results & Impact (Light Mode) */}
      <section className="py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="relative">
              <div className="aspect-square bg-slate-50 rounded-[80px] p-12 flex flex-col justify-center relative shadow-3xl shadow-slate-200/50 overflow-hidden group border border-slate-100">
                <div className="absolute top-0 left-0 w-64 h-64 bg-[#00b5ad]/5 blur-[80px] opacity-0 group-hover:opacity-100 transition-all duration-1000" />
                <Reveal>
                  <Star size={72} className="text-[#00134d] mb-8 fill-[#00b5ad] shadow-[#00b5ad]/20" />
                </Reveal>
                <Reveal delay={0.1}>
                  <p className="text-2xl md:text-3xl font-black text-slate-950 leading-[1.1] mb-8 italic tracking-tighter">
                    "Sarpyx transformed our digital presence. Their technical expertise coupled with strategic insight is unparalleled."
                  </p>
                </Reveal>
                <Reveal delay={0.2}>
                  <div className="flex items-center gap-8">
                    <div className="w-20 h-[2px] bg-[#00134d]" />
                    <div>
                      <p className="font-black uppercase tracking-[0.3em] text-[11px] text-slate-950 mb-1">Director of Digital</p>
                      <p className="text-[#00b5ad] text-[10px] font-black uppercase tracking-[0.2em]">GLOBAL SAAS CORP</p>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
            <div>
              <Reveal>
                <div className="inline-block px-4 py-2 rounded-full border border-[#00b5ad]/20 bg-[#00b5ad]/5 mb-8">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#00b5ad]">Measurable ROI</span>
                </div>
                <h2 className="heading-xl mb-10 uppercase">DATA-DRIVEN <br /> <span className="text-[#00b5ad]">IMPACT.</span></h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-xl text-slate-500 mb-12 leading-relaxed font-medium tracking-tight max-w-lg">
                  We don't guess. We engineer growth. Our methodology focuses on the vectors that actually move the needle for your business.
                </p>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Metric Card 1: Traffic (Light) */}
                <Reveal delay={0.2}>
                  <div className="relative p-8 bg-slate-50 rounded-[32px] border border-slate-200 overflow-hidden group hover:shadow-2xl hover:border-[#00b5ad]/30 transition-all duration-500 h-full">
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-[#00b5ad]/10 rounded-full blur-3xl group-hover:bg-[#00b5ad]/20 transition-colors" />

                    <div className="relative z-10 flex flex-col justify-between h-full">
                      <div className="flex justify-between items-start mb-6">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00134d]">Traffic</span>
                        <div className="flex items-center gap-1 text-[#00b5ad] bg-[#00b5ad]/10 px-2 py-1 rounded-full">
                          <ArrowRight size={10} className="-rotate-45" />
                          <span className="text-[10px] font-bold">Organic</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-5xl lg:text-6xl font-black text-slate-950 tracking-tighter mb-2 group-hover:text-[#00b5ad] transition-colors">+40%</div>
                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Avg. Session Increase</p>
                      </div>
                    </div>
                  </div>
                </Reveal>

                {/* Metric Card 2: Conversion (Dark) */}
                <Reveal delay={0.3}>
                  <div className="relative p-8 bg-[#00134d] rounded-[32px] border border-[#00134d] overflow-hidden group hover:shadow-2xl hover:shadow-[#00b5ad]/20 transition-all duration-500 h-full">
                    {/* Cinematic Background */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,181,173,0.2),transparent_50%)]" />
                    <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent" />

                    <div className="relative z-10 flex flex-col justify-between h-full">
                      <div className="flex justify-between items-start mb-6">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00b5ad]">Conversion</span>
                        <div className="flex items-center gap-1 text-white bg-white/10 px-2 py-1 rounded-full border border-white/5">
                          <ArrowRight size={10} className="-rotate-45" />
                          <span className="text-[10px] font-bold">Verified</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-5xl lg:text-6xl font-black text-white tracking-tighter mb-2 group-hover:text-[#00b5ad] transition-colors">56%</div>
                        <p className="text-xs text-white/60 font-bold uppercase tracking-widest">Lead Gen Lift</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Startup DNA / Core Philosophy */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-16">
            <Reveal width="100%">
              <h2 className="heading-lg mb-6">CORE PHILOSOPHY.</h2>
              <div className="flex justify-center gap-4">
                <div className="w-12 h-1.5 bg-[#00134d] rounded-full" />
                <div className="w-3 h-1.5 bg-[#00b5ad] rounded-full" />
                <div className="w-3 h-1.5 bg-[#00b5ad] rounded-full" />
              </div>
            </Reveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { title: "Velocity", desc: "Rapid deployment cycles.", id: "01", icon: Zap },
              { title: "Precision", desc: "Pixel-perfect engineering.", id: "02", icon: ShieldCheck },
              { title: "Innovation", desc: "Next-gen tech stacks.", id: "03", icon: Cpu },
              { title: "Impact", desc: "ROI-focused outcomes.", id: "04", icon: Star }
            ].map((item, i) => (
              <Reveal key={i} delay={i * 0.1} className="h-full rounded-[40px]" width="100%">
                <div className="bg-white p-10 rounded-[40px] border border-slate-200 hover:border-[#00b5ad] hover:shadow-[0_40px_80px_-20px_rgba(0,181,173,0.1)] hover:-translate-y-4 transition-all duration-700 cursor-pointer group h-full relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#00b5ad]/5 rounded-bl-[100px] transition-transform duration-700 group-hover:scale-150" />

                  <div className="flex justify-between items-start mb-8 relative z-10">
                    <div className="text-3xl font-black text-slate-100 group-hover:text-[#00134d]/20 transition-all duration-700 uppercase tracking-tighter">{item.id}</div>
                    <item.icon size={32} strokeWidth={1} className="text-slate-200 group-hover:text-[#00b5ad] group-hover:rotate-12 transition-all duration-700" />
                  </div>
                  <h3 className="text-3xl font-black text-slate-950 mb-3 group-hover:text-[#00b5ad] transition-colors relative z-10">{item.title}</h3>
                  <p className="text-slate-400 font-bold uppercase tracking-[0.1em] text-[10px] leading-tight relative z-10 group-hover:text-slate-500">{item.desc}</p>
                </div>
              </Reveal>
            ))}

          </div>
        </div>
      </section>

      {/* Section 7: FAQ Accordion */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <Reveal width="100%">
              <h2 className="heading-lg mb-10">FREQUENTLY <br /> <span className="text-[#00b5ad]">ASKED.</span></h2>
              <div className="flex justify-center gap-4">
                <div className="w-12 h-1.5 bg-[#00134d] rounded-full" />
                <div className="w-3 h-1.5 bg-slate-100 rounded-full" />
                <div className="w-3 h-1.5 bg-slate-100 rounded-full" />
              </div>
            </Reveal>
          </div>
          <div className="space-y-6">
            {[
              { q: "Do you specialize in early-stage startups?", a: "Examples are our DNA. We specialize in taking founders from 'Zero to One' with rapid MVP deployment, ensuring you hit market velocity before funding runs out." },
              { q: "How fast can you launch an MVP?", a: "Our hyper-optimized 'Sarpyx Stack' allows us to deploy production-ready MVPs in as little as 4-6 weeks, without compromising on scalability or security." },
              { q: "Do you offer equity-based partnerships?", a: "For select high-potential ventures, we offer hybrid equity/cash models. We invest our engineering resources into ideas we believe will disrupt the market." },
              { q: "Will I own the code/IP?", a: "Absolutely. Unlike traditional agencies that hold IP hostage, you own 100% of the codebase, design assets, and infrastructure credentials from Day 1." },
              { q: "Can you handle post-launch growth?", a: "We don't just build; we scale. Our 'Growth Vectoring' phase ensures your product is optimized for user acquisition, retention, and data-driven iteration immediately after launch." }
            ].map((faq, i) => (
              <Reveal key={i} delay={i * 0.05} width="100%">
                <div
                  className={`p-8 border transition-all duration-500 cursor-pointer group ${openFaq === i ? 'border-[#00b5ad] bg-slate-50 rounded-[40px]' : 'border-slate-200 rounded-[32px] hover:border-[#00b5ad] bg-white '}`}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-xl md:text-2xl font-black transition-colors ${openFaq === i ? 'text-slate-950' : 'text-slate-800 group-hover:text-slate-950'}`}>{faq.q}</span>
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${openFaq === i ? 'bg-[#00134d] text-white rotate-180' : 'bg-slate-50 group-hover:bg-[#00134d] group-hover:text-white'}`}>
                      <ChevronDown size={20} />
                    </div>
                  </div>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                        animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="text-lg text-slate-500 leading-relaxed font-medium">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Tech Stack - High End Chips */}
      <section className="py-24 bg-slate-950 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(0,181,173,0.15),transparent_50%)]" />

        {/* Digital Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000_70%,transparent_100%)] opacity-50" />
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <Reveal width="100%">
              <div className="inline-block px-6 py-2 border border-white/10 rounded-full mb-4">
                <p className="text-[10px] font-black uppercase tracking-[0.5em] text-[#00b5ad]">THE SARPYX STACK</p>
              </div>
              <h3 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">ENGINEERED FOR <span className="text-[#00b5ad]">PERFORMANCE.</span></h3>
            </Reveal>
          </div>

          {/* Architectural Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 1. Interface Layer */}
            <Reveal delay={0.1} width="100%">
              <div className="h-full bg-slate-950 border border-white/5 rounded-[32px] p-10 hover:border-[#00b5ad] transition-all duration-300 group cursor-default relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[#00b5ad]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-[#00134d] rounded-2xl flex items-center justify-center mb-8 border border-white/5 group-hover:scale-110 group-hover:bg-[#00b5ad] transition-all duration-300">
                    <Palette size={32} className="text-[#00b5ad] group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="text-xl font-black text-white uppercase tracking-tight mb-6">Interface Layer</h4>
                  <div className="flex flex-wrap justify-center gap-2">
                    {["Next.js 15", "React 19", "Tailwind CSS", "Framer Motion"].map((tech, t) => (
                      <span key={t} className="px-3 py-1 rounded-full border border-white/10 text-[10px] font-bold text-slate-400 uppercase tracking-wider group-hover:border-[#00b5ad]/30 group-hover:text-slate-200 transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* 2. Logic Layer */}
            <Reveal delay={0.2} width="100%">
              <div className="h-full bg-slate-950 border border-white/5 rounded-[32px] p-10 hover:border-[#00b5ad] transition-all duration-300 group cursor-default relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[#00b5ad]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-[#00134d] rounded-2xl flex items-center justify-center mb-8 border border-white/5 group-hover:scale-110 group-hover:bg-[#00b5ad] transition-all duration-300">
                    <Binary size={32} className="text-[#00b5ad] group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="text-xl font-black text-white uppercase tracking-tight mb-6">Logic Core</h4>
                  <div className="flex flex-wrap justify-center gap-2">
                    {["Node.js 22", "TypeScript 5", "PostgreSQL", "Supabase"].map((tech, t) => (
                      <span key={t} className="px-3 py-1 rounded-full border border-white/10 text-[10px] font-bold text-slate-400 uppercase tracking-wider group-hover:border-[#00b5ad]/30 group-hover:text-slate-200 transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* 3. Scale Layer */}
            <Reveal delay={0.3} width="100%">
              <div className="h-full bg-slate-950 border border-white/5 rounded-[32px] p-10 hover:border-[#00b5ad] transition-all duration-300 group cursor-default relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[#00b5ad]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-[#00134d] rounded-2xl flex items-center justify-center mb-8 border border-white/5 group-hover:scale-110 group-hover:bg-[#00b5ad] transition-all duration-300">
                    <Cpu size={32} className="text-[#00b5ad] group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="text-xl font-black text-white uppercase tracking-tight mb-6">Scale Infra</h4>
                  <div className="flex flex-wrap justify-center gap-2">
                    {["Vercel Edge", "Docker / K8s", "Amazon AWS", "Cloudflare"].map((tech, t) => (
                      <span key={t} className="px-3 py-1 rounded-full border border-white/10 text-[10px] font-bold text-slate-400 uppercase tracking-wider group-hover:border-[#00b5ad]/30 group-hover:text-slate-200 transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>


              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 9: Start A Conversation */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Subtle Background Pattern for Texture */}
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] opacity-30"></div>

        <div className="max-w-[1400px] mx-auto px-6 relative z-10">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

            {/* Left Column: All Content aligned Left */}
            <div className="space-y-12">
              <Reveal width="100%">
                <div className="inline-block px-4 py-2 rounded-full border border-[#00b5ad]/20 bg-[#00b5ad]/5 mb-8">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#00b5ad]">Let's Connect</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-black uppercase text-slate-950 leading-[0.9] mb-8 tracking-tighter">
                  READY TO <br /> <span className="text-[#00b5ad]">DOMINATE?</span>
                </h2>
                <p className="text-xl text-slate-500 leading-relaxed font-medium max-w-lg mb-12">
                  Stop settling for average. Let's engineer your next digital breakthrough. Our team is ready to transform your vision into reality.
                </p>

                <div className="h-1 w-24 bg-[#00134d] rounded-full mb-12" />
              </Reveal>

              {/* Contact Methods Grid */}
              <Reveal delay={0.2} width="100%">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                  <div className="group">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-[#00134d] mb-4 group-hover:bg-[#00134d] group-hover:text-white transition-all duration-300">
                      <Mail size={24} strokeWidth={1.5} />
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Email Us</p>
                    <a href="mailto:Ishu@sarpyx.com" className="text-lg font-black text-slate-950 hover:text-[#00b5ad] transition-colors block">Ishu@sarpyx.com</a>
                  </div>

                  <div className="group">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-[#00134d] mb-4 group-hover:bg-[#00134d] group-hover:text-white transition-all duration-300">
                      <Smartphone size={24} strokeWidth={1.5} />
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Call Us</p>
                    <a href="tel:+919758950611" className="text-lg font-black text-slate-950 hover:text-[#00b5ad] transition-colors block">+91 9758950611</a>
                  </div>
                </div>
              </Reveal>

              {/* Stats Row */}
              <Reveal delay={0.3} width="100%">
                <div className="py-8 border-t border-slate-200">
                  <div className="flex gap-12">
                    {[
                      { value: "< 24H", label: "Response" },
                      { value: "340%", label: "Avg. ROI" },
                      { value: "100%", label: "Retention" }
                    ].map((stat, i) => (
                      <div key={i}>
                        <div className="text-3xl font-black text-[#00134d] mb-1">{stat.value}</div>
                        <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Prominent Form Card */}
            <div>
              <Reveal delay={0.4} width="100%">
                <div className="bg-white border border-slate-200 rounded-[40px] p-8 md:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#00b5ad]/5 rounded-bl-[100px]" />

                  <div className="relative z-10">
                    <h3 className="text-3xl font-black text-slate-950 mb-2 uppercase tracking-tighter">Send a Message</h3>
                    <p className="text-sm text-slate-400 font-medium mb-10">Fill out the form and we'll get back to you within 24 hours.</p>

                    <form className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Full Name</label>
                          <input
                            type="text"
                            placeholder="John Doe"
                            className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-950 font-medium outline-none focus:bg-white focus:border-[#00b5ad] focus:ring-4 focus:ring-[#00b5ad]/5 transition-all placeholder:text-slate-300"
                          />
                        </div>
                        <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Email</label>
                          <input
                            type="email"
                            placeholder="john@company.com"
                            className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-950 font-medium outline-none focus:bg-white focus:border-[#00b5ad] focus:ring-4 focus:ring-[#00b5ad]/5 transition-all placeholder:text-slate-300"
                          />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Company</label>
                        <input
                          type="text"
                          placeholder="Your Company"
                          className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-950 font-medium outline-none focus:bg-white focus:border-[#00b5ad] focus:ring-4 focus:ring-[#00b5ad]/5 transition-all placeholder:text-slate-300"
                        />
                      </div>

                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Message</label>
                        <textarea
                          placeholder="Tell us about your project..."
                          rows={4}
                          className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-950 font-medium outline-none focus:bg-white focus:border-[#00b5ad] focus:ring-4 focus:ring-[#00b5ad]/5 transition-all resize-none placeholder:text-slate-300"
                        ></textarea>
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="w-full btn-sarpyx btn-primary py-5 text-[11px] tracking-[0.3em] rounded-2xl shadow-xl shadow-[#00134d]/10 hover:shadow-2xl hover:shadow-[#00134d]/20 transition-all group flex items-center justify-center gap-3 mt-4"
                      >
                        SEND MESSAGE
                        <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                      </button>
                    </form>
                  </div>
                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      <Footer />
      <ProposalModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main >
  );
}
