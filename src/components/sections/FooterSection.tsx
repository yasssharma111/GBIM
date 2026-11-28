import Image from "next/image";
import Link from "next/link";
import {
  AtSign,
  BriefcaseBusiness,
  Camera,
  Mail,
  MapPin,
  Phone,
  UsersRound,
  Video,
} from "lucide-react";

const socialLinks = [
  { label: "Instagram", icon: Camera },
  { label: "Facebook", icon: UsersRound },
  { label: "X", icon: AtSign },
  { label: "YouTube", icon: Video },
  { label: "LinkedIn", icon: BriefcaseBusiness },
];

const footerColumns = [
  {
    heading: "DIGITAL MARKETING",
    links: [
      "SEO",
      "Social Media Marketing",
      "Design Thinking",
      "Video Production",
      "ORM",
      "Content Marketing",
      "Influencer Marketing",
    ],
  },
  {
    heading: "PAID ADVERTISING",
    links: ["Social Media Ads", "Google Ads"],
  },
  {
    heading: "MARKETING TECHNOLOGIES",
    links: [
      "Web Development",
      "Mobile App",
      "Website Maintenance",
      "Hosting Support",
    ],
  },
  {
    heading: "CONSULTING",
    links: [
      "Marketing Consulting",
      "Lead Generation",
      "SEO Outsourcing",
      "PPC Outsourcing",
    ],
  },
  {
    heading: "QUICK LINKS",
    links: [
      "About Us",
      "Our Team",
      "Testimonial",
      "Contact Us",
      "Careers",
      "Privacy Policy",
      "Achievements",
    ],
  },
  {
    heading: "RESOURCES",
    links: [
      "Case Studies",
      "Design Portfolio",
      "Blog",
      "Resources",
      "Tools",
      "Clientele",
    ],
  },
];

export default function FooterSection() {
  return (
    <footer
      className="absolute bg-white border-t border-black/10"
      style={{
        left: "0px",
        top: "13521px",
        width: "1920px",
        height: "871px",
      }}
    >
      {/* Top 6 Columns (15.png) */}
      <div
        className="absolute grid grid-cols-6 gap-[36px]"
        style={{ left: "150px", top: "96px", width: "1620px" }}
      >
        {footerColumns.map((col) => (
          <div key={col.heading}>
            <h4
              className="inline-block pb-2 mb-5 border-b-2 border-[#0e2a47]"
              style={{
                fontFamily: "var(--font-poppins), sans-serif",
                fontWeight: 700,
                fontSize: "16px",
                letterSpacing: "0.4px",
                color: "#0e2a47",
              }}
            >
              {col.heading}
            </h4>
            <ul className="space-y-3 list-none p-0 m-0">
              {col.links.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="hover:text-[#b62e28] transition-colors"
                    style={{
                      fontFamily: "var(--font-dm-sans), sans-serif",
                      fontSize: "16px",
                      color: "#0e2a47",
                      textDecoration: "none",
                    }}
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Middle Divider */}
      <div
        className="absolute bg-black/10"
        style={{ left: "150px", top: "450px", width: "1620px", height: "1px" }}
      />

      {/* Bottom Brand & Contact Row (15.png) */}
      <div
        className="absolute flex items-start justify-between"
        style={{ left: "150px", top: "510px", width: "1620px" }}
      >
        {/* Left: GBIM Logo & Head Office */}
        <div style={{ maxWidth: "420px" }}>
          <Image
            src="/assets/logo.png"
            alt="GBIM Logo"
            width={185}
            height={65}
            className="object-contain mb-4"
          />
          <p
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              fontWeight: 700,
              fontSize: "18px",
              color: "#0e2a47",
              margin: "0 0 10px 0",
            }}
          >
            <span className="inline-flex items-center gap-2">
              <MapPin size={17} strokeWidth={2} aria-hidden="true" />
              HEAD OFFICE
            </span>
          </p>
          <p
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "17px",
              lineHeight: "26px",
              color: "#0e2a47",
              margin: 0,
            }}
          >
            1404-1405, Rupa Solitaire,
            <br />
            Sector-1, Millenium Business Park,
            <br />
            Mahape, Navi Mumbai,
            <br />
            Maharashtra (400 710), INDIA.
          </p>
        </div>

        {/* Center: OTHER BRANCH + Certifications */}
        <div>
          <p
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              fontWeight: 700,
              fontSize: "16px",
              color: "#0e2a47",
              margin: "0 0 12px 0",
            }}
          >
            OTHER BRANCH
          </p>
          <ul
            className="space-y-2 list-none p-0 m-0 mb-6"
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "16px",
              color: "#0e2a47",
            }}
          >
            <li>Pune</li>
            <li>Bangalore</li>
            <li>Vadodara</li>
            <li>Delhi</li>
          </ul>

          <div className="flex items-center gap-5 text-[12px] font-semibold text-black/65">
            <span className="px-3 py-2 border border-black/10 rounded bg-white shadow-sm">
              G Google Partner
            </span>
            <span className="px-3 py-2 border border-black/10 rounded bg-white shadow-sm">
              Google Ads CERTIFIED
            </span>
            <span className="px-3 py-2 border border-black/10 rounded bg-white shadow-sm">
              Google Analytics
            </span>
            <span className="px-3 py-2 border border-[#b62e28]/25 rounded bg-[#fff5f5] text-[#b62e28]">
              18+ Years Most Trusted
            </span>
          </div>
        </div>

        {/* Right: Direct Email & Schedule A Call */}
        <div className="text-left">
          <a
            href="mailto:sales@gbim.com"
            className="flex items-center gap-3 hover:text-[#b62e28] transition-colors mb-4"
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              fontWeight: 700,
              fontSize: "24px",
              color: "#0e2a47",
              textDecoration: "none",
            }}
          >
            <Mail size={20} strokeWidth={1.8} aria-hidden="true" />
            <span>sales@gbim.com</span>
          </a>
          <a
            href="#contact"
            className="flex items-center gap-3 hover:text-[#b62e28] transition-colors"
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              fontWeight: 700,
              fontSize: "22px",
              color: "#0e2a47",
              textDecoration: "none",
            }}
          >
            <Phone size={20} strokeWidth={1.8} aria-hidden="true" />
            <span>Schedule A Call</span>
          </a>
        </div>
      </div>

      {/* Bottom Copyright Bar (15.png) */}
      <div
        className="absolute flex items-center justify-between pt-6 border-t border-black/10"
        style={{ left: "150px", top: "790px", width: "1620px" }}
      >
        <p
          style={{
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontSize: "14px",
            color: "#0e2a47",
            margin: 0,
          }}
        >
          ©Copyright 2025 GBIM™. All rights reserved.
        </p>

        <p
          style={{
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontSize: "14px",
            color: "#0e2a47",
            margin: 0,
          }}
        >
          Important Notice: Beware of Job Offer Scams -{" "}
          <Link href="#" className="text-[#b62e28] underline">
            Click Here
          </Link>
        </p>

        <div className="flex items-center gap-3 text-[14px] text-[#0e2a47]">
          <span>Follow Us:</span>
          {socialLinks.map(({ label, icon: Icon }) => (
            <a
              key={label}
              href="#contact"
              aria-label={label}
              className="w-7 h-7 rounded bg-[#0e2a47] text-white flex items-center justify-center hover:bg-[#b62e28] transition-colors"
            >
              <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
