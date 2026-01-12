"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Github, Mail, Linkedin, Phone } from 'lucide-react'

export default function Footer() {
    const year = new Date().getFullYear()

    return (
        <footer className="relative py-20 border-t border-white/5 overflow-hidden bg-[#030711]">
            {/* 3D Background Effects */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                {/* Perspective Grid */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.15 }}
                    transition={{ duration: 1 }}
                    className="absolute bottom-0 left-[-25%] w-[150%] h-[300px] origin-bottom"
                    style={{
                        transform: "perspective(1000px) rotateX(60deg)",
                        background: "linear-gradient(to right, #1e293b 1px, transparent 1px), linear-gradient(to bottom, #1e293b 1px, transparent 1px)",
                        backgroundSize: "40px 40px"
                    }}
                />

                {/* Glowing Blobs */}
                <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid md:grid-cols-3 gap-12 items-center">
                    {/* Brand Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-3 mb-4 group cursor-pointer">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white font-black text-xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                                RS
                            </div>
                            <h3 className="text-2xl font-black tracking-tighter uppercase whitespace-nowrap">
                                RATNESH<span className="text-gradient">SINGH</span>
                            </h3>
                        </div>
                        <p className="text-white/40 font-medium leading-relaxed max-w-xs">
                            Building high-performance digital experiences with cutting-edge technologies and immersive 3D interfaces.
                        </p>
                    </motion.div>

                    {/* Social Links */}
                    <div className="flex flex-col items-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="flex gap-4 p-2 bg-white/5 border border-white/5 rounded-2xl backdrop-blur-xl"
                        >
                            {[
                                { icon: <Github size={22} />, href: "https://github.com/ratneshgithubaid" },
                                { icon: <Mail size={22} />, href: "mailto:singhratnesh158@gmail.com" },
                                { icon: <Phone size={22} />, href: "tel:+916375323771" }
                            ].map((social, i) => (
                                <motion.a
                                    key={i}
                                    whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)" }}
                                    whileTap={{ scale: 0.95 }}
                                    href={social.href}
                                    target="_blank"
                                    className="w-12 h-12 flex items-center justify-center rounded-xl text-white/60 hover:text-primary transition-colors duration-300"
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </motion.div>
                        <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.3em] text-white/20">Connect with me</p>
                    </div>

                    {/* Copyright & Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-right md:text-right text-center"
                    >
                        <div className="text-sm text-white/40 font-medium mb-1">
                            &copy; {year} Ratnesh Singh.
                        </div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-primary/60">
                            Made with Passion & 3D Magic
                        </div>
                    </motion.div>
                </div>
            </div>
        </footer>
    )
}
