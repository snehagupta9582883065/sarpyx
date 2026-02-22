import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { Reveal } from "@/components/Animations/Reveal"

export default function TermsOfService() {
    return (
        <main className="min-h-screen bg-gray-50 dark:bg-sarpyx-dark text-gray-900 dark:text-white transition-colors duration-300">
            <Navbar />

            <section className="pt-32 pb-16 px-6">
                <div className="container max-w-3xl mx-auto">
                    <Reveal width="100%">
                        <div className="text-center mb-10 sm:mb-12 border-b border-gray-200 dark:border-white/5 pb-8 sm:pb-10">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-serif mb-4 text-gray-900 dark:text-white">Terms of Service</h1>
                            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 font-medium">
                                Last updated: {new Date().toLocaleDateString()}
                            </p>
                        </div>
                    </Reveal>

                    <Reveal delay={0.1} width="100%">
                        <div className="prose prose-base sm:prose-lg dark:prose-invert prose-slate max-w-none prose-headings:font-bold prose-headings:text-gray-900 dark:prose-headings:text-white prose-a:text-sarpyx-orange hover:prose-a:text-sarpyx-orange-dark transition-colors">
                            <p className="lead text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8 sm:mb-10 font-medium">
                                Please read these Terms of Service (&quot;Terms&quot;, &quot;Terms of Service&quot;) carefully before using the Sarpyx website. By accessing or using our Service, you agree to be bound by these Terms.
                            </p>

                            <div className="bg-white dark:bg-sarpyx-dark-card p-8 rounded-2xl border border-gray-200 dark:border-white/5 mb-12">
                                <h3 className="text-lg font-bold mb-3 text-sarpyx-orange mt-0">Agreement to Terms</h3>
                                <p className="mb-0 text-gray-600 dark:text-gray-400">
                                    Your access to and use of the Service is conditioned on your acceptance of and compliance with these Terms. These Terms apply to all visitors, users, and others who access or use the Service.
                                </p>
                            </div>

                            <h3>1. Intellectual Property</h3>
                            <p>
                                The Service and its original content, features, and functionality are and will remain the exclusive property of Sarpyx and its licensors. The Service is protected by copyright, trademark, and other laws of both India and foreign countries.
                            </p>

                            <h3>2. Use License</h3>
                            <p>
                                Permission is granted to temporarily download one copy of the materials (information or software) on Sarpyx&apos;s website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                            </p>
                            <ul>
                                <li>modify or copy the materials;</li>
                                <li>use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
                                <li>attempt to decompile or reverse engineer any software contained on Sarpyx&apos;s website;</li>
                            </ul>

                            <h3>3. Links To Other Web Sites</h3>
                            <p>
                                Our Service may contain links to third-party web sites or services that are not owned or controlled by Sarpyx. Sarpyx has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third-party web sites or services.
                            </p>

                            <h3>4. Limitation of Liability</h3>
                            <p>
                                In no event shall Sarpyx, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
                            </p>

                            <h3>5. Governing Law</h3>
                            <p>
                                These Terms shall be governed and construed in accordance with the laws of India, without regard to its conflict of law provisions.
                            </p>

                            <h3>6. Changes</h3>
                            <p>
                                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. What constitutes a material change will be determined at our sole discretion. By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms.
                            </p>

                            <hr className="my-12 border-gray-200 dark:border-white/5" />

                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                If you have any questions about these Terms, please <a href="/contact">contact us</a>.
                            </p>
                        </div>
                    </Reveal>
                </div>
            </section>

            <Footer />
        </main>
    )
}
