import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import {
  ShieldCheck,
  Briefcase,
  Mail,
  ArrowRight
} from "lucide-react";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { COMPANY_INFO } from "@/data/company";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Facility Management Careers Dubai | Blue Sphere FZCO",
  description:
    "Explore career opportunities with Blue Sphere Facilities Management FZCO in Dubai. Join our operations, FM advisory, and engineering teams.",
  alternates: {
    canonical: "https://bluespherefzco.com/careers/",
  },
  openGraph: {
    title: "Facility Management Careers Dubai | Blue Sphere FZCO",
    description:
      "Explore career opportunities with Blue Sphere Facilities Management FZCO in Dubai. Join our operations, FM advisory, and engineering teams.",
    url: COMPANY_INFO.contact.websiteUrl + "/careers/",
    type: "website",
    images: [
      {
        url: "/images/dubai-facility-management-careers-team.webp",
        width: 1200,
        height: 630,
        alt: "Careers at Blue Sphere Facilities Management Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Facility Management Careers Dubai | Blue Sphere FZCO",
    description:
      "Explore career opportunities with Blue Sphere Facilities Management FZCO in Dubai. Join our operations, FM advisory, and engineering teams.",
    images: [
      "/images/dubai-facility-management-careers-team.webp",
    ],
  },
};

export default function CareersPage() {
  return (
    <div className="flex flex-col w-full bg-[#f7f7f7] text-slate-900">
      <BreadcrumbSchema items={[{ name: "Careers", url: "/careers/" }]} />
      {/* Page Hero */}
      <PageHero
        eyebrow="CAREERS AT BLUE SPHERE"
        title="Build Your Career With Blue Sphere"
        subtitle="Join dedicated facilities management, operational engineering, and strategic advisory professionals in Dubai Silicon Oasis, UAE."
        breadcrumbs={[{ label: "Careers" }]}
      />

      {/* Main Culture & Opportunities Content */}
      <section className="py-16 sm:py-24 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left 7 Columns */}
            <div className="lg:col-span-7 space-y-8">
              <SectionHeading
                label="PROFESSIONAL GROWTH"
                heading="Operational excellence starts with disciplined people"
                description="We believe delivering exceptional facility management requires a collaborative environment where technical competence, personal integrity, and accountability thrive."
              />

              <div className="space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                <p>
                  At Blue Sphere Facilities Management FZCO, our operational personnel, technical supervisors, and FM advisory directors manage complex real estate portfolios across Dubai, Abu Dhabi, and the wider UAE.
                </p>
                <p>
                  Whether supervising high-rise MEP infrastructure in Business Bay, coordinating CAFM workflow administration in Dubai Silicon Oasis, or conducting life-safety compliance audits for healthcare facilities, our team members operate with autonomy, precision, and continuous learning.
                </p>
              </div>

              {/* Pillars Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-6 rounded-2xl bg-[#f7f7f7] border border-black/[0.06] space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-950">Safety Culture</h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-normal">
                    Prioritizing health, life-safety standards, and continuous technical certifications across every site.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#f7f7f7] border border-black/[0.06] space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-950">Career Trajectory</h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-normal">
                    Clear advancement tracks from field engineering to regional facility operations and advisory roles.
                  </p>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Application Process Box */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-8 sm:p-10 rounded-3xl bg-black text-white shadow-2xl space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
                    TALENT ACQUISITION
                  </span>
                  <h3 className="text-2xl font-bold text-white">
                    Submit Your Credentials
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    We invite qualified facilities engineers, CAFM administrators, MEP specialists, and FM advisory professionals to connect with our talent team.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white/10 border border-white/10 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Direct Recruitment Contact
                  </div>
                  <div className="flex items-center gap-3 text-sm font-semibold text-white">
                    <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>careers@bluespherefzco.com</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Please provide an updated CV, portfolio of managed properties, and relevant UAE engineering/safety licenses.
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 text-xs font-semibold uppercase tracking-wider text-black bg-white hover:bg-slate-100 rounded-full shadow-lg transition-all text-center"
                >
                  <span>General Inquiries</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <CTASection />
    </div>
  );
}
