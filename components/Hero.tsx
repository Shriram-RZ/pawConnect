"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, floatAnimation } from "@/lib/animations";
import { HiArrowRight, HiPlay } from "react-icons/hi";

export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 -z-10">
                {/* Subtle Grey Orbs */}
                <motion.div
                    variants={floatAnimation}
                    animate="animate"
                    className="absolute top-20 left-10 w-72 h-72 bg-grey/10 rounded-full blur-[100px]"
                />
                <motion.div
                    variants={floatAnimation}
                    animate="animate"
                    transition={{ delay: 1 }}
                    className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-[120px]"
                />
                <motion.div
                    variants={floatAnimation}
                    animate="animate"
                    transition={{ delay: 2 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-light/5 rounded-full blur-[100px]"
                />

                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
            </div>

            <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="max-w-7xl mx-auto px-6 lg:px-8 text-center"
            >
                {/* Badge */}
                <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
                    <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                    <span className="text-sm text-foreground/80">🔥 Award-Winning Creative Studio</span>
                </motion.div>

                {/* Main Heading */}
                <motion.h1
                    variants={fadeInUp}
                    className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
                >
                    We Don't Follow Trends.
                    <br />
                    <span className="bg-gradient-to-r from-light via-accent to-foreground bg-clip-text text-transparent">
                        We Create Them.
                    </span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    variants={fadeInUp}
                    className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto mb-12"
                >
                    Break the rules. Build the future. Rogues is where bold ideas meet flawless execution—crafting digital experiences that defy convention.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    variants={fadeInUp}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="group px-8 py-4 rounded-full bg-foreground text-background font-semibold shadow-lg hover:bg-light transition-colors flex items-center gap-2"
                    >
                        Start Your Project
                        <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="group px-8 py-4 rounded-full glass border border-white/10 text-foreground font-semibold flex items-center gap-2"
                    >
                        <span className="w-10 h-10 rounded-full bg-gradient-to-r from-grey to-accent flex items-center justify-center">
                            <HiPlay className="text-white" />
                        </span>
                        See Our Work
                    </motion.button>
                </motion.div>

                {/* Stats */}
                <motion.div
                    variants={fadeInUp}
                    className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto"
                >
                    {[
                        { value: "200+", label: "Projects Delivered" },
                        { value: "100%", label: "Client Satisfaction" },
                        { value: "25+", label: "Creative Experts" },
                        { value: "8+", label: "Years of Excellence" },
                    ].map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 + index * 0.1 }}
                            className="glass-dark rounded-2xl p-6"
                        >
                            <div className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                                {stat.value}
                            </div>
                            <div className="text-sm text-foreground/60">{stat.label}</div>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-6 h-10 rounded-full border-2 border-foreground/30 flex items-start justify-center p-2"
                >
                    <motion.div className="w-1.5 h-1.5 bg-foreground/50 rounded-full" />
                </motion.div>
            </motion.div>
        </section>
    );
}
