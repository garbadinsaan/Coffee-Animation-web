"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import CoffeeCanvas from "@/components/CoffeeCanvas";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Menu from "@/components/Menu";
import About from "@/components/About";
import BookingModal from "@/components/BookingModal";
import OrderModal from "@/components/OrderModal";
import { useRef, useState } from "react";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  // Scrollytelling offset setup
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Story Beats Animations
  // Beat A: 0 - 20%
  const opacityA = useTransform(scrollYProgress, [0, 0.05, 0.15, 0.2], [0, 1, 1, 0]);
  const yA = useTransform(scrollYProgress, [0, 0.2], [50, -50]);

  // Beat B: 25 - 45%
  const opacityB = useTransform(scrollYProgress, [0.25, 0.3, 0.4, 0.45], [0, 1, 1, 0]);
  const yB = useTransform(scrollYProgress, [0.25, 0.45], [50, -50]);

  // Beat C: 50 - 70%
  const opacityC = useTransform(scrollYProgress, [0.5, 0.55, 0.65, 0.7], [0, 1, 1, 0]);
  const yC = useTransform(scrollYProgress, [0.5, 0.7], [50, -50]);

  // Beat D: 75 - 95%
  const opacityD = useTransform(scrollYProgress, [0.75, 0.8, 0.9, 0.95], [0, 1, 1, 0]);
  const yD = useTransform(scrollYProgress, [0.75, 0.95], [50, -50]);

  return (
    <main className="relative w-full bg-black text-white selection:bg-white/20">
      <Navbar onOrderClick={() => setIsOrderModalOpen(true)} />

      {/* Scrollytelling Section */}
      <div ref={containerRef} className="relative h-[500vh]">
        {/* Background Canvas pinned to screen */}
        <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-black">
          <CoffeeCanvas progress={scrollYProgress} />

          {/* Overlay gradient for text readability */}
          <div className="absolute inset-0 bg-black/40 md:bg-black/20 z-10 pointer-events-none" />

          {/* Story Beats Container */}
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center container mx-auto px-6 pointer-events-none">

            {/* Beat A */}
            <motion.div style={{ opacity: opacityA, y: yA }} className="absolute text-center flex flex-col items-center w-full max-w-4xl px-4">
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter mb-6 uppercase text-white drop-shadow-2xl">
                The Art of Brew
              </h1>
              <p className="text-xl sm:text-2xl lg:text-3xl font-light tracking-wide text-white/80">
                Precision in every drop.
              </p>
            </motion.div>

            {/* Beat B */}
            <motion.div style={{ opacity: opacityB, y: yB }} className="absolute text-center flex flex-col items-center w-full max-w-4xl px-4">
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter mb-6 uppercase text-white drop-shadow-2xl">
                Dynamic Texture
              </h1>
              <p className="text-xl sm:text-2xl lg:text-3xl font-light tracking-wide text-white/80">
                Silky micro-foam meets rich espresso.
              </p>
            </motion.div>

            {/* Beat C */}
            <motion.div style={{ opacity: opacityC, y: yC }} className="absolute text-center flex flex-col items-center w-full max-w-4xl px-4">
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter mb-6 uppercase text-white drop-shadow-2xl">
                Flavor in Motion
              </h1>
              <p className="text-xl sm:text-2xl lg:text-3xl font-light tracking-wide text-white/80">
                A high-speed collision of ingredients.
              </p>
            </motion.div>

            {/* Beat D */}
            <motion.div style={{ opacity: opacityD, y: yD }} className="absolute text-center flex flex-col items-center w-full max-w-4xl px-4">
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter mb-6 uppercase text-white drop-shadow-2xl">
                Savor the Moment
              </h1>
              <p className="text-xl sm:text-2xl lg:text-3xl font-light tracking-wide text-white/80">
                Perfected for you.
              </p>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Additional Page Content Below the Animation */}
      <section id="experience" className="relative z-30 bg-black w-full py-32 px-6 flex flex-col items-center justify-center border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8">Ready for the perfect pour?</h2>
          <p className="text-lg md:text-xl text-white/60 font-light mb-12 max-w-2xl leading-relaxed">
            Discover the meticulously crafted cappuccino that blends premium beans with world-class technique, creating an unforgettable multi-sensory experience.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-10 py-4 bg-white text-black font-semibold text-lg tracking-wide rounded-full hover:bg-white/90 transition-all hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.3)]"
          >
            Book a Tasting Experience
          </button>
        </div>
      </section>

      <About />
      <Menu />

      <Footer />

      {/* Booking Modal Overlay */}
      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Order Cart Modal Overlay */}
      <OrderModal isOpen={isOrderModalOpen} onClose={() => setIsOrderModalOpen(false)} />
    </main>
  );
}
