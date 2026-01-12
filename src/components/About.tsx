"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Award } from 'lucide-react'

export default function About() {
    const education = [
        {
            degree: "M.C.A. – FS Web Developer",
            institution: "Parul University (PIET), Vadodara, Gujarat",
            period: "2024 – 2026",
            result: "CGPA: 8.35/10",
        },
        {
            degree: "B.C.A. – Computer Applications",
            institution: "Sita Devi College, Bhilwara, Rajasthan",
            period: "2021 – 2024",
            result: "Percentage: 74.20%",
        },
        {
            degree: "12th (RBSE)",
            institution: "Rajendra Marg School, Bhilwara, Rajasthan",
            period: "2021",
            result: "Percentage: 89%",
        },
        {
            degree: "10th (CBSE)",
            institution: "Central Academy School, Bhilwara, Rajasthan",
            period: "2019",
            result: "Percentage: 78.20%",
        }
    ]

    return (
        <section id="about" className="py-24 bg-secondary/20 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">About Me</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-16 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <span className="p-2 bg-primary/10 rounded-lg text-primary">
                                <Award size={24} />
                            </span>
                            Who I Am
                        </h3>
                        <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                            I am an enthusiastic Full Stack Developer with hands-on experience in MERN stack development.
                            I have a strong foundation in front-end technologies such as HTML, CSS, JavaScript, and React,
                            along with backend development using Node.js, Express, and MongoDB.
                        </p>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            I am passionate about building secure, responsive, and user-centric web applications.
                            My goal is to create digital experiences that are not only visually stunning but also
                            functionally robust and highly performant.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.4 }}
                    >
                        <h3 id="education" className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <span className="p-2 bg-primary/10 rounded-lg text-primary">
                                <GraduationCap size={24} />
                            </span>
                            Education
                        </h3>
                        <div className="space-y-8 border-l border-primary/20 pl-6 ml-4">
                            {education.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                                    className="relative"
                                >
                                    <div className="absolute -left-[31px] top-1 w-[10px] h-[10px] bg-primary rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                                    <h4 className="font-bold text-lg leading-none mb-2">{item.degree}</h4>
                                    <p className="text-primary text-sm mb-1">{item.institution}</p>
                                    <div className="flex justify-between items-center text-sm text-muted-foreground">
                                        <span>{item.period}</span>
                                        <span className="font-medium text-foreground/80">{item.result}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
