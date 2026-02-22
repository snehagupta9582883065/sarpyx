import { useState, useRef, useEffect } from "react"
import { ArrowRight, CheckCircle2, Loader2, Phone, User, Mail, Sparkles, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"

const projectTypes = [
    "Web Development",
    "Mobile App Development",
    "E-Commerce Solutions",
    "SEO & Digital Marketing",
    "UI/UX Design",
    "Other Services"
]

export function ProposalForm() {
    const [step, setStep] = useState(1)
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
        projectType: projectTypes[0]
    })
    const [focusedInput, setFocusedInput] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isProjectDropdownOpen, setIsProjectDropdownOpen] = useState(false)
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    // Combine phone with message for clarity if the API expects only specific fields
                    message: `Phone: ${formData.phone}\n\nMessage: ${formData.message}`
                })
            })

            if (response.ok) {
                setStep(2)
            } else {
                console.error("Failed to send proposal request")
                alert("Something went wrong. Please try again.")
            }
        } catch (error) {
            console.error("Error submitting proposal:", error)
            alert("Connection error. Please check your internet.")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="relative group perspective-[1000px]">
            {/* Pop-up Shadow Effect */}
            <div className="absolute top-4 left-4 w-full h-full bg-black/5 dark:bg-white/5 rounded-2xl -z-10 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1" />
            <div className="absolute -inset-0.5 bg-gradient-to-br from-sarpyx-orange/40 to-sarpyx-orange-dark rounded-2xl blur opacity-30 dark:opacity-50 group-hover:opacity-50 dark:group-hover:opacity-60 transition duration-500" />

            <div className="relative bg-white dark:bg-zinc-900 overflow-visible shadow-[0_20px_50px_rgba(0,181,173,0.15)] dark:shadow-[0_25px_60px_rgba(0,0,0,0.5)] border border-slate-100 dark:border-zinc-700 ring-1 ring-black/5 dark:ring-white/5 rounded-2xl">
                {step === 1 ? (
                    <div className="p-8">
                        <div className="text-center mb-8 relative">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sarpyx-orange/10 dark:bg-sarpyx-orange/20 text-sarpyx-orange text-[10px] font-bold uppercase tracking-wider mb-3 border border-sarpyx-orange/20 dark:border-sarpyx-orange/30 shadow-sm">
                                <Sparkles className="w-3 h-3" />
                                Let's Build Together
                            </div>
                            <h3 className="text-3xl font-black text-slate-950 dark:text-white leading-tight mb-2 tracking-tight">
                                Request a <span className="text-transparent bg-clip-text bg-gradient-to-r from-sarpyx-orange-dark to-sarpyx-orange">Free Proposal</span>
                            </h3>
                            <p className="text-slate-500 dark:text-gray-400 font-medium text-sm">
                                Share your goals. We'll handle the rest.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                <div className={cn(
                                    "relative group transition-all duration-300 transform",
                                    focusedInput === "name" ? "scale-[1.02]" : ""
                                )}>
                                    <div className="absolute left-4 top-3.5 flex items-center justify-center w-6 h-6 rounded-full bg-sarpyx-orange/10 dark:bg-sarpyx-orange/20 text-sarpyx-orange">
                                        <User className="w-3.5 h-3.5" />
                                    </div>
                                    <input
                                        required
                                        type="text"
                                        onFocus={() => setFocusedInput("name")}
                                        onBlur={() => setFocusedInput(null)}
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-zinc-800/80 border-2 border-slate-100 dark:border-zinc-600 rounded-xl text-sm font-bold text-slate-950 dark:text-white placeholder:text-slate-400 dark:placeholder:text-gray-500 outline-none focus:border-sarpyx-orange dark:focus:border-sarpyx-orange focus:bg-white dark:focus:bg-zinc-800 transition-all shadow-sm"
                                        placeholder="Full Name"
                                    />
                                </div>
                                <div className={cn(
                                    "relative group transition-all duration-300 transform",
                                    focusedInput === "phone" ? "scale-[1.02]" : ""
                                )}>
                                    <div className="absolute left-4 top-3.5 flex items-center justify-center w-6 h-6 rounded-full bg-sarpyx-orange/10 dark:bg-sarpyx-orange/20 text-sarpyx-orange">
                                        <Phone className="w-3.5 h-3.5" />
                                    </div>
                                    <input
                                        required
                                        type="tel"
                                        onFocus={() => setFocusedInput("phone")}
                                        onBlur={() => setFocusedInput(null)}
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-zinc-800/80 border-2 border-slate-100 dark:border-zinc-600 rounded-xl text-sm font-bold text-slate-950 dark:text-white placeholder:text-slate-400 dark:placeholder:text-gray-500 outline-none focus:border-sarpyx-orange dark:focus:border-sarpyx-orange focus:bg-white dark:focus:bg-zinc-800 transition-all shadow-sm"
                                        placeholder="Phone Number"
                                    />
                                </div>
                            </div>

                            <div className={cn(
                                "relative group transition-all duration-300 transform",
                                focusedInput === "email" ? "scale-[1.02]" : ""
                            )}>
                                <div className="absolute left-4 top-3.5 flex items-center justify-center w-6 h-6 rounded-full bg-sarpyx-orange/10 dark:bg-sarpyx-orange/20 text-sarpyx-orange">
                                    <Mail className="w-3.5 h-3.5" />
                                </div>
                                <input
                                    required
                                    type="email"
                                    onFocus={() => setFocusedInput("email")}
                                    onBlur={() => setFocusedInput(null)}
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-zinc-800/80 border-2 border-slate-100 dark:border-zinc-600 rounded-xl text-sm font-bold text-slate-950 dark:text-white placeholder:text-slate-400 dark:placeholder:text-gray-500 outline-none focus:border-sarpyx-orange dark:focus:border-sarpyx-orange focus:bg-white dark:focus:bg-zinc-800 transition-all shadow-sm"
                                    placeholder="Work Email Address"
                                />
                            </div>

                            {/* Custom Project Type Dropdown */}
                            <div className="relative" ref={dropdownRef}>
                                <button
                                    type="button"
                                    onClick={() => setIsProjectDropdownOpen(!isProjectDropdownOpen)}
                                    className={cn(
                                        "w-full px-4 py-3.5 bg-slate-50 dark:bg-zinc-800/80 border-2 border-slate-100 dark:border-zinc-600 rounded-xl text-sm font-bold text-slate-950 dark:text-white transition-all shadow-sm flex items-center justify-between outline-none",
                                        isProjectDropdownOpen ? "border-sarpyx-orange dark:border-sarpyx-orange bg-white dark:bg-zinc-800 scale-[1.02]" : "hover:border-sarpyx-orange/30"
                                    )}
                                >
                                    <span className="truncate">{formData.projectType}</span>
                                    <ChevronDown className={cn("w-4 h-4 text-slate-400 transition-transform duration-300", isProjectDropdownOpen && "rotate-180 text-sarpyx-orange")} />
                                </button>

                                <AnimatePresence>
                                    {isProjectDropdownOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="absolute left-0 right-0 top-full mt-2 z-50 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 rounded-xl shadow-2xl overflow-hidden backdrop-blur-xl"
                                        >
                                            <div className="py-1">
                                                {projectTypes.map((type) => (
                                                    <button
                                                        key={type}
                                                        type="button"
                                                        onClick={() => {
                                                            setFormData({ ...formData, projectType: type })
                                                            setIsProjectDropdownOpen(false)
                                                        }}
                                                        className={cn(
                                                            "w-full px-5 py-3 text-left text-xs font-bold transition-colors flex items-center justify-between",
                                                            formData.projectType === type
                                                                ? "bg-sarpyx-orange text-white"
                                                                : "text-slate-600 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-zinc-800 hover:text-sarpyx-orange"
                                                        )}
                                                    >
                                                        {type}
                                                        {formData.projectType === type && (
                                                            <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                        )}
                                                    </button>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            <div className={cn(
                                "relative group transition-all duration-300 transform",
                                focusedInput === "message" ? "scale-[1.02]" : ""
                            )}>
                                <textarea
                                    rows={3}
                                    onFocus={() => setFocusedInput("message")}
                                    onBlur={() => setFocusedInput(null)}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full px-4 py-3.5 bg-slate-50 dark:bg-zinc-800/80 border-2 border-slate-100 dark:border-zinc-600 rounded-xl text-sm font-bold text-slate-950 dark:text-white placeholder:text-slate-400 dark:placeholder:text-gray-500 outline-none focus:border-sarpyx-orange dark:focus:border-sarpyx-orange focus:bg-white dark:focus:bg-zinc-800 transition-all shadow-sm resize-none"
                                    placeholder="Tell us about your project..."
                                />
                            </div>

                            <button
                                disabled={isSubmitting}
                                type="submit"
                                className="w-full bg-sarpyx-orange hover:bg-sarpyx-orange-dark text-white rounded-xl py-4 text-base font-black uppercase tracking-wider transition-all shadow-[0_10px_20px_rgba(46,204,183,0.3)] dark:shadow-[0_10px_30px_rgba(46,204,183,0.4)] hover:shadow-[0_15px_25px_rgba(46,204,183,0.4)] dark:hover:shadow-[0_15px_35px_rgba(46,204,183,0.5)] transform hover:-translate-y-0.5 active:translate-y-0 relative overflow-hidden group/btn"
                            >
                                <span className={cn("relative z-10 flex items-center justify-center gap-2", isSubmitting && "opacity-0")}>
                                    Submit Request
                                    <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                                </span>
                                {isSubmitting && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Loader2 className="w-6 h-6 animate-spin text-white" />
                                    </div>
                                )}
                            </button>

                            <p className="text-slate-400 dark:text-gray-500 text-xs text-center font-semibold">
                                100% Privacy. No spam.
                            </p>
                        </form>
                    </div>
                ) : (
                    <div className="py-16 px-8 flex flex-col items-center text-center animate-in fade-in zoom-in duration-300 bg-white dark:bg-zinc-900 rounded-2xl">
                        <div className="w-20 h-20 bg-gradient-to-br from-sarpyx-orange to-sarpyx-orange-dark text-white rounded-full flex items-center justify-center mb-6 shadow-lg shadow-[0_0_30px_rgba(46,204,183,0.3)]">
                            <CheckCircle2 size={40} />
                        </div>
                        <h3 className="text-2xl font-black text-slate-950 dark:text-white mb-2">
                            Request Received!
                        </h3>
                        <p className="text-slate-500 dark:text-gray-400 text-sm max-w-[260px] mx-auto mb-8 font-medium leading-relaxed">
                            Thanks, <span className="text-sarpyx-orange font-bold">{formData.name}</span>. We'll be in touch shortly.
                        </p>
                        <button
                            onClick={() => setStep(1)}
                            className="px-6 py-2 rounded-full bg-slate-50 dark:bg-zinc-800 text-slate-500 dark:text-gray-400 font-bold text-xs hover:bg-slate-100 dark:hover:bg-zinc-700 hover:text-sarpyx-orange dark:hover:text-sarpyx-orange transition-colors"
                        >
                            Start New Request
                        </button>
                    </div>
                )}

                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-sarpyx-orange-dark via-sarpyx-orange to-sarpyx-orange-dark rounded-t-2xl" />
            </div>
        </div>
    )
}
