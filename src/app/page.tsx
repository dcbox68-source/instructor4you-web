"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Menu,
  X,
  ArrowDown,
  ArrowUp,
  Smartphone,
  Globe,
  Settings,
  Star,
} from "lucide-react";
import VideoTutorialsSection from "@/components/VideoTutorialsSection";
import {
  siteConfig,
  benefitsData,
  mobileAppData,
  testimonialsData,
} from "@/data/siteData";

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div id="top" className="min-h-screen bg-white text-[#6B7280]">
      {/* 1. HEADER */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <Link
              href="/"
              className="w-11 h-11 rounded-md bg-black text-white flex flex-col items-center justify-center shrink-0 shadow-sm"
            >
              <span className="text-base font-bold leading-none">
                {siteConfig.shortMark}
              </span>
              <span className="text-[6px] tracking-tight text-gray-300 mt-0.5">
                Instructor4U
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-[#4B5563]">
              <Link
                href="/privacy-policy"
                className="hover:text-[#1E2538] transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-and-conditions"
                className="hover:text-[#1E2538] transition-colors"
              >
                Terms &amp; Conditions
              </Link>
              <Link
  href="/delete-account"
  className="hover:text-[#1E2538] transition-colors"
>
  Delete Account
</Link>
            </nav>
          </div>

          <div className="hidden md:block">
            <a
              href="#download"
              className="inline-block bg-[#10C48B] hover:bg-[#0DAE7B] text-white text-xs font-semibold px-7 py-3 rounded-full shadow-sm transition-colors"
            >
              Download
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#1E2538]"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3 text-sm font-medium text-[#1E2538]">
            <Link href="/privacy-policy" className="block py-1.5">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="block py-1.5">
              Terms &amp; Conditions
            </Link>
            <a
              href="#download"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-block bg-[#10C48B] text-white px-6 py-2.5 rounded-full text-xs font-semibold"
            >
              Download
            </a>
          </div>
        )}
      </header>

      {/* 2. HERO BANNER IMAGE WITH REAL CLICKABLE STORE BUTTONS */}
      <section className="relative bg-black pb-8 sm:pb-0">
        <div className="relative w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-banner.png"
            alt="Instructor4You - Driving Lessons Whenever Wherever"
            className="w-full h-auto block object-cover"
          />

          {/* Black Mask hiding baked-in static buttons + Real Buttons on Desktop/Tablet */}
          <div className="hidden sm:flex absolute left-[43%] right-[9%] top-[76%] bottom-[9%] bg-black items-center justify-center gap-3 md:gap-6 px-2">
            {/* Real Google Play Button */}
            <a
              href={siteConfig.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 md:gap-2.5 rounded-full border border-white/85 bg-black hover:bg-white hover:text-black text-white px-3 md:px-5 lg:px-6 py-1.5 md:py-2 transition-all duration-200 hover:scale-105 shadow-sm"
            >
              <svg className="w-4 h-4 md:w-5 md:h-5 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.995.61-1.335z"
                />
                <path
                  fill="#34A853"
                  d="M17.228 8.565L13.793 12l3.435 3.435 3.88-2.217c.89-.508.89-1.928 0-2.436l-3.88-2.217z"
                />
                <path
                  fill="#FBBC05"
                  d="M3.61 22.186L13.793 12l3.435 3.435-12.167 6.951c-.542.31-1.158.187-1.451-.2z"
                />
                <path
                  fill="#EA4335"
                  d="M17.228 8.565L5.061 1.614c-.542-.31-1.158-.187-1.451.2L13.793 12l3.435-3.435z"
                />
              </svg>
              <div className="text-left leading-tight">
                <div className="text-[7px] md:text-[9px] uppercase tracking-wider opacity-80">
                  GET IT ON
                </div>
                <div className="text-[11px] md:text-sm lg:text-base font-semibold">
                  Google Play
                </div>
              </div>
            </a>

            {/* Real App Store Button */}
            <a
              href={siteConfig.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 md:gap-2.5 rounded-full border border-white/85 bg-black hover:bg-white hover:text-black text-white px-3 md:px-5 lg:px-6 py-1.5 md:py-2 transition-all duration-200 hover:scale-105 shadow-sm"
            >
              <svg
                className="w-4 h-4 md:w-5 md:h-5 fill-current shrink-0"
                viewBox="0 0 24 24"
              >
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.05.62-2.71 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.07-.52 2.71-1.3z" />
              </svg>
              <div className="text-left leading-tight">
                <div className="text-[7px] md:text-[9px] opacity-80">
                  Download on the
                </div>
                <div className="text-[11px] md:text-sm lg:text-base font-semibold">
                  App Store
                </div>
              </div>
            </a>
          </div>

          {/* Mobile: Clean Black Mask on Image Buttons */}
          <div className="sm:hidden absolute left-[43%] right-[9%] top-[76%] bottom-[9%] bg-black" />
        </div>

        {/* Mobile: Real Tap-Friendly Buttons below Banner */}
        <div className="flex sm:hidden justify-center gap-3 px-4 pt-3 pb-4">
          <a
            href={siteConfig.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/85 bg-black text-white px-4 py-2 text-xs font-semibold"
          >
            Google Play
          </a>
          <a
            href={siteConfig.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/85 bg-black text-white px-4 py-2 text-xs font-semibold"
          >
            App Store
          </a>
        </div>

        {/* Center Blue Down-Arrow Button */}
        <a
          href="#demo"
          aria-label="Scroll to Demo"
          className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-20 w-11 h-11 rounded-full bg-[#2D7CF6] hover:bg-[#1E67DB] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105"
        >
          <ArrowDown className="w-4 h-4" />
        </a>
      </section>

      <main>
        {/* 3. DEMO + 8 VIDEO TUTORIALS SECTION */}
        <section id="demo" className="py-16 md:py-20 bg-white text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E2538]">
               How to use this mobile app
            </h2>
            <p className="mt-3 text-sm text-[#6B7280]">
             
            </p>
          </div>

          <VideoTutorialsSection />
        </section>

        {/* 4. BENEFITS SECTION (Blue Card Hover Effect) */}
        <section id="benefits" className="py-14 md:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
              {/* Column 1: Driving Instructors */}
              <div className="group flex flex-col rounded-3xl border border-gray-100 px-7 py-10 transition-all duration-300 hover:border-transparent hover:bg-gradient-to-b hover:from-[#2B85FF] hover:to-[#1E6CEB] hover:shadow-[0_25px_50px_-12px_rgba(37,117,252,0.35)]">
                <div className="text-center mb-5">
                  <div className="flex justify-center mb-4">
                    <Smartphone className="w-12 h-12 text-[#2D7CF6] group-hover:text-white stroke-[1.25] transition-colors duration-300" />
                  </div>
                  <h3 className="text-base font-bold text-[#1E2538] group-hover:text-white transition-colors duration-300">
                    {benefitsData.instructors.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold text-[#2D7CF6] group-hover:text-white/95 transition-colors duration-300">
                    {benefitsData.instructors.subtitle}
                  </p>
                  <p className="mt-3 text-xs text-[#6B7280] group-hover:text-white/90 leading-relaxed transition-colors duration-300">
                    {benefitsData.instructors.intro}
                  </p>
                </div>

                <ul className="space-y-2 text-xs text-[#6B7280] group-hover:text-white/95 leading-relaxed flex-1 transition-colors duration-300">
                  {benefitsData.instructors.points.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-bold text-[#2D7CF6] group-hover:text-white transition-colors duration-300">
                        &bull;
                      </span>
                      <span>
                        <strong className="font-semibold text-[#1E2538] group-hover:text-white transition-colors duration-300">
                          {item.label}
                        </strong>{" "}
                        &ndash; {item.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-gray-100 group-hover:border-white/20 text-center transition-colors duration-300">
                  <h4 className="text-xs font-bold text-[#1E2538] group-hover:text-white transition-colors duration-300">
                    {benefitsData.instructors.closingTitle}
                  </h4>
                  <p className="mt-1 text-[11px] italic text-[#6B7280] group-hover:text-white/90 leading-relaxed transition-colors duration-300">
                    {benefitsData.instructors.closingTagline}
                  </p>
                </div>
              </div>

              {/* Column 2: Learner Drivers */}
              <div className="group flex flex-col rounded-3xl border border-gray-100 px-7 py-10 transition-all duration-300 hover:border-transparent hover:bg-gradient-to-b hover:from-[#2B85FF] hover:to-[#1E6CEB] hover:shadow-[0_25px_50px_-12px_rgba(37,117,252,0.35)]">
                <div className="text-center mb-5">
                  <div className="flex justify-center mb-4">
                    <Globe className="w-12 h-12 text-[#2D7CF6] group-hover:text-white stroke-[1.25] transition-colors duration-300" />
                  </div>
                  <h3 className="text-base font-bold text-[#1E2538] group-hover:text-white transition-colors duration-300">
                    {benefitsData.learners.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold text-[#2D7CF6] group-hover:text-white/95 transition-colors duration-300">
                    {benefitsData.learners.subtitle}
                  </p>
                  <p className="mt-3 text-xs text-[#6B7280] group-hover:text-white/90 leading-relaxed transition-colors duration-300">
                    {benefitsData.learners.intro}
                  </p>
                </div>

                <ul className="space-y-2 text-xs text-[#6B7280] group-hover:text-white/95 leading-relaxed flex-1 transition-colors duration-300">
                  {benefitsData.learners.points.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-bold text-[#2D7CF6] group-hover:text-white transition-colors duration-300">
                        &bull;
                      </span>
                      <span>
                        <strong className="font-semibold text-[#1E2538] group-hover:text-white transition-colors duration-300">
                          {item.label}
                        </strong>{" "}
                        &ndash; {item.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-gray-100 group-hover:border-white/20 text-center transition-colors duration-300">
                  <h4 className="text-xs font-bold text-[#1E2538] group-hover:text-white transition-colors duration-300">
                    {benefitsData.learners.closingTitle}
                  </h4>
                  <p className="mt-1 text-[11px] italic text-[#6B7280] group-hover:text-white/90 leading-relaxed transition-colors duration-300">
                    {benefitsData.learners.closingTagline}
                  </p>
                </div>
              </div>

              {/* Column 3: Driving Industry */}
              <div className="group flex flex-col rounded-3xl border border-gray-100 px-7 py-10 transition-all duration-300 hover:border-transparent hover:bg-gradient-to-b hover:from-[#2B85FF] hover:to-[#1E6CEB] hover:shadow-[0_25px_50px_-12px_rgba(37,117,252,0.35)]">
                <div className="text-center mb-5">
                  <div className="flex justify-center mb-4">
                    <Settings className="w-12 h-12 text-[#10C48B] group-hover:text-white stroke-[1.25] transition-colors duration-300" />
                  </div>
                  <h3 className="text-base font-bold text-[#1E2538] group-hover:text-white transition-colors duration-300">
                    {benefitsData.industry.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold text-[#10C48B] group-hover:text-white/95 transition-colors duration-300">
                    {benefitsData.industry.subtitle}
                  </p>
                </div>

                <div className="space-y-2.5 text-xs text-[#6B7280] group-hover:text-white/90 leading-relaxed mb-4 transition-colors duration-300">
                  {benefitsData.industry.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <h4 className="text-xs font-bold text-[#1E2538] group-hover:text-white mb-2.5 transition-colors duration-300">
                  {benefitsData.industry.pointsHeading}
                </h4>

                <ul className="space-y-2 text-xs text-[#6B7280] group-hover:text-white/95 leading-relaxed flex-1 transition-colors duration-300">
                  {benefitsData.industry.points.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-bold text-[#10C48B] group-hover:text-white transition-colors duration-300">
                        &bull;
                      </span>
                      <span>
                        <strong className="font-semibold text-[#1E2538] group-hover:text-white transition-colors duration-300">
                          {item.label}
                        </strong>{" "}
                        &ndash; {item.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-gray-100 group-hover:border-white/20 text-center transition-colors duration-300">
                  <h4 className="text-xs font-bold text-[#1E2538] group-hover:text-white transition-colors duration-300">
                    {benefitsData.industry.closingTitle}
                  </h4>
                  <p className="mt-1 text-[11px] italic text-[#6B7280] group-hover:text-white/90 leading-relaxed transition-colors duration-300">
                    {benefitsData.industry.closingTagline}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. INSTRUCTOR4YOU MOBILE APPLICATION SECTION */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E2538] leading-snug">
                {mobileAppData.heading}
              </h2>
              {mobileAppData.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="mt-5 text-xs sm:text-sm text-[#6B7280] leading-relaxed max-w-lg"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="hidden lg:flex justify-center">
              <div className="w-72 h-52 rounded-2xl bg-[#F4F6FA] flex flex-col items-center justify-center text-[#2D7CF6] p-6 text-center">
                <Smartphone className="w-12 h-12 stroke-[1.3] mb-2" />
                <span className="text-xs font-medium text-[#1E2538]">
                  Instant Lesson Booking System
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 6. TESTIMONIALS SECTION (White Elevated Shadow Hover Effect) */}
        {/* <section className="py-16 md:py-24 bg-white text-center">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E2538]">
              Testimonials
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#6B7280]">
              Check What People Say About Us
            </p>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonialsData.map((t, index) => (
                <div
                  key={index}
                  className="rounded-2xl px-6 py-10 transition-all duration-300 hover:bg-white hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)]"
                >
                  <div className="w-20 h-20 mx-auto rounded-full bg-[#F4F6FA] mb-4 flex items-center justify-center text-base font-bold text-[#1E2538] shadow-sm">
                    {t.name.charAt(0)}
                  </div>
                  <h4 className="text-sm font-bold text-[#1E2538]">{t.name}</h4>
                  <p className="text-[11px] text-[#9CA3AF] mt-0.5">{t.role}</p>

                  <p className="mt-5 text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                    {t.quote}
                  </p>

                  <div className="flex justify-center gap-1 mt-5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-[#2D7CF6] text-[#2D7CF6]"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section> */}
      </main>

      {/* 7. UNIFIED BLUE FOOTER & DOWNLOAD SECTION */}
      <footer
        id="download"
        className="relative overflow-hidden bg-gradient-to-b from-[#2E7CF6] to-[#2671EA] text-white pt-16 pb-10 text-center"
      >
        <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/5" />
        <div className="pointer-events-none absolute -bottom-32 -right-24 w-[480px] h-[480px] rounded-full bg-white/5" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            download here
          </h2>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={siteConfig.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#14C38E] hover:bg-[#10AF7E] text-white px-7 py-3 rounded-full text-xs font-semibold inline-flex items-center gap-2.5 shadow-sm transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.05.62-2.71 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.07-.52 2.71-1.3z" />
              </svg>
              App Store
            </a>

            <a
              href={siteConfig.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/40 bg-white/10 hover:bg-white/20 text-white px-7 py-3 rounded-full text-xs font-semibold inline-flex items-center gap-2.5 transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M3 20.5v-17c0-.83.67-1.5 1.5-1.5.29 0 .58.09.83.25l14.5 8.5c.72.42.96 1.34.54 2.06-.13.22-.32.41-.54.54l-14.5 8.5c-.72.42-1.64.18-2.06-.54-.17-.25-.27-.54-.27-.81z" />
              </svg>
              Google Play
            </a>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-7 text-xs text-white/90">
            {siteConfig.socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-white transition-colors"
              >
                {s.name}
              </a>
            ))}
          </div>

          <div className="mt-14 pt-6 border-t border-white/15 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-white/85">
            <span>&copy; 2026 {siteConfig.brandName}. All rights reserved.</span>
            <span className="hidden sm:inline text-white/30">|</span>
            <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
              {siteConfig.email}
            </a>
            <Link href="/delete-account" className="hover:text-white">
  Delete Account
</Link>
          </div>
        </div>

        <a
          href="#top"
          aria-label="Scroll to top"
          className="fixed right-5 bottom-5 z-40 w-8 h-8 rounded-full bg-white text-[#2D7CF6] shadow-md flex items-center justify-center hover:scale-105 transition-transform"
        >
          <ArrowUp className="w-4 h-4" />
        </a>
      </footer>
    </div>
  );
}