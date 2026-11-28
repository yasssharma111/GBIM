import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PillButton from "@/components/ui/PillButton";

const serviceCards = [
  {
    title: "Organic SEO Services",
    image: "/assets/service-1.png",
    description:
      "Improve your search visibility through strategic keyword targeting, content optimisation, technical improvements, and authority building.",
  },
  {
    title: "Enterprise SEO Services",
    image: "/assets/service-2.png",
    description:
      "Scale organic performance across large, complex websites with programmatic SEO, crawl budget optimisation, and cross-team governance.",
  },
  {
    title: "B2B SEO Services",
    image: "/assets/service-3.png",
    description:
      "Capture high-intent decision-makers and generate qualified pipeline with account-focused content, thought leadership, and technical SEO.",
  },
  {
    title: "Ecommerce SEO Services",
    image: "/assets/service-4.png",
    description:
      "Drive purchase-ready traffic to product and category pages through structured data, faceted navigation control, and conversion-focused copy.",
  },
];

export default function ServicesSection() {
  return (
    <section
      className="absolute overflow-hidden"
      style={{
        left: "-561px",
        top: "6021px",
        width: "3108px",
        height: "1014px",
        backgroundColor: "#0a0a0a",
      }}
    >
      {/* Background SVG Glow from Figma */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/assets/services-bg.svg"
          alt=""
          fill
          className="object-cover opacity-80"
        />
      </div>

      {/* Centered 1920px content wrapper */}
      <div
        className="absolute"
        style={{ left: "561px", top: "0px", width: "1920px", height: "1014px" }}
      >
        {/* Label: • OUR SERVICES */}
        <div
          className="absolute flex items-center gap-[13px]"
          style={{ left: "175px", top: "97px" }}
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
            Our services
          </span>
        </div>

        {/* Heading */}
        <h2
          className="absolute"
          style={{
            left: "175px",
            top: "147px",
            width: "755px",
            fontFamily: "var(--font-poppins), sans-serif",
            fontWeight: 300,
            fontSize: "57px",
            lineHeight: "65px",
            color: "#ffffff",
            margin: 0,
          }}
        >
          SEO Services Tailored
          <br />
          Around Your Business
          <br />
          Goals
        </h2>

        {/* Right description */}
        <p
          className="absolute text-right"
          style={{
            left: "1081px",
            top: "147px",
            width: "694px",
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontSize: "21px",
            lineHeight: "33px",
            color: "rgba(255, 255, 255, 0.78)",
            margin: 0,
          }}
        >
          We tailor SEO strategies to your industry, audience, competition, and
          growth goals for maximum impact.
        </p>

        {/* CTA Button */}
        <div className="absolute" style={{ left: "1347px", top: "233px" }}>
          <PillButton
            label="Discover Your Growth Potential"
            variant="dark"
            width={428}
          />
        </div>

        {/* 4 Tall Service Cards */}
        <div
          className="absolute grid grid-cols-4 gap-[24px]"
          style={{ left: "175px", top: "365px", width: "1620px" }}
        >
          {serviceCards.map((svc) => (
            <div
              key={svc.title}
              className="group relative overflow-hidden flex flex-col justify-end p-8 cursor-pointer"
              style={{
                height: "476px",
                borderRadius: "20px",
                border: "1px solid rgba(255, 255, 255, 0.14)",
              }}
            >
              {/* Background image: blurs & scales on hover */}
              <Image
                src={svc.image}
                alt={svc.title}
                fill
                className="object-cover transition-all duration-500 group-hover:blur-[12px]"
              />

              {/* Default dark bottom gradient */}
              <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-500 group-hover:opacity-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.88) 100%)",
                }}
              />

              {/* Hover dark tint overlay */}
              <div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(12,6,6,0.55) 0%, rgba(12,6,6,0.78) 55%, rgba(10,5,5,0.92) 100%)",
                }}
              />

              {/* Default State: Title at bottom-left */}
              <div className="relative z-10 transition-opacity duration-500 opacity-100 group-hover:opacity-0">
                <h3
                  style={{
                    fontFamily: "var(--font-poppins), sans-serif",
                    fontWeight: 400,
                    fontSize: "24px",
                    lineHeight: "32px",
                    color: "#ffffff",
                    margin: 0,
                  }}
                >
                  {svc.title}
                </h3>
              </div>

              {/* Hover State: Cross-fades in without translating */}
              <div className="absolute inset-x-8 bottom-8 z-20 flex flex-col opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <h3
                  style={{
                    fontFamily: "var(--font-poppins), sans-serif",
                    fontWeight: 400,
                    fontSize: "24px",
                    lineHeight: "32px",
                    color: "#ffffff",
                    margin: "0 0 14px 0",
                  }}
                >
                  {svc.title}
                </h3>

                <p
                  style={{
                    fontFamily: "var(--font-dm-sans), sans-serif",
                    fontSize: "14.5px",
                    lineHeight: "22px",
                    color: "rgba(255, 255, 255, 0.78)",
                    margin: "0 0 22px 0",
                  }}
                >
                  {svc.description}
                </p>

                <div
                  className="flex items-center justify-center rounded-full bg-[#b62e28] text-white shadow-lg"
                  style={{ width: "62px", height: "62px" }}
                >
                  <ArrowUpRight size={22} strokeWidth={1.8} aria-hidden="true" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Carousel Arrow */}
        <button
          type="button"
          aria-label="Next service"
          className="absolute flex items-center justify-center rounded-full bg-[#b62e28] text-white shadow-xl cursor-pointer hover:brightness-110 transition-all"
          style={{
            left: "1762px",
            top: "570px",
            width: "64px",
            height: "64px",
          }}
        >
          <ArrowRight size={22} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
