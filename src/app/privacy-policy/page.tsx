import React from "react";
import { Metadata } from "next";
import { PageHero } from "@/components/common/PageHero";
import { COMPANY_INFO } from "@/data/company";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Privacy Policy & Data Protection | Blue Sphere Dubai",
  description:
    "Privacy policy and client data protection standards for Blue Sphere Facilities Management FZCO, Dubai Digital Park, DSO, United Arab Emirates.",
  alternates: {
    canonical: "https://bluespherefzco.com/privacy-policy/",
  },
  openGraph: {
    title: "Privacy Policy & Data Protection | Blue Sphere Dubai",
    description:
      "Privacy policy and client data protection standards for Blue Sphere Facilities Management FZCO, Dubai Digital Park, DSO, United Arab Emirates.",
    url: COMPANY_INFO.contact.websiteUrl + "/privacy-policy/",
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col w-full bg-[#f7f7f7] text-slate-900">
      <BreadcrumbSchema items={[{ name: "Privacy Policy", url: "/privacy-policy/" }]} />
      <PageHero
        eyebrow="LEGAL GOVERNANCE"
        title="Privacy Policy"
        subtitle="Data governance and privacy standards for Blue Sphere Facilities Management – FZCO."
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="py-16 sm:py-24 bg-white border-b border-black/[0.06]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-slate-700 leading-relaxed font-normal">
          <div className="p-6 rounded-2xl bg-[#f7f7f7] border border-black/[0.06] text-xs text-slate-500">
            Last Updated: November 2026 • Governing Law: United Arab Emirates (UAE Federal Decree-Law No. 45 of 2021 on Personal Data Protection)
          </div>

          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
              1. Corporate Entity & Scope
            </h2>
            <p>
              This Privacy Policy applies to {COMPANY_INFO.name} (&quot;Blue Sphere&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), a Free Zone Company incorporated in the Dubai Silicon Oasis, Dubai, UAE. This policy outlines our standards regarding the collection, use, protection, and retention of business and personal data through our website ({COMPANY_INFO.contact.websiteUrl}) and during commercial facility management engagements.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
              2. Information We Collect
            </h2>
            <p>
              In our capacity as a B2B facility management provider and strategic consultancy, we collect information necessary to evaluate facility requirements, prepare proposals, and manage operations:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base">
              <li><strong>Contact Data:</strong> Name, professional title, corporate email address, telephone number, and company name.</li>
              <li><strong>Facility Specifications:</strong> Property location, square footage, building category, operational priorities, and service requirements submitted via our consultation forms.</li>
              <li><strong>Technical Logs:</strong> IP address, browser type, referring URLs, and device telemetry collected automatically to ensure website security and performance.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
              3. Purpose and Legal Basis for Processing
            </h2>
            <p>
              We process information in accordance with UAE data protection regulations for legitimate commercial purposes:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base">
              <li>Responding directly to inquiries, consultation requests, and tender invitations.</li>
              <li>Executing contract administration, operational audits, and SLA reporting.</li>
              <li>Fulfilling UAE municipal, safety, and legal reporting mandates.</li>
              <li>Maintaining digital infrastructure security and preventing unauthorized access.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
              4. Data Retention and Security Controls
            </h2>
            <p>
              We maintain technical, administrative, and physical security measures designed to safeguard business and personal data against loss, unauthorized access, alteration, or disclosure. Commercial inquiry records are retained only for as long as necessary to fulfill operational, tax, and statutory requirements under UAE law.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
              5. Third-Party Disclosures
            </h2>
            <p>
              Blue Sphere does not sell, lease, or monetize client or user information. Data may be shared only with vetted operational subcontractors, IT hosting providers, or UAE government authorities where strictly required for service delivery or compliance with statutory mandates.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
              6. Contact for Privacy Inquiries
            </h2>
            <p>
              For questions regarding this policy or our data management practices, please contact our administrative office:
            </p>
            <div className="p-6 rounded-2xl bg-[#f7f7f7] border border-black/[0.06] text-sm space-y-1">
              <div className="font-bold text-slate-900">{COMPANY_INFO.name}</div>
              <div>Attn: Data Compliance Officer</div>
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
