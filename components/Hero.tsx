"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { EASE_ARRAY } from "@/lib/animations";

const ease = EASE_ARRAY;

const fadeUpCustom = (i: number) => ({
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease, delay: i * 0.15 },
  },
});

export default function Hero() {
  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full" style={{ height: "100dvh" }}>
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1800&q=85"
          alt="Immigration law office"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,17,24,0.55) 0%, rgba(10,17,24,0.65) 50%, rgba(10,17,24,0.88) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center">
        {/* Decorative gold rule */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUpCustom(0)}
          className="w-12 h-px mb-8"
          style={{ backgroundColor: "var(--gold)" }}
        />

        {/* Eyebrow */}
        <motion.p
          initial="hidden"
          animate="visible"
          variants={fadeUpCustom(1)}
          className="text-xs tracking-[0.25em] uppercase mb-5"
          style={{ fontFamily: "var(--font-body)", color: "var(--gold)" }}
        >
          California-Licensed Immigration Attorneys
        </motion.p>

        {/* Headline */}
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={fadeUpCustom(2)}
          className="font-light leading-tight mb-6 max-w-4xl"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.75rem, 6vw, 5.5rem)",
            color: "var(--cream)",
          }}
        >
          Your Experts in
          <br />
          Immigration Law
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial="hidden"
          animate="visible"
          variants={fadeUpCustom(3)}
          className="max-w-xl text-base md:text-lg leading-relaxed mb-10 font-light"
          style={{ fontFamily: "var(--font-body)", color: "var(--cream-dim)" }}
        >
          We understand that immigration can feel like a maze, but you
          don&apos;t have to navigate it alone. Our team has helped thousands
          of families across the United States turn their American dreams into
          reality.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUpCustom(4)}
          className="flex flex-col sm:flex-row gap-4"
        >
          <button
            onClick={scrollToContact}
            className="px-8 py-3.5 text-sm tracking-widest uppercase transition-colors duration-200 font-medium"
            style={{
              fontFamily: "var(--font-body)",
              backgroundColor: "var(--gold)",
              color: "var(--navy)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "var(--gold-light)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "var(--gold)";
            }}
          >
            Free Consultation
          </button>
          <button
            onClick={scrollToAbout}
            className="px-8 py-3.5 text-sm tracking-widest uppercase border transition-colors duration-200 font-medium"
            style={{
              fontFamily: "var(--font-body)",
              borderColor: "var(--cream)",
              color: "var(--cream)",
              backgroundColor: "transparent",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "rgba(245,240,232,0.1)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "transparent";
            }}
          >
            Learn More
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          onClick={scrollToAbout}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer"
          aria-label="Scroll down"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          >
            <ChevronDown size={20} style={{ color: "var(--gold)" }} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
