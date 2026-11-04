import React from "react";
import { Metadata } from "next";
import {
  MapPin,
  Phone,
  Mail,
  ShieldCheck
} from "lucide-react";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ContactForm } from "@/components/forms/ContactForm";
import { COMPANY_INFO } from "@/data/company";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Contact Blue Sphere FM Dubai | Silicon Oasis Office",
  description:
    "Contact Blue Sphere Facilities Management FZCO at Dubai Digital Park, Dubai Silicon Oasis. Phone +971 50 743 7972 or email info@bluespherefzco.com.",
  alternates: {
    canonical: "https://bluespherefzco.com/contact/",
  },
  openGraph: {
    title: "Contact Blue Sphere FM Dubai | Silicon Oasis Office",
    description:
      "Contact Blue Sphere Facilities Management FZCO at Dubai Digital Park, Dubai Silicon Oasis. Phone +971 50 743 7972 or email info@bluespherefzco.com.",
    url: COMPANY_INFO.contact.websiteUrl + "/contact/",
    type: "website",
    images: [
      {
        url: "/images/dubai-fm-advisory-consultancy-boardroom.webp",
        width: 1200,
        height: 630,
        alt: "Contact Blue Sphere Dubai Head Office",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Blue Sphere FM Dubai | Silicon Oasis Office",
    description:
      "Contact Blue Sphere Facilities Management FZCO at Dubai Digital Park, Dubai Silicon Oasis. Phone +971 50 743 7972 or email info@bluespherefzco.com.",
    images: [
      "/images/dubai-fm-advisory-consultancy-boardroom.webp",
    ],
  },
};

export default function ContactPage() {
  return (
    <div className="flex flex-col w-full bg-[#f7f7f7] text-slate-900">
      <BreadcrumbSchema items={[{ name: "Contact Us", url: "/contact/" }]} />
      {/* Page Hero */}
      <PageHero
        eyebrow="GET IN TOUCH"
        title="Contact Blue Sphere Facilities Management"
        subtitle="Connect with our technical facility management and strategic FM advisory directors at our Dubai Silicon Oasis headquarters."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      {/* Main Contact Section */}
      <section className="py-16 sm:py-24 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left 5 Columns: Headquarters & Contact Points */}
            <div className="lg:col-span-5 space-y-8">
              <SectionHeading
                label="HEADQUARTERS"
                heading="Direct coordination with our leadership team"
                description="We welcome consultations with property owners, real estate developers, facilities managers, and institutional asset operators across the UAE."
              />

              {/* Verified Contact Details Card */}
              <div className="p-8 rounded-3xl bg-[#f7f7f7] border border-black/[0.06] space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-950">
                      Physical Headquarters
                    </h3>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                      {COMPANY_INFO.address.fullFormatted}
                    </p>
                    <div className="pt-2">
                      <a
                        href={COMPANY_INFO.address.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline"
                      >
                        <span>Open in Google Maps</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-4 border-t border-slate-200">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-950">
                      Telephone
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      <a
                        href={"tel:" + COMPANY_INFO.contact.telephoneRaw}
                        aria-label={"Call Blue Sphere Facilities Management at " + COMPANY_INFO.contact.telephone}
                        className="hover:text-blue-600 transition-colors"
                      >
                        {COMPANY_INFO.contact.telephone}
                      </a>
                    </p>
                    <div className="text-xs text-slate-400 mt-0.5">
                      Sunday to Thursday: 08:00 – 18:00 GST
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-4 border-t border-slate-200">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-950">
                      Email Inquiries
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      <a
                        href={"mailto:" + COMPANY_INFO.contact.email}
                        className="hover:text-blue-600 transition-colors"
                      >
                        {COMPANY_INFO.contact.email}
                      </a>
                    </p>
                    <div className="text-xs text-slate-400 mt-0.5">
                      Client proposals &amp; general operations
                    </div>
                  </div>
                </div>
              </div>

              {/* Operational Licensing Notice */}
              <div className="p-6 rounded-3xl bg-slate-900 text-white space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verified Regulatory Entity</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Registered as a Free Zone Company (FZCO) under the Dubai Silicon Oasis Authority. All technical operational processes strictly adhere to Dubai Municipality, Dubai Civil Defense, and ISO standards.
                </p>
              </div>
            </div>

            {/* Right 7 Columns: Interactive Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="p-8 sm:p-12 rounded-3xl bg-[#f7f7f7] border border-black/[0.06] shadow-sm">
                <div className="mb-8 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
                    FACILITY CONSULTATION FORM
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-950">
                    Request an Operational Assessment
                  </h2>
                  <p className="text-sm text-slate-600 font-normal">
                    Complete the form below and an FM advisory director will review your property requirements within 24 hours.
                  </p>
                </div>

                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Headquarters Location Map */}
      <section className="h-[400px] w-full bg-slate-200 border-b border-black/[0.06] relative">
        <iframe
          src={COMPANY_INFO.address.mapsEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Blue Sphere Facilities Management Headquarters Location"
          className="grayscale hover:grayscale-0 transition-all duration-500 w-full h-full"
        />
      </section>
    </div>
  );
}
