import Image from "next/image";
import { Sparkles } from "lucide-react";
import PillButton from "@/components/ui/PillButton";
import HighlightWord from "@/components/ui/HighlightWord";

export default function AISearchSection() {
  return (
    <section
      className="absolute"
      style={{
        left: "0px",
        top: "7231px",
        width: "1920px",
        height: "830px",
      }}
    >
      {/* Left Heading */}
      <div
        className="absolute"
        style={{ left: "133px", top: "10px", width: "740px" }}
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
          AI SEO, AEO &amp;{" "}
          <span
            className="inline-flex items-center justify-center rounded-full bg-[#b62e28] text-white align-middle mx-1"
            style={{ width: "58px", height: "58px" }}
          >
            <Sparkles size={27} strokeWidth={1.8} aria-hidden="true" />
          </span>{" "}
          GEO:
          <br />
          Preparing Brands for the
          <br />
          <HighlightWord rotate={-2.5}>Future</HighlightWord> Of Search
        </h2>
      </div>

      {/* Exact 3 Paragraphs from 8.png */}
      <div
        className="absolute flex flex-col gap-[22px]"
        style={{
          left: "136px",
          top: "268px",
          width: "738px",
          fontFamily: "var(--font-dm-sans), sans-serif",
          fontSize: "20px",
          lineHeight: "32px",
          color: "rgba(0, 0, 0, 0.68)",
        }}
      >
        <p style={{ margin: 0 }}>
          For years, SEO success was measured by getting users to click through
          the top 10 search results. But search behaviour is changing.
        </p>
        <p style={{ margin: 0 }}>
          Today, users are looking for direct answers through Google AI
          Overviews, ChatGPT, Gemini, Perplexity, and other AI-powered
          platforms. Users are increasingly looking for direct answers instead
          of exploring multiple search results to find information.
        </p>
        <p style={{ margin: 0 }}>
          At GBIM, we continuously adapt our SEO strategies to match how people
          search today. Our approach has evolved from traditional ranking
          optimisation to zero-click search optimisation, where the goal is to
          make your brand visible, trustworthy, and understandable within
          AI-generated answers.
        </p>
      </div>

      {/* Exact CTA Button from 8.png */}
      <div className="absolute" style={{ left: "134px", top: "737px" }}>
        <PillButton
          label="Get Your Brand Ready for AI Search"
          variant="light"
          width={475}
        />
      </div>

      {/* Right Visual Card */}
      <div
        className="absolute"
        style={{
          left: "921px",
          top: "0px",
          width: "884px",
          height: "789px",
        }}
      >
        <div
          className="relative w-full h-full overflow-hidden"
          style={{ borderRadius: "35px" }}
        >
          <Image
            src="/assets/ai-card-bg.png"
            alt="Search Is Moving Beyond Traditional Rankings"
            fill
            className="object-cover"
          />
        </div>

        {/* Progressive blur glass overlay box */}
        <div
          className="absolute overflow-hidden pointer-events-none"
          style={{
            left: "55px",
            top: "443px",
            width: "792px",
            height: "291px",
            borderRadius: "22px",
            border: "1px solid rgba(255, 255, 255, 0.25)",
          }}
        >
          {/* Layer 1: Light blur starting from 20% */}
          <div
            className="absolute inset-0"
            style={{
              backdropFilter: "blur(4px)",
              WebkitBackdropFilter: "blur(4px)",
              maskImage:
                "linear-gradient(180deg, transparent 15%, rgba(0,0,0,1) 50%)",
              WebkitMaskImage:
                "linear-gradient(180deg, transparent 15%, rgba(0,0,0,1) 50%)",
            }}
          />
          {/* Layer 2: Medium blur starting from 40% */}
          <div
            className="absolute inset-0"
            style={{
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              maskImage:
                "linear-gradient(180deg, transparent 38%, rgba(0,0,0,1) 75%)",
              WebkitMaskImage:
                "linear-gradient(180deg, transparent 38%, rgba(0,0,0,1) 75%)",
            }}
          />
          {/* Layer 3: Heavy blur + frosted tint at bottom */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.12) 100%)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              maskImage:
                "linear-gradient(180deg, transparent 58%, rgba(0,0,0,1) 96%)",
              WebkitMaskImage:
                "linear-gradient(180deg, transparent 58%, rgba(0,0,0,1) 96%)",
            }}
          />
        </div>

        <p
          className="absolute"
          style={{
            left: "94px",
            top: "625px",
            width: "436px",
            fontFamily: "var(--font-poppins), sans-serif",
            fontWeight: 400,
            fontSize: "31.37px",
            lineHeight: "37.2px",
            letterSpacing: "-0.63px",
            color: "#ffffff",
            margin: 0,
          }}
        >
          Search Is Moving Beyond Traditional Rankings
        </p>

        {/* Floating ChatGPT Circle */}
        <div
          className="absolute bg-white rounded-full flex items-center justify-center shadow-xl"
          style={{ left: "17px", top: "502px", width: "98px", height: "98px" }}
        >
          <Image
            src="/assets/image-172.png"
            alt="ChatGPT"
            width={76}
            height={58}
            className="object-contain"
          />
        </div>

        {/* Floating Perplexity Circle */}
        <div
          className="absolute bg-white rounded-full flex items-center justify-center shadow-xl"
          style={{ left: "661px", top: "389px", width: "98px", height: "98px" }}
        >
          <Image
            src="/assets/image-178.png"
            alt="Perplexity"
            width={51}
            height={51}
            className="object-contain"
          />
        </div>

        {/* Floating Gemini Circle */}
        <div
          className="absolute bg-white rounded-full flex items-center justify-center"
          style={{
            left: "462px",
            top: "151px",
            width: "84px",
            height: "84px",
            boxShadow: "0px 25px 23px rgba(0, 0, 0, 0.07)",
          }}
        >
          <Image
            src="/assets/image-170.png"
            alt="Gemini"
            width={56}
            height={56}
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
}
