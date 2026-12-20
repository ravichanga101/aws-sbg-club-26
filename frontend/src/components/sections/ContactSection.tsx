"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { LazyOnView } from "@/components/ui/LazyOnView";
import { Highlight } from "@/components/ui/hero-highlight";
import { ChevronDown, Check, AlertCircle } from "lucide-react";

const CobeGlobe = dynamic(() => import("@/components/ui/cobe-globe").then((m) => m.CobeGlobe), { ssr: false });

// Subject options ─
const SUBJECT_OPTIONS = [
  "Workshop Inquiry",
  "Volunteer",
  "Event Collaboration",
  "General Question",
  "Other",
];

// Contact Form ─
function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "Workshop Inquiry",
    message: "",
  });
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to dispatch message. Please try again.");
      }

      setSubmitted(true);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center justify-center gap-6 py-16 text-center"
      >
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
          <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-white">Message Dispatched!</h3>
        <p className="text-slate-400 text-sm max-w-xs">
          Thank you for reaching out. We will get back to you soon.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setFormData({
              fullName: "",
              email: "",
              phone: "",
              subject: "Workshop Inquiry",
              message: "",
            });
          }}
          className="mt-2 px-6 py-2 text-xs font-bold uppercase tracking-widest text-emerald-400 border border-emerald-500/40 rounded-full hover:bg-emerald-500/10 transition-colors cursor-pointer"
        >
          Send Another
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full">
      {/* Error alert if any */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs"
          >
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
            <span>{error}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Name */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-widest text-slate-400">
          Full Name
        </label>
        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Your full name"
          required
          className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:bg-white/[0.06] focus:shadow-[0_0_0_2px_rgba(0,230,118,0.08)] transition-all"
        />
      </div>

      {/* Email Address */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-widest text-slate-400">
          Email Address
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Your email address"
          required
          className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:bg-white/[0.06] focus:shadow-[0_0_0_2px_rgba(0,230,118,0.08)] transition-all"
        />
      </div>

      {/* Phone Number */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-widest text-slate-400">
          Phone Number
        </label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+91 98765 43210"
          required
          className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:bg-white/[0.06] focus:shadow-[0_0_0_2px_rgba(0,230,118,0.08)] transition-all"
        />
      </div>

      {/* Subject Dropdown (Clean Floating Glass) */}
      <div className="flex flex-col gap-1.5" ref={dropdownRef}>
        <label className="text-xs font-semibold uppercase tracking-widest text-slate-400">
          Subject
        </label>
        <div className="relative">
          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-left flex items-center justify-between focus:outline-none focus:border-emerald-500/50 focus:bg-white/[0.06] focus:shadow-[0_0_0_2px_rgba(0,230,118,0.08)] transition-all cursor-pointer"
          >
            <span className={formData.subject ? "text-white" : "text-slate-600"}>
              {formData.subject || "Workshop Inquiry"}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                dropdownOpen ? "rotate-180 text-emerald-400" : ""
              }`}
            />
          </button>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -4, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.98 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className="absolute top-full left-0 right-0 mt-2 z-50 rounded-xl border border-white/10 bg-[#0c101d]/95 backdrop-blur-xl p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.8)] overflow-hidden"
              >
                {SUBJECT_OPTIONS.map((opt) => {
                  const isSelected = formData.subject === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, subject: opt }));
                        setDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm transition-colors cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? "bg-emerald-500/15 text-emerald-400 font-semibold"
                          : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                      }`}
                    >
                      <span>{opt}</span>
                      {isSelected && <Check className="w-4 h-4 text-emerald-400" />}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Detailed Message */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-widest text-slate-400">
          Detailed Message
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us more about your inquiry..."
          required
          rows={5}
          className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:bg-white/[0.06] focus:shadow-[0_0_0_2px_rgba(0,230,118,0.08)] transition-all resize-none"
        />
      </div>

      {/* Submit */}
      <motion.button
        type="submit"
        disabled={loading}
        whileHover={{ scale: loading ? 1 : 1.01 }}
        whileTap={{ scale: loading ? 1 : 0.99 }}
        className="relative mt-1 w-full py-4 rounded-xl font-bold text-sm uppercase tracking-[0.18em] text-slate-950 overflow-hidden bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400 hover:from-emerald-400 hover:to-teal-300 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed shadow-md cursor-pointer"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Dispatching...
          </span>
        ) : (
          "Dispatch Message"
        )}
      </motion.button>
    </form>
  );
}

// Main Contact Section ─
export function ContactSection() {
  return (
    <section
      id="contacts"
      className="relative w-full min-h-screen flex flex-col items-center justify-center px-6 sm:px-12 py-24 bg-black overflow-hidden"
    >
      {/* Seamless Blend Transitions */}
      <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-black via-black/70 to-transparent pointer-events-none z-20" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent via-black/70 to-black pointer-events-none z-20" />

      {/* Subtle radial glow background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="hidden md:block absolute left-1/4 top-1/3 w-[600px] h-[600px] rounded-full bg-emerald-500/[0.04] blur-[100px]" />
        <div className="hidden md:block absolute right-1/4 bottom-1/4 w-[400px] h-[400px] rounded-full bg-indigo-500/[0.04] blur-[80px]" />
      </div>

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16"
      >
        <div className="max-w-xl">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#00e676]">
            CONTACT
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-2 leading-tight">
            Connect <Highlight className="text-white bg-gradient-to-r from-emerald-500/30 via-[#00e676]/30 to-teal-400/30">With Us</Highlight>
          </h2>
        </div>

        <p className="text-slate-400 text-sm sm:text-base max-w-md leading-relaxed lg:pb-1">
          Have an idea, want to collaborate, or curious about our workshops? We&apos;d love to hear from you.
        </p>
      </motion.div>

      {/* Two-column layout */}
      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* ── LEFT: Interactive 3D COBE Globe ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex items-center justify-center"
        >
          <LazyOnView className="aspect-square w-full max-w-[480px]">
            <CobeGlobe className="w-full max-w-[480px]" />
          </LazyOnView>
        </motion.div>

        {/* ── RIGHT: Contact Form ── */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="w-full"
        >
          {/* Glass card */}
          <div className="relative rounded-2xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-sm p-8 shadow-[0_0_60px_rgba(0,0,0,0.4)]">
            {/* Card top accent line */}
            <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent rounded-full" />

            <div className="mb-7">
              <h3 className="text-xl font-bold text-white">Send us a Message</h3>
            </div>

            <ContactForm />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ContactSection;
