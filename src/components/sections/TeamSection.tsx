"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PillButton from "@/components/ui/PillButton";
import HighlightWord from "@/components/ui/HighlightWord";

const roles = [
  {
    role: "Project Manager",
    subtitle: "Strategy & Campaign Direction",
    desc: "Ensures strategy alignment, communication, prioritisation, and campaign direction.",
    bullets: [
      "Strategy alignment",
      "Communication",
      "Prioritisation",
      "Campaign direction",
    ],
  },
  {
    role: "Technical SEO Lead",
    subtitle: "Site Speed & Architecture",
    desc: "Audits crawlability, Core Web Vitals, indexing, and structured schema markup.",
    bullets: [
      "Technical site audits",
      "Core Web Vitals",
      "Schema & entity markup",
      "Migration protection",
    ],
  },
  {
    role: "AI Search & GEO Specialist",
    subtitle: "Zero-Click & LLM Visibility",
    desc: "Positions your brand inside Google AI Overviews, ChatGPT, and Perplexity answers.",
    bullets: [
      "AI Overview citations",
      "AEO & GEO structuring",
      "Entity optimization",
      "Prompt share tracking",
    ],
  },
  {
    role: "Content Strategist",
    subtitle: "High-Intent Organic Growth",
    desc: "Maps commercial topic clusters and crafts E-E-A-T compliant conversion content.",
    bullets: [
      "Topical authority maps",
      "High-intent copywriting",
      "Content gap analysis",
      "Page refresh sprints",
    ],
  },
  {
    role: "Link Building Manager",
    subtitle: "Domain Authority & Digital PR",
    desc: "Builds authoritative editorial backlinks through white-hat digital PR outreach.",
    bullets: [
      "Editorial placements",
      "Digital PR campaigns",
      "Competitor link analysis",
      "Toxic link disavow",
    ],
  },
  {
    role: "Analytics Specialist",
    subtitle: "DM Cockpit & ROI Reporting",
    desc: "Tracks keyword movement, organic traffic, and revenue attribution in DM Cockpit.",
    bullets: [
      "DM Cockpit dashboards",
      "Conversion attribution",
      "GA4 & GSC tracking",
      "Weekly insights",
    ],
  },
];

export default function TeamSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = roles[activeIdx];

  const handlePrev = () =>
    setActiveIdx((p) => (p === 0 ? roles.length - 1 : p - 1));
  const handleNext = () => setActiveIdx((p) => (p + 1) % roles.length);

  return (
    <section
      id="team"
      className="absolute"
      style={{
        left: "0px",
        top: "10224px",
        width: "1920px",
        height: "520px",
      }}
    >
      {/* Left Heading */}
      <div
        className="absolute"
        style={{ left: "141px", top: "27px", width: "710px" }}
      >
        <h2
          style={{
            fontFamily: "var(--font-poppins), sans-serif",
            fontWeight: 300,
            fontSize: "57px",
            lineHeight: "65px",
            color: "#000000",
            margin: 0,
          }}
        >
          A Dedicated <HighlightWord rotate={3.98}>Team</HighlightWord>
          <br />
          Behind Your SEO Growth
        </h2>
      </div>

      {/* Left Description */}
      <p
        className="absolute"
        style={{
          left: "147px",
          top: "242px",
          width: "610px",
          fontFamily: "var(--font-dm-sans), sans-serif",
          fontSize: "20px",
          lineHeight: "32px",
          color: "rgba(0, 0, 0, 0.72)",
          margin: 0,
        }}
      >
        At GBIM, SEO success is driven by a coordinated team focused on
        strategy, execution, and continuous optimisation to achieve your
        business goals.
      </p>

      {/* Left CTA Button */}
      <div className="absolute" style={{ left: "145px", top: "385px" }}>
        <PillButton
          label="Turn Challenges Into Growth"
          variant="light"
          width={390}
        />
      </div>

      {/* Right Interactive Card touching the right viewport edge (885 + 1035 = 1920) */}
      <div
        className="absolute flex overflow-hidden"
        style={{
          left: "885px",
          top: "0px",
          width: "1035px",
          height: "511px",
          borderTopLeftRadius: "28px",
          borderBottomLeftRadius: "28px",
          borderTopRightRadius: "0px",
          borderBottomRightRadius: "0px",
          backgroundColor: "#525252",
          boxShadow: "0px 24px 60px rgba(0, 0, 0, 0.14)",
        }}
      >
        {/* Left Grayscale Portrait Image */}
        <div
          className="relative overflow-hidden shrink-0"
          style={{ width: "515px", height: "100%" }}
        >
          <Image
            src="/assets/dedicated-team.png"
            alt={current.role}
            fill
            className="object-cover"
          />
        </div>

        {/* Right Frosted Dark-Grey Info Panel */}
        <div
          className="relative flex-1 px-[56px] py-[48px] flex flex-col justify-center overflow-hidden"
          style={{
            borderLeft: "1px solid rgba(255, 255, 255, 0.18)",
            background:
              "radial-gradient(circle at 82% 78%, rgba(165, 165, 165, 0.35) 0%, rgba(58, 58, 58, 0.92) 45%, rgba(42, 42, 42, 0.96) 100%)",
            backdropFilter: "blur(18px)",
          }}
        >
          <h3
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              fontWeight: 700,
              fontSize: "40px",
              lineHeight: "48px",
              color: "#ffffff",
              margin: "0 0 6px 0",
            }}
          >
            {current.role}
          </h3>
          <p
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "20px",
              color: "rgba(255, 255, 255, 0.92)",
              margin: "0 0 28px 0",
            }}
          >
            {current.subtitle}
          </p>

          <p
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "17px",
              lineHeight: "26px",
              color: "rgba(255, 255, 255, 0.72)",
              margin: "0 0 22px 0",
              maxWidth: "390px",
            }}
          >
            {current.desc}
          </p>

          <ul className="space-y-2.5 list-none p-0 m-0 mb-8">
            {current.bullets.map((b) => (
              <li
                key={b}
                className="flex items-center gap-3 text-[17px] text-white/88"
                style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white/85 shrink-0" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          {/* ← → Arrow Buttons */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous role"
              className="w-[52px] h-[52px] rounded-full border border-white/40 text-white flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors"
            >
              <ArrowLeft size={20} strokeWidth={1.8} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next role"
              className="w-[52px] h-[52px] rounded-full bg-[#b62e28] text-white flex items-center justify-center cursor-pointer hover:brightness-110 transition-all"
            >
              <ArrowRight size={20} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
