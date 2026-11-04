import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectorCard } from "@/components/cards/SectorCard";
import { CTASection } from "@/components/sections/CTASection";
import { SECTORS_DATA } from "@/data/sectors";
import { COMPANY_INFO } from "@/data/company";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Facility Management Sectors Dubai | Blue Sphere FZCO",
  description:
    "Specialized facility management across commercial towers, logistics warehouses, healthcare clinics, leisure clubs, and public parks in Dubai.",
  alternates: {
    canonical: "https://bluespherefzco.com/sectors/",
  },
  openGraph: {
    title: "Facility Management Sectors Dubai | Blue Sphere FZCO",
    description:
      "Specialized facility management across commercial towers, logistics warehouses, healthcare clinics, leisure clubs, and public parks in Dubai.",
    url: COMPANY_INFO.contact.websiteUrl + "/sectors/",
    type: "website",
    images: [
      {
        url: "/images/dubai-facility-management-sectors-infrastructure.webp",
        width: 1200,
        height: 630,
        alt: "Facility Management Sectors Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Facility Management Sectors Dubai | Blue Sphere FZCO",
    description:
      "Specialized facility management across commercial towers, logistics warehouses, healthcare clinics, leisure clubs, and public parks in Dubai.",
    images: [
      "/images/dubai-facility-management-sectors-infrastructure.webp",
    ],
  },
};

export default function SectorsPage() {
  return (
    <div className="flex flex-col w-full bg-[#f7f7f7] text-slate-900">
      <BreadcrumbSchema items={[{ name: "Sectors", url: "/sectors/" }]} />
      {/* Page Hero */}
      <PageHero
        eyebrow="TARGET SECTORS"
        title="Facility Management Across Diverse Environments"
        subtitle="Every environment has different operational priorities. Blue Sphere's approach begins by understanding the people, activities, risks, operational requirements, and objectives associated with each facility."
        breadcrumbs={[{ label: "Sectors" }]}
      />

      {/* Sectors Grid Section */}
      <section className="py-16 sm:py-24 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="SPECIALIZED SECTORS"
            heading="Sector-specific facility management across the UAE"
            description="Explore our specialized management services tailored to the distinct regulatory, occupancy, and structural demands of each property environment."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SECTORS_DATA.map((sector) => (
              <SectorCard key={sector.id} sector={sector} />
            ))}
          </div>
        </div>
      </section>

      {/* Sectors Methodology Bridge */}
      <section className="py-16 sm:py-20 bg-[#f7f7f7] border-b border-black/[0.06]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              OPERATIONAL DELIVERY
            </span>
            <h2 className="text-2xl font-bold text-slate-950">
              Explore our structured 6-stage management methodology
            </h2>
            <p className="text-sm text-slate-600 font-normal">
              Learn how our transition, audit, and continuous governance framework adapts to your sector.
            </p>
          </div>

          <Link
            href="/our-approach"
            className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white bg-black hover:bg-slate-800 rounded-full shadow-md transition-all shrink-0"
          >
            <span>Our Approach</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Bottom CTA */}
      <CTASection />
    </div>
  );
}
