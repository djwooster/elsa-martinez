"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Phone, MapPin, Mail, Clock, CheckCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { fadeUp, stagger, EASE_ARRAY } from "@/lib/animations";

const ease = EASE_ARRAY;

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "(888) 600-4385",
    href: "tel:8886004385",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Los Angeles, California",
    href: null,
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@elsamartinezlaw.com",
    href: "mailto:info@elsamartinezlaw.com",
  },
  {
    icon: Clock,
    label: "Office Hours",
    value: "Mon – Fri: 9:00 AM – 6:00 PM",
    href: null,
  },
];

const inquiryTypes = [
  "Family-Based Immigration",
  "Fiancé & Marriage Visa",
  "NVC & Consular Visa",
  "Deportation Defense",
  "Appeal / Motion / Litigation",
  "Business Immigration",
  "Other",
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  inquiry: string;
  message: string;
}

interface Errors {
  name?: string;
  email?: string;
  message?: string;
}

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  inquiry: "",
  message: "",
};

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Valid email is required";
    if (!form.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const fieldStyle: React.CSSProperties = {
    backgroundColor: "var(--navy-light)",
    borderColor: "var(--navy-light)",
    color: "var(--cream)",
    fontFamily: "var(--font-body)",
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="py-24 md:py-32"
      style={{ backgroundColor: "var(--navy-mid)" }}
    >
      {/* Gold divider */}
      <div className="max-w-6xl mx-auto px-6 mb-16">
        <hr style={{ borderColor: "rgba(201,168,76,0.3)" }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-20">
        {/* Left — Firm info */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={stagger}
        >
          <motion.p
            variants={fadeUp}
            className="text-xs tracking-[0.25em] uppercase mb-4"
            style={{ fontFamily: "var(--font-body)", color: "var(--gold)" }}
          >
            Get in Touch
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="font-light leading-tight mb-4"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              color: "var(--cream)",
            }}
          >
            Schedule Your
            <br />
            <span className="font-semibold">Free Consultation</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-sm leading-relaxed mb-10 font-light"
            style={{ fontFamily: "var(--font-body)", color: "var(--cream-dim)" }}
          >
            Our dedicated team will guide you through our process every step of
            the way, making sure you have the highest chance of success. Receive
            a personalized response within 24 hours.
          </motion.p>

          <motion.div variants={stagger} className="space-y-6">
            {contactInfo.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  variants={fadeUp}
                  className="flex items-start gap-4"
                >
                  <div
                    className="mt-0.5 flex-shrink-0"
                    style={{ color: "var(--gold)" }}
                  >
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <div
                      className="text-xs tracking-widest uppercase mb-0.5"
                      style={{
                        fontFamily: "var(--font-body)",
                        color: "var(--cream-dim)",
                      }}
                    >
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm transition-colors duration-200"
                        style={{
                          fontFamily: "var(--font-body)",
                          color: "var(--cream)",
                        }}
                        onMouseEnter={(e) =>
                          ((e.currentTarget as HTMLAnchorElement).style.color =
                            "var(--gold)")
                        }
                        onMouseLeave={(e) =>
                          ((e.currentTarget as HTMLAnchorElement).style.color =
                            "var(--cream)")
                        }
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span
                        className="text-sm"
                        style={{
                          fontFamily: "var(--font-body)",
                          color: "var(--cream)",
                        }}
                      >
                        {item.value}
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Right — Form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
          transition={{ duration: 0.8, ease }}
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease }}
                className="h-full flex flex-col items-center justify-center text-center py-16"
              >
                <div className="mb-6" style={{ color: "var(--gold)" }}>
                  <CheckCircle size={52} strokeWidth={1.2} />
                </div>
                <h3
                  className="text-2xl font-light mb-3"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--cream)",
                  }}
                >
                  Thank You
                </h3>
                <p
                  className="text-sm leading-relaxed max-w-xs"
                  style={{
                    fontFamily: "var(--font-body)",
                    color: "var(--cream-dim)",
                  }}
                >
                  We&apos;ve received your message and will reach out within 24
                  hours to schedule your free consultation.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="space-y-5"
                noValidate
              >
                {/* Name */}
                <div>
                  <label
                    className="block text-xs tracking-widest uppercase mb-2"
                    style={{
                      fontFamily: "var(--font-body)",
                      color: "var(--cream-dim)",
                    }}
                  >
                    Full Name *
                  </label>
                  <Input
                    type="text"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                    style={fieldStyle}
                    className="rounded-sm text-sm h-11 focus-visible:ring-0"
                  />
                  {errors.name && (
                    <p
                      className="mt-1 text-xs"
                      style={{
                        color: "oklch(0.704 0.191 22.216)",
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    className="block text-xs tracking-widest uppercase mb-2"
                    style={{
                      fontFamily: "var(--font-body)",
                      color: "var(--cream-dim)",
                    }}
                  >
                    Email Address *
                  </label>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, email: e.target.value }))
                    }
                    style={fieldStyle}
                    className="rounded-sm text-sm h-11 focus-visible:ring-0"
                  />
                  {errors.email && (
                    <p
                      className="mt-1 text-xs"
                      style={{
                        color: "oklch(0.704 0.191 22.216)",
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    className="block text-xs tracking-widest uppercase mb-2"
                    style={{
                      fontFamily: "var(--font-body)",
                      color: "var(--cream-dim)",
                    }}
                  >
                    Phone Number
                  </label>
                  <Input
                    type="tel"
                    placeholder="(xxx) xxx-xxxx"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, phone: e.target.value }))
                    }
                    style={fieldStyle}
                    className="rounded-sm text-sm h-11 focus-visible:ring-0"
                  />
                </div>

                {/* Inquiry type */}
                <div>
                  <label
                    className="block text-xs tracking-widest uppercase mb-2"
                    style={{
                      fontFamily: "var(--font-body)",
                      color: "var(--cream-dim)",
                    }}
                  >
                    Type of Inquiry
                  </label>
                  <select
                    value={form.inquiry}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, inquiry: e.target.value }))
                    }
                    className="w-full h-11 px-3 text-sm outline-none border transition-colors"
                    style={{
                      backgroundColor: "var(--navy-light)",
                      borderColor: "var(--navy-light)",
                      color: form.inquiry
                        ? "var(--cream)"
                        : "rgba(200,191,168,0.5)",
                      fontFamily: "var(--font-body)",
                      borderRadius: "2px",
                    }}
                    onFocus={(e) =>
                      ((
                        e.currentTarget as HTMLSelectElement
                      ).style.borderColor = "var(--gold)")
                    }
                    onBlur={(e) =>
                      ((
                        e.currentTarget as HTMLSelectElement
                      ).style.borderColor = "var(--navy-light)")
                    }
                  >
                    <option
                      value=""
                      disabled
                      style={{ color: "var(--cream-dim)" }}
                    >
                      Select an inquiry type
                    </option>
                    {inquiryTypes.map((type) => (
                      <option
                        key={type}
                        value={type}
                        style={{
                          backgroundColor: "var(--navy-light)",
                          color: "var(--cream)",
                        }}
                      >
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label
                    className="block text-xs tracking-widest uppercase mb-2"
                    style={{
                      fontFamily: "var(--font-body)",
                      color: "var(--cream-dim)",
                    }}
                  >
                    Message *
                  </label>
                  <Textarea
                    placeholder="Briefly describe your immigration situation..."
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    rows={4}
                    style={{ ...fieldStyle, minHeight: "120px" }}
                    className="rounded-sm text-sm focus-visible:ring-0 resize-none"
                  />
                  {errors.message && (
                    <p
                      className="mt-1 text-xs"
                      style={{
                        color: "oklch(0.704 0.191 22.216)",
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  className="w-full h-12 text-sm tracking-widest uppercase rounded-sm transition-colors duration-200"
                  style={{
                    backgroundColor: "var(--gold)",
                    color: "var(--navy)",
                    fontFamily: "var(--font-body)",
                    border: "none",
                  }}
                  onMouseEnter={(e) =>
                    ((
                      e.currentTarget as HTMLButtonElement
                    ).style.backgroundColor = "var(--gold-light)")
                  }
                  onMouseLeave={(e) =>
                    ((
                      e.currentTarget as HTMLButtonElement
                    ).style.backgroundColor = "var(--gold)")
                  }
                >
                  Send Message
                </Button>

                <p
                  className="text-xs text-center leading-relaxed"
                  style={{
                    fontFamily: "var(--font-body)",
                    color: "var(--cream-dim)",
                    opacity: 0.7,
                  }}
                >
                  By submitting this form, you consent to be contacted regarding
                  your inquiry. Attorney advertising.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
