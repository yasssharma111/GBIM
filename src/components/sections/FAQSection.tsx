"use client";

import { useState } from "react";
import PillButton from "@/components/ui/PillButton";

const faqs = [
  {
    q: "What is SEO, and why is it important for my business?",
    a: "SEO (Search Engine Optimisation) helps your business get discovered when potential customers search for your products or services. It improves search visibility, attracts qualified traffic, builds credibility, and creates more opportunities for enquiries and sustainable business growth.",
  },
  {
    q: "How long does it take to see results from SEO?",
    a: "Most businesses begin seeing measurable ranking and traffic improvements within 3–6 months, with compounding ROI as domain authority and topical coverage grow.",
  },
  {
    q: "How does GBIM create an SEO strategy for my business?",
    a: "We start with a comprehensive technical audit, competitor gap analysis, and high-intent keyword mapping, then execute tailored content, authority building, and AI search optimization.",
  },
  {
    q: "What makes GBIM different from other SEO agencies?",
    a: "With 21+ years of experience, 90+ in-house specialists, and our proprietary DM Cockpit reporting platform, we focus on transparent execution and measurable business ROI.",
  },
  {
    q: "What is the difference between SEO, AEO, GEO, and LLM optimisation?",
    a: "SEO targets traditional search rankings, AEO structures direct answers for featured snippets, and GEO/LLM optimisation ensures your brand is cited in AI Overviews, ChatGPT, and Perplexity.",
  },
  {
    q: "Can SEO help my business appear in Google AI Overviews and ChatGPT?",
    a: "Yes. Our entity-based SEO, schema markup, and authoritative digital PR frameworks are specifically designed to earn citations across Google AI Overviews, ChatGPT, and Perplexity.",
  },
];

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section
      className="absolute"
      style={{
        left: "0px",
        top: "11692px",
        width: "1920px",
        height: "920px",
      }}
    >
      {/* Left Column */}
      <div
        className="absolute flex items-center gap-[13px]"
        style={{ left: "211px", top: "76px" }}
      >
        <span className="h-[9px] w-[9px] rounded-full bg-[#b62e28]" aria-hidden="true" />
        <span
          style={{
            fontFamily: "var(--font-poppins), sans-serif",
            fontWeight: 500,
            fontSize: "17.12px",
            letterSpacing: "5.48px",
            color: "#b62e28",
            textTransform: "uppercase",
          }}
        >
          FAQ
        </span>
      </div>

      <h2
        className="absolute"
        style={{
          left: "211px",
          top: "143px",
          width: "481px",
          fontFamily: "var(--font-poppins), sans-serif",
          fontWeight: 300,
          fontSize: "57px",
          lineHeight: "66px",
          color: "#000000",
          margin: 0,
        }}
      >
        Frequently
        <br />
        asked{" "}
        <span style={{ color: "#b62e28" }}>questions.</span>
      </h2>

      <p
        className="absolute"
        style={{
          left: "211px",
          top: "305px",
          width: "414px",
          fontFamily: "var(--font-dm-sans), sans-serif",
          fontSize: "21px",
          lineHeight: "32px",
          color: "rgba(0, 0, 0, 0.72)",
          margin: 0,
        }}
      >
        Still curious? Start with a roadmap conversation.
      </p>

      {/* Exact CTA from 13.png: Build my Roadmap */}
      <div className="absolute" style={{ left: "216px", top: "405px" }}>
        <PillButton label="Build my Roadmap" variant="light" width={310} />
      </div>

      {/* Right Accordion List (13.png) */}
      <div
        className="absolute"
        style={{ left: "807px", top: "68px", width: "955px" }}
      >
        {faqs.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q} className="border-b border-black/10 py-[28px]">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full flex items-center justify-between text-left cursor-pointer group"
              >
                <span
                  className="pr-8 transition-colors"
                  style={{
                    fontFamily: "var(--font-poppins), sans-serif",
                    fontWeight: isOpen ? 600 : 400,
                    fontSize: "22px",
                    lineHeight: "32px",
                    color: isOpen ? "#b62e28" : "#111111",
                  }}
                >
                  {item.q}
                </span>

                <span
                  className="shrink-0 rounded-full flex items-center justify-center transition-colors"
                  style={{
                    width: "48px",
                    height: "48px",
                    backgroundColor: isOpen ? "#b62e28" : "#ffffff",
                    border: isOpen ? "none" : "1px solid rgba(0,0,0,0.12)",
                    color: isOpen ? "#ffffff" : "#888888",
                    fontSize: "18px",
                  }}
                >
                  {isOpen ? "↗" : "↘"}
                </span>
              </button>

              {isOpen && (
                <p
                  style={{
                    fontFamily: "var(--font-dm-sans), sans-serif",
                    fontSize: "18px",
                    lineHeight: "28px",
                    color: "rgba(0, 0, 0, 0.65)",
                    margin: "14px 64px 0 0",
                  }}
                >
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
