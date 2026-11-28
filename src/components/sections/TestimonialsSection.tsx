"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Play, Star } from "lucide-react";
import PillButton from "@/components/ui/PillButton";
import HighlightWord from "@/components/ui/HighlightWord";

const testimonials = [
  {
    name: "Dr. Virat Patel",
    role: "FOUNDER",
    company: "SA Family",
    image: "/assets/real-experience.png",
    logo: "/assets/image-177.png",
  },
  {
    name: "Ananya Deshmukh",
    role: "MARKETING HEAD",
    company: "Sundaram",
    image: "/assets/hero-card-bg.png",
    logo: "/assets/brand-163.png",
  },
];

const googleReviews = [
  {
    name: "Marcus Vance",
    role: "CTO, VANGUARD AI",
    quote:
      "“The team understood our complex integration requirements and built something that just works. Worth every penny.”",
    avatar: "/assets/dedicated-team.png",
  },
  {
    name: "Alex Rivera",
    role: "COO, HAUS",
    quote:
      "“The team didn’t just build an automation; they re-engineered our entire operations workflow. We’re moving twice as fast now.”",
    avatar: "/assets/hero-card-bg.png",
  },
  {
    name: "Sarah Jenkins",
    role: "VP ENGINEERING, DATACORP",
    quote:
      "“Finally, an automation partner who actually understands enterprise security requirements. No hand-waving, just solid execution.”",
    avatar: "/assets/real-experience.png",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = testimonials[activeIndex];

  const handlePrev = () =>
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  const handleNext = () =>
    setActiveIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );

  return (
    <section
      className="absolute"
      style={{
        left: "0px",
        top: "3948px",
        width: "1920px",
        height: "1066px",
      }}
    >
      {/* Background container */}
      <div
        className="absolute overflow-hidden"
        style={{
          left: "-14px",
          top: "0px",
          width: "1934px",
          height: "1065.9px",
          backgroundColor: "#f7f7f7",
        }}
      >
        <div
          className="absolute pointer-events-none"
          style={{
            right: "-150px",
            bottom: "-120px",
            width: "900px",
            height: "650px",
            background:
              "radial-gradient(ellipse at center, rgba(182, 46, 40, 0.16) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Heading */}
      <h2
        className="absolute"
        style={{
          left: "169px",
          top: "133px",
          width: "580px",
          fontFamily: "var(--font-poppins), sans-serif",
          fontWeight: 300,
          fontSize: "57px",
          lineHeight: "68px",
          color: "#000000",
          margin: 0,
        }}
      >
        Real experiences.
        <br />
        Real <HighlightWord rotate={-2.5}>Impact</HighlightWord>
      </h2>

      {/* Talk To Expert button */}
      <div className="absolute" style={{ left: "1472px", top: "154px" }}>
        <PillButton label="Talk To Expert" variant="light" width={247} />
      </div>

      {/* Left: Infinite Top-to-Bottom Vertical Marquee of Google Review Cards */}
      <div
        className="absolute mask-t-from-90% mask-b-from-90% bg-transparent"
        style={{
          left: "172px",
          top: "291px",
          width: "569px",
          height: "680px",
        }}
      >
        <div className="animate-marquee-down">
          {[0, 1].map((track) => (
            <div
              key={track}
              className="flex flex-col shrink-0 gap-[28px] pb-[28px]"
            >
              {googleReviews.map((rev, idx) => (
                <div
                  key={`${track}-${rev.name}-${idx}`}
                  className="bg-white rounded-[18px] p-7 border border-black/5 shrink-0"
                  style={{
                    boxShadow: "0px 14px 40px rgba(0, 0, 0, 0.04)",
                  }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3.5">
                      <div className="relative w-12 h-12 rounded-[10px] overflow-hidden bg-[#e5e7eb] shrink-0">
                        <Image
                          src={rev.avatar}
                          alt={rev.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p
                          style={{
                            fontFamily: "var(--font-poppins), sans-serif",
                            fontWeight: 500,
                            fontSize: "17px",
                            color: "#111111",
                            margin: 0,
                          }}
                        >
                          {rev.name}
                        </p>
                        <p
                          style={{
                            fontFamily: "var(--font-ibm-plex-sans), sans-serif",
                            fontSize: "11px",
                            color: "rgba(0, 0, 0, 0.55)",
                            margin: "2px 0 0 0",
                            letterSpacing: "0.5px",
                            textTransform: "uppercase",
                          }}
                        >
                          {rev.role}
                        </p>
                      </div>
                    </div>

                    {/* Google Reviews badge */}
                    <div className="text-right shrink-0">
                      <div className="text-[17px] font-bold tracking-tight leading-none">
                        <span style={{ color: "#4285F4" }}>G</span>
                        <span style={{ color: "#EA4335" }}>o</span>
                        <span style={{ color: "#FBBC05" }}>o</span>
                        <span style={{ color: "#4285F4" }}>g</span>
                        <span style={{ color: "#34A853" }}>l</span>
                        <span style={{ color: "#EA4335" }}>e</span>
                      </div>
                      <div className="text-[10px] text-black/60 leading-tight mt-0.5">
                        Reviews{" "}
                        <span className="inline-flex items-center gap-0.5 text-[#f59e0b]" aria-label="5 out of 5 stars">
                          {Array.from({ length: 5 }, (_, star) => (
                            <Star key={star} size={10} fill="currentColor" strokeWidth={1} aria-hidden="true" />
                          ))}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p
                    style={{
                      fontFamily: "var(--font-dm-sans), sans-serif",
                      fontSize: "16.5px",
                      lineHeight: "25px",
                      color: "#222222",
                      margin: 0,
                    }}
                  >
                    {rev.quote}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Top fade + blur span */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[110px] z-10"
          style={{
            background:
              "linear-gradient(180deg, #f7f7f7 0%, rgba(247,247,247,0.8) 45%, rgba(247,247,247,0) 100%)",
            backdropFilter: "blur(2px)",
            WebkitMaskImage:
              "linear-gradient(180deg, #000 35%, transparent 100%)",
            maskImage: "linear-gradient(180deg, #000 35%, transparent 100%)",
          }}
        />

        {/* Bottom fade + blur span */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[110px] z-10"
          style={{
            background:
              "linear-gradient(0deg, #f7f7f7 0%, rgba(247,247,247,0.8) 45%, rgba(247,247,247,0) 100%)",
            backdropFilter: "blur(2px)",
            WebkitMaskImage:
              "linear-gradient(0deg, #000 35%, transparent 100%)",
            maskImage: "linear-gradient(0deg, #000 35%, transparent 100%)",
          }}
        />
      </div>

      {/* Right: Video Testimonial Card */}
      <div
        className="absolute"
        style={{
          left: "1093px",
          top: "294px",
          width: "626.3px",
          height: "631px",
        }}
      >
        <div
          className="relative w-full h-full bg-white"
          style={{
            borderRadius: "20px",
            boxShadow: "0px 24px 64px rgba(0, 0, 0, 0.08)",
          }}
        >
          {/* Photo */}
          <div
            className="absolute overflow-hidden"
            style={{
              left: "21.3px",
              top: "22.4px",
              width: "585.2px",
              height: "459px",
              borderRadius: "24px",
            }}
          >
            <Image
              src={current.image}
              alt={current.name}
              fill
              className="object-cover"
            />
          </div>

          {/* Play Button */}
          <button
            type="button"
            aria-label="Play testimonial"
            className="absolute flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
            style={{
              left: "264.3px",
              top: "196px",
              width: "128px",
              height: "128px",
              borderRadius: "64px",
              backgroundColor: "rgba(255, 255, 255, 0.25)",
              backdropFilter: "blur(3px)",
              border: "2px solid rgba(255, 255, 255, 0.65)",
            }}
          >
            <Play size={42} fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
          </button>

          {/* Name & Role */}
          <div className="absolute" style={{ left: "36.2px", top: "505.7px" }}>
            <p
              style={{
                fontFamily: "var(--font-instrument-sans), sans-serif",
                fontWeight: 500,
                fontSize: "27.8px",
                lineHeight: "38.9px",
                color: "#000000",
                margin: 0,
              }}
            >
              {current.name}
            </p>
            <div className="flex items-center gap-[24px] mt-[8px]">
              <span
                style={{
                  fontFamily: "var(--font-ibm-plex-sans), sans-serif",
                  fontSize: "18.3px",
                  color: "rgba(0, 0, 0, 0.6)",
                  textTransform: "uppercase",
                }}
              >
                {current.role}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-instrument-sans), sans-serif",
                  fontSize: "21.4px",
                  color: "#000000",
                }}
              >
                {current.company}
              </span>
            </div>
          </div>

          {/* Brand Logo */}
          <div
            className="absolute"
            style={{
              left: "446.3px",
              top: "521px",
              width: "140px",
              height: "66px",
            }}
          >
            <Image
              src={current.logo}
              alt={current.company}
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous testimonial"
          className="absolute flex items-center justify-center bg-white rounded-full shadow-lg border border-black/10 cursor-pointer hover:bg-[#b62e28] hover:text-white transition-colors"
          style={{
            left: "-100px",
            top: "220px",
            width: "76px",
            height: "76px",
          }}
        >
          <ArrowLeft size={24} strokeWidth={1.8} aria-hidden="true" />
        </button>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next testimonial"
          className="absolute flex items-center justify-center bg-[#b62e28] text-white rounded-full shadow-lg cursor-pointer hover:brightness-110 transition-all"
          style={{
            left: "655px",
            top: "218px",
            width: "76px",
            height: "76px",
          }}
        >
          <ArrowRight size={24} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
