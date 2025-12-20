"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { HiArrowRight } from "react-icons/hi";

const projects = [
    {
        title: "CCRWD Trust Website",
        category: "Web Design & Development",
        description: "Full website build for CCRWD Trust with responsive layouts and accessibility improvements.",
        gradient: "from-grey to-accent",
    },
    {
        title: "Inspire Cricket Academy Website",
        category: "Web Design & Development",
        description: "A performance-focused site to drive registrations and showcase coaching programs.",
        gradient: "from-accent to-light",
    },
    {
        title: "Conveyor Belt - CAD Modeling",
        category: "CAD Modeling",
        description: "High-fidelity CAD models and assemblies for industrial conveyor systems.",
        gradient: "from-charcoal to-grey",
    },
    {
        title: "Customised CAD Models",
        category: "3D CAD Modeling",
        description: "Tailored 3D CAD models designed to client specifications for manufacturing readiness.",
        gradient: "from-grey to-foreground",
    },
    {
        title: "Ratin Spices - Brand Film",
        category: "Videography",
        description: "A cinematic product film and social clips to amplify brand story and product use.",
        gradient: "from-charcoal to-accent",
    },
    {
        title: "Photography Portfolio",
        category: "Photography",
        description: "Comprehensive photography curated gallery highlights.",
        gradient: "from-accent to-light",
        cta: { label: "View Gallery", href: "/gallery" },
    },
];

export default function Portfolio() {
    return (
        <section id="portfolio" className="py-32 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[150px] -z-10" />

            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="text-center mb-16"
                >
                    <motion.p variants={fadeInUp} className="text-accent font-semibold mb-4 uppercase tracking-wider">
                        Our Work
                    </motion.p>
                    <motion.h2
                        variants={fadeInUp}
                        className="text-4xl md:text-6xl font-bold mb-6"
                    >
                        Selected <span className="text-accent">Work</span>
                    </motion.h2>
                    <motion.p
                        variants={fadeInUp}
                        className="text-foreground/70 text-lg max-w-2xl mx-auto"
                    >
                        A glimpse into the projects that define us. Bold ideas executed with precision.
                    </motion.p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {projects.map((project, index) => (
                    project.cta ? (
                        <Link key={project.title} href={project.cta.href} aria-label={`Open gallery for ${project.title}`} className="block">
                            <motion.div
                                variants={fadeInUp}
                                whileHover={{ y: -10 }}
                                className="group relative overflow-hidden rounded-2xl glass-dark cursor-pointer"
                            >
                                {/* Gradient Background */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-10 group-hover:opacity-20 transition-opacity`} />

                                {/* Content */}
                                <div className="relative p-8 h-80 flex flex-col justify-end">
                                    {/* Decorative Element */}
                                    <div className={`absolute top-8 right-8 w-16 h-16 rounded-full bg-gradient-to-br ${project.gradient} opacity-30 blur-xl`} />

                                    <div className="space-y-4">
                                        <div className="inline-block px-3 py-1 rounded-full glass text-xs font-medium text-foreground/80">
                                            {project.category}
                                        </div>

                                        <h3 className="text-2xl font-bold text-foreground group-hover:text-accent transition-colors">
                                            {project.title}
                                        </h3>

                                        <p className="text-foreground/70 text-sm leading-relaxed">
                                            {project.description}
                                        </p>

                                        {project.cta && (
                                            <div className="mt-4">
                                                <span className="inline-flex items-center gap-2 text-accent font-medium">
                                                    {project.cta.label} <HiArrowRight />
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Hover Border Effect */}
                                <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/20 transition-colors" />
                            </motion.div>
                        </Link>
                    ) : (
                        <motion.div
                            key={project.title}
                            variants={fadeInUp}
                            whileHover={{ y: -10 }}
                            className="group relative overflow-hidden rounded-2xl glass-dark cursor-pointer"
                        >
                            {/* Gradient Background */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-10 group-hover:opacity-20 transition-opacity`} />

                            {/* Content */}
                            <div className="relative p-8 h-80 flex flex-col justify-end">
                                {/* Decorative Element */}
                                <div className={`absolute top-8 right-8 w-16 h-16 rounded-full bg-gradient-to-br ${project.gradient} opacity-30 blur-xl`} />

                                <div className="space-y-4">
                                    <div className="inline-block px-3 py-1 rounded-full glass text-xs font-medium text-foreground/80">
                                        {project.category}
                                    </div>

                                    <h3 className="text-2xl font-bold text-foreground group-hover:text-accent transition-colors">
                                        {project.title}
                                    </h3>

                                    <p className="text-foreground/70 text-sm leading-relaxed">
                                        {project.description}
                                    </p>

                                    {project.cta && (
                                        <div className="mt-4">
                                            <Link href={project.cta.href} className="inline-flex items-center gap-2 text-accent font-medium">
                                                {project.cta.label} <HiArrowRight />
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Hover Border Effect */}
                            <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/20 transition-colors" />
                        </motion.div>
                    )
                ))}
                </motion.div>

                {/* View All Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="text-center mt-16"
                >
                    
                </motion.div>
            </div>
        </section>
    );
}
