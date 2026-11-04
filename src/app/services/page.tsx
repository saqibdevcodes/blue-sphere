import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { CTASection } from "@/components/sections/CTASection";
import { SERVICES_DATA } from "@/data/services";
import { COMPANY_INFO } from "@/data/company";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Facility Management Services Dubai | Blue Sphere FM",
  description:
    "Explore comprehensive facility management solutions in Dubai: integrated IFM, strategic advisory, operational oversight, and safety compliance.",
  alternates: {
    canonical: "https://bluespherefzco.com/services/",
  },
  openGraph: {
    title: "Facility Management Services Dubai | Blue Sphere FM",
    description:
      "Explore comprehensive facility management solutions in Dubai: integrated IFM, strategic advisory, operational oversight, and safety compliance.",
    url: COMPANY_INFO.contact.websiteUrl + "/services/",
    type: "website",
    images: [
      {
        url: "/images/dubai-fm-advisory-consultancy-boardroom.webp",
        width: 1200,
        height: 630,
        alt: "Blue Sphere Facility Management Services Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Facility Management Services Dubai | Blue Sphere FM",
    description:
      "Explore comprehensive facility management solutions in Dubai: integrated IFM, strategic advisory, operational oversight, and safety compliance.",
    images: [
      "/images/dubai-fm-advisory-consultancy-boardroom.webp",
    ],
  },
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col w-full bg-[#f7f7f7] text-slate-900">
      <BreadcrumbSchema items={[{ name: "Services", url: "/services/" }]} />
      {/* Page Hero */}
      <PageHero
        eyebrow="OUR SERVICES"
        title="Facility Management & Advisory Services"
        subtitle="Supporting efficient, safe, compliant, and high-performing facilities through coordinated management and operational support in Dubai."
        breadcrumbs={[{ label: "Services" }]}
      />

      {/* Services Grid Section */}
      <section className="py-16 sm:py-24 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="SERVICE DISCIPLINES"
            heading="Specialized management solutions built for modern property operations"
            description="From single-point integrated facility management to strategic operational advisory, each service discipline is engineered to ensure regulatory compliance, reduce operating expenses, and enhance asset performance."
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
        </div>
      </section>

      {/* Cross-Discipline Value Proposition Strip */}
      <section className="py-16 sm:py-20 bg-[#f7f7f7] border-b border-black/[0.06]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
              INTEGRATED VALUE ARCHITECTURE
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight max-w-2xl">
              How our service disciplines interconnect to protect property investments
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed font-normal">
              Whether deploying unified IFM oversight or independent FM advisory, our multidisciplinary methodology ensures technical engineering, contractor governance, and financial stewardship operate in complete synergy across Dubai properties.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10">
              <div className="space-y-1">
                <div className="text-lg font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>SLA Accountability</span>
                </div>
                <p className="text-xs text-slate-400">
                  Consolidated multi-vendor management eliminating performance gaps and dispute cycles.
                </p>
              </div>

              <div className="space-y-1">
                <div className="text-lg font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Statutory Compliance</span>
                </div>
                <p className="text-xs text-slate-400">
                  Guaranteed audit readiness for Dubai Municipality and Dubai Civil Defense codes.
                </p>
              </div>

              <div className="space-y-1">
                <div className="text-lg font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>OPEX Efficiency</span>
                </div>
                <p className="text-xs text-slate-400">
                  Preventive maintenance regimes and BMS tuning lowering lifecycle energy and repair costs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Sectors Quick Link */}
      <section className="py-16 sm:py-20 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              SECTOR ADAPTATION
            </span>
            <h2 className="text-2xl font-bold text-slate-950">
              Tailored across commercial, industrial, healthcare &amp; public spaces
            </h2>
            <p className="text-sm text-slate-600 font-normal">
              Explore how we tailor these management disciplines to the operational realities of each environment.
            </p>
          </div>

          <Link
            href="/sectors"
            className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white bg-black hover:bg-slate-800 rounded-full shadow-md transition-all shrink-0"
          >
            <span>Explore Target Sectors</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Bottom CTA */}
      <CTASection />
    </div>
  );
}
