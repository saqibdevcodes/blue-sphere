import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import {
  MapPin,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Compass,
  Eye,
  Award
} from "lucide-react";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ValueCard } from "@/components/cards/ValueCard";
import { CTASection } from "@/components/sections/CTASection";
import { COMPANY_INFO } from "@/data/company";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "About Blue Sphere | FM Advisory & Governance Dubai",
  description:
    "Learn about Blue Sphere Facilities Management FZCO in Dubai Silicon Oasis. Delivering integrated FM consultancy, asset oversight and compliance.",
  alternates: {
    canonical: "https://bluespherefzco.com/about/",
  },
  openGraph: {
    title: "About Blue Sphere | FM Advisory & Governance Dubai",
    description:
      "Learn about Blue Sphere Facilities Management FZCO in Dubai Silicon Oasis. Delivering integrated FM consultancy, asset oversight and compliance.",
    url: COMPANY_INFO.contact.websiteUrl + "/about/",
    type: "website",
    images: [
      {
        url: "/images/dubai-commercial-facility-management-hero.jpg",
        width: 1200,
        height: 630,
        alt: "About Blue Sphere Facilities Management Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Blue Sphere | FM Advisory & Governance Dubai",
    description:
      "Learn about Blue Sphere Facilities Management FZCO in Dubai Silicon Oasis. Delivering integrated FM consultancy, asset oversight and compliance.",
    images: [
      "/images/dubai-commercial-facility-management-hero.jpg",
    ],
  },
};

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full bg-[#f7f7f7] text-slate-900">
      <BreadcrumbSchema items={[{ name: "About Us", url: "/about/" }]} />
      {/* Page Hero */}
      <PageHero
        eyebrow="ABOUT US"
        title="About Blue Sphere Facilities Management"
        subtitle="Professional facility management and strategic FM advisory focused on operational excellence, safety compliance, efficiency, and long-term asset value in Dubai."
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* Corporate Overview Section */}
      <section className="py-16 sm:py-24 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left 7 Columns: Story & Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <SectionHeading
                label="OUR FOUNDATION"
                heading="Operational governance engineered for premier UAE real estate assets"
              />

              <div className="space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                <p>
                  <strong className="text-slate-950 font-semibold">{COMPANY_INFO.name}</strong> is a licensed Free Zone Company (FZCO) registered within Dubai Silicon Oasis, Dubai, UAE. We specialize in facility management, strategic FM advisory, and operational support across commercial, industrial, healthcare, leisure, and public realm sectors.
                </p>
                <p>
                  As buildings and facilities across the UAE grow increasingly sophisticated, property owners and corporate operators require more than transactional maintenance vendors. They demand unified operational governance, transparent SLA auditing, and disciplined lifecycle asset management.
                </p>
                <p>
                  Our management framework bridges boardroom investment strategy with ground-level technical engineering. By implementing structured standard operating procedures (SOP), continuous vendor oversight, and proactive preventive maintenance (PPM), we ensure that client facilities operate safely, efficiently, and at peak performance.
                </p>
              </div>

              {/* Fast Facts Badge Group */}
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-black/[0.06]">
                  <div className="text-2xl font-bold text-slate-950">FZCO</div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">
                    Dubai Silicon Oasis License
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-black/[0.06]">
                  <div className="text-2xl font-bold text-blue-600">Single SLA</div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">
                    Integrated Hard &amp; Soft FM
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-black/[0.06]">
                  <div className="text-2xl font-bold text-slate-950">UAE-Wide</div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">
                    Dubai, Abu Dhabi, Sharjah
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Visual & Headquarters Verification */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-black/[0.08]">
                <Image
                  src="/images/dubai-silicon-oasis-headquarters.jpg"
                  alt="Blue Sphere Headquarters - Dubai Digital Park, Dubai Silicon Oasis, UAE"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-300" />
                    <span>Headquarters Verified</span>
                  </div>
                  <div className="text-lg font-bold">Dubai Digital Park, DSO</div>
                  <p className="text-xs text-slate-200">
                    {COMPANY_INFO.address.fullFormatted}
                  </p>
                </div>
              </div>

              {/* Official Corporate Entity Detail Card */}
              <div className="p-6 rounded-3xl bg-[#f7f7f7] border border-black/[0.06] space-y-3">
                <div className="text-xs font-bold uppercase tracking-widest text-slate-500">
                  Corporate Registration Profile
                </div>
                <div className="text-sm text-slate-700 space-y-2">
                  <div>
                    <span className="font-semibold text-slate-800">Legal Name:</span>{" "}
                    {COMPANY_INFO.name}
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800">Entity Type:</span>{" "}
                    {COMPANY_INFO.legalType}
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800">Jurisdiction:</span>{" "}
                    Dubai Silicon Oasis (DSO), Dubai, UAE
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800">Telephone:</span>{" "}
                    <a
                      href={"tel:" + COMPANY_INFO.contact.telephoneRaw}
                      aria-label={"Call Blue Sphere Facilities Management at " + COMPANY_INFO.contact.telephone}
                      className="text-blue-600 hover:underline"
                    >
                      {COMPANY_INFO.contact.telephone}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 sm:py-24 bg-[#f7f7f7] border-b border-black/[0.06]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="p-8 sm:p-12 rounded-3xl bg-white border border-black/[0.06] shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Compass className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Our Purpose
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950">
                Corporate Mission
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                {COMPANY_INFO.mission}
              </p>
            </div>

            {/* Vision */}
            <div className="p-8 sm:p-12 rounded-3xl bg-black text-white shadow-xl space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/10 text-white flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold uppercase tracking-widest text-blue-400">
                Our Future
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Corporate Vision
              </h2>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
                {COMPANY_INFO.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-16 sm:py-24 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="GUIDING PRINCIPLES"
            heading="The core values behind our operational standards"
            description="Our values shape our operational discipline, contractor governance, client communication, and long-term asset management partnerships across the UAE."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPANY_INFO.coreValues.map((value, idx) => (
              <ValueCard
                key={value.id}
                id={value.id}
                title={value.title}
                description={value.description}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Methodology Overview Strip */}
      <section className="py-16 sm:py-20 bg-slate-900 text-white">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl text-center lg:text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
                Structured Lifecycle Methodology
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Explore our 6-stage operational delivery framework
              </h2>
              <p className="text-sm text-slate-300 font-normal">
                From discovery and condition audit to active governance and continuous performance reviews across Dubai properties.
              </p>
            </div>

            <Link
              href="/our-approach"
              className="inline-flex items-center gap-2 px-8 py-4 text-xs font-semibold uppercase tracking-wider text-black bg-white hover:bg-slate-100 rounded-full shadow-lg transition-all duration-200 shrink-0"
            >
              <span>View Methodology</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <CTASection />
    </div>
  );
}
