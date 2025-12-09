"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { HiArrowRight } from "react-icons/hi";

const projects = [
    {
        title: "Nexus - Tech Startup Rebrand",
        category: "Web Design & Branding",
        description: "A complete digital transformation for a Silicon Valley AI startup.",
        gradient: "from-grey to-accent",
    },
    {
        title: "Velocity - Product Launch",
        category: "Videography & Photography",
        description: "Cinematic brand film and product photography for a luxury automotive brand.",
        gradient: "from-charcoal to-grey",
    },
    {
        title: "Architect's Vision",
        category: "CAD Modeling & Drafting",
        description: "Full 3D visualization and engineering drawings for a modern residential project.",
        gradient: "from-accent to-light",
    },
    {
        title: "Eclipse - E-Commerce Platform",
        category: "Web Development",
        description: "High-performance e-commerce platform with custom checkout and inventory system.",
        gradient: "from-grey to-light",
    },
    {
        title: "Urban Stories - Documentary",
        category: "Videography",
        description: "A 6-part documentary series exploring modern urban culture.",
        gradient: "from-charcoal to-accent",
    },
    {
        title: "Forge - Industrial Design",
        category: "3D CAD Modeling",
        description: "Precision CAD modeling for next-gen manufacturing equipment.",
        gradient: "from-grey to-foreground",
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

                                    <div className="flex items-center gap-2 text-accent font-medium group-hover:gap-4 transition-all">
                                        View Project
                                        <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </div>

                            {/* Hover Border Effect */}
                            <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/20 transition-colors" />
                        </motion.div>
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
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 rounded-full glass-dark border border-white/10 text-foreground font-semibold hover:border-white/20 transition-colors"
                    >
                        View All Projects
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
}
