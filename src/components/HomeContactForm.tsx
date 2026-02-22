"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, ChevronDown, MessageSquare } from "lucide-react"

const projectTypes = [
    "Looking for Web Development",
    "Looking for App Development",
    "Looking for SEO / Marketing",
    "Looking for Design / Branding",
    "Other / General Partnership"
]

export function HomeContactForm() {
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
        <div className="relative z-10">
            <AnimatePresence mode="wait">
                {!isSubmitted ? (
                    <motion.div
                        key="form"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                    >
                        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                                <div className="space-y-1 group">
                                    <input
                                        required
                                        name="name"
                                        type="text"
                                        placeholder="Your Name"
                                        className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl bg-white dark:bg-slate-800/50 border border-gray-200 dark:border-white/5 text-gray-900 dark:text-white text-base placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none focus:border-sarpyx-orange/50 focus:ring-1 focus:ring-sarpyx-orange/20 transition-all duration-300 font-bold"
                                    />
                                </div>
                                <div className="space-y-1 group">
                                    <input
                                        required
                                        name="email"
                                        type="email"
                                        placeholder="Email Address"
                                        className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl bg-white dark:bg-slate-800/50 border border-gray-200 dark:border-white/5 text-gray-900 dark:text-white text-base placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none focus:border-sarpyx-orange/50 focus:ring-1 focus:ring-sarpyx-orange/20 transition-all duration-300 font-bold"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1 group relative" ref={dropdownRef}>
                                <button
                                    type="button"
                                    onClick={() => setIsProjectDropdownOpen(!isProjectDropdownOpen)}
                                    className="w-full px-4 py-3.5 sm:py-4 rounded-xl bg-white dark:bg-slate-800/50 border border-gray-200 dark:border-white/5 hover:border-sarpyx-orange/30 focus:border-sarpyx-orange/50 transition-all outline-none font-bold text-gray-900 dark:text-white text-sm flex items-center justify-between text-left group/btn"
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
                                                            <motion.div layoutId="active-check-home" className="w-1.5 h-1.5 rounded-full bg-white" />
                                                        )}
                                                    </button>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            <div className="space-y-1 group">
                                <textarea
                                    required
                                    name="message"
                                    rows={4}
                                    placeholder="Tell us about your project..."
                                    className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl bg-white dark:bg-slate-800/50 border border-gray-200 dark:border-white/5 text-gray-900 dark:text-white text-base placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none focus:border-sarpyx-orange/50 focus:ring-1 focus:ring-sarpyx-orange/20 transition-all duration-300 resize-none min-h-[120px] font-bold"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-sarpyx-orange hover:bg-sarpyx-orange-dark text-white py-4 sm:py-5 shadow-xl flex items-center justify-center gap-3 sm:gap-4 hover:-translate-y-1 transition-all group uppercase tracking-[0.2em] text-[10px] sm:text-xs font-black rounded-lg active:scale-95 relative z-20 disabled:opacity-50 disabled:cursor-not-allowed"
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
                        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-[280px] mx-auto font-medium">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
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
    )
}
