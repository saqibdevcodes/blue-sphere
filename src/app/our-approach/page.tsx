import React from "react";
import { Metadata } from "next";
import {
  Compass,
  SearchCheck,
  FileText,
  Layers,
  Eye,
  RefreshCw,
  CheckCircle2
} from "lucide-react";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { COMPANY_INFO } from "@/data/company";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Our 6-Stage FM Methodology | Blue Sphere Dubai",
  description:
    "Discover Blue Sphere's structured 6-stage facility management methodology: from audit and discovery to CAFM governance and OPEX cost reduction.",
  alternates: {
    canonical: "https://bluespherefzco.com/our-approach/",
  },
  openGraph: {
    title: "Our 6-Stage FM Methodology | Blue Sphere Dubai",
    description:
      "Discover Blue Sphere's structured 6-stage facility management methodology: from audit and discovery to CAFM governance and OPEX cost reduction.",
    url: COMPANY_INFO.contact.websiteUrl + "/our-approach/",
    type: "website",
    images: [
      {
        url: "/images/dubai-facility-management-operations-methodology.webp",
        width: 1200,
        height: 630,
        alt: "Blue Sphere Facility Management Methodology Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our 6-Stage FM Methodology | Blue Sphere Dubai",
    description:
      "Discover Blue Sphere's structured 6-stage facility management methodology: from audit and discovery to CAFM governance and OPEX cost reduction.",
    images: [
      "/images/dubai-facility-management-operations-methodology.webp",
    ],
  },
};

const STEP_ICONS: Record<string, React.ElementType> = {
  "01": Compass,
  "02": SearchCheck,
  "03": FileText,
  "04": Layers,
  "05": Eye,
  "06": RefreshCw,
};

export default function OurApproachPage() {
  return (
    <div className="flex flex-col w-full bg-[#f7f7f7] text-slate-900">
      <BreadcrumbSchema items={[{ name: "Our Approach", url: "/our-approach/" }]} />
      {/* Page Hero */}
      <PageHero
        eyebrow="OUR METHODOLOGY"
        title="Structured Management. Continuous Improvement."
        subtitle="Our systematic 6-stage methodology bridges strategic facility advisory with disciplined day-to-day operational execution."
        breadcrumbs={[{ label: "Our Approach" }]}
      />

      {/* Methodology Introduction */}
      <section className="py-16 sm:py-24 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <SectionHeading
              label="OPERATIONAL DISCIPLINE"
              heading="A phased framework designed to eliminate operational friction"
              description="Facility management is not a series of disconnected maintenance tasks. It is a unified management system requiring clear initial scoping, forensic physical inspection, structured service design, seamless transition, and relentless day-to-day governance."
            />

            <div className="space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal pt-2">
              <p>
                Our 6-stage process ensures that every property entrusted to Blue Sphere benefits from complete operational clarity, single-point accountability, and proactive asset protection across the UAE.
              </p>
            </div>
          </div>

          {/* 6 Steps Grid (Detailed Cards) */}
          <div className="mt-16 space-y-8">
            {COMPANY_INFO.methodologySteps.map((step, idx) => {
              const IconComponent = STEP_ICONS[step.step] || Compass;

              return (
                <div
                  key={step.step}
                  className="p-8 sm:p-12 rounded-3xl bg-[#f7f7f7] border border-black/[0.06] hover:border-black/20 transition-all duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Step Number & Icon (3 cols) */}
                    <div className="lg:col-span-3 space-y-4">
                      <div className="flex items-center gap-4">
                        <span className="text-4xl sm:text-5xl font-black text-blue-600">
                          {step.step}
                        </span>
                        <div className="w-12 h-12 rounded-2xl bg-white border border-black/[0.06] flex items-center justify-center text-slate-900 shadow-sm">
                          <IconComponent className="w-6 h-6" />
                        </div>
                      </div>
                      <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-slate-500 bg-white px-3 py-1 rounded-full border border-black/[0.06]">
                        Stage {idx + 1} of 6
                      </span>
                    </div>

                    {/* Step Content & Detail (5 cols) */}
                    <div className="lg:col-span-5 space-y-3">
                      <h2 className="text-2xl sm:text-3xl font-bold text-slate-950">
                        {step.title}
                      </h2>
                      <p className="text-sm sm:text-base font-semibold text-blue-700">
                        {step.shortDesc}
                      </p>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal pt-1">
                        {step.detailDesc}
                      </p>
                    </div>

                    {/* Key Deliverables (4 cols) */}
                    <div className="lg:col-span-4 p-6 rounded-2xl bg-white border border-black/[0.06] shadow-sm space-y-3">
                      <div className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-2">
                        Key Deliverables
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                        {step.keyDeliverables.map((deliverable, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{deliverable}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <CTASection />
    </div>
  );
}
