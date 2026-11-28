import Image from "next/image";
import PillButton from "@/components/ui/PillButton";
import HighlightWord from "@/components/ui/HighlightWord";

const brandLogos = [
  { name: "Sundaram", src: "/assets/brand-163.png", w: 165, h: 95 },
  { name: "SBI", src: "/assets/brand-sbi.png", w: 150, h: 76 },
  { name: "Reliance", src: "/assets/brand-168.png", w: 155, h: 66 },
  { name: "Tata", src: "/assets/brand-tata.png", w: 140, h: 78 },
  { name: "SA Family", src: "/assets/image-177.png", w: 150, h: 70 },
];

export default function TrustedBySection() {
  return (
    <section
      className="absolute"
      style={{
        left: "0px",
        top: "3430px",
        width: "1920px",
        height: "420px",
      }}
    >
      {/* Heading */}
      <div
        className="absolute"
        style={{ left: "171px", top: "24px", width: "700px" }}
      >
        <h2
          style={{
            fontFamily: "var(--font-poppins), sans-serif",
            fontWeight: 300,
            fontSize: "57px",
            lineHeight: "66px",
            color: "#000000",
            margin: 0,
          }}
        >
          <HighlightWord rotate={-2.5}>Trusted</HighlightWord> By Businesses
          <br />
          Across Industries
        </h2>
      </div>

      {/* Exact PillButton from 4.png: Partner With Us */}
      <div className="absolute" style={{ left: "1521px", top: "23px" }}>
        <PillButton label="Partner With Us" variant="light" width={254} />
      </div>

      {/* Brand logo marquee strip (2 identical tracks for jitter-free -50% loop) */}
      <div
        className="absolute overflow-hidden flex items-center"
        style={{
          left: "-6px",
          top: "163px",
          width: "1932px",
          height: "204px",
        }}
      >
        <div className="animate-marquee">
          {[0, 1].map((track) => (
            <div
              key={track}
              className="flex items-center shrink-0 gap-[84px] pr-[84px]"
            >
              {[...brandLogos, ...brandLogos].map((brand, i) => (
                <div
                  key={`${track}-${brand.name}-${i}`}
                  className="flex items-center justify-center shrink-0 px-6 py-4 rounded-2xl bg-white"
                  style={{ minWidth: "200px", height: "120px" }}
                >
                  <Image
                    src={brand.src}
                    alt={brand.name}
                    width={brand.w}
                    height={brand.h}
                    className="object-contain max-h-24"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
