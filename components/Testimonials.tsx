"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { EASE_ARRAY } from "@/lib/animations";

const ease = EASE_ARRAY;

const testimonials = [
  {
    quote:
      "Ms. Martinez and her team guided us through every step of our marriage visa process. What felt like an impossible maze became a clear path. We are now together in the United States thanks to their expertise and dedication.",
    name: "Maria & Carlos R.",
    detail: "Marriage Visa · Los Angeles, CA",
  },
  {
    quote:
      "After receiving a notice to appear in immigration court, I was terrified. Elsa Martinez's background as a former INS prosecutor was invaluable — she knew exactly how to defend my case. I am so grateful to still be here with my family.",
    name: "Alejandro V.",
    detail: "Deportation Defense · Southern California",
  },
  {
    quote:
      "We tried for years with other attorneys and hit roadblocks every time. The Law Offices of Elsa Martinez handled our NVC case with precision and professionalism. Our family is finally together after years of separation.",
    name: "The Nguyen Family",
    detail: "NVC & Consular Visa · Orange County, CA",
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  return (
    <section
      id="testimonials"
      ref={ref}
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ backgroundColor: "var(--charcoal)" }}
    >
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease }}
          className="text-center mb-14"
        >
          <p
            className="text-xs tracking-[0.25em] uppercase mb-4"
            style={{ fontFamily: "var(--font-body)", color: "var(--gold)" }}
          >
            Client Stories
          </p>
          <h2
            className="font-light leading-tight"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "var(--cream)",
            }}
          >
            What Our Clients Say
          </h2>
        </motion.div>

        {/* Quote block */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative text-center"
        >
          {/* Decorative quote mark */}
          <div
            className="absolute -top-8 left-1/2 -translate-x-1/2 select-none pointer-events-none"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "10rem",
              color: "var(--gold)",
              opacity: 0.08,
              lineHeight: 1,
            }}
          >
            &ldquo;
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease }}
            >
              <blockquote
                className="text-lg md:text-xl font-light leading-relaxed mb-8 relative z-10"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--cream)",
                }}
              >
                &ldquo;{testimonials[active].quote}&rdquo;
              </blockquote>

              <div
                className="text-base font-semibold mb-1"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--gold)",
                }}
              >
                {testimonials[active].name}
              </div>
              <div
                className="text-xs tracking-wide uppercase"
                style={{
                  fontFamily: "var(--font-body)",
                  color: "var(--cream-dim)",
                }}
              >
                {testimonials[active].detail}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dot navigation */}
          <div className="flex items-center justify-center gap-3 mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="transition-all duration-300"
                style={{
                  width: active === i ? "24px" : "8px",
                  height: "8px",
                  borderRadius: "4px",
                  backgroundColor:
                    active === i ? "var(--gold)" : "var(--navy-light)",
                }}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
