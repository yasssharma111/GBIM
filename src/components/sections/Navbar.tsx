import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Phone } from "lucide-react";

export default function Navbar() {
  return (
    <header
      className="absolute z-50"
      style={{
        left: "100px",
        top: "51px",
        width: "1720px",
        height: "115px",
      }}
    >
      <div
        className="relative w-full h-full"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.92)",
          backdropFilter: "blur(37.5px)",
          borderRadius: "200px",
          boxShadow: "0px 1px 64px 0px rgba(0, 0, 0, 0.1)",
          overflow: "hidden",
        }}
      >
        {/* GBIM Logo */}
        <Link
          href="/"
          className="absolute block"
          style={{ left: "37px", top: "30px", width: "154px", height: "54px" }}
        >
          <Image
            src="/assets/logo.png"
            alt="GBIM Logo"
            width={154}
            height={54}
            className="object-contain w-full h-full"
            priority
          />
        </Link>

        {/* Nav Links */}
        <nav
          className="absolute flex items-center"
          style={{ left: "370px", top: "41px", gap: "34px" }}
        >
          <button
            type="button"
            className="flex items-center gap-[13px] cursor-pointer hover:opacity-75 transition-opacity"
            style={{
              fontFamily: "Helvetica, Arial, sans-serif",
              fontSize: "22px",
              lineHeight: "32px",
              color: "#000000",
              letterSpacing: "-0.22px",
            }}
          >
            <span>Digital marketing</span>
            <ChevronDown size={18} strokeWidth={1.8} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="flex items-center gap-[13px] cursor-pointer hover:opacity-75 transition-opacity"
            style={{
              fontFamily: "Helvetica, Arial, sans-serif",
              fontSize: "22px",
              lineHeight: "32px",
              color: "#000000",
              letterSpacing: "-0.22px",
            }}
          >
            <span>Marketing technologies</span>
            <ChevronDown size={18} strokeWidth={1.8} aria-hidden="true" />
          </button>

          {[
            { label: "About us", href: "#about" },
            { label: "Blog", href: "#blog" },
            { label: "Career", href: "#team" },
            { label: "Contact us", href: "#contact" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="hover:text-[#b62e28] transition-colors whitespace-nowrap"
              style={{
                fontFamily: "Helvetica, Arial, sans-serif",
                fontSize: "22px",
                lineHeight: "32px",
                color: "#000000",
                letterSpacing: "-0.22px",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Schedule a call CTA */}
        <a
          href="#contact"
          className="absolute flex items-center justify-center gap-[15px] hover:brightness-110 transition-all"
          style={{
            left: "1441px",
            top: "23px",
            width: "255px",
            height: "68px",
            backgroundColor: "#b62e28",
            borderRadius: "70px",
          }}
        >
          <Phone size={21} strokeWidth={2} aria-hidden="true" />
          <span
            style={{
              fontFamily: "Helvetica, Arial, sans-serif",
              fontWeight: 700,
              fontSize: "24px",
              color: "#ffffff",
              letterSpacing: "-0.72px",
              whiteSpace: "nowrap",
            }}
          >
            Schedule a call
          </span>
        </a>
      </div>
    </header>
  );
}
