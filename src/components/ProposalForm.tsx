"use client"

import { useState } from "react"
import { ArrowRight, CheckCircle2, Loader2, Globe, User, Mail, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

export function ProposalForm() {
    const [step, setStep] = useState(1)
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        service: "Development",
        message: ""
    })
    const [focusedInput, setFocusedInput] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        await new Promise(resolve => setTimeout(resolve, 1500))
        setIsSubmitting(false)
        setStep(2)
    }

    return (
        <div className="relative group perspective-[1000px]">
            {/* Pop-up Shadow Effect */}
            <div className="absolute top-4 left-4 w-full h-full bg-black/5 rounded-2xl -z-10 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1" />
            <div className="absolute -inset-0.5 bg-gradient-to-br from-[#00134d] to-[#00b5ad] rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-500" />

            <div className="relative bg-white overflow-hidden shadow-[0_20px_50px_rgba(0,181,173,0.15)] border border-slate-100 ring-1 ring-black/5">
                {step === 1 ? (
                    <div className="p-8">
                        <div className="text-center mb-8 relative">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00b5ad]/5 text-[#00b5ad] text-[10px] font-bold uppercase tracking-wider mb-3 border border-[#00b5ad]/20 shadow-sm">
                                <Sparkles className="w-3 h-3" />
                                Let's Build Together
                            </div>
                            <h3 className="text-3xl font-black text-slate-950 leading-tight mb-2 tracking-tight">
                                Request a <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00134d] to-[#00b5ad]">Free Proposal</span>
                            </h3>
                            <p className="text-slate-500 font-medium text-sm">
                                Share your goals. We'll handle the rest.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                <div className={cn(
                                    "relative group transition-all duration-300 transform",
                                    focusedInput === "name" ? "scale-[1.02]" : ""
                                )}>
                                    <div className="absolute left-4 top-3.5 flex items-center justify-center w-6 h-6 rounded-full bg-[#00b5ad]/10 text-[#00b5ad]">
                                        <User className="w-3.5 h-3.5" />
                                    </div>
                                    <input
                                        required
                                        type="text"
                                        onFocus={() => setFocusedInput("name")}
                                        onBlur={() => setFocusedInput(null)}
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-slate-100 rounded-xl text-sm font-bold text-slate-950 placeholder:text-slate-400 outline-none focus:border-[#00b5ad] focus:bg-white transition-all shadow-sm"
                                        placeholder="Full Name"
                                    />
                                </div>
                                <div className={cn(
                                    "relative group transition-all duration-300 transform",
                                    focusedInput === "phone" ? "scale-[1.02]" : ""
                                )}>
                                    <div className="absolute left-4 top-3.5 flex items-center justify-center w-6 h-6 rounded-full bg-[#00b5ad]/10 text-[#00b5ad]">
                                        <Globe className="w-3.5 h-3.5" />
                                    </div>
                                    <input
                                        required
                                        type="tel"
                                        onFocus={() => setFocusedInput("phone")}
                                        onBlur={() => setFocusedInput(null)}
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-slate-100 rounded-xl text-sm font-bold text-slate-950 placeholder:text-slate-400 outline-none focus:border-[#00b5ad] focus:bg-white transition-all shadow-sm"
                                        placeholder="Phone Number"
                                    />
                                </div>
                            </div>

                            <div className={cn(
                                "relative group transition-all duration-300 transform",
                                focusedInput === "email" ? "scale-[1.02]" : ""
                            )}>
                                <div className="absolute left-4 top-3.5 flex items-center justify-center w-6 h-6 rounded-full bg-[#00b5ad]/10 text-[#00b5ad]">
                                    <Mail className="w-3.5 h-3.5" />
                                </div>
                                <input
                                    required
                                    type="email"
                                    onFocus={() => setFocusedInput("email")}
                                    onBlur={() => setFocusedInput(null)}
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-slate-100 rounded-xl text-sm font-bold text-slate-950 placeholder:text-slate-400 outline-none focus:border-[#00b5ad] focus:bg-white transition-all shadow-sm"
                                    placeholder="Work Email Address"
                                />
                            </div>

                            {/* Service Selection */}
                            <div className="grid grid-cols-3 gap-2">
                                {['Development', 'Marketing', 'Design'].map((svc) => (
                                    <button
                                        key={svc}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, service: svc })}
                                        className={cn(
                                            "py-2.5 px-2 rounded-xl text-[10px] font-black uppercase tracking-wider border-2 transition-all",
                                            formData.service === svc
                                                ? "bg-[#00134d] border-[#00134d] text-white shadow-md transform scale-[1.02]"
                                                : "bg-slate-50 border-slate-100 text-slate-500 hover:border-[#00b5ad] hover:text-[#00b5ad]"
                                        )}
                                    >
                                        {svc}
                                    </button>
                                ))}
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
                                    className="w-full px-4 py-3.5 bg-slate-50 border-2 border-slate-100 rounded-xl text-sm font-bold text-slate-950 placeholder:text-slate-400 outline-none focus:border-[#00b5ad] focus:bg-white transition-all shadow-sm resize-none"
                                    placeholder="Tell us a bit about your project..."
                                />
                            </div>

                            <button
                                disabled={isSubmitting}
                                type="submit"
                                className="w-full bg-[#00b5ad] hover:bg-[#009e97] text-white rounded-xl py-4 text-base font-black uppercase tracking-wider transition-all shadow-[0_10px_20px_rgba(0,181,173,0.3)] hover:shadow-[0_15px_25px_rgba(0,181,173,0.4)] transform hover:-translate-y-0.5 active:translate-y-0 relative overflow-hidden group/btn"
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

                            <p className="text-slate-400 text-xs text-center font-semibold">
                                100% Privacy. No spam.
                            </p>
                        </form>
                    </div>
                ) : (
                    <div className="py-16 px-8 flex flex-col items-center text-center animate-in fade-in zoom-in duration-300 bg-white">
                        <div className="w-20 h-20 bg-gradient-to-br from-[#00b5ad] to-[#00134d] text-white rounded-full flex items-center justify-center mb-6 shadow-lg shadow-[#00b5ad]/30">
                            <CheckCircle2 size={40} />
                        </div>
                        <h3 className="text-2xl font-black text-slate-950 mb-2">
                            Request Received!
                        </h3>
                        <p className="text-slate-500 text-sm max-w-[260px] mx-auto mb-8 font-medium leading-relaxed">
                            Thanks, <span className="text-[#00b5ad] font-bold">{formData.name}</span>. We'll be in touch regarding your <span className="text-[#00134d] font-bold">{formData.service}</span> needs shortly.
                        </p>
                        <button
                            onClick={() => setStep(1)}
                            className="px-6 py-2 rounded-full bg-slate-50 text-slate-500 font-bold text-xs hover:bg-slate-100 hover:text-[#00134d] transition-colors"
                        >
                            Start New Request
                        </button>
                    </div>
                )}

                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#00134d] via-[#00b5ad] to-[#00134d]" />
            </div>
        </div>
    )
}
