const stats = [
  { number: "21", label: "Years of Experience", left: "163px" },
  { number: "500", label: "SEO Campaign Managed", left: "609px" },
  { number: "70", label: "Industries Serviced", left: "1135px" },
  { number: "90", label: "Inhouse Experts", left: "1600px" },
];

export default function StatsSection() {
  return (
    <section
      className="absolute"
      style={{
        top: "982px",
        left: "0px",
        width: "1920px",
        height: "383px",
      }}
    >
      {/* Concave white vector wave (Rectangle 240649007: -34, 982, 1988x382.5) */}
      <svg
        viewBox="0 0 1988 382.5"
        preserveAspectRatio="none"
        className="absolute pointer-events-none overflow-visible"
        style={{
          left: "-34px",
          top: "0px",
          width: "1988px",
          height: "382.5px",
        }}
      >
        {/* Soft shadow only along the top concave curve */}
        <path
          d="M 0 -2 Q 994 124 1988 -2"
          fill="none"
          stroke="rgba(182, 46, 40, 0.14)"
          strokeWidth="22"
          style={{ filter: "blur(16px)" }}
        />
        <path
          d="M 0 0 Q 994 126 1988 0 L 1988 382.5 L 0 382.5 Z"
          fill="#ffffff"
        />
      </svg>

      {/* Subtle 1637x74 ellipse behind stats (Ellipse 20858: 139, 1133 -> top: 151px) */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: "139px",
          top: "151px",
          width: "1637px",
          height: "74px",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(0, 0, 0, 0.03) 0%, transparent 72%)",
          filter: "blur(12px)",
        }}
      />

      {stats.map((stat) => (
        <div
          key={stat.label}
          className="absolute"
          style={{ left: stat.left, top: "184px" }}
        >
          <p
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              fontWeight: 400,
              fontSize: "86px",
              lineHeight: "71.37px",
              letterSpacing: "-3.24px",
              color: "#111111",
              margin: 0,
              whiteSpace: "nowrap",
            }}
          >
            {stat.number}
            <span style={{ color: "#b62e28" }}>+</span>
          </p>
          <p
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontWeight: 400,
              fontSize: "24.33px",
              lineHeight: "31.63px",
              color: "#555555",
              margin: "18px 0 0 0",
              whiteSpace: "nowrap",
            }}
          >
            {stat.label}
          </p>
        </div>
      ))}
    </section>
  );
}
