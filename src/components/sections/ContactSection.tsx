"use client";

import { useState } from "react";
import {
  Camera,
  Clock3,
  Mail,
  MapPin,
  Phone,
  UsersRound,
  Video,
} from "lucide-react";

const contactCards = [
  { icon: MapPin, label: "Office", value: "309, Rupa Solitaire, MBP" },
  { icon: Phone, label: "Phone", value: "+91 2368712973" },
  {
    icon: Clock3,
    label: "Working hours",
    value: "Mon - Fri , 9:30 am to 6:30 pm",
  },
  { icon: Mail, label: "Email", value: "sales@gbim.com" },
];

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section
      id="contact"
      className="absolute"
      style={{
        left: "0px",
        top: "12688px",
        width: "1920px",
        height: "822px",
        backgroundColor: "#0c0c0c",
      }}
    >
      {/* Background Crimson Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute"
          style={{
            left: "-91px",
            top: "-68px",
            width: "555px",
            height: "555px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(182,46,40,0.45) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute"
          style={{
            right: "-200px",
            bottom: "-250px",
            width: "900px",
            height: "900px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(182,46,40,0.22) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Left Column */}
      <h2
        className="absolute"
        style={{
          left: "150px",
          top: "76px",
          width: "520px",
          fontFamily: "var(--font-poppins), sans-serif",
          fontWeight: 300,
          fontSize: "57px",
          lineHeight: "66px",
          color: "#ffffff",
          margin: 0,
        }}
      >
        Ready to Grow
        <br />
        Your Brand?
      </h2>

      <p
        className="absolute"
        style={{
          left: "150px",
          top: "240px",
          width: "484px",
          fontFamily: "var(--font-dm-sans), sans-serif",
          fontSize: "20px",
          lineHeight: "30px",
          color: "rgba(255, 255, 255, 0.85)",
          margin: 0,
        }}
      >
        Partner with GBIM – your trusted healthcare marketing agency.
        <br />
        Let’s Connect. Let’s Grow.
      </p>

      {/* 2x2 Contact Info Grid */}
      <div
        className="absolute grid grid-cols-2 gap-x-[32px] gap-y-[32px]"
        style={{ left: "150px", top: "377px", width: "748px" }}
      >
        {contactCards.map((c) => (
          <div
            key={c.label}
            className="flex items-center gap-[18px] px-[21px] rounded-[16px] bg-white/5 border border-white/10"
            style={{ height: "95px" }}
          >
            <div className="w-[56px] h-[56px] rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-[22px] shrink-0">
              <c.icon size={23} strokeWidth={1.8} aria-hidden="true" className="stroke-white" />
            </div>
            <div>
              <p
                style={{
                  fontFamily: "var(--font-poppins), sans-serif",
                  fontWeight: 600,
                  fontSize: "17px",
                  color: "#ffffff",
                  margin: 0,
                }}
              >
                {c.label}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  fontSize: "15px",
                  color: "rgba(255, 255, 255, 0.72)",
                  margin: "4px 0 0 0",
                }}
              >
                {c.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Divider line */}
      <div
        className="absolute bg-white/15"
        style={{ left: "150px", top: "664px", width: "748px", height: "1px" }}
      />

      {/* Social Media Row (14.png: Facebook, Instagram, YouTube) */}
      <p
        className="absolute"
        style={{
          left: "150px",
          top: "697px",
          fontFamily: "var(--font-dm-sans), sans-serif",
          fontSize: "18px",
          color: "rgba(255, 255, 255, 0.8)",
          margin: 0,
        }}
      >
        Social media :
      </p>

      <div
        className="absolute flex items-center gap-[16px]"
        style={{ left: "708px", top: "688px" }}
      >
        <a
          href="#contact"
          aria-label="Facebook"
          className="w-[48px] h-[48px] rounded-full bg-white text-[#111] flex items-center justify-center hover:bg-[#b62e28] hover:text-white transition-colors"
        >
          <UsersRound size={21} strokeWidth={1.8} aria-hidden="true" />
        </a>
        <a
          href="#contact"
          aria-label="Instagram"
          className="w-[48px] h-[48px] rounded-full border border-white/25 text-white flex items-center justify-center hover:bg-[#b62e28] transition-colors"
        >
          <Camera size={21} strokeWidth={1.8} aria-hidden="true" />
        </a>
        <a
          href="#contact"
          aria-label="YouTube"
          className="w-[48px] h-[48px] rounded-full border border-white/25 text-white flex items-center justify-center hover:bg-[#b62e28] transition-colors"
        >
          <Video size={22} strokeWidth={1.8} aria-hidden="true" />
        </a>
      </div>

      {/* Right Floating Form Card (14.png: "Leave us a message") */}
      <form
        onSubmit={handleSubmit}
        className="absolute rounded-[28px] p-[44px] flex flex-col justify-between"
        style={{
          left: "1084px",
          top: "-74px",
          width: "709.6px",
          height: "839px",
          background:
            "linear-gradient(180deg, rgba(165,165,165,0.85) 0%, rgba(42,42,42,0.96) 22%, rgba(18,18,18,0.98) 100%)",
          border: "1px solid rgba(255, 255, 255, 0.22)",
          backdropFilter: "blur(24px)",
          boxShadow: "0px 32px 80px rgba(0, 0, 0, 0.45)",
        }}
      >
        <div>
          <h3
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              fontWeight: 400,
              fontSize: "30px",
              color: "#ffffff",
              margin: "0 0 28px 0",
            }}
          >
            Leave us a message
          </h3>

          <div className="grid grid-cols-2 gap-[24px] mb-[22px]">
            <div>
              <label className="block text-white/80 text-[14px] mb-2">
                Name
              </label>
              <input
                type="text"
                required
                className="w-full h-[44px] px-4 rounded-[10px] bg-white/10 border border-white/20 text-white outline-none focus:border-[#b62e28]"
              />
            </div>
            <div>
              <label className="block text-white/80 text-[14px] mb-2">
                Email
              </label>
              <input
                type="email"
                required
                className="w-full h-[44px] px-4 rounded-[10px] bg-white/10 border border-white/20 text-white outline-none focus:border-[#b62e28]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[24px] mb-[22px]">
            <div>
              <label className="block text-white/80 text-[14px] mb-2">
                Phone number
              </label>
              <input
                type="tel"
                className="w-full h-[44px] px-4 rounded-[10px] bg-white/10 border border-white/20 text-white outline-none focus:border-[#b62e28]"
              />
            </div>
            <div>
              <label className="block text-white/80 text-[14px] mb-2">
                Website
              </label>
              <input
                type="url"
                className="w-full h-[44px] px-4 rounded-[10px] bg-white/10 border border-white/20 text-white outline-none focus:border-[#b62e28]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[24px] mb-[22px]">
            <div>
              <label className="block text-white/80 text-[14px] mb-2">
                Service
              </label>
              <select className="w-full h-[44px] px-4 rounded-[10px] bg-[#262626] border border-white/20 text-white/80 outline-none focus:border-[#b62e28]">
                <option value="">select</option>
                <option value="seo">Organic SEO</option>
                <option value="ai-seo">AI SEO, AEO &amp; GEO</option>
                <option value="ecom">Ecommerce SEO</option>
              </select>
            </div>
            <div>
              <label className="block text-white/80 text-[14px] mb-2">
                Marketing budget
              </label>
              <select className="w-full h-[44px] px-4 rounded-[10px] bg-[#262626] border border-white/20 text-white/80 outline-none focus:border-[#b62e28]">
                <option value="">select</option>
                <option value="1">$2,000 – $5,000 / mo</option>
                <option value="2">$5,000 – $15,000 / mo</option>
                <option value="3">$15,000+ / mo</option>
              </select>
            </div>
          </div>

          <div className="mb-[22px]">
            <label className="block text-white/80 text-[14px] mb-2">
              How did you hear about us?
            </label>
            <select className="w-full h-[44px] px-4 rounded-[10px] bg-[#262626] border border-white/20 text-white/80 outline-none focus:border-[#b62e28]">
              <option value="">select</option>
              <option value="google">Google Search / AI Overview</option>
              <option value="linkedin">LinkedIn</option>
              <option value="referral">Referral</option>
            </select>
          </div>

          <div>
            <label className="block text-white/80 text-[14px] mb-2">
              Message
            </label>
            <textarea
              placeholder="Tell us more about your project"
              className="w-full h-[135px] p-4 rounded-[10px] bg-white/10 border border-white/20 text-white placeholder-white/40 outline-none focus:border-[#b62e28] resize-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full h-[59px] rounded-[30px] bg-white text-[#111111] font-semibold text-[18px] cursor-pointer hover:bg-[#b62e28] hover:text-white transition-colors"
        >
          {submitted ? "Request Received — We’ll Be in Touch!" : "Submit"}
        </button>
      </form>
    </section>
  );
}
