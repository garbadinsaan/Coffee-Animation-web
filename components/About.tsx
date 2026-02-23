"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
    return (
        <section id="about" className="relative w-full bg-[#050505] py-32 md:py-48 px-6 lg:px-24 flex items-center justify-center overflow-hidden">

            {/* Container holding the content */}
            <div className="relative z-10 w-full max-w-7xl flex flex-col md:flex-row items-center justify-between gap-16 md:gap-8">

                {/* Left Side: Text Content */}
                <div className="relative flex flex-col items-start max-w-2xl">
                    {/* Subtle radial purple glow behind text */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle,rgba(168,85,247,0.15)_0%,rgba(0,0,0,0)_60%)] pointer-events-none -z-10" />

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-serif text-white mb-8 tracking-tight"
                    >
                        About Us
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-lg md:text-xl text-white/80 font-sans font-light leading-relaxed md:leading-[2.2] tracking-wide"
                    >
                        An artisanal sanctuary where engineering meets alchemy. We source singular, high-altitude beans, roasting each batch with meticulous precision to unveil hidden notes of silk and smoke. Our craft is a dedicated pursuit of the perfect extraction, delivering an uncompromising sensory experience designed for the discerning palate. Made with love.
                    </motion.p>
                </div>

                {/* Right Side: The Floating Bean Accent */}
                <div className="relative flex items-center justify-center w-full md:w-1/2 min-h-[400px]">
                    {/* Deep Purple Neon Glow Behind Bean */}
                    <div className="absolute w-[250px] h-[250px] bg-purple-600 rounded-full blur-[100px] opacity-30 mix-blend-screen pointer-events-none" />

                    <motion.div
                        // Float effect
                        animate={{
                            y: [0, -25, 0],
                            rotate: [0, 5, -5, 0]
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="relative z-10 w-[200px] h-[200px] md:w-[350px] md:h-[350px]"
                    >
                        {/* Note: In Next.js, use priority on above-the-fold. This is below the fold. */}
                        <Image
                            src="/coffee-bean.png"
                            alt="Hyper-realistic coffee bean"
                            fill
                            className="object-contain drop-shadow-[0_0_30px_rgba(168,85,247,0.4)]"
                        />
                    </motion.div>
                </div>

            </div>

        </section>
    );
}
