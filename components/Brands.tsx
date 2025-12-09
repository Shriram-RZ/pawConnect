"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

const brands = [
    "Google", "Microsoft", "Amazon", "Apple", "Meta",
    "Netflix", "Tesla", "Adobe", "Spotify", "Airbnb"
];

export default function Brands() {
    return (
        <section className="py-20 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="text-center mb-12"
                >
                    <p className="text-foreground/60 text-sm uppercase tracking-wider">
                        Trusted by Industry Leaders
                    </p>
                </motion.div>

                {/* Infinite Scroll Animation */}
                <div className="relative">
                    <div className="flex overflow-hidden">
                        <motion.div
                            animate={{
                                x: [0, -1000],
                            }}
                            transition={{
                                x: {
                                    repeat: Infinity,
                                    repeatType: "loop",
                                    duration: 20,
                                    ease: "linear",
                                },
                            }}
                            className="flex gap-12 items-center"
                        >
                            {[...brands, ...brands].map((brand, index) => (
                                <div
                                    key={`${brand}-${index}`}
                                    className="flex-shrink-0 px-8 py-4 glass-dark rounded-xl min-w-[180px] flex items-center justify-center"
                                >
                                    <span className="text-xl font-semibold text-foreground/40 hover:text-foreground transition-colors whitespace-nowrap">
                                        {brand}
                                    </span>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Gradient Overlays */}
                    <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent pointer-events-none" />
                    <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent pointer-events-none" />
                </div>
            </div>
        </section>
    );
}
