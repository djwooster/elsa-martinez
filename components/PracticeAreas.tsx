"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart, Globe, Scale, FileText, Shield, Users } from "lucide-react";
import { stagger, cardVariant, EASE_ARRAY } from "@/lib/animations";

const ease = EASE_ARRAY;

const practiceAreas = [
  {
    icon: Heart,
    title: "Fiancé & Marriage Visa",
    description:
      "We specialize in helping couples navigate the complex process of marriage-based visas, whether you're a U.S. citizen sponsoring your spouse or a foreign national seeking to join your partner in the United States.",
  },
  {
    icon: Globe,
    title: "NVC & Consular Visa",
    description:
      "We specialize in smoothing your path through the complex National Visa Center (NVC) process and securing provisional unlawful presence waivers so your family can reunite.",
  },
  {
    icon: Scale,
    title: "Appeal, Motion & Litigation",
    description:
      "Our experienced attorneys can help you appeal an immigration judge's decision. With deep understanding of the appeals process, we provide skilled representation before the BIA and Ninth Circuit Court of Appeals.",
  },
  {
    icon: Shield,
    title: "Deportation Defense",
    description:
      "When facing removal proceedings, you need an advocate with proven courtroom experience. Ms. Martinez's background as a former INS prosecutor gives our clients a strategic advantage.",
  },
  {
    icon: FileText,
    title: "Family-Based Immigration",
    description:
      "Reuniting families is at the heart of our practice. We guide petitioners and beneficiaries through every step of the family preference visa process with meticulous attention to detail.",
  },
  {
    icon: Users,
    title: "Business Immigration",
    description:
      "From employment visas to corporate immigration compliance, we help businesses and their employees navigate the ever-evolving landscape of business immigration law.",
  },
];

export default function PracticeAreas() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="practice-areas"
      ref={ref}
      className="py-24 md:py-32"
      style={{ backgroundColor: "var(--navy)" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease }}
          className="text-center mb-16"
        >
          <p
            className="text-xs tracking-[0.25em] uppercase mb-4"
            style={{ fontFamily: "var(--font-body)", color: "var(--gold)" }}
          >
            What We Do
          </p>
          <h2
            className="font-light leading-tight"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "var(--cream)",
            }}
          >
            Our Practice Areas
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {practiceAreas.map((area) => {
            const Icon = area.icon;
            return (
              <motion.div
                key={area.title}
                variants={cardVariant}
                className="group relative p-8 border transition-all duration-300 cursor-default"
                style={{
                  backgroundColor: "var(--navy-mid)",
                  borderColor: "var(--navy-light)",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = "var(--gold)";
                  el.style.boxShadow = "0 0 24px rgba(201,168,76,0.12)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = "var(--navy-light)";
                  el.style.boxShadow = "none";
                }}
              >
                <div
                  className="mb-5 w-10 h-10 flex items-center justify-center"
                  style={{ color: "var(--gold)" }}
                >
                  <Icon size={22} strokeWidth={1.5} />
                </div>

                <h3
                  className="text-xl font-light mb-3"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--cream)",
                  }}
                >
                  {area.title}
                </h3>

                <p
                  className="text-sm leading-relaxed mb-5 font-light"
                  style={{
                    fontFamily: "var(--font-body)",
                    color: "var(--cream-dim)",
                  }}
                >
                  {area.description}
                </p>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .querySelector("#contact")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-xs tracking-widest uppercase transition-colors duration-200"
                  style={{ fontFamily: "var(--font-body)", color: "var(--gold)" }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.color =
                      "var(--gold-light)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.color =
                      "var(--gold)")
                  }
                >
                  Learn More →
                </a>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
