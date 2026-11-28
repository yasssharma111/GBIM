import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import PillButton from "@/components/ui/PillButton";
import HighlightWord from "@/components/ui/HighlightWord";

const caseStudies = [
  {
    brand: "METROPOLIS",
    subBrand: "",
    image: "/assets/selected-work-1.png",
    badgeBg: "#0a8f49",
    badgeText: "#ffffff",
    hoverBrandColor: "#14b866",
    subtitle: "Branding & SEO Growth",
    stat: "54.34%",
    statLabel: "Enquiries increased in a month",
    metrics: [
      { value: "400X", label: "Organic traffic within a month" },
      { value: "5000+", label: "Organic keywords ranked" },
      { value: "1 Month", label: "Growth period" },
    ],
  },
  {
    brand: "FURNY",
    subBrand: "",
    image: "/assets/selected-work-2.png",
    badgeBg: "#18a8bc",
    badgeText: "#ffffff",
    hoverBrandColor: "#18c4dc",
    subtitle: "Branding & SEO Growth",
    stat: "54.34%",
    statLabel: "Enquiries increased in a month",
    metrics: [
      { value: "400X", label: "Organic traffic within a month" },
      { value: "5000+", label: "Organic keywords ranked" },
      { value: "1 Month", label: "Growth period" },
    ],
  },
  {
    brand: "KITABOO",
    subBrand: "The Digital Textbook Platform",
    image: "/assets/selected-work-3.png",
    badgeBg: "#ffffff",
    badgeText: "#2529a1",
    hoverBrandColor: "#ffffff",
    subtitle: "Branding & SEO Growth",
    stat: "54.34%",
    statLabel: "Enquiries increased in a month",
    metrics: [
      { value: "400X", label: "Organic traffic within a month" },
      { value: "5000+", label: "Organic keywords ranked" },
      { value: "1 Month", label: "Growth period" },
    ],
  },
];

