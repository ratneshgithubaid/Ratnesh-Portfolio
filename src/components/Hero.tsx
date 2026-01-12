"use client"

import React, { useRef } from 'react'
import Image from 'next/image'
import { motion, useTransform, useSpring, useMotionValue } from 'framer-motion'
import { Download, ChevronDown, Code2, Rocket, Shield, Globe, Cpu, Database } from 'lucide-react'

export default function Hero() {
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    const handleMouseMove = (e: React.MouseEvent) => {
        const { clientX, clientY } = e
        const { innerWidth, innerHeight } = window
        mouseX.set(clientX - innerWidth / 2)
        mouseY.set(clientY - innerHeight / 2)
    }

    const springConfig = { damping: 25, stiffness: 150 }
    const x = useSpring(mouseX, springConfig)
    const y = useSpring(mouseY, springConfig)

    // Interactive Transforms
    const rotateX = useTransform(y, [-400, 400], [10, -10])
    const rotateY = useTransform(x, [-400, 400], [-10, 10])
    const gridRotateX = useTransform(y, [-400, 400], [62, 58])
    const gridX = useTransform(x, [-400, 400], [-20, 20])

    const layer1X = useTransform(x, (val) => val / 20)
    const layer1Y = useTransform(y, (val) => val / 20)
    const layer2X = useTransform(x, (val) => val / 40)
    const layer2Y = useTransform(y, (val) => val / 40)

    return (
        <section
            id="home"
            onMouseMove={handleMouseMove}
            className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden bg-[#030711] perspective-1000"
        >
            {/* 3D Perspective Grid Background */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <motion.div
                    style={{
                        rotateX: gridRotateX,
                        x: gridX,
                        perspective: "1000px"
                    }}
                    className="absolute top-[-50%] left-[-25%] w-[150%] h-[200%] origin-center"
                >
                    <div className="w-full h-full bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>
                </motion.div>
            </div>

            {/* Glowing Interactive Orbs */}
            <motion.div
                style={{ x: layer1X, y: layer1Y }}
                className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen animate-pulse"
            />
            <motion.div
                style={{ x: layer2X, y: layer2Y }}
                className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] mix-blend-screen"
            />

            {/* Floating 3D Elements */}
            <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{
                            opacity: [0.2, 0.5, 0.2],
                            scale: [1, 1.2, 1],
                            y: [0, -30, 0],
                            rotate: [0, 180, 360]
                        }}
                        transition={{
                            duration: 5 + i * 2,
                            repeat: Infinity,
                            delay: i * 1,
                            ease: "easeInOut"
                        }}
                        className="absolute"
                        style={{
                            top: `${15 + i * 15}%`,
                            left: `${10 + i * 14}%`,
                            color: i % 2 === 0 ? "var(--primary)" : "#a855f7"
                        }}
                    >
                        {i === 0 && <Cpu size={24} className="opacity-20" />}
                        {i === 1 && <Globe size={40} className="opacity-10" />}
                        {i === 2 && <Database size={30} className="opacity-15" />}
                        {i === 3 && <Shield size={35} className="opacity-10" />}
                        {i === 4 && <Rocket size={25} className="opacity-20" />}
                        {i === 5 && <Code2 size={45} className="opacity-10" />}
                    </motion.div>
                ))}
            </div>

            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center z-20">
                <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 mb-8 backdrop-blur-md"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        <span className="text-xs font-bold tracking-widest uppercase">Available for New Projects</span>
                    </motion.div>

                    <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter">
                        I'm <span className="text-gradient">Ratnesh</span><br />
                        <span className="text-white">Singh</span>
                    </h1>

                    <div className="relative w-full max-w-xl mb-10 overflow-hidden py-2">
                        {/* Gradient fades for the marquee */}
                        <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#030711] to-transparent z-10"></div>
                        <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#030711] to-transparent z-10"></div>

                        <motion.div
                            animate={{ x: [0, -600] }}
                            transition={{
                                duration: 20,
                                repeat: Infinity,
                                ease: "linear"
                            }}
                            className="flex whitespace-nowrap gap-10 items-center"
                        >
                            <span className="text-2xl md:text-3xl font-bold text-primary flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                                Full Stack Developer
                            </span>
                            <span className="text-2xl md:text-3xl font-bold text-emerald-400 flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                                MERN Stack Developer
                            </span>
                            <span className="text-2xl md:text-3xl font-bold text-purple-400 flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></span>
                                Software Developer
                            </span>
                            <span className="text-2xl md:text-3xl font-bold text-primary flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                                Full Stack Developer
                            </span>
                            <span className="text-2xl md:text-3xl font-bold text-emerald-400 flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                                MERN Stack Developer
                            </span>
                            <span className="text-2xl md:text-3xl font-bold text-purple-400 flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></span>
                                Software Developer
                            </span>
                        </motion.div>
                    </div>

                    <p className="text-xl text-white/60 mb-12 max-w-lg leading-relaxed font-medium">
                        Focused on building high-performance MERN stack applications with immersive experiences and modern animations.
                    </p>

                    <div className="flex flex-wrap gap-5">
                        <motion.a
                            whileHover={{ scale: 1.05, y: -5 }}
                            whileTap={{ scale: 0.95 }}
                            href="#contact"
                            className="px-10 py-5 bg-primary text-white font-black rounded-2xl transition-all hover:bg-blue-600 shadow-[0_20px_50px_rgba(59,130,246,0.3)] flex items-center gap-3 uppercase tracking-tighter text-sm"
                        >
                            <Rocket size={20} />
                            Start Project
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.05, y: -5 }}
                            whileTap={{ scale: 0.95 }}
                            href="/mern.pdf"
                            download="mern.pdf"
                            className="px-10 py-5 border border-white/10 glass text-white font-black rounded-2xl transition-all hover:bg-white/5 flex items-center gap-3 uppercase tracking-tighter text-sm backdrop-blur-xl"
                        >
                            <Download size={20} />
                            Resume
                        </motion.a>
                    </div>
                </motion.div>

                {/* Profile Section (Non-3D, Circular) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative flex justify-center"
                >
                    <div className="relative w-[320px] h-[320px] md:w-[480px] md:h-[480px]">
                        {/* High-tech orbits */}
                        {[20, 45, 70].map((inset, i) => (
                            <motion.div
                                key={i}
                                animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                                transition={{ duration: 20 + i * 5, repeat: Infinity, ease: "linear" }}
                                className="absolute border-[0.5px] border-white/10 rounded-full"
                                style={{ inset: `-${inset}px` }}
                            />
                        ))}

                        {/* Floating Tech Icons (Still floating, but the container doesn't tilt) */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-0 right-0 p-5 glass rounded-2xl text-primary shadow-2xl z-30 border-white/20 backdrop-blur-2xl"
                        >
                            <Code2 size={32} />
                        </motion.div>
                        <motion.div
                            animate={{ y: [0, 20, 0] }}
                            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute bottom-10 left-0 p-5 glass rounded-2xl text-emerald-400 shadow-2xl z-30 border-white/20 backdrop-blur-2xl"
                        >
                            <Cpu size={32} />
                        </motion.div>

                        {/* Circular Profile Image */}
                        <div className="absolute inset-0 overflow-hidden rounded-full border-4 border-white/10 bg-secondary/20 shadow-[0_0_50px_rgba(59,130,246,0.2)] backdrop-blur-md">
                            <Image
                                src="/profile.jpg"
                                alt="Ratnesh Singh"
                                fill
                                className="object-cover"
                                priority
                            />
                            {/* Refined Overlays */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60"></div>
                        </div>

                        {/* Massive Core Glow */}
                        <div className="absolute -inset-10 bg-primary/20 rounded-full blur-[80px] -z-10 animate-pulse"></div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 cursor-pointer group z-30"
            >
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/30 group-hover:text-primary transition-colors">Experience Depth</span>
                <a href="#about">
                    <div className="w-6 h-10 border-2 border-white/10 rounded-full flex justify-center p-1 group-hover:border-primary/50 transition-colors">
                        <motion.div
                            animate={{ y: [0, 15, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-1.5 h-1.5 bg-white/40 rounded-full group-hover:bg-primary transition-colors"
                        />
                    </div>
                </a>
            </motion.div>
        </section>
    )
}
