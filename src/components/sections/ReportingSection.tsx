import Image from "next/image";
import {
  ArrowUpDown,
  ChartColumn,
  ChartNoAxesCombined,
  Funnel,
  ListChecks,
  Rocket,
  Search,
  Zap,
} from "lucide-react";

const cockpitFeatures = [
  { icon: ArrowUpDown, text: "Keyword movement" },
  { icon: ChartNoAxesCombined, text: "Organic traffic trends" },
  { icon: Funnel, text: "Leads and conversions" },
  { icon: ListChecks, text: "SEO activities status" },
  { icon: ChartColumn, text: "Monthly/ weekly performance insights" },
];

const decorativeIcons = [ChartColumn, Rocket, Search, Zap, ChartNoAxesCombined];

export default function ReportingSection() {
  return (
    <section
      className="absolute"
      style={{
        left: "0px",
        top: "9258px",
        width: "1920px",
        height: "800px",
      }}
    >
      {/* Left: Dark Purple/Indigo DM Cockpit Showcase with transparent-seo-video.mp4 */}
      <div
        className="absolute overflow-hidden"
        style={{
          left: "117px",
          top: "0px",
          width: "830px",
          height: "788px",
          borderRadius: "28px",
          background:
            "radial-gradient(circle at 25% 25%, #2e1065 0%, #170936 48%, #090514 100%)",
          boxShadow: "0px 30px 70px rgba(13, 19, 38, 0.25)",
        }}
      >
        {/* Subtle decorative background icon grid */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none grid grid-cols-5 gap-6 p-8"
          aria-hidden="true"
        >
          {Array.from({ length: 20 }).map((_, idx) => {
            const Icon = decorativeIcons[idx % decorativeIcons.length];
            return (
              <div
                key={idx}
                className="rounded-2xl border border-white/15 flex items-center justify-center"
              >
                <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
              </div>
            );
          })}
        </div>

        {/* Glowing center DM Cockpit Video Window */}
        <div
          className="relative mx-auto mt-[78px] rounded-[20px] border-2 border-white/30 bg-[#0b132b]/95 overflow-hidden shadow-2xl"
          style={{ width: "690px", height: "450px" }}
        >
          <video
            src="/assets/transparent-seo-video.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        </div>

        {/* Bottom 2 pill slots */}
        <div className="flex gap-5 px-10 mt-14">
          <div className="flex-1 h-[68px] rounded-full border border-white/15 bg-white/5" />
          <div className="flex-1 h-[68px] rounded-full border border-white/15 bg-white/5" />
        </div>
      </div>

      {/* Right Content */}
      <div
        className="absolute"
        style={{ left: "1033px", top: "19px", width: "777px" }}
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
          Transparent SEO Reporting
          <br />
         <div className="flex gap-2">
            Through{" "}
            <Image src="/assets/dmc.png" alt="DM Cockpit" width={64} height={64} className="size-16" />
            {" "}
            DM Cockpit
         </div>
        </h2>

        <p
          style={{
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontWeight: 700,
            fontSize: "20px",
            color: "#222222",
            margin: "24px 0 14px 0",
          }}
        >
          SEO should never feel like a black box.
        </p>

        <p
          style={{
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontSize: "20px",
            lineHeight: "32px",
            color: "rgba(0, 0, 0, 0.72)",
            margin: "0 0 32px 0",
          }}
        >
          With DM Cockpit, our in-house SEO reporting platform, clients get
          visibility into campaign progress, performance trends, and completed
          SEO activities.
        </p>

        {/* 5 Solid #b62e28 Circular Icon Rows */}
        <div className="flex flex-col gap-[16px]">
          {cockpitFeatures.map((feat) => (
            <div key={feat.text} className="flex items-center gap-[20px]">
              <div
                className="shrink-0 rounded-full bg-[#b62e28] text-white flex items-center justify-center"
                style={{ width: "52px", height: "52px" }}
              >
                <feat.icon size={22} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <span
                style={{
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  fontSize: "20px",
                  lineHeight: "28px",
                  color: "#222222",
                }}
              >
                {feat.text}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p
          style={{
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontSize: "19px",
            lineHeight: "30px",
            color: "rgba(0, 0, 0, 0.68)",
            margin: "34px 0 0 0",
          }}
        >
          Unlike traditional SEO reports that only show outcomes, DM Cockpit
          provides visibility into both performance and the work driving those
          improvements.
        </p>
      </div>
    </section>
  );
}
