import React from "react";
import { Metadata } from "next";
import { PageHero } from "@/components/common/PageHero";
import { COMPANY_INFO } from "@/data/company";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Terms & Conditions of Service | Blue Sphere Dubai",
  description:
    "Commercial terms and website usage conditions for Blue Sphere Facilities Management FZCO, registered in Dubai Silicon Oasis, Dubai, UAE.",
  alternates: {
    canonical: "https://bluespherefzco.com/terms-and-conditions/",
  },
  openGraph: {
    title: "Terms & Conditions of Service | Blue Sphere Dubai",
    description:
      "Commercial terms and website usage conditions for Blue Sphere Facilities Management FZCO, registered in Dubai Silicon Oasis, Dubai, UAE.",
    url: COMPANY_INFO.contact.websiteUrl + "/terms-and-conditions/",
    type: "website",
  },
};

export default function TermsAndConditionsPage() {
  return (
    <div className="flex flex-col w-full bg-[#f7f7f7] text-slate-900">
      <BreadcrumbSchema items={[{ name: "Terms & Conditions", url: "/terms-and-conditions/" }]} />
      <PageHero
        eyebrow="COMMERCIAL TERMS"
        title="Terms &amp; Conditions"
        subtitle="General terms of digital website use and service representation for Blue Sphere Facilities Management – FZCO."
        breadcrumbs={[{ label: "Terms & Conditions" }]}
      />

      <section className="py-16 sm:py-24 bg-white border-b border-black/[0.06]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-slate-700 leading-relaxed font-normal">
          <div className="p-6 rounded-2xl bg-[#f7f7f7] border border-black/[0.06] text-xs text-slate-500">
            Last Updated: November 2026 • Jurisdiction: Dubai, United Arab Emirates
          </div>

          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing and using this website ({COMPANY_INFO.contact.websiteUrl}), you agree to be bound by these Terms and Conditions and all applicable UAE federal laws and regulations. If you do not agree with any part of these terms, you should discontinue use of the site immediately.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
              2. Intellectual Property Rights
            </h2>
            <p>
              All materials, trademarks, brand emblems, editorial content, and design frameworks presented on this site are the intellectual property of {COMPANY_INFO.name} or licensed partners. Unauthorized reproduction, modification, distribution, or commercial exploitation is strictly prohibited without written consent.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
              3. Service Scoping and Informational Representation
            </h2>
            <p>
              Information published on this website regarding facility management, advisory consultancy, regulatory compliance, and operational governance is provided for informational and preliminary scoping purposes. Specific operational terms, service level agreements (SLAs), and financial considerations are governed exclusively by formal bilateral service agreements executed directly between Blue Sphere and its clients.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
              4. Governing Law and Dispute Jurisdiction
            </h2>
            <p>
              These terms shall be governed by and construed in accordance with the laws of the Emirate of Dubai and the federal laws of the United Arab Emirates. Any dispute arising in connection with the use of this website shall be subject to the exclusive jurisdiction of the competent courts of Dubai.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
              5. Corporate Contact
            </h2>
            <p>
              For commercial contracting inquiries or legal communications:
            </p>
            <div className="p-6 rounded-2xl bg-[#f7f7f7] border border-black/[0.06] text-sm space-y-1">
              <div className="font-bold text-slate-900">{COMPANY_INFO.name}</div>
              <div>{COMPANY_INFO.address.fullFormatted}</div>
              <div>Email: {COMPANY_INFO.contact.email}</div>
              <div>Telephone: {COMPANY_INFO.contact.telephone}</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
