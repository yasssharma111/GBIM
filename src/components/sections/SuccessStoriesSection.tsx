"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Search } from "lucide-react";
import HighlightWord from "@/components/ui/HighlightWord";

const storyCards = [
  { id: 1, client: "GS Caltex" },
  { id: 2, client: "GS Caltex" },
  { id: 3, client: "GS Caltex" },
];

export default function SuccessStoriesSection() {
  const [offset, setOffset] = useState(0);

  return (
    <section
      className="absolute overflow-hidden"
      style={{
        left: "0px",
        top: "8242px",
        width: "1920px",
        height: "850px",
      }}
    >
      {/* Left Heading */}
      <div
        className="absolute"
        style={{ left: "139px", top: "0px", width: "902px" }}
      >
        <h2
          style={{
            fontFamily: "var(--font-poppins), sans-serif",
            fontWeight: 300,
            fontSize: "57px",
            lineHeight: "68px",
            color: "#000000",
            margin: 0,
          }}
        >
          Real AI Search{" "}
          <span
            className="inline-flex items-center justify-center rounded-full bg-[#b62e28] text-white align-middle mx-1"
            style={{ width: "64px", height: "64px" }}
          >
            <Search size={29} strokeWidth={1.8} aria-hidden="true" />
          </span>{" "}
          Optimisation
          <br />
          <HighlightWord rotate={-2.5}>Success</HighlightWord> Stories
        </h2>
      </div>

      {/* Right subtitle & arrows */}
      <p
        className="absolute text-right"
        style={{
          left: "1322px",
          top: "19px",
          width: "491px",
          fontFamily: "var(--font-dm-sans), sans-serif",
          fontSize: "19px",
          lineHeight: "28px",
          color: "rgba(0, 0, 0, 0.72)",
          margin: 0,
        }}
      >
        How We Helped Businesses Adapt To The New Search Landscape
      </p>

      <div
        className="absolute flex items-center gap-[14px]"
        style={{ left: "1663px", top: "95px" }}
      >
        <button
          type="button"
          onClick={() => setOffset((p) => (p === 0 ? 1 : 0))}
          aria-label="Previous story"
          className="w-[54px] h-[54px] rounded-full border border-black/20 flex items-center justify-center cursor-pointer hover:bg-black/5 transition-colors"
        >
          <ArrowLeft size={20} strokeWidth={1.8} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setOffset((p) => (p === 1 ? 0 : 1))}
          aria-label="Next story"
          className="w-[54px] h-[54px] rounded-full bg-[#b62e28] text-white flex items-center justify-center cursor-pointer hover:brightness-110 transition-all"
        >
          <ArrowRight size={20} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>

      {/* Horizontal Story Cards Row */}
      <div
        className="absolute flex gap-[40px] pt-[16px] transition-transform duration-500"
        style={{
          left: "142px",
          top: "152px",
          transform: `translateX(-${offset * 240}px)`,
        }}
      >
        {storyCards.map((card) => (
          <div
            key={card.id}
            className="story-card-frame shrink-0 relative"
            style={{
              width: "650px",
              height: "620px",
            }}
          >
            {/* Inner Card Surface (clipped to rounded-[28px]) */}
            <div
              className="story-card relative w-full h-full overflow-hidden flex flex-col justify-between p-[36px]"
              style={{
                borderRadius: "28px",
                background: "var(--story-background)",
                border: "1.5px solid rgba(182, 46, 40, 0.35)",
                boxShadow: "0px 18px 50px rgba(0, 0, 0, 0.04)",
              }}
            >
              {/* Subtle watermark ribbon on right background */}
              <div
                className="story-watermark absolute pointer-events-none"
                style={{
                  right: "-60px",
                  top: "95px",
                  width: "360px",
                  height: "360px",
                  borderRadius: "50%",
                  border: "42px solid var(--story-watermark)",
                }}
              />

              {/* Header */}
              <div className="relative z-10">
                <div className="flex items-center gap-[14px] mb-[20px]">
                  <span
                    className="story-category-label border border-transparent px-5 py-2 rounded-full uppercase"
                    style={{
                      backgroundColor: "#f3e2e2",
                      color: "var(--story-accent)",
                      fontFamily: "var(--font-poppins), sans-serif",
                      fontWeight: 500,
                      fontSize: "12px",
                      letterSpacing: "0.8px",
                    }}
                  >
                    AI SEO &amp; GEO CASE STUDY
                  </span>

                  <div className="flex items-center gap-2 bg-white px-4 py-1.5 rounded-full shadow-sm border border-black/5">
                    <span
                      className="w-5 h-5 rounded-full inline-block"
                      style={{
                        background:
                          "conic-gradient(from 180deg, #0284c7, #22c55e, #f59e0b, #0284c7)",
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "var(--font-poppins), sans-serif",
                        fontWeight: 600,
                        fontSize: "15px",
                        color: "#334155",
                      }}
                    >
                      {card.client}
                    </span>
                  </div>
                </div>

                <h3
                  style={{
                    fontFamily: "var(--font-poppins), sans-serif",
                    fontWeight: 400,
                    fontSize: "30px",
                    lineHeight: "38px",
                    color: "var(--story-text)",
                    margin: "0 0 6px 0",
                  }}
                >
                  Featured in AI Overviews
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-dm-sans), sans-serif",
                    fontSize: "16px",
                    lineHeight: "24px",
                    color: "var(--story-description)",
                    margin: 0,
                  }}
                >
                  Strengthening GS Caltex&apos;s presence across AI-powered
                  search.
                </p>
              </div>

              {/* Left Metrics Column */}
              <div className="relative z-10 w-[200px] space-y-[22px] mt-[14px]">
                <div>
                  <p
                    style={{
                      fontFamily: "var(--font-poppins), sans-serif",
                      fontWeight: 700,
                      fontSize: "38px",
                      lineHeight: "42px",
                      color: "var(--story-accent)",
                      margin: 0,
                    }}
                  >
                    90+
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-poppins), sans-serif",
                      fontWeight: 600,
                      fontSize: "14px",
                      color: "var(--story-text)",
                      margin: "2px 0 2px 0",
                    }}
                  >
                    AI Search Queries
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-dm-sans), sans-serif",
                      fontSize: "12px",
                      lineHeight: "16px",
                      color: "var(--story-meta)",
                      margin: 0,
                    }}
                  >
                    Relevant searches featuring the brand.
                  </p>
                </div>

                <div>
                  <p
                    style={{
                      fontFamily: "var(--font-poppins), sans-serif",
                      fontWeight: 700,
                      fontSize: "36px",
                      lineHeight: "40px",
                      color: "var(--story-accent)",
                      margin: 0,
                    }}
                  >
                    3 Months
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-poppins), sans-serif",
                      fontWeight: 600,
                      fontSize: "14px",
                      color: "var(--story-text)",
                      margin: "2px 0 2px 0",
                    }}
                  >
                    Growth Period
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-dm-sans), sans-serif",
                      fontSize: "12px",
                      lineHeight: "16px",
                      color: "var(--story-meta)",
                      margin: 0,
                    }}
                  >
                    Focused GEO optimisation and tracking.
                  </p>
                </div>

                <div>
                  <p
                    style={{
                      fontFamily: "var(--font-poppins), sans-serif",
                      fontWeight: 700,
                      fontSize: "38px",
                      lineHeight: "42px",
                      color: "var(--story-accent)",
                      margin: 0,
                    }}
                  >
                    60+
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-poppins), sans-serif",
                      fontWeight: 600,
                      fontSize: "14px",
                      color: "var(--story-text)",
                      margin: "2px 0 2px 0",
                    }}
                  >
                    Brand Citation Rate
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-dm-sans), sans-serif",
                      fontSize: "12px",
                      lineHeight: "16px",
                      color: "var(--story-meta)",
                      margin: 0,
                    }}
                  >
                    Presence across tracked AI responses.
                  </p>
                </div>

                {/* Mini AI platform icons */}
                <div className="flex items-center gap-[10px] pt-1">
                  <div className="w-[44px] h-[44px] rounded-full bg-white shadow-sm border border-black/5 flex items-center justify-center">
                    <Image
                      src="/assets/image-170.png"
                      alt="Gemini"
                      width={48}
                      height={48}
                      className="object-contain size-10"
                    />
                  </div>
                  <div className="w-[44px] h-[44px] rounded-full bg-white shadow-sm border border-black/5 flex items-center justify-center">
                    <Image
                      src="/assets/image-172.png"
                      alt="ChatGPT"
                      width={48}
                      height={48}
                      className="object-contain size-10"
                    />
                  </div>
                  <div className="w-[44px] h-[44px] rounded-full bg-white shadow-sm border border-black/5 flex items-center justify-center">
                    <Image
                      src="/assets/image-178.png"
                      alt="Perplexity"
                      width={48}
                      height={48}
                      className="object-contain size-6 "
                    />
                  </div>
                </div>
              </div>

              {/* Right Laptop Screen Image anchored bottom-right */}
              <div
                className="absolute pointer-events-none"
                style={{
                  right: "-18px",
                  bottom: "-10px",
                  width: "435px",
                  height: "365px",
                }}
              >
                <Image
                  src="/assets/real-ai.png"
                  alt="GS Caltex Featured in AI Overviews"
                  fill
                  className="object-contain object-bottom"
                />
              </div>
            </div>

            {/* Top-right Seamless Circular Cutout Notch with Double Red Sparkles */}
            <div
              className="absolute pointer-events-none z-20"
              style={{
                top: "-6px",
                right: "-6px",
                width: "112px",
                height: "112px",
              }}
            >
              <svg
                className="absolute inset-0"
                width="112"
                height="112"
                viewBox="0 0 112 112"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M32.8 0H112V79.2H106A52 52 0 0 1 32.8 6Z"
                  fill="#fff"
                />
                <path
                  d="M32.8 6.75A52 52 0 0 0 105.25 79.2"
                  stroke="rgba(182,46,40,0.65)"
                  strokeWidth="1"
                />
                <path
                  className="story-notch-sparkle"
                  d="M61 28L64.5 38.5L75 42L64.5 45.5L61 56L57.5 45.5L47 42L57.5 38.5L61 28Z"
                  fill="#b62e28"
                />
                <path
                  className="story-notch-sparkle"
                  d="M80 24L82 30L88 32L82 34L80 40L78 34L72 32L78 30L80 24Z"
                  fill="#b62e28"
                />
              </svg>
              <ArrowUpRight
                className="story-notch-arrow absolute left-[58px] top-[10px]"
                size={43}
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
