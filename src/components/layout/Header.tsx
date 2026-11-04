"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Building2,
  Briefcase,
  Layers,
  ShieldAlert,
  Gauge,
  Leaf,
  Users,
  Compass,
  Phone
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { MAIN_NAV_ITEMS } from "@/data/navigation";

const ICON_MAP: Record<string, React.ElementType> = {
  Building2,
  Briefcase,
  Layers,
  ShieldAlert,
  Gauge,
  Leaf,
  Users,
  Compass,
  Phone,
};

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Reset dropdown and mobile menu on route change without cascading renders
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveDropdown(null);
      setMobileMenuOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  const handleMouseEnter = (label: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-black/[0.08] shadow-xs py-3"
          : "bg-white border-b border-black/[0.04] py-4"
      }`}
    >
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Official Brand Logo */}
          <Logo variant="dark" />

          {/* Desktop Navigation (Agencee Pill Island Style) */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-1 bg-black/[0.03] border border-black/[0.06] rounded-full p-1.5 shadow-2xs"
          >
            {MAIN_NAV_ITEMS.map((item) => {
              const hasChildren = item.children && item.children.length > 0;
              const isDropdownOpen = activeDropdown === item.label;
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => hasChildren && handleMouseEnter(item.label)}
                  onMouseLeave={() => hasChildren && handleMouseLeave()}
                >
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 px-3.5 py-1.5 text-[13px] font-medium rounded-full transition-all duration-200 ${
                      isActive
                        ? "text-black bg-black/[0.06] font-semibold"
                        : "text-slate-600 hover:text-black hover:bg-black/[0.03]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasChildren && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                          isDropdownOpen ? "rotate-180 text-black" : ""
                        }`}
                      />
                    )}
                  </Link>

                  {/* Mega-Dropdown Menu with Concise Link Anchors */}
                  {hasChildren && isDropdownOpen && (
                    <div className="absolute top-full left-0 mt-3 w-80 bg-white/95 backdrop-blur-2xl rounded-3xl p-3 border border-black/[0.08] shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="space-y-1">
                        <div className="px-3 py-2 flex items-center justify-between border-b border-black/[0.06] mb-1">
                          <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                            {item.label}
                          </span>
                          <Link
                            href={item.href}
                            className="text-xs font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 group/all"
                          >
                            <span>View All</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/all:translate-x-0.5" />
                          </Link>
                        </div>

                        {item.children?.map((child) => {
                          const IconComponent = Building2;
                          const isChildActive = pathname === child.href;

                          return (
                            <div
                              key={child.href}
                              className={`group/card relative flex items-start gap-2.5 p-2.5 rounded-2xl transition-all ${
                                isChildActive
                                  ? "bg-slate-100 text-black font-semibold"
                                  : "hover:bg-slate-50 text-slate-700"
                              }`}
                            >
                              <div className="p-1.5 rounded-xl bg-slate-100 text-slate-700 group-hover/card:bg-black group-hover/card:text-white transition-colors shrink-0 mt-0.5">
                                <IconComponent className="w-3.5 h-3.5" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <Link
                                  href={child.href}
                                  className="text-xs font-semibold text-slate-900 group-hover/card:text-blue-600 transition-colors truncate block after:absolute after:inset-0"
                                >
                                  {child.label}
                                </Link>
                                {child.description && (
                                  <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                                    {child.description}
                                  </p>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Action Island: Single Primary CTA */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              aria-label="Request FM Consultation"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2 text-xs font-semibold text-white bg-black hover:bg-slate-800 rounded-full shadow-sm hover:shadow transition-all duration-200 active:scale-95"
            >
              <span>Request Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-slate-700 hover:text-black hover:bg-black/[0.05] lg:hidden transition-colors"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </header>
  );
}
