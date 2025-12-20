"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { HiCode, HiCube, HiPencil, HiVideoCamera, HiCamera } from "react-icons/hi";
import { MouseEvent } from "react";

const services = [
    {
        icon: HiCode,
        title: "Web Design & Development",
        description: "Websites that don't just look good—they perform. Clean code. Bold design. Zero compromises.",
    },
    {
        icon: HiCube,
        title: "3D CAD Modeling",
        description: "Precision modeling for products that matter. From sketch to render—we make it real.",
    },
    {
        icon: HiPencil,
        title: "AutoCAD Drafting",
        description: "Technical drawings that speak the language of builders. Precision down to the millimeter.",
    },
    {
        icon: HiVideoCamera,
        title: "Cinematic Video Production",
        description: "Stories told through cinematic lenses. Every frame meticulously composed.",
    },
    {
        icon: HiCamera,
        title: "Photography & Creative Shoots",
        description: "Images that stop the scroll. Bold compositions. Perfect lighting. Authentic moments.",
    },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7.5deg", "-7.5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7.5deg", "7.5deg"]);

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const Icon = service.icon;

    return (
        <motion.div
            variants={fadeInUp}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            className="glass-dark rounded-2xl p-8 hover:bg-white/[0.08] transition-colors group cursor-pointer"
        >
            <div style={{ transform: "translateZ(75px)" }}>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-grey to-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="text-2xl text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground">{service.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{service.description}</p>
            </div>
        </motion.div>
    );
}

export default function Services() {
    return (
        <section id="services" className="pt-32 pb-16 relative">
            {/* Background Accent */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-grey/5 rounded-full blur-[150px] -z-10" />

            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="text-center mb-16"
                >
                    <motion.p variants={fadeInUp} className="text-accent font-semibold mb-4 uppercase tracking-wider">
                        What We Do
                    </motion.p>
                    <motion.h2
                        variants={fadeInUp}
                        className="text-4xl md:text-6xl font-bold mb-6"
                    >
                        Five Core Services. <span className="text-accent">Infinite Possibilities.</span>
                    </motion.h2>
                    <motion.p
                        variants={fadeInUp}
                        className="text-foreground/70 text-lg max-w-2xl mx-auto"
                    >
                        From code to camera, CAD to content—we're fluent in every creative language.
                    </motion.p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {services.map((service, index) => (
                        <ServiceCard key={service.title} service={service} index={index} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
