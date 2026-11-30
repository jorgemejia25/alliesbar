"use client";

import FadeIn from "./FadeIn";
import Link from "next/link";
import Image from "next/image";
import BookDemo from "./BookDemo";

// SVG viewBox is 1024×1024. Logo content occupies:
//   top:    y=304  → 29.7% from top
//   bottom: y=660  → 64.5% from top
//   height ratio:  34.8% of total SVG height
const CONTENT_TOP = 0.297;
const CONTENT_HEIGHT = 0.348;

// Small breathing room so the top of the A is never clipped.
const BUFFER = 0.03;
const CLIP_TOP = CONTENT_TOP - BUFFER;        // 0.267
const CLIP_HEIGHT = CONTENT_HEIGHT + BUFFER * 2; // 0.408

// Impact figures from the Case Study (The Starling Atlanta Midtown, Sep 2026),
// so a first-time visitor sees what the product does before scrolling.
const CASE_STUDY = [
  { value: "3 h", label: "Full inventory count", before: "15 h" },
  { value: "< 5 min", label: "Final report", before: "4+ h" },
  { value: "1–2", label: "Stockouts a month", before: "6–10" },
  { value: "Daily", label: "Beverage COGS", before: "Month-end" },
];

function GoldLogo({ maxWidth = 520 }: { maxWidth?: number }) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        maxWidth,
        // paddingTop drives height = CLIP_HEIGHT × width (aspect-ratio trick)
        height: 0,
        paddingTop: `${CLIP_HEIGHT * 100}%`,
        overflow: "hidden",
      }}
    >
      {/*
        translateY percentage resolves against the element's own rendered height
        (paddingTop: 100% → height = width = W), so translateY(-CLIP_TOP × 100%)
        shifts the SVG up by exactly CLIP_TOP × W — aligning the letter tops with
        the container's top edge. Using `top` instead would resolve against the
        containing block's height: 0, giving zero offset (the original bug).
      */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: 0,
          paddingTop: "100%",
          transform: `translateY(-${CLIP_TOP * 100}%)`,
          backgroundColor: "#fed65b",
          maskImage: "url(/new-logo.svg)",
          WebkitMaskImage: "url(/new-logo.svg)",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskSize: "contain",
          WebkitMaskSize: "contain",
          maskPosition: "center top",
          WebkitMaskPosition: "center top",
        }}
      />
    </div>
  );
}

/** Thin gold rule with a four-point star in the middle, as in the brand logo. */
function StarRule({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#e9c349]/70" />
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#fed65b]">
        <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#e9c349]/70" />
    </div>
  );
}

// Sample figures for the laptop mock — illustrative only, not a real venue.
const KPIS = [
  { label: "Current stock", value: "$148,320" },
  { label: "Amount used", value: "$36,420" },
  { label: "Beverage COGS", value: "24.6%" },
];
const BARS = [38, 52, 44, 61, 48, 72, 55, 80, 58, 66, 90, 62];

