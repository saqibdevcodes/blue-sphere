import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowUpRight, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { FOOTER_LINKS } from "@/data/navigation";
import { COMPANY_INFO } from "@/data/company";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-black/[0.08] text-slate-600">
      {/* Upper Main Footer Grid */}
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Identity (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <Logo variant="dark" />
            <p className="text-sm leading-relaxed text-slate-600 max-w-sm font-normal">
              Professional facility management, strategic advisory, and operational governance for commercial, industrial, healthcare, leisure, and public facilities across Dubai and the UAE.
            </p>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 bg-black/[0.04] border border-black/[0.06]">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>Licensed Free Zone Company (FZCO)</span>
            </div>
          </div>

          {/* Column 2: Navigation Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Company
            </div>
            <ul className="space-y-2.5 text-sm font-medium">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-600 hover:text-black transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Services
            </div>
            <ul className="space-y-2.5 text-sm font-medium">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-600 hover:text-black transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Office (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Headquarters
            </div>
            <div className="space-y-3 text-sm text-slate-600 font-normal">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address.fullFormatted}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-600 shrink-0" />
                <a
                  href={"tel:" + COMPANY_INFO.contact.telephoneRaw}
                  aria-label={"Call Blue Sphere Facilities Management at " + COMPANY_INFO.contact.telephone}
                  className="font-semibold text-slate-900 hover:text-blue-600"
                >
                  {COMPANY_INFO.contact.telephone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                <a href={"mailto:" + COMPANY_INFO.contact.email} className="text-slate-700 hover:text-blue-600">
                  {COMPANY_INFO.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Copyright Strip */}
      <div className="border-t border-black/[0.08] py-6 bg-slate-50">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-normal">
          <div>
            &copy; {currentYear} {COMPANY_INFO.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-black transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-black transition-colors">
              Terms &amp; Conditions
            </Link>
            <a
              href="https://maps.google.com/?q=Dubai+Silicon+Oasis"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black transition-colors inline-flex items-center gap-1"
            >
              <span>Dubai, UAE</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
