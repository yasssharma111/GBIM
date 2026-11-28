"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbulb, Route, Search, TriangleAlert } from "lucide-react";
import PillButton from "@/components/ui/PillButton";
import HighlightWord from "@/components/ui/HighlightWord";

const challengesData = [
  {
    num: "01.",
    prefix: "My Website Is ",
    bold: "Not Generating",
    suffix: " Enough Organic Traffic",
    challenge:
      "Your website exists, but your ideal customers are not finding you when they search for your products or services.",
    bullets: [
      "Missing search opportunities",
      "Weak keyword targeting",
      "Low topical authority",
      "Technical barriers",
      "Content gaps compared to competitors",
    ],
    outro:
      "Based on these findings, we create a roadmap focused on increasing qualified organic visibility.",
  },
  {
    num: "02.",
    prefix: "My ",
    bold: "Competitors",
    suffix: " Are Ranking Above Me",
    challenge:
      "Your website exists, but your ideal customers are not finding you when they search for your products or services.",
    bullets: [
      "Missing search opportunities",
      "Weak keyword targeting",
      "Low topical authority",
      "Technical barriers",
      "Content gaps compared to competitors",
    ],
    outro:
      "Based on these findings, we create a roadmap focused on increasing qualified organic visibility.",
  },
  {
    num: "03.",
    prefix: "My Website Gets Traffic But ",
    bold: "Not Enough Leads",
    suffix: "",
    challenge:
      "High traffic without conversions usually means attracting informational visitors instead of commercial-intent buyers.",
    bullets: [
      "Commercial & transactional keyword prioritization",
      "High-converting service & landing page copy",
      "Clear CTAs & frictionless lead capture flows",
      "CRO heatmaps & user journey optimization",
      "Attribution tracking in DM Cockpit",
    ],
    outro:
      "Based on these findings, we align your organic funnel with high-intent buyer conversions.",
  },
  {
    num: "04.",
    prefix: "My ",
    bold: "Rankings Dropped",
    suffix: " After A Google Algorithm Update",
    challenge:
      "Core and spam updates penalize thin content, weak E-E-A-T signals, and outdated SEO tactics.",
    bullets: [
      "Algorithm impact diagnosis & recovery plan",
      "E-E-A-T authority & author signal strengthening",
      "Content pruning & quality consolidation",
      "Toxic backlink audit & link profile cleanup",
      "Ongoing SERP volatility monitoring",
    ],
    outro:
      "Based on these findings, we restore lost rankings and build update-resilient authority.",
  },
  {
    num: "05.",
    prefix: "My Website Is Ranking But ",
    bold: "Not For Valuable Keywords",
    suffix: "",
    challenge:
      "Ranking for low-intent or irrelevant terms wastes crawl budget and fails to drive business revenue.",
    bullets: [
      "Buyer-persona & revenue-focused keyword strategy",
      "Landing page realignment for commercial terms",
      "Competitor commercial keyword capture",
      "Localized & industry-specific page creation",
      "Monthly ROI & keyword movement reporting",
    ],
    outro:
      "Based on these findings, we pivot your organic footprint toward revenue-generating keywords.",
  },
  {
    num: "06.",
    prefix: "Search Behaviour Is ",
    bold: "Changing With AI",
    suffix: "",
    challenge:
      "Users now rely on ChatGPT, Perplexity, and Google AI Overviews for direct answers instead of clicking traditional blue links.",
    bullets: [
      "Answer Engine Optimization (AEO) & FAQ structuring",
      "Generative Engine Optimization (GEO) for AI citations",
      "Entity-based SEO & knowledge graph alignment",
      "Conversational long-tail content architecture",
      "Brand mention & sentiment monitoring in LLMs",
    ],
    outro:
      "Based on these findings, we position your brand as a trusted, cited authority inside AI answers.",
  },
];

