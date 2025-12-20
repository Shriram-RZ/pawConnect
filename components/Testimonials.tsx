"use client";

import { motion, AnimatePresence } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { HiChevronLeft, HiChevronRight, HiStar } from "react-icons/hi";
import { useState } from "react";

const testimonials = [
    {
        name: "Shakthi Vel",
        role: "CTO, Blinking Soft",
        content: "Rogues revamped our platform with a beautiful, high-performance website—our engagement and leads improved within weeks.",
        rating: 5,
        avatar: "RS",
    },
    {
        name: "Praveen Sakshi",
        role: "Founder, Pi Studios",
        content: "Their creative direction and execution were exceptional. The site reflects our studio's aesthetic perfectly.",
        rating: 5,
        avatar: "PI",
    },
    {
        name: "Thambu",
        role: "Owner, Kandha's Catering",
        content: "Rogues delivered a mouth-watering website that showcases our menu and boosted bookings significantly.",
        rating: 5,
        avatar: "MK",
    },
    {
        name: "Vishal",
        role: "Creative Head, Le Monochrome",
        content: "They captured our brand's minimalist identity with elegant design and crisp interactions—highly recommended.",
        rating: 5,
        avatar: "AK",
    },
    {
        name: "Vinoth",
        role: "Product Manager, Homeideas Technology",
        content: "Professional, reliable, and creative—Rogues helped us launch a product page that converts and looks great.",
        rating: 5,
        avatar: "SP",
    },
];

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const next = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prev = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const current = testimonials[currentIndex];

    return (
        <section id="testimonials" className="py-32 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[150px] -z-10" />

            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="text-center mb-16"
                >
                    <motion.p variants={fadeInUp} className="text-accent font-semibold mb-4 uppercase tracking-wider">
                        Testimonials
                    </motion.p>
                    <motion.h2
                        variants={fadeInUp}
                        className="text-4xl md:text-6xl font-bold mb-6"
                    >
                        What <span className="text-accent">Clients Say</span>
                    </motion.h2>
                    <motion.p
                        variants={fadeInUp}
                        className="text-foreground/70 text-lg max-w-2xl mx-auto"
                    >
                        Don't just take our word for it. Here's what our clients have to say about working with us.
                    </motion.p>
                </motion.div>

                {/* Main Testimonial Card */}
                <div className="max-w-4xl mx-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            transition={{ duration: 0.3 }}
                            className="glass-dark rounded-3xl p-12 relative"
                        >
                            {/* Quote Icon */}
                            <div className="absolute top-8 right-8 text-6xl text-accent/20 font-serif">"</div>

                            {/* Stars */}
                            <div className="flex gap-1 mb-6">
                                {[...Array(current.rating)].map((_, i) => (
                                    <HiStar key={i} className="text-2xl text-accent" />
                                ))}
                            </div>

                            {/* Content */}
                            <p className="text-xl md:text-2xl text-foreground/90 leading-relaxed mb-8 italic">
                                {current.content}
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-grey to-accent flex items-center justify-center text-white font-bold text-xl">
                                    {current.avatar}
                                </div>
                                <div>
                                    <div className="font-bold text-lg text-foreground">{current.name}</div>
                                    <div className="text-foreground/60">{current.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation */}
                    <div className="flex items-center justify-center gap-4 mt-8">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={prev}
                            className="w-12 h-12 rounded-full glass-dark flex items-center justify-center text-foreground hover:bg-white/10 transition-colors"
                            aria-label="Previous testimonial"
                        >
                            <HiChevronLeft className="text-2xl" />
                        </motion.button>

                        {/* Dots */}
                        <div className="flex gap-2">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentIndex(index)}
                                    className={`h-2 rounded-full transition-all ${index === currentIndex
                                            ? "bg-accent w-8"
                                            : "bg-foreground/30 w-2"
                                        }`}
                                    aria-label={`Go to testimonial ${index + 1}`}
                                />
                            ))}
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={next}
                            className="w-12 h-12 rounded-full glass-dark flex items-center justify-center text-foreground hover:bg-white/10 transition-colors"
                            aria-label="Next testimonial"
                        >
                            <HiChevronRight className="text-2xl" />
                        </motion.button>
                    </div>
                </div>

                {/* Smaller Testimonial Cards */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
                >
                    {testimonials.slice(0, 3).map((testimonial, index) => (
                        <motion.div
                            key={testimonial.name}
                            variants={fadeInUp}
                            className="glass-dark rounded-2xl p-6 hover:bg-white/[0.08] transition-colors"
                        >
                            <div className="flex gap-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <HiStar key={i} className="text-accent" />
                                ))}
                            </div>
                            <p className="text-foreground/80 text-sm mb-4 line-clamp-3">
                                {testimonial.content}
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-grey to-accent flex items-center justify-center text-white font-bold text-sm">
                                    {testimonial.avatar}
                                </div>
                                <div>
                                    <div className="font-semibold text-sm text-foreground">{testimonial.name}</div>
                                    <div className="text-xs text-foreground/60">{testimonial.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