export default function PortfolioSection() {
  return (
    <section
      className="absolute overflow-hidden"
      style={{
        left: "-6px",
        top: "2144px",
        width: "1966px",
        height: "1165px",
        backgroundColor: "#0b0b0b",
      }}
    >
      {/* Background image from Figma */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/assets/portfolio-bg.png"
          alt=""
          fill
          className="object-cover opacity-90"
        />
      </div>

      {/* Section label: • SELECTED WORK */}
      <div
        className="absolute flex items-center gap-[13px]"
        style={{ left: "179px", top: "80px" }}
      >
        <span className="h-[9px] w-[9px] rounded-full bg-[#b62e28]" aria-hidden="true" />
        <span
          style={{
            fontFamily: "var(--font-poppins), sans-serif",
            fontWeight: 500,
            fontSize: "17.12px",
            letterSpacing: "5.48px",
            color: "#ffffff",
            textTransform: "uppercase",
          }}
        >
          Selected Work
        </span>
      </div>

      {/* Heading */}
      <h2
        className="absolute"
        style={{
          left: "179px",
          top: "130px",
          width: "640px",
          fontFamily: "var(--font-poppins), sans-serif",
          fontWeight: 300,
          fontSize: "57px",
          lineHeight: "66px",
          color: "#ffffff",
          margin: 0,
        }}
      >
        Our Strategies That
        <br />
        Turn <HighlightWord rotate={-3.24}>SEO Into ROI</HighlightWord>
      </h2>

      {/* Right description */}
      <p
        className="absolute text-right"
        style={{
          left: "1104px",
          top: "81px",
          width: "660px",
          fontFamily: "var(--font-poppins), sans-serif",
          fontWeight: 400,
          fontSize: "21.37px",
          lineHeight: "33.24px",
          letterSpacing: "-0.43px",
          color: "rgba(255, 255, 255, 0.72)",
          margin: 0,
        }}
      >
        Since 2005, we’ve helped businesses grow through tailored SEO
        strategies that drive visibility, qualified traffic, and measurable
        results across traditional and AI-powered search.
      </p>

      {/* View all case studies PillButton */}
      <div className="absolute" style={{ left: "1425px", top: "207px" }}>
        <PillButton label="View all case studies" variant="dark" width={339} />
      </div>

      {/* 3 Case Study Cards */}
      {caseStudies.map((cs, idx) => {
        const leftPositions = ["167px", "718px", "1269px"];
        return (
          <div
            key={cs.brand}
            className="group absolute flex flex-col justify-between overflow-hidden cursor-pointer transition-all duration-300"
            style={{
              left: leftPositions[idx],
              top: "332px",
              width: "505px",
              height: "734px",
              borderRadius: "24px",
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(16,8,8,0.92) 100%)",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              backdropFilter: "blur(16px)",
            }}
          >
            {/* Hover Diagonal Beam Full-Card Overlay */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10 overflow-hidden"
              style={{ backgroundColor: "#060404" }}
            >
              {/* Subtle ambient red undertone */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(6,4,4,1) 0%, rgba(42,10,8,0.45) 58%, rgba(96,22,18,0.65) 100%)",
                }}
              />
              {/* Main diagonal sweeping light beam */}
              <div
                className="absolute"
                style={{
                  left: "-120px",
                  bottom: "18px",
                  width: "760px",
                  height: "190px",
                  transform: "rotate(-22deg)",
                  background:
                    "linear-gradient(180deg, rgba(182,46,40,0) 0%, rgba(196,62,52,0.42) 30%, rgba(224,96,82,0.92) 52%, rgba(182,46,40,0.45) 75%, rgba(182,46,40,0) 100%)",
                  filter: "blur(24px)",
                }}
              />
              {/* Sharper inner bright beam core */}
              <div
                className="absolute"
                style={{
                  left: "-100px",
                  bottom: "65px",
                  width: "740px",
                  height: "70px",
                  transform: "rotate(-22deg)",
                  background:
                    "linear-gradient(90deg, rgba(220,88,74,0.15) 0%, rgba(236,120,104,0.62) 55%, rgba(245,148,132,0.85) 100%)",
                  filter: "blur(14px)",
                }}
              />
              {/* Subtle star specks in upper dark sky */}
              <div
                className="absolute inset-0 opacity-35"
                style={{
                  backgroundImage:
                    "radial-gradient(1px 1px at 68% 18%, #fff 100%, transparent), radial-gradient(1px 1px at 82% 28%, #fff 100%, transparent), radial-gradient(1.5px 1.5px at 56% 36%, #fff 100%, transparent), radial-gradient(1px 1px at 74% 44%, #fff 100%, transparent), radial-gradient(1px 1px at 48% 52%, #fff 100%, transparent), radial-gradient(1.5px 1.5px at 88% 14%, #fff 100%, transparent)",
                }}
              />
            </div>

            {/* Hover Top Bar: Large Brand Wordmark + Red Circular Arrow */}
            <div className="absolute top-0 left-0 right-0 p-[36px] flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all duration-500 z-20 translate-y-2 group-hover:translate-y-0">
              <div>
                <span
                  style={{
                    fontFamily: "var(--font-poppins), sans-serif",
                    fontWeight: 800,
                    fontSize: "40px",
                    letterSpacing: "2px",
                    color: cs.hoverBrandColor,
                    lineHeight: 1,
                  }}
                >
                  {cs.brand}
                </span>
                {cs.subBrand && (
                  <p className="text-[11px] text-white/70 m-0 mt-1">
                    {cs.subBrand}
                  </p>
                )}
              </div>

              <div
                className="flex items-center justify-center rounded-full bg-[#b62e28] text-white shadow-xl"
                style={{ width: "74px", height: "74px" }}
              >
                <ArrowUpRight size={26} strokeWidth={1.8} aria-hidden="true" />
              </div>
            </div>

            {/* Default Top Image + Brand Badge Pill */}
            <div
              className="relative w-full overflow-hidden transition-opacity duration-500 group-hover:opacity-0"
              style={{ height: "370px" }}
            >
              <Image
                src={cs.image}
                alt={cs.brand}
                fill
                className="object-cover"
              />

              {/* Brand Pill Badge at bottom-left of image */}
              <div
                className="absolute left-[22px] bottom-[20px] px-6 py-2.5 rounded-full shadow-lg"
                style={{
                  backgroundColor: cs.badgeBg,
                  color: cs.badgeText,
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-poppins), sans-serif",
                    fontWeight: 800,
                    fontSize: "20px",
                    letterSpacing: "1px",
                    display: "block",
                    lineHeight: 1.1,
                  }}
                >
                  {cs.brand}
                </span>
                {cs.subBrand && (
                  <span
                    style={{
                      fontSize: "9px",
                      fontWeight: 500,
                      color: "#333333",
                      display: "block",
                      lineHeight: 1.1,
                    }}
                  >
                    {cs.subBrand}
                  </span>
                )}
              </div>
            </div>

            {/* Bottom Content Area (stays visible and elevates on hover) */}
            <div className="relative z-20 p-[32px] flex-1 flex flex-col justify-between">
              <div className="transition-transform duration-500 group-hover:translate-y-[36px]">
                <p
                  className="transition-opacity duration-300 group-hover:opacity-0"
                  style={{
                    fontFamily: "var(--font-dm-sans), sans-serif",
                    fontSize: "19px",
                    color: "rgba(255, 255, 255, 0.82)",
                    margin: "0 0 14px 0",
                  }}
                >
                  {cs.subtitle}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-poppins), sans-serif",
                    fontWeight: 600,
                    fontSize: "58px",
                    lineHeight: "62px",
                    color: "#ffffff",
                    margin: "0 0 8px 0",
                  }}
                >
                  {cs.stat}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-dm-sans), sans-serif",
                    fontSize: "18px",
                    color: "rgba(255, 255, 255, 0.78)",
                    margin: 0,
                  }}
                >
                  {cs.statLabel}
                </p>
              </div>

              {/* Bottom 3 Metrics */}
              <div
                className="grid grid-cols-3 gap-3 pt-6"
                style={{ borderTop: "1px solid rgba(255, 255, 255, 0.2)" }}
              >
                {cs.metrics.map((m) => (
                  <div key={m.label}>
                    <p
                      style={{
                        fontFamily: "var(--font-poppins), sans-serif",
                        fontWeight: 500,
                        fontSize: "24px",
                        color: "#ffffff",
                        margin: 0,
                      }}
                    >
                      {m.value}
                    </p>
                    <p
                      style={{
                        fontFamily: "var(--font-dm-sans), sans-serif",
                        fontSize: "12px",
                        lineHeight: "16px",
                        color: "rgba(255, 255, 255, 0.68)",
                        margin: "4px 0 0 0",
                      }}
                    >
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
