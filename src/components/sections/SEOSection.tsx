import PillButton from "@/components/ui/PillButton";
import HighlightWord from "@/components/ui/HighlightWord";

export default function SEOSection() {
  return (
    <section
      id="about"
      className="absolute"
      style={{
        left: "0px",
        top: "1499px",
        width: "1920px",
        height: "520px",
      }}
    >
      {/* Left Heading */}
      <div
        className="absolute"
        style={{ left: "163px", top: "3px", width: "738px" }}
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
          SEO Company That
          <br />
          Drives Rankings, Traffic &amp;
          <br />
          <HighlightWord rotate={2.5}>Business</HighlightWord> Growth
        </h2>
      </div>

      {/* Exact CTA Button from 2.png */}
      <div className="absolute" style={{ left: "164px", top: "317px" }}>
        <PillButton
          label="Let's Build Your Search Success Together"
          variant="light"
          width={497}
        />
      </div>

      {/* Exact 3 Paragraphs from 2.png */}
      <div
        className="absolute flex flex-col gap-[24px]"
        style={{
          left: "998px",
          top: "0px",
          width: "804px",
          fontFamily: "var(--font-dm-sans), sans-serif",
          fontSize: "21px",
          lineHeight: "34px",
          color: "rgba(0, 0, 0, 0.72)",
        }}
      >
        <p style={{ margin: 0 }}>
          SEO is no longer just about ranking higher on Google. It is about{" "}
          <strong className="font-semibold text-[#111111]">
            building visibility across search engines and AI-powered platforms
            where your customers are looking for answers, earning their trust,
            and turning organic traffic into meaningful business opportunities
          </strong>
          .
        </p>
        <p style={{ margin: 0 }}>
          As an experienced SEO Company serving businesses across India, with
          21+ years of expertise, we help businesses create{" "}
          <strong className="font-semibold text-[#111111]">
            data-driven SEO strategies
          </strong>{" "}
          that improve search visibility, attract qualified audiences, and
          support long-term growth. Our approach combines technical SEO, content
          strategy, authority building, and continuous optimisation to deliver
          measurable results.
        </p>
        <p style={{ margin: 0 }}>
          From understanding your business goals to tracking SEO performance, we
          work as an extension of your team. Our strategies continuously adapt
          to changing search behaviour, algorithm updates, and the evolution of
          AI-powered search.
        </p>
      </div>
    </section>
  );
}
