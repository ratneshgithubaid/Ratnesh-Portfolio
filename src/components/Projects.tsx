"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Layers } from 'lucide-react'
import TiltCard from './TiltCard'

const projects = [
    {
        title: "Food View",
        description: "A full-stack Food Reels & Ordering platform. Features JWT authentication, role management, and smooth UI animations.",
        tech: ["MongoDB", "Express", "React", "Node.js"],
        image: "/projects/food-view.png",
        link: "#",
        github: "#"
    },
    {
        title: "Real Estate App",
        description: "Premium property listing platform with advanced search filters, luxury house galleries, and map integration.",
        tech: ["React", "Tailwind CSS", "Framer Motion"],
        image: "/projects/real-estate.png",
        link: "#",
        github: "#"
    },
    {
        title: "Countries API",
        description: "Real-time geographical data explorers with dynamic searching, filtering by region, and dark mode support.",
        tech: ["Next.js", "REST API", "Tailwind"],
        image: "/projects/countries.png",
        link: "#",
        github: "#"
    }
]

import Image from 'next/image'

export default function Projects() {
    return (
        <section id="projects" className="py-24 bg-[#030711] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10"></div>

            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-6xl font-bold mb-6">Featured <span className="text-gradient">Innovations</span></h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        A selection of my most recent work, showcasing full-stack capabilities and design-driven engineering.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                        >
                            <TiltCard>
                                <div className="group h-full glass rounded-[2.5rem] overflow-hidden border-white/5 hover:border-primary/30 transition-all duration-500 shadow-2xl">
                                    <div className="relative h-56 overflow-hidden">
                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-out"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    </div>

                                    <div className="p-8">
                                        <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">{project.title}</h3>
                                        <p className="text-white/60 text-sm mb-8 leading-relaxed line-clamp-2">
                                            {project.description}
                                        </p>

                                        <div className="flex flex-wrap gap-2 mb-10">
                                            {project.tech.map((t, i) => (
                                                <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 text-white/70 text-[10px] font-bold rounded-lg uppercase tracking-wider">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="flex gap-4">
                                            <motion.a
                                                whileHover={{ y: -3 }}
                                                href={project.link}
                                                className="flex-1 py-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center gap-2 hover:bg-primary hover:border-primary transition-all duration-300 font-bold text-sm"
                                            >
                                                <ExternalLink size={16} /> Live Demo
                                            </motion.a>
                                            <motion.a
                                                whileHover={{ y: -3 }}
                                                href={project.github}
                                                className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-white/10 transition-all duration-300"
                                            >
                                                <Github size={18} />
                                            </motion.a>
                                        </div>
                                    </div>
                                </div>
                            </TiltCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
