import Image from "next/image";
import { Award, Play, Sparkles, TrendingUp } from "lucide-react";
import PillButton from "@/components/ui/PillButton";

export default function HeroSection() {
  return (
    <section
      className="absolute"
      style={{
        top: "0px",
        left: "0px",
        width: "1920px",
        height: "1100px",
        overflow: "hidden",
      }}
    >
      {/* Hero soft background curve */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: "-97px",
          top: "-184px",
          width: "2027px",
          height: "1260px",
          background:
            "radial-gradient(ellipse 65% 65% at 78% 42%, rgba(182, 46, 40, 0.18) 0%, rgba(255, 240, 240, 0.55) 45%, #ffffff 80%), linear-gradient(180deg, rgba(255,255,255,0) 68%, rgba(182, 46, 40, 0.10) 100%)",
        }}
      />

      {/* Hero Title: "For Businesses Looking Beyond Traditional SEO" */}
      <div
        className="absolute"
        style={{ left: "194px", top: "305px", width: "680px" }}
      >
        <h1
          style={{
            fontFamily: "var(--font-poppins), sans-serif",
            fontWeight: 500,
            fontSize: "88px",
            lineHeight: "100.76px",
            color: "rgba(0, 0, 0, 0.84)",
            letterSpacing: "-0.95px",
            margin: 0,
            width: "800px"
          }}
        >
          For Businesses
          <br />
          Looking{" "}
          <span
            className="inline-block relative"
            style={{
              fontFamily: "var(--font-brush), cursive",
              fontWeight: 400,
              fontSize: "115px",
              lineHeight: "100px",
              color: "#b62e28",
              letterSpacing: "-1.3px",
              transform: "rotate(-4deg) translateY(6px)",
              marginLeft: "-12px",
            }}
          >
            Beyond
          </span>
          <br />
          Traditional SEO
        </h1>
      </div>

      {/* Exact Subtitle from 1.png */}
      <p
        className="absolute"
        style={{
          left: "194px",
          top: "620px",
          width: "701px",
          fontFamily: "var(--font-dm-sans), sans-serif",
          fontSize: "20px",
          lineHeight: "31px",
          color: "rgba(0, 0, 0, 0.65)",
          margin: 0,
        }}
      >
        From Logo Design To Digital Experiences, We Help Brands Stand Out In A
        Crowded World. Our Design Studio Thrives Fresh Ideas, Clean Aesthetics.
      </p>

      {/* Solid Red Pill CTA: Meet Your SEO Partner */}
      <div className="absolute" style={{ left: "194px", top: "715px" }}>
        <PillButton label="Meet Your SEO Partner" variant="solid" width={321} />
      </div>

      {/* Hero Right Video Testimonial Card (Dr. Virat Patel) */}
      <div
        className="absolute"
        style={{
          left: "1070px",
          top: "265px",
          width: "454px",
          height: "457.39px",
        }}
      >
        <div
          className="relative w-full h-full"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.86)",
            backdropFilter: "blur(6px)",
            borderRadius: "14.3px",
            boxShadow: "0px 24px 60px rgba(0, 0, 0, 0.08)",
          }}
        >
          {/* Photo */}
          <div
            className="absolute overflow-hidden"
            style={{
              left: "15.4px",
              top: "16.3px",
              width: "424.19px",
              height: "332.7px",
              borderRadius: "17.15px",
            }}
          >
            <Image
              src="/assets/hero-card-bg.png"
              alt="Dr. Virat Patel"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Play button */}
          <button
            type="button"
            aria-label="Play testimonial video"
            className="absolute flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
            style={{
              left: "191.58px",
              top: "142.07px",
              width: "92.78px",
              height: "92.78px",
              borderRadius: "46.39px",
              backgroundColor: "rgba(255, 255, 255, 0.25)",
              backdropFilter: "blur(2.18px)",
              border: "1.45px solid rgba(255, 255, 255, 0.6)",
            }}
          >
            <Play size={30} fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
          </button>

          {/* Person info */}
          <div className="absolute" style={{ left: "26.26px", top: "366.59px" }}>
            <p
              style={{
                fontFamily: "var(--font-instrument-sans), sans-serif",
                fontWeight: 500,
                fontSize: "20.16px",
                lineHeight: "28.23px",
                color: "#000000",
                margin: 0,
              }}
            >
              Dr. Virat Patel
            </p>
            <div className="flex items-center gap-[18px] mt-[6px]">
              <span
                style={{
                  fontFamily: "var(--font-ibm-plex-sans), sans-serif",
                  fontSize: "13.31px",
                  lineHeight: "17.3px",
                  color: "rgba(0, 0, 0, 0.6)",
                  textTransform: "uppercase",
                }}
              >
                Founder
              </span>
              <span
                style={{
                  fontFamily: "var(--font-instrument-sans), sans-serif",
                  fontSize: "15.53px",
                  lineHeight: "21.74px",
                  color: "#000000",
                }}
              >
                SA Family
              </span>
            </div>
          </div>

          {/* SA Family Dentist Logo */}
          <div
            className="absolute"
            style={{
              left: "323.51px",
              top: "377.65px",
              width: "101.58px",
              height: "47.79px",
            }}
          >
            <Image
              src="/assets/image-177.png"
              alt="SA Family Dentist"
              fill
              className="object-contain"
            />
          </div>

          {/* Green Trending Up Badge */}
          <div
            className="absolute flex items-center justify-center"
            style={{
              left: "-36px",
              top: "30px",
              width: "72px",
              height: "72px",
              borderRadius: "50%",
              backgroundColor: "#1cc27a",
              boxShadow: "0px 20.05px 33.72px -4.56px rgba(0, 0, 0, 0.44)",
            }}
          >
            <TrendingUp size={32} strokeWidth={2} aria-hidden="true" />
          </div>

          {/* Red Trophy Badge */}
          <div
            className="absolute"
            style={{
              left: "418px",
              top: "306px",
              width: "72px",
              height: "72px",
            }}
          >
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#b62e28] text-white shadow-lg">
              <Award size={34} strokeWidth={1.8} aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      {/* Peak SEO Growth Card */}
      <div
        className="absolute overflow-hidden"
        style={{
          left: "1487px",
          top: "208px",
          width: "290px",
          height: "329px",
          borderRadius: "16.11px",
          border: "0.52px solid #e5e7eb",
          boxShadow: "0px 6.44px 19.33px 0px rgba(0, 0, 0, 0.08)",
          backgroundColor: "#ffffff",
        }}
      >
        <Image
          src="/assets/peak-seo-growth.png"
          alt="SA Family Dentist's website Peak SEO Growth"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Red AI Sparkle Badge on Peak SEO Growth right edge (1.png) */}
      <div
        className="absolute flex items-center justify-center rounded-full bg-[#b62e28] text-white shadow-xl"
        style={{
          left: "1745px",
          top: "310px",
          width: "75px",
          height: "75px",
          fontSize: "30px",
        }}
      >
          <Sparkles size={32} strokeWidth={1.8} aria-hidden="true" />
      </div>

      {/* 400+ Big brands trust us pill */}
      <div
        className="absolute bg-white flex items-center"
        style={{
          left: "1171px",
          top: "702px",
          width: "631px",
          height: "96px",
          borderRadius: "500px",
          border: "1px solid rgba(0, 0, 0, 0.09)",
          boxShadow: "0px 23px 19px rgba(0, 0, 0, 0.05)",
          padding: "0 24px",
        }}
      >
        <div style={{ width: "106px", flexShrink: 0 }}>
          <span
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              fontWeight: 700,
              fontSize: "24px",
              color: "#b62e28",
              lineHeight: 1.2,
            }}
          >
            400+{" "}
          </span>
          <span
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              fontWeight: 500,
              fontSize: "11.5px",
              color: "#5c5d5f",
              lineHeight: 1.3,
              display: "inline",
            }}
          >
            Big brands trust us very much
          </span>
        </div>

        <div className="flex items-center gap-[16px] ml-[12px]">
          <Image
            src="/assets/brand-tata.png"
            alt="Tata"
            width={78}
            height={44}
            className="object-contain"
          />
          <Image
            src="/assets/brand-168.png"
            alt="Reliance"
            width={82}
            height={36}
            className="object-contain"
          />
          <Image
            src="/assets/brand-sbi.png"
            alt="SBI"
            width={78}
            height={40}
            className="object-contain"
          />
          <Image
            src="/assets/brand-163.png"
            alt="Sundaram"
            width={78}
            height={44}
            className="object-contain"
          />
        </div>

        <span
          className="ml-auto"
          style={{
            fontFamily: "var(--font-poppins), sans-serif",
            fontWeight: 500,
            fontSize: "9.5px",
            lineHeight: 1.1,
            color: "rgba(92, 93, 95, 0.5)",
            width: "58px",
          }}
        >
          And many more...
        </span>
      </div>
    </section>
  );
}
