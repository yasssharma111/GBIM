import Image from "next/image";
import { Check } from "lucide-react";
import PillButton from "@/components/ui/PillButton";
import HighlightWord from "@/components/ui/HighlightWord";

const checkItems = [
  "What is being done?",
  "Why it is being done?",
  "How performance is improving?",
  "What the next growth opportunities are?",
];

export default function PartnershipSection() {
  return (
    <section
      className="absolute"
      style={{
        left: "0px",
        top: "10849px",
        width: "1920px",
        height: "760px",
      }}
    >
      {/* Rounded Card */}
      <div
        className="relative overflow-hidden"
        style={{
          left: "114px",
          top: "48px",
          width: "1706px",
          height: "712px",
          borderRadius: "32px",
          background:
            "radial-gradient(circle at 22% 85%, #8c1c17 0%, #2a0908 38%, #070707 72%)",
          boxShadow: "0px 30px 70px rgba(0, 0, 0, 0.18)",
        }}
      >
        {/* Right Handshake Background Photo (feathered left edge via maskImage for seamless blend) */}
        <div
          className="absolute right-0 overflow-hidden"
          style={{
            top: "-48px",
            width: "844px",
            height: "760px",
            maskImage:
              "linear-gradient(90deg, transparent 0%, transparent 45%, rgba(0,0,0,0.5) 55%, #000 70%)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, transparent 45%, rgba(0,0,0,0.5) 55%, #000 70%)",
          }}
        >
          <Image
            src="/assets/collabrative.jpg"
            alt=""
            fill
            className="object-cover object-top"
          />
        </div>

        {/* Left Content */}
        <div
          className="relative z-10"
          style={{ left: "82px", top: "64px", width: "860px" }}
        >
          <h2
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              fontWeight: 300,
              fontSize: "54px",
              lineHeight: "72px",
              color: "#ffffff",
              margin: 0,
            }}
          >
            <HighlightWord
              rotate={-2}
              bgColor="#ffffff"
              textColor="#111111"
              paddingX={18}
            >
              A Collaborative
            </HighlightWord>{" "}
            SEO
            <br />
            <HighlightWord
              rotate={0}
              bgColor="#b62e28"
              textColor="#ffffff"
              paddingX={18}
            >
              Partnership,
            </HighlightWord>{" "}
            Not Just A Service.
          </h2>

          <p
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "20px",
              lineHeight: "30px",
              color: "rgba(255, 255, 255, 0.85)",
              margin: "28px 0 22px 0",
              maxWidth: "640px",
            }}
          >
            With transparent reporting, structured execution, and a dedicated
            team approach, GBIM ensures that businesses always understand:
          </p>

          {/* 4 Checkmarks Grid */}
          <div
            className="grid grid-cols-2 gap-x-8 gap-y-3 mb-6"
            style={{ maxWidth: "740px" }}
          >
            {checkItems.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-white text-[#111] flex items-center justify-center shrink-0">
                  <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-dm-sans), sans-serif",
                    fontSize: "17px",
                    color: "#ffffff",
                  }}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>

          <p
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "17px",
              lineHeight: "26px",
              color: "rgba(255, 255, 255, 0.65)",
              margin: "0 0 32px 0",
              maxWidth: "640px",
            }}
          >
            Because successful SEO is not just about rankings. It is about
            building the right strategy, executing consistently, measuring what
            matters, and having a partner who understands your business goals.
          </p>

          <PillButton label="Grow With GBIM" variant="dark" width={271} />
        </div>
      </div>

      {/* Pop-out foreground cutout man (exact 844x760 alignment at left: 976px) */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: "976px",
          top: "0px",
          width: "844px",
          height: "760px",
          borderBottomRightRadius: "32px",
          overflow: "hidden",
        }}
      >
        <Image
          src="/assets/collabrative-bg-removed.png"
          alt="Collaborative SEO Partnership"
          fill
          className="object-cover object-top"
        />
      </div>
    </section>
  );
}
