"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { FaTwitter, FaLinkedin, FaGithub, FaDribbble, FaInstagram } from "react-icons/fa";
import { HiMail } from "react-icons/hi";
import { useState, FormEvent } from "react";

const footerLinks = {
    Company: ["About Us", "Careers", "Blog", "Press Kit"],
    Services: ["Web Design & Development", "3D CAD Modeling", "AutoCAD Drafting", "Videography", "Photography"],
    Resources: ["Case Studies", "Client Portal", "Brand Guidelines", "Contact"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Disclaimer"],
};

export default function Footer() {
    const [email, setEmail] = useState("");

    const handleNewsletterSubmit = (e: FormEvent) => {
        e.preventDefault();
        alert(`Welcome to the rebellion. Check your inbox: ${email}`);
        setEmail("");
    };

    return (
        <footer className="relative pt-32 pb-8 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-grey/5 rounded-full blur-[150px] -z-10" />

            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Newsletter Section */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="glass-dark rounded-3xl p-12 mb-20 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-grey/20 to-accent/20 rounded-full blur-3xl -z-10" />

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                        <motion.div variants={fadeInUp}>
                            <h3 className="text-3xl md:text-4xl font-bold mb-4">
                                Stay <span className="text-accent">Sharp</span>
                            </h3>
                            <p className="text-foreground/70">
                                Get insights, updates, and creative inspiration delivered monthly.
                            </p>
                        </motion.div>

                        <motion.form
                            variants={fadeInUp}
                            onSubmit={handleNewsletterSubmit}
                            className="flex gap-3"
                        >
                            <div className="flex-1 relative">
                                <HiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    className="w-full pl-12 pr-4 py-4 rounded-full glass border border-white/10 focus:border-accent focus:outline-none text-foreground placeholder:text-foreground/40 transition-colors"
                                />
                            </div>
                            <motion.button
                                type="submit"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-4 rounded-full bg-foreground text-background font-semibold hover:bg-light transition-colors whitespace-nowrap"
                            >
                                Subscribe
                            </motion.button>
                        </motion.form>
                    </div>
                </motion.div>

                {/* Main Footer Content */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16"
                >
                    {/* Brand Column */}
                    <motion.div variants={fadeInUp} className="col-span-2">
                        <div className="text-3xl font-bold bg-gradient-to-r from-light via-accent to-foreground bg-clip-text text-transparent mb-4">
                            Rogues
                        </div>
                        <p className="text-foreground/70 mb-6 max-w-xs">
                            Where creativity breaks the rules. A creative digital agency for brands that refuse to blend in.
                        </p>
                        <div className="flex gap-3">
                            {[
                                { Icon: FaTwitter, href: "#" },
                                { Icon: FaLinkedin, href: "#" },
                                { Icon: FaGithub, href: "#" },
                                { Icon: FaDribbble, href: "#" },
                                { Icon: FaInstagram, href: "#" },
                            ].map(({ Icon, href }, index) => (
                                <motion.a
                                    key={index}
                                    href={href}
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="w-10 h-10 rounded-lg glass flex items-center justify-center text-foreground/70 hover:text-foreground hover:bg-white/10 transition-colors"
                                >
                                    <Icon className="text-lg" />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Link Columns */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <motion.div key={title} variants={fadeInUp}>
                            <h4 className="font-semibold text-foreground mb-4">{title}</h4>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-foreground/70 hover:text-foreground transition-colors text-sm"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Bottom Bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4"
                >
                    <p className="text-foreground/60 text-sm">
                        © {new Date().getFullYear()} Rogues Studio. All rights reserved. Built by rebels, for rebels.
                    </p>
                    <div className="flex gap-6 text-sm">
                        <a href="#" className="text-foreground/60 hover:text-foreground transition-colors">
                            Privacy
                        </a>
                        <a href="#" className="text-foreground/60 hover:text-foreground transition-colors">
                            Terms
                        </a>
                        <a href="#" className="text-foreground/60 hover:text-foreground transition-colors">
                            Cookies
                        </a>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
}
