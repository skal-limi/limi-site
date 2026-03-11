"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

const MinimalFooter = dynamic(() => import("@/app/components/MinimalFooter"));

const faqs = [
  {
    q: "What is LIMI?",
    a: "LIMI is a modular AI infrastructure platform. Three interchangeable modules — Base, Light, and Sense — snap into any surface to create intelligent, private, screen-free spaces that you fully control.",
  },
  {
    q: "How does installation work?",
    a: "Mount the Base to any surface — ceiling, wall, floor, or table. Snap in your chosen modules. Your space comes alive. No contractors, no wiring, no complexity.",
  },
  {
    q: "Is my data private?",
    a: "Completely. All processing happens locally on the LIMI Hub within your network. No data leaves your space. No cloud required. No tracking. No profiles.",
  },
  {
    q: "Can I customize LIMI to my needs?",
    a: "Unlimited modularity. Add, swap, or upgrade modules whenever you want. LIMI looks, acts, and feels how you design it. Your infrastructure, your rules.",
  },
  {
    q: "What spaces does LIMI work in?",
    a: "Every surface, every room, every building. From advanced homes to hospitality, senior care, retail, and commercial real estate — LIMI adapts to any environment.",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [openFaq, setOpenFaq] = useState(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    let ctx;
    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const reveals = document.querySelectorAll(".contact-reveal");
        reveals.forEach((el) => {
          gsap.set(el, { opacity: 0, y: 20 });
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });
      });
    };
    init();
    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("sent");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="bg-black min-h-screen">
      {/* Hero + Form */}
      <section className="pt-32 md:pt-40 pb-24 md:pb-32">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-[#98CCA5] mb-4">
              Contact
            </p>
            <h1
              className="font-amenti font-medium text-white"
              style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
            >
              Get in Touch
            </h1>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                className="w-full bg-[#111] border border-white/10 rounded-lg px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:border-[#98CCA5]/50 transition-colors text-sm"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
                className="w-full bg-[#111] border border-white/10 rounded-lg px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:border-[#98CCA5]/50 transition-colors text-sm"
              />
            </div>
            <div>
              <textarea
                placeholder="Message"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                required
                rows={5}
                className="w-full bg-[#111] border border-white/10 rounded-lg px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:border-[#98CCA5]/50 transition-colors text-sm resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full py-4 bg-white text-black text-sm font-medium rounded-lg hover:bg-[#98CCA5] transition-colors duration-300 disabled:opacity-50"
            >
              {status === "sending"
                ? "Sending..."
                : status === "sent"
                ? "Sent!"
                : "Send Message"}
            </button>
            {status === "error" && (
              <p className="text-red-400 text-sm text-center">
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#0A0A0A] py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6">
          <h2
            className="contact-reveal font-amenti font-medium text-white text-center mb-12"
            style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)" }}
          >
            Frequently Asked Questions
          </h2>
          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="contact-reveal border border-white/5 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="text-white text-sm font-medium">
                    {faq.q}
                  </span>
                  <span
                    className={`text-white/40 transition-transform duration-300 ${
                      openFaq === i ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === i ? "max-h-48 pb-5" : "max-h-0"
                  }`}
                >
                  <p className="px-5 text-[#A0A0A0] text-sm leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MinimalFooter />
    </div>
  );
}
