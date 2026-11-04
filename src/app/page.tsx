"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  X,
  ChevronDown,
  ShieldCheck
} from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { SectorCard } from "@/components/cards/SectorCard";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { CTASection } from "@/components/sections/CTASection";
import { SERVICES_DATA } from "@/data/services";
import { SECTORS_DATA } from "@/data/sectors";
import { HOME_FAQS } from "@/data/faqs";

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const faqs = HOME_FAQS;

  return (
    <div className="flex flex-col w-full bg-[#f7f7f7] text-slate-900">
      {/* 1. HERO SECTION */}
      <section className="pt-8 sm:pt-12 pb-16 sm:pb-24">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
            {/* Pill Eyebrow */}
            <div className="inline-flex">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest text-slate-800 bg-black/[0.04] border border-black/[0.06]">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Dubai Silicon Oasis • Licensed FZCO</span>
              </span>
            </div>

            {/* Exactly ONE H1 per page: Keyword aligned with body content */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-950 leading-[1.06]">
              Integrated Facility Management,{" "}
              <span className="text-blue-600">Advisory &amp; Operational Support</span>{" "}
              in Dubai
            </h1>

            {/* Visual Brand Tagline */}
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-slate-500">
              Professional Facilities. Smarter Operations. Lasting Value.
            </p>

            {/* Description incorporating target keywords */}
            <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-normal">
              Blue Sphere delivers next-generation integrated facility management (IFM), strategic FM advisory, and 24/7 operational support across Dubai and the UAE. We unify Hard &amp; Soft FM maintenance under single-point SLA accountability to protect institutional real estate investments.
            </p>

            {/* Dual Pill CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-black hover:bg-slate-800 rounded-full shadow-lg shadow-black/10 transition-all duration-200 active:scale-95"
              >
                <span>Request a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-900 bg-white hover:bg-slate-100 border border-black/[0.08] rounded-full shadow-sm transition-colors"
              >
                <span>Explore Services</span>
              </Link>
            </div>

            {/* Stat Badges Strip */}
            <div className="pt-6 inline-flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-slate-600 font-medium bg-white/80 backdrop-blur-md px-6 py-2.5 rounded-full border border-black/[0.05] shadow-sm">
              <span className="flex items-center gap-1.5 font-bold text-slate-900">
                <span className="text-blue-600">50+</span> Managed Environments
              </span>
              <span className="text-slate-300 hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5 font-bold text-slate-900">
                <span className="text-blue-600">98%</span> Client Retention
              </span>
              <span className="text-slate-300 hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5 font-bold text-slate-900">
                <span className="text-blue-600">12+</span> Years Leadership
              </span>
            </div>
          </div>

          {/* Hero Visual Showcase Card */}
          <div className="mt-12 sm:mt-16 relative rounded-3xl overflow-hidden shadow-2xl border border-black/[0.08] aspect-[16/9] sm:aspect-[21/9]">
            <Image
              src="/images/dubai-commercial-facility-management-hero.jpg"
              alt="Blue Sphere Facilities Management - Integrated Commercial Facility Operations Dubai UAE"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Floating Glass Chips inside Showcase */}
            <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
              <div className="bg-white/95 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-black/5 shadow-xl max-w-sm">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-blue-600 mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Licensed Dubai FZCO</span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-900">
                  Full-scope operational accountability and facility advisory across Dubai Silicon Oasis &amp; UAE properties.
                </p>
              </div>

              <div className="bg-black/85 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-white/10 text-white shadow-xl flex items-center gap-4">
                <div className="text-2xl sm:text-3xl font-extrabold text-blue-400">
                  24/7
                </div>
                <div className="text-xs leading-snug">
                  <div className="font-bold">Continuous Operational Support</div>
                  <div className="text-slate-400">Emergency &amp; Planned Response in Dubai</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES SECTION (H2 #1) */}
      <section className="py-16 sm:py-24 border-t border-black/[0.06] bg-white">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="SERVICE DISCIPLINES"
            heading="Integrated facility management &amp; strategic operational advisory in Dubai"
            description="Our integrated facility management solutions provide single-source accountability across Hard FM MEP engineering, soft services, asset preservation, and Dubai regulatory compliance."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                featured={index === 0}
              />
            ))}
          </div>

          {/* Consultation Strip */}
          <div className="mt-12 p-8 sm:p-10 rounded-3xl bg-slate-50 border border-black/[0.06] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 max-w-xl text-center md:text-left">
              <div className="text-lg font-bold text-slate-950">
                Need customized facility management services built specifically for your property?
              </div>
              <p className="text-sm text-slate-600 font-normal">
                Our FM advisory directors evaluate facility requirements, vendor contracts, and Dubai municipal compliance to design custom operational frameworks.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white bg-black hover:bg-slate-800 rounded-full shadow-md transition-all shrink-0"
            >
              <span>Schedule Operational Review</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. METHODOLOGY SECTION (H2 #2) */}
      <section className="py-16 sm:py-24 border-t border-black/[0.06] bg-[#f7f7f7]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="METHODOLOGY"
            heading="Our 6-stage operational delivery framework in Dubai"
            description="From initial audit to active operational governance, our phased methodology ensures seamless transition, CAFM implementation, and measurable OPEX cost reduction."
          />

          <div className="mt-12">
            <ProcessTimeline />
          </div>
        </div>
      </section>

      {/* 4. VALUE PROPOSITION SECTION (H2 #3) */}
      <section className="py-16 sm:py-24 border-t border-black/[0.06] bg-white">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="WHY BLUE SPHERE"
            heading="Proven facility management excellence and operational governance"
            description="We bridge high-level facility advisory with disciplined on-site maintenance to keep modern UAE properties efficient, safe, and fully compliant."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="p-8 rounded-3xl bg-[#f7f7f7] border border-black/[0.06] space-y-4 hover:border-black/20 transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-white border border-black/[0.06] flex items-center justify-center font-bold text-blue-600 shadow-xs">
                FZCO
              </div>
              <div className="text-xl font-bold text-slate-950">
                Proven UAE Expertise &amp; Licensing
              </div>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                Licensed Free Zone Company based in Dubai Digital Park, Dubai Silicon Oasis, operating under strict Dubai Civil Defense and municipal standards.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-8 rounded-3xl bg-slate-950 text-white space-y-4 shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center font-bold text-blue-400">
                KPI
              </div>
              <div className="text-xl font-bold text-white">
                Measurable SLA Impact
              </div>
              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                Rigorous vendor auditing and automated CAFM tracking that reduce incident response times and lower property operational expenditures by 15–25%.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-8 rounded-3xl bg-[#f7f7f7] border border-black/[0.06] space-y-4 hover:border-black/20 transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-white border border-black/[0.06] flex items-center justify-center font-bold text-slate-900 shadow-xs">
                100%
              </div>
              <div className="text-xl font-bold text-slate-950">
                Single Point of Accountability
              </div>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                One dedicated management team managing all MEP engineering, janitorial, security, and statutory life-safety maintenance contracts.
              </p>
            </div>

            {/* Card 4 */}
            <div className="p-8 rounded-3xl bg-[#f7f7f7] border border-black/[0.06] space-y-4 hover:border-black/20 transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-white border border-black/[0.06] flex items-center justify-center font-bold text-emerald-600 shadow-xs">
                ESG
              </div>
              <div className="text-xl font-bold text-slate-950">
                Asset Preservation &amp; Sustainability
              </div>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                Comprehensive DEWA energy audits, HVAC retro-commissioning, and RERA reserve fund studies protecting long-term capital valuation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. COMPARISON SECTION (H2 #4) */}
      <section className="py-16 sm:py-24 border-t border-black/[0.06] bg-[#f7f7f7]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="COMPARATIVE ADVANTAGE"
            heading="How our integrated facility management model differs"
            description="Compare our unified facility advisory and operational support model against conventional reactive vendor arrangements in Dubai."
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* The Blue Sphere Way */}
            <div className="p-8 sm:p-12 rounded-3xl bg-white border-2 border-blue-600/30 shadow-xl space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-blue-600">The Modern Model</div>
                  <div className="text-2xl sm:text-3xl font-bold text-slate-950 mt-1">Blue Sphere Approach</div>
                </div>
                <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                  Unified Oversight
                </span>
              </div>

              <ul className="space-y-4">
                {[
                  "Single-point SLA & KPI accountability across all Hard & Soft FM maintenance vendors",
                  "Structured standard operating procedures (SOP) tailored to property environment",
                  "Transparent digital CAFM ticketing with real-time operational reporting",
                  "Preventive maintenance (PPM) optimization lowering asset lifecycle breakdown costs",
                  "Guaranteed audit readiness for Dubai Municipality and Dubai Civil Defense codes",
                  "Proactive advisory and multi-year reserve fund planning for asset appreciation",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3.5">
                    <div className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span className="text-sm sm:text-base text-slate-800 leading-snug font-medium">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* The Traditional Way */}
            <div className="p-8 sm:p-12 rounded-3xl bg-white border border-black/[0.08] shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400">The Alternative</div>
                  <div className="text-2xl sm:text-3xl font-bold text-slate-700 mt-1">Traditional FM Vendors</div>
                </div>
                <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-slate-200 text-slate-600">
                  Outdated Model
                </span>
              </div>

              <ul className="space-y-4">
                {[
                  "Fragmented subcontractor handoffs with zero centralized responsibility",
                  "Reactive firefighting only after costly equipment breaks down",
                  "Opaque paper-based reporting with delayed incident notices",
                  "Generic one-size-fits-all contracts that ignore specific property nuances",
                  "Disorganized compliance records risking municipality penalties",
                  "Short-term fixes that degrade overall facility lifespan",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3.5 opacity-75">
                    <div className="w-5 h-5 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span className="text-sm sm:text-base text-slate-600 leading-snug">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SECTORS SECTION (H2 #5) */}
      <section className="py-16 sm:py-24 border-t border-black/[0.06] bg-white">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="SECTORS"
            heading="Facility management across diverse property environments in Dubai"
            description="Explore our specialized facility management services tailored to the operational demands of commercial towers, industrial logistics, healthcare clinics, leisure clubs, and public parks."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SECTORS_DATA.map((sector) => (
              <SectorCard key={sector.id} sector={sector} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION (H2 #6) */}
      <section className="py-16 sm:py-24 border-t border-black/[0.06] bg-[#f7f7f7]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Header Column */}
            <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-32">
              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-700 bg-black/[0.04] border border-black/[0.06] px-3.5 py-1.5 rounded-full">
                FAQS
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight leading-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-slate-600 text-base leading-relaxed font-normal">
                Everything you need to know about our integrated facility management models, Dubai regulatory licensing, and operational workflows.
              </p>

              <div className="pt-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-950 hover:text-blue-600 transition-colors"
                >
                  <span>Have more specific questions? Contact Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Accordion Column - All Answers Preserved in SSR HTML */}
            <div className="lg:col-span-7 space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;

                return (
                  <div
                    key={index}
                    className="p-6 sm:p-7 rounded-3xl bg-white border border-black/[0.06] transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full flex items-center justify-between text-left gap-4"
                      aria-expanded={isOpen}
                    >
                      <span className="text-base sm:text-lg font-bold text-slate-950">
                        {faq.q}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                        <ChevronDown
                          className={`w-4 h-4 text-slate-600 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </div>
                    </button>

                    <div
                      className={`pt-4 mt-4 border-t border-slate-100 text-sm sm:text-base text-slate-600 leading-relaxed font-normal transition-all duration-300 ${
                        isOpen ? "block opacity-100" : "hidden lg:block lg:sr-only"
                      }`}
                    >
                      {faq.a}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. BOTTOM CTA SECTION (H2 #7) */}
      <CTASection />
    </div>
  );
}
