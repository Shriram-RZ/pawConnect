"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, slideInLeft, slideInRight } from "@/lib/animations";
import { HiMail, HiPhone, HiLocationMarker } from "react-icons/hi";
import { FaTwitter, FaLinkedin, FaGithub, FaDribbble } from "react-icons/fa";
import { useState, FormEvent } from "react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1500));

        alert("Message sent. We'll be in touch soon.");
        setFormData({ name: "", email: "", message: "" });
        setIsSubmitting(false);
    };

    return (
        <section id="contact" className="py-32 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-grey/5 rounded-full blur-[150px] -z-10" />

            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="text-center mb-16"
                >
                    <motion.p variants={fadeInUp} className="text-accent font-semibold mb-4 uppercase tracking-wider">
                        Get In Touch
                    </motion.p>
                    <motion.h2
                        variants={fadeInUp}
                        className="text-4xl md:text-6xl font-bold mb-6"
                    >
                        Let's Build Something{" "}
                        <span className="text-accent">
                            Bold
                        </span>
                    </motion.h2>
                    <motion.p
                        variants={fadeInUp}
                        className="text-foreground/70 text-lg max-w-2xl mx-auto"
                    >
                        Got a vision? We've got the skills. Let's turn your ideas into reality.
                    </motion.p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={slideInLeft}
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-foreground/80 mb-2">
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl glass-dark border border-white/10 focus:border-accent focus:outline-none text-foreground placeholder:text-foreground/40 transition-colors"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-foreground/80 mb-2">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl glass-dark border border-white/10 focus:border-accent focus:outline-none text-foreground placeholder:text-foreground/40 transition-colors"
                                    placeholder="hello@yourcompany.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-foreground/80 mb-2">
                                    Your Message
                                </label>
                                <textarea
                                    id="message"
                                    required
                                    rows={6}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl glass-dark border border-white/10 focus:border-accent focus:outline-none text-foreground placeholder:text-foreground/40 resize-none transition-colors"
                                    placeholder="I need help with..."
                                />
                            </div>

                            <motion.button
                                type="submit"
                                disabled={isSubmitting}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full px-8 py-4 rounded-full bg-foreground text-background font-semibold hover:bg-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? "Sending..." : "Send Message"}
                            </motion.button>
                        </form>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={slideInRight}
                        className="space-y-8"
                    >
                        {/* Contact Details */}
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-grey to-accent flex items-center justify-center flex-shrink-0">
                                    <HiMail className="text-xl text-white" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-foreground mb-1">Email</h3>
                                    <p className="text-foreground/70">hello@rogues.studio</p>
                                    <p className="text-foreground/70">projects@rogues.studio</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-grey to-accent flex items-center justify-center flex-shrink-0">
                                    <HiPhone className="text-xl text-white" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                                    <p className="text-foreground/70">+1 (555) 000-0000</p>
                                    <p className="text-foreground/70">+1 (555) 111-1111</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-grey to-accent flex items-center justify-center flex-shrink-0">
                                    <HiLocationMarker className="text-xl text-white" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-foreground mb-1">Office</h3>
                                    <p className="text-foreground/70">456 Creative District</p>
                                    <p className="text-foreground/70">New York, NY 10013</p>
                                </div>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="glass-dark rounded-2xl p-8">
                            <h3 className="font-semibold text-foreground mb-4">Follow the Rebellion</h3>
                            <div className="flex gap-4">
                                {[
                                    { Icon: FaTwitter, href: "#", label: "Twitter" },
                                    { Icon: FaLinkedin, href: "#", label: "LinkedIn" },
                                    { Icon: FaGithub, href: "#", label: "GitHub" },
                                    { Icon: FaDribbble, href: "#", label: "Dribbble" },
                                ].map(({ Icon, href, label }) => (
                                    <motion.a
                                        key={label}
                                        href={href}
                                        whileHover={{ scale: 1.1, y: -2 }}
                                        whileTap={{ scale: 0.9 }}
                                        className="w-12 h-12 rounded-xl glass flex items-center justify-center text-foreground/70 hover:text-foreground hover:bg-white/10 transition-colors"
                                        aria-label={label}
                                    >
                                        <Icon className="text-xl" />
                                    </motion.a>
                                ))}
                            </div>
                        </div>

                        {/* CTA Card */}
                        <div className="glass-dark rounded-2xl p-8 border border-accent/20">
                            <h3 className="text-2xl font-bold mb-2 text-accent">
                                Ready to Start?
                            </h3>
                            <p className="text-foreground/70 mb-4">
                                Schedule a free consultation call with our team to discuss your project.
                            </p>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-6 py-3 rounded-full glass border border-white/10 text-foreground font-medium hover:border-white/20 transition-colors"
                            >
                                Book a Call
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
