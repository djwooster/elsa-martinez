"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { fadeUp, slideLeft, slideRight } from "@/lib/animations";

const stats = [
  { value: "20+", label: "Years of Experience" },
  { value: "1,000s", label: "Families Helped" },
  { value: "9th Circuit", label: "Court of Appeals" },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 md:py-32"
      style={{ backgroundColor: "var(--navy-mid)" }}
    >
      {/* Gold divider */}
      <div className="max-w-6xl mx-auto px-6 mb-16">
        <hr style={{ borderColor: "rgba(201,168,76,0.3)" }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        {/* Left — Text */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={slideLeft}
        >
          <p
            className="text-xs tracking-[0.25em] uppercase mb-4"
            style={{ fontFamily: "var(--font-body)", color: "var(--gold)" }}
          >
            Our Team
          </p>

          <h2
            className="font-light leading-tight mb-6"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "var(--cream)",
            }}
          >
            United States Immigration Lawyers:{" "}
            <span className="font-semibold">Your U.S. Citizenship Experts</span>
          </h2>

          <motion.p
            variants={fadeUp}
            className="text-base leading-relaxed mb-4 font-light"
            style={{ fontFamily: "var(--font-body)", color: "var(--cream-dim)" }}
          >
            At the Law Offices of Elsa Martinez, our team of experienced
            immigration lawyers in Los Angeles are dedicated to guiding you
            through every step of your journey to U.S. citizenship. Led by
            former INS prosecutor Elsa Martinez, we combine insider knowledge
            with over two decades of success in family-based immigration.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="text-base leading-relaxed mb-4 font-light"
            style={{ fontFamily: "var(--font-body)", color: "var(--cream-dim)" }}
          >
            Elsa I. Martinez, a UCLA graduate and Whittier College School of
            Law honors alumna, brings her unique insider perspective to navigate
            complex immigration cases. Admitted to the Supreme Court and with
            published decisions before the Board of Immigration Appeals and
            Ninth Circuit Court of Appeals, she specializes in deportation
            defense, family, and business immigration matters.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="text-base leading-relaxed mb-10 font-light"
            style={{ fontFamily: "var(--font-body)", color: "var(--cream-dim)" }}
          >
            An immigrant herself, Ms. Martinez is passionate about advocating
            for her clients, handling challenging cases involving criminal
            overlap and consular processing with a high success rate.
          </motion.p>

          {/* Stats */}
          <motion.div
            variants={fadeUp}
            className="grid grid-cols-3 gap-6 pt-8 border-t"
            style={{ borderColor: "var(--navy-light)" }}
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <div
                  className="text-2xl md:text-3xl font-semibold mb-1"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--gold)",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-xs leading-tight font-light"
                  style={{
                    fontFamily: "var(--font-body)",
                    color: "var(--cream-dim)",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right — Attorney photo */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={slideRight}
          className="flex justify-center md:justify-end"
        >
          <div
            className="relative"
            style={{
              width: "clamp(260px, 36vw, 440px)",
              aspectRatio: "3/4",
            }}
          >
            {/* Gold border frame */}
            <div
              className="absolute inset-0 translate-x-4 translate-y-4"
              style={{ border: "1px solid var(--gold)", opacity: 0.5 }}
            />
            {/* Photo */}
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1589578228447-e1a4e481c6c8?w=800&q=85"
                alt="Elsa Martinez, Immigration Attorney"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 80vw, 36vw"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(13,27,42,0.4) 0%, transparent 60%)",
                }}
              />
            </div>
            {/* Name badge */}
            <div
              className="absolute bottom-0 left-0 right-0 px-6 py-4"
              style={{ backgroundColor: "rgba(13,27,42,0.9)" }}
            >
              <div
                className="text-lg font-semibold"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--cream)",
                }}
              >
                Elsa Martinez, Esq.
              </div>
              <div
                className="text-xs tracking-widest uppercase"
                style={{ fontFamily: "var(--font-body)", color: "var(--gold)" }}
              >
                Founding Attorney
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
