"use client"

import React from 'react'
import { motion } from 'framer-motion'

const marqueeLogos = [
    "mongodb", "express", "react", "nodejs", "nextjs", "typescript",
    "html", "css", "javascript", "tailwind", "vite", "git", "github",
    "firebase", "redux", "docker", "postman", "vscode", "figma", "aws"
]

const MarqueeRow = ({ logos, speed = 40 }: { logos: string[], speed?: number }) => {
    return (
        <div className="flex overflow-hidden py-12 select-none">
            <motion.div
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                    duration: speed,
                    repeat: Infinity,
                    ease: "linear"
                }}
                className="flex flex-nowrap gap-10 min-w-max"
            >
                {[...logos, ...logos].map((logo, i) => (
                    <div
                        key={i}
                        className="flex items-center gap-5 px-10 py-6 rounded-[2.5rem] bg-white/5 border border-white/5 hover:bg-white/10 hover:border-primary/30 transition-all duration-300 group shadow-2xl backdrop-blur-sm"
                    >
                        <img
                            src={`https://skillicons.dev/icons?i=${logo}`}
                            alt={logo}
                            className="w-14 h-14 group-hover:scale-110 transition-transform duration-500"
                        />
                        <span className="text-lg font-black uppercase tracking-[0.2em] text-white/30 group-hover:text-white transition-colors">
                            {logo}
                        </span>
                    </div>
                ))}
            </motion.div>
        </div>
    )
}

export default function Skills() {
    return (
        <section id="skills" className="py-24 relative overflow-hidden bg-[#030711]">
            {/* Background Decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[600px] bg-primary/5 rounded-full blur-[160px] -z-10 animate-pulse"></div>

            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-8xl font-black mb-8 tracking-tighter uppercase leading-[0.8]">Technical <span className="text-gradient">Skills</span></h2>
                </motion.div>

                {/* Single Row Skills Marquee */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="relative"
                >
                    {/* Premium Gradient Fades */}
                    <div className="absolute inset-y-0 left-0 w-32 md:w-80 bg-gradient-to-r from-[#030711] via-[#030711]/80 to-transparent z-10 pointer-events-none"></div>
                    <div className="absolute inset-y-0 right-0 w-32 md:w-80 bg-gradient-to-l from-[#030711] via-[#030711]/80 to-transparent z-10 pointer-events-none"></div>

                    <MarqueeRow logos={marqueeLogos} speed={50} />
                </motion.div>
            </div>
        </section>
    )
}
