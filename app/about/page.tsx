"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Gilda_Display, Libre_Franklin } from "next/font/google";

const gilda = Gilda_Display({ subsets: ["latin"], weight: "400" });
const libre = Libre_Franklin({ subsets: ["latin"], weight: ["400"] });

export default function AboutPage() {
  return (
    <main className="bg-[#F8F6F2] text-[#181818]">
      {/* ===== HERO ===== */}
        <section className="bg-[#2F3A2E] text-white">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-12 md:pt-16 pb-8 md:pb-10 text-center">
            <h1 className={`${gilda.className} text-4xl sm:text-5xl md:text-6xl leading-tight`}>
            Our Story
            </h1>
            <p className={`${libre.className} mt-3 max-w-2xl mx-auto text-base md:text-lg text-white/80`}>
            Timeless design, thoughtful details, and a love for celebrations.
            </p>
        </div>
        </section>


      {/* ===== INTRO / STORY ===== */}
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-12 gap-10 md:gap-12 items-center">
          {/* image */}
          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-sm shadow-[0_10px_30px_rgba(0,0,0,0.10)]">
              <div className="relative w-full aspect-[4/5] bg-white">
                <img
                  src="/10.png"
                  alt="Studio details"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* copy */}
          <div className="md:col-span-7">
            <p
              className={`${libre.className} uppercase tracking-[0.18em] text-xs md:text-sm text-[#181818]/70`}
            >
              ABOUT NOTIF
            </p>
            <h2
              className={`${gilda.className} mt-3 text-3xl sm:text-4xl md:text-[44px] leading-tight`}
            >
              Designing moments that feel like you
            </h2>
            <p
              className={`${libre.className} mt-5 text-[15px] md:text-base text-[#181818]/80 leading-relaxed`}
            >
              Notif was founded on a simple belief: wedding stationery should be
              beautiful, effortless, and personal. Our templates are crafted to
              echo your style, with considered typography, balanced layouts, and
              an editorial sensibility.
            </p>
            <p
              className={`${libre.className} mt-4 text-[15px] md:text-base text-[#181818]/80 leading-relaxed`}
            >
              Every collection is designed to be customized in minutes—so you
              can focus on what truly matters: celebrating your day with the
              people you love.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className={`${libre.className} inline-flex items-center rounded-sm border border-[#cfcfcf] bg-[#f8f6f2] text-[#181818] text-sm px-5 py-3 hover:bg-white transition`}
              >
                Browse Templates
              </Link>
              <Link
                href="/how-it-works"
                className={`${libre.className} inline-flex items-center text-sm text-[#1f2a1f] hover:text-[#000] transition`}
              >
                See How It Works <span className="ml-1 text-lg leading-none">›</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BRAND BAND ===== */}
      <section className="relative bg-[#e6efe6] text-[#1f2a1f] py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-6 md:px-10 text-center">
          <p
            className={`${libre.className} uppercase tracking-[0.18em] text-xs md:text-sm text-[#1f2a1f]/70`}
          >
            OUR APPROACH
          </p>
          <h3
            className={`${gilda.className} mt-3 text-3xl md:text-4xl leading-tight`}
          >
            Editorial elegance, made simple
          </h3>
          <p
            className={`${libre.className} mt-4 max-w-3xl mx-auto text-[15px] md:text-base text-[#1f2a1f]/80 leading-relaxed`}
          >
            We blend refined typography, generous spacing, and subtle texture to
            create designs that feel serene and modern—yet warm and inviting.
          </p>
        </div>
      </section>

      {/* ===== GALLERY STRIP ===== */}
      <section className="py-14 md:py-20 bg-[#F8F6F2]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {["/13.png", "/12.png", "/14.png", "/15.png"].map((src, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-sm shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
              >
                <div className="relative w-full aspect-square bg-white">
                  <img
                    src={src}
                    alt={`Gallery ${i + 1}`}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== VALUES ON DARK ===== */}
      <section className="bg-[#2F3A2E] text-white">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
          <div className="text-center">
            <p
              className={`${libre.className} uppercase tracking-[0.18em] text-xs md:text-sm text-white/70`}
            >
              What we value
            </p>
            <h3 className={`${gilda.className} mt-3 text-3xl md:text-4xl`}>
              Thoughtful details, lasting impressions
            </h3>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Timeless Typography",
                desc: "Classic letterforms and poised hierarchy for effortless reading.",
              },
              {
                title: "Considered Layouts",
                desc: "Airy spacing and balance that lets your story breathe.",
              },
              {
                title: "Easy Customization",
                desc: "Personalize in minutes—download and share instantly.",
              },
            ].map((v) => (
              <div
                key={v.title}
                className="rounded-sm bg-white/5 border border-white/10 p-6 md:p-7"
              >
                <div className="text-white/90">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2 3 7v10l9 5 9-5V7l-9-5Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 22V12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="m3 7 9 5 9-5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h4 className={`${gilda.className} mt-4 text-2xl`}>{v.title}</h4>
                <p className={`${libre.className} mt-2 text-white/80`}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA (matches your CTA section) ===== */}
      <section className="bg-[#2F3A2E] text-white">
        <div className="mx-auto max-w-4xl px-6 pt-12 md:pt-16 text-center">
          <h3 className={`${gilda.className} text-3xl md:text-4xl`}>
            Ready to start your stationery journey?
          </h3>
          <p className={`${libre.className} mt-3 text-white/80`}>
            Find a template that feels like you.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Link
              href="/shop"
              className={`${libre.className} inline-flex items-center rounded-sm bg-white/10 hover:bg-white/20 text-white text-sm px-4 py-2 transition`}
            >
              Browse Templates
            </Link>
            <Link
              href="/"
              className={`${libre.className} inline-flex items-center rounded-sm bg-[#5E7A5E]/80 hover:bg-[#5E7A5E] text-white text-sm px-4 py-2 transition`}
            >
              Back to Home
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-8xl px-6 md:px-20 py-12 md:py-16">
        </div>
      </section>
    </main>
  );
}