/** Coded laptop screen: the Dashboard's "Operations at a glance". */
function LaptopMock() {
  return (
    <div className="relative">
      {/* Lid */}
      <div className="rounded-t-[14px] border border-white/15 bg-[#0b0e17] p-[2.2%] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]">
        <div className="flex aspect-[16/10] overflow-hidden rounded-[6px] bg-[#131a2c]">
          {/* Sidebar */}
          <div className="flex w-[9%] flex-col items-center gap-[9%] border-r border-white/5 bg-[#0f1524] pt-[22%]">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className={`h-[4%] w-[38%] rounded-[2px] ${i === 0 ? "bg-[#fed65b]" : "bg-white/15"}`} />
            ))}
          </div>
          <div className="flex min-w-0 flex-1 flex-col p-[3.5%]">
            <div className="flex items-center justify-between">
              <p className="font-headline text-[clamp(9px,1.2vw,15px)] text-white">Operations at a glance</p>
              <span className="rounded-full border border-[#fed65b]/30 px-2 py-0.5 text-[clamp(6px,0.6vw,8px)] uppercase tracking-[0.15em] text-[#fed65b]/80">
                Today
              </span>
            </div>
            <div className="mt-[3%] grid grid-cols-3 gap-[3%]">
              {KPIS.map((k) => (
                <div key={k.label} className="rounded-md border border-white/5 bg-white/[0.04] px-[8%] py-[7%]">
                  <p className="truncate text-[clamp(5px,0.6vw,8px)] uppercase tracking-wider text-slate-400">{k.label}</p>
                  <p className="mt-1 font-semibold tabular-nums text-[clamp(9px,1.25vw,17px)] text-white">{k.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-[3%] grid min-h-0 flex-1 grid-cols-[1.9fr_1fr] gap-[3%]">
              <div className="flex items-end gap-[4%] rounded-md border border-white/5 bg-white/[0.04] px-[5%] pb-[6%] pt-[10%]">
                {BARS.map((h, i) => (
                  <span
                    key={i}
                    className={`flex-1 rounded-t-[2px] ${i % 3 === 2 ? "bg-[#fed65b]" : "bg-[#5b7bb5]"}`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <div className="flex items-center justify-center rounded-md border border-white/5 bg-white/[0.04]">
                <div
                  className="aspect-square w-[62%] rounded-full"
                  style={{
                    background: "conic-gradient(#fed65b 0 64%, #5b7bb5 64% 100%)",
                    mask: "radial-gradient(circle, transparent 52%, #000 53%)",
                    WebkitMask: "radial-gradient(circle, transparent 52%, #000 53%)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Base */}
      <div className="relative mx-[-4%] h-[10px] rounded-b-[10px] bg-gradient-to-b from-[#3a3f4b] to-[#15181f] sm:h-[14px]">
        <span className="absolute left-1/2 top-0 h-[40%] w-[14%] -translate-x-1/2 rounded-b-md bg-[#0b0e17]/70" />
      </div>
    </div>
  );
}

/** Phone frame with the real AI measurement screen from the app. */
function PhoneMock() {
  return (
    <div className="relative rounded-[2rem] border border-[#c9a96a]/40 bg-[#0b0e17] p-[5%] shadow-[0_30px_60px_-10px_rgba(0,0,0,0.85)] ring-1 ring-black/60">
      <span className="absolute left-1/2 top-[2.4%] z-10 h-[2.6%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
      <div className="relative aspect-[9/19] overflow-hidden rounded-[1.5rem] bg-white">
        <Image
          src="/app/measure.jpg"
          alt="Allie's app measuring the liquid left in a bottle of Aperol from a photo"
          fill
          sizes="(min-width: 1024px) 220px, 40vw"
          className="object-cover object-top"
          priority
        />
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0f1424] font-body">
      {/* ── Background: bar photo, navy on the left so the copy reads, warm light on the right ── */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="h-full w-full object-cover object-right opacity-45"
          src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2674&auto=format&fit=crop"
          alt=""
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f1424] via-[#0f1424]/90 to-[#0f1424]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e17] via-transparent to-[#0f1424]/70" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 45% 55% at 85% 20%, rgba(233,195,73,0.18) 0%, transparent 70%), radial-gradient(ellipse 40% 50% at 20% 40%, rgba(70,100,170,0.18) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid min-h-svh w-full max-w-7xl items-center gap-14 px-6 pb-16 pt-32 md:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-8 lg:pt-28">
        {/* ── Copy ── */}
        <FadeIn direction="up" duration={0.9} className="flex flex-col items-center text-center">
          {/* padding-top % resolves against the parent's width, so the parent must be the logo's width */}
          <div className="w-full max-w-[360px]">
            <GoldLogo maxWidth={360} />
          </div>
          <h1 className="mt-6 font-headline text-[34px] italic leading-[1.08] text-white sm:text-5xl lg:text-[42px] xl:text-[50px]">
            <span className="block lg:whitespace-nowrap">Spend less time counting.</span>
            <span className="block text-[#e9c349] lg:whitespace-nowrap">Keep more profit behind the bar.</span>
          </h1>

          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-slate-200/90 sm:text-lg">
            Allie&apos;s is the inventory system for your liquor, wine and beer. Count your whole bar from
            your phone: AI reads every bottle, so hours of manual counting become minutes.
          </p>

          <StarRule className="mt-6 w-full max-w-sm" />

          <p className="mt-5 font-headline text-xl italic leading-snug text-slate-100 sm:text-2xl">
            Purpose-Driven Technology.
            <br />
            Performance-Driven Results.
          </p>

          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#fed65b]/90 sm:text-xs">
            Hotels <span aria-hidden="true">·</span> Restaurants <span aria-hidden="true">·</span> Bars
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/pricing"
              className="inline-flex min-h-12 items-center rounded-full bg-gradient-to-b from-[#ffe17a] to-[#e2b53e] px-10 text-xs font-bold uppercase tracking-[0.2em] text-[#171b28] shadow-[0_10px_40px_rgba(254,214,91,0.25)] transition-all duration-200 hover:brightness-105 hover:shadow-[0_10px_50px_rgba(254,214,91,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fed65b] active:scale-95"
            >
              Get Started
            </Link>
            <BookDemo className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-10 text-xs font-bold uppercase tracking-[0.2em] text-white transition-all duration-200 hover:border-white/70 hover:bg-white/10 active:scale-95" />
          </div>
        </FadeIn>

        {/* ── Devices: laptop with the dashboard, phone with the AI count ── */}
        <FadeIn direction="up" duration={1} delay={0.15} className="relative mx-auto w-full max-w-[640px] pb-10 pl-[20%]">
          <div aria-hidden="true">
            <LaptopMock />
          </div>
          <div className="absolute bottom-0 left-0 w-[32%] max-w-[190px] sm:w-[29%]">
            <PhoneMock />
            <div className="absolute left-[62%] top-[60%] flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/60 bg-white/95 px-2.5 py-1.5 shadow-xl sm:px-3 sm:py-2">
              <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <circle cx="12" cy="12" r="10" className="fill-emerald-600 stroke-none" />
                <path d="m7.5 12.5 3 3 6-6.5" className="stroke-white" />
              </svg>
              <span className="text-left leading-tight">
                <span className="block text-[11px] font-bold text-[#171b28]">Bottle identified</span>
                <span className="block text-[10px] text-slate-500">Aperol · 300 ml left</span>
              </span>
            </div>
          </div>
        </FadeIn>

        {/* ── Case Study impact ── */}
        <div className="lg:col-span-2">
          <p className="mb-3 text-center text-[11px] font-medium uppercase tracking-[0.25em] text-[#fed65b]/80">
            Case study · The Starling Atlanta Midtown
          </p>
          {/* gap-px over a light background draws the dividers on any column count */}
          <dl className="mx-auto grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4">
            {CASE_STUDY.map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-1 bg-[#0f1424]/85 px-3 py-4 backdrop-blur-sm">
                <dd className="order-1 font-headline text-2xl leading-none text-white md:text-3xl">{item.value}</dd>
                <dt className="order-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300/90">{item.label}</dt>
                <span className="order-3 text-[11px] text-slate-400">Before: {item.before}</span>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