export default function ChallengesSection() {
  const [activeIdx, setActiveIdx] = useState(1);
  const current = challengesData[activeIdx];

  return (
    <section
      className="absolute"
      style={{
        left: "0px",
        top: "5076px",
        width: "1920px",
        height: "880px",
      }}
    >
      {/* Left Heading */}
      <div
        className="absolute"
        style={{ left: "170px", top: "0px", width: "722px" }}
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
          SEO <HighlightWord rotate={-2.96}>Challenges</HighlightWord>
          <br />
          We Help Businesses
          <br />
          Overcome
        </h2>
      </div>

      {/* Top Right Intro + CTA */}
      <p
        className="absolute text-right"
        style={{
          left: "1003px",
          top: "53px",
          width: "709px",
          fontFamily: "var(--font-dm-sans), sans-serif",
          fontSize: "20px",
          lineHeight: "30px",
          color: "rgba(0, 0, 0, 0.7)",
          margin: 0,
        }}
      >
        We identify what’s holding back your SEO growth and build the right
        strategy to overcome it.
      </p>
      <div className="absolute" style={{ left: "1322px", top: "137px" }}>
        <PillButton
          label="Turn Challenges Into Growth"
          variant="light"
          width={390}
        />
      </div>

      {/* Left Challenge List */}
      <div
        className="absolute flex flex-col gap-[18px]"
        style={{ left: "141px", top: "285px", width: "695px" }}
      >
        {challengesData.map((item, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="flex items-start gap-[18px] text-left transition-all duration-200 cursor-pointer rounded-[40px]"
              style={{
                padding: "18px 30px",
                background: isActive
                  ? "linear-gradient(90deg, #b62e28 0%, #c95f5a 55%, rgba(235,190,188,0.45) 100%)"
                  : "transparent",
                boxShadow: isActive
                  ? "0px 14px 32px rgba(182, 46, 40, 0.18)"
                  : "none",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-poppins), sans-serif",
                  fontWeight: 500,
                  fontSize: "24px",
                  lineHeight: "30px",
                  color: isActive ? "#ffffff" : "#111111",
                  minWidth: "44px",
                }}
              >
                {item.num}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-poppins), sans-serif",
                  fontWeight: 400,
                  fontSize: "21px",
                  lineHeight: "30px",
                  color: isActive ? "#ffffff" : "#111111",
                }}
              >
                {item.prefix}
                <strong className="font-semibold">{item.bold}</strong>
                {item.suffix}
              </span>
            </button>
          );
        })}
      </div>

      {/* Center Phone Mockup (mobile-cover.png + organic-traffic.png + floating badges) */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          left: "842px",
          top: "245px",
          width: "379px",
          height: "595px",
        }}
      >
        {/* Ground Shadow */}
        <div
          className="absolute pointer-events-none"
          style={{
            bottom: "8px",
            width: "320px",
            height: "36px",
            borderRadius: "50%",
            backgroundColor: "rgba(0, 0, 0, 0.16)",
            filter: "blur(14px)",
          }}
        />

        {/* Phone Frame: mobile-cover.png behind, organic-traffic.png on top */}
        <div
          className="relative flex items-center justify-center"
          style={{ width: "306px", height: "585px" }}
        >
          {/* Mobile Cover Frame (612x476 -> scale to fill 585px height) */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 overflow-visible"
          >
            <Image
              src="/assets/mobile-cover.png"
              alt="Mobile Frame"
              width={752}
              height={585}
              className="max-w-none object-contain"
              style={{ width: "752px", height: "585px" }}
            />
          </div>

          {/* Inner Screen (on top of white screen area of mobile-cover.png) */}
          <div
            className="relative bg-white overflow-hidden z-20"
            style={{
              width: "242px",
              height: "488px",
              marginTop: "24px",
              borderRadius: "24px",
            }}
          >
            <Image
              src="/assets/organic-traffic.png"
              alt="SEO Insights Organic Traffic"
              fill
              className="object-contain object-top"
            />
          </div>

          {/* Floating Red Search Badge (Right) */}
          <div
            className="absolute flex items-center justify-center rounded-full bg-[#b62e28] text-white shadow-xl z-30"
            style={{
              right: "-22px",
              top: "145px",
              width: "62px",
              height: "62px",
              boxShadow: "0px 12px 28px rgba(182, 46, 40, 0.35)",
            }}
          >
            <Search size={26} strokeWidth={2} aria-hidden="true" />
          </div>

          {/* Floating Red SEO Roadmap Badge (Left) */}
          <div
            className="absolute flex items-center justify-center rounded-full bg-[#b62e28] text-white shadow-xl z-30"
            style={{
              left: "-22px",
              top: "355px",
              width: "62px",
              height: "62px",
              boxShadow: "0px 12px 28px rgba(182, 46, 40, 0.35)",
            }}
          >
            <Route size={26} strokeWidth={2} aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Right Details Panel */}
      <div
        className="absolute"
        style={{ left: "1242px", top: "284px", width: "560px" }}
      >
        <div className="flex items-center gap-[10px] mb-[12px]">
          <TriangleAlert className="text-[#b62e28]" size={18} strokeWidth={2} aria-hidden="true" />
          <h3
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              fontWeight: 600,
              fontSize: "19px",
              color: "#b62e28",
              letterSpacing: "0.5px",
              margin: 0,
            }}
          >
            THE CHALLENGE:
          </h3>
        </div>
        <p
          style={{
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontSize: "19px",
            lineHeight: "30px",
            color: "rgba(0, 0, 0, 0.75)",
            margin: "0 0 42px 0",
          }}
        >
          {current.challenge}
        </p>

        <div className="flex items-center gap-[10px] mb-[14px]">
          <Lightbulb className="text-[#b62e28]" size={18} strokeWidth={2} aria-hidden="true" />
          <h3
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              fontWeight: 600,
              fontSize: "19px",
              color: "#b62e28",
              letterSpacing: "0.5px",
              margin: 0,
            }}
          >
            OUR APPROACH:
          </h3>
        </div>

        <p
          style={{
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontSize: "18px",
            color: "rgba(0, 0, 0, 0.72)",
            margin: "0 0 14px 0",
          }}
        >
          We identify whether the limitation is due to:
        </p>

        <ul className="space-y-[12px] list-none p-0 m-0 mb-[28px]">
          {current.bullets.map((b) => (
            <li
              key={b}
              className="flex items-center gap-[14px]"
              style={{
                fontFamily: "var(--font-dm-sans), sans-serif",
                fontWeight: 600,
                fontSize: "18px",
                lineHeight: "26px",
                color: "#222222",
              }}
            >
              <span
                className="shrink-0 rounded-full bg-[#b62e28]"
                style={{ width: "7px", height: "7px" }}
              />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <p
          style={{
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontSize: "18px",
            lineHeight: "28px",
            color: "rgba(0, 0, 0, 0.68)",
            margin: 0,
          }}
        >
          {current.outro}
        </p>
      </div>
    </section>
  );
}
