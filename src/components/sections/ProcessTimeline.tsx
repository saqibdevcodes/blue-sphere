import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, SearchCheck, FileText, Layers, Eye, RefreshCw } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

const STEP_ICONS: Record<string, React.ElementType> = {
  "01": Compass,
  "02": SearchCheck,
  "03": FileText,
  "04": Layers,
  "05": Eye,
  "06": RefreshCw,
};

interface ProcessColorConfig {
  cardBg: string;
  iconContainer: string;
  stepNumber: string;
  titleHover: string;
  dotHover: string;
  divider: string;
}

const STEP_THEMES: Record<string, ProcessColorConfig> = {
  "01": {
    cardBg:
      "bg-gradient-to-br from-blue-50/90 via-blue-50/60 to-blue-100/30 border-blue-200/80 hover:border-blue-400/80 hover:from-blue-100/80 hover:to-blue-50/50 hover:shadow-xl hover:shadow-blue-500/10",
    iconContainer:
      "bg-white text-blue-600 border-blue-200/80 shadow-xs group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 group-hover:shadow-lg group-hover:shadow-blue-500/25",
    stepNumber: "text-blue-200/80 group-hover:text-blue-300",
    titleHover: "group-hover:text-blue-600",
    dotHover: "group-hover:bg-blue-600",
    divider: "border-blue-200/60",
  },
  "02": {
    cardBg:
      "bg-gradient-to-br from-indigo-50/90 via-indigo-50/60 to-indigo-100/30 border-indigo-200/80 hover:border-indigo-400/80 hover:from-indigo-100/80 hover:to-indigo-50/50 hover:shadow-xl hover:shadow-indigo-500/10",
    iconContainer:
      "bg-white text-indigo-600 border-indigo-200/80 shadow-xs group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 group-hover:shadow-lg group-hover:shadow-indigo-500/25",
    stepNumber: "text-indigo-200/80 group-hover:text-indigo-300",
    titleHover: "group-hover:text-indigo-600",
    dotHover: "group-hover:bg-indigo-600",
    divider: "border-indigo-200/60",
  },
  "03": {
    cardBg:
      "bg-gradient-to-br from-sky-50/90 via-sky-50/60 to-sky-100/30 border-sky-200/80 hover:border-sky-400/80 hover:from-sky-100/80 hover:to-sky-50/50 hover:shadow-xl hover:shadow-sky-500/10",
    iconContainer:
      "bg-white text-sky-600 border-sky-200/80 shadow-xs group-hover:bg-sky-600 group-hover:text-white group-hover:border-sky-600 group-hover:shadow-lg group-hover:shadow-sky-500/25",
    stepNumber: "text-sky-200/80 group-hover:text-sky-300",
    titleHover: "group-hover:text-sky-600",
    dotHover: "group-hover:bg-sky-600",
    divider: "border-sky-200/60",
  },
  "04": {
    cardBg:
      "bg-gradient-to-br from-emerald-50/90 via-emerald-50/60 to-emerald-100/30 border-emerald-200/80 hover:border-emerald-400/80 hover:from-emerald-100/80 hover:to-emerald-50/50 hover:shadow-xl hover:shadow-emerald-500/10",
    iconContainer:
      "bg-white text-emerald-600 border-emerald-200/80 shadow-xs group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 group-hover:shadow-lg group-hover:shadow-emerald-500/25",
    stepNumber: "text-emerald-200/80 group-hover:text-emerald-300",
    titleHover: "group-hover:text-emerald-600",
    dotHover: "group-hover:bg-emerald-600",
    divider: "border-emerald-200/60",
  },
  "05": {
    cardBg:
      "bg-gradient-to-br from-violet-50/90 via-violet-50/60 to-violet-100/30 border-violet-200/80 hover:border-violet-400/80 hover:from-violet-100/80 hover:to-violet-50/50 hover:shadow-xl hover:shadow-violet-500/10",
    iconContainer:
      "bg-white text-violet-600 border-violet-200/80 shadow-xs group-hover:bg-violet-600 group-hover:text-white group-hover:border-violet-600 group-hover:shadow-lg group-hover:shadow-violet-500/25",
    stepNumber: "text-violet-200/80 group-hover:text-violet-300",
    titleHover: "group-hover:text-violet-600",
    dotHover: "group-hover:bg-violet-600",
    divider: "border-violet-200/60",
  },
  "06": {
    cardBg:
      "bg-gradient-to-br from-teal-50/90 via-teal-50/60 to-teal-100/30 border-teal-200/80 hover:border-teal-400/80 hover:from-teal-100/80 hover:to-teal-50/50 hover:shadow-xl hover:shadow-teal-500/10",
    iconContainer:
      "bg-white text-teal-600 border-teal-200/80 shadow-xs group-hover:bg-teal-600 group-hover:text-white group-hover:border-teal-600 group-hover:shadow-lg group-hover:shadow-teal-500/25",
    stepNumber: "text-teal-200/80 group-hover:text-teal-300",
    titleHover: "group-hover:text-teal-600",
    dotHover: "group-hover:bg-teal-600",
    divider: "border-teal-200/60",
  },
};

export function ProcessTimeline() {
  const steps = COMPANY_INFO.methodologySteps;

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {steps.map((step) => {
          const IconComponent = STEP_ICONS[step.step] || Compass;
          const theme = STEP_THEMES[step.step] || STEP_THEMES["01"];

          return (
            <div
              key={step.step}
              className={`group relative p-8 rounded-3xl border transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between ${theme.cardBg}`}
            >
              <div>
                {/* Header: Step Number & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all duration-300 group-hover:scale-105 ${theme.iconContainer}`}
                  >
                    <IconComponent className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <span
                    className={`text-3xl font-extrabold tracking-tight transition-colors ${theme.stepNumber}`}
                    aria-hidden="true"
                  >
                    {step.step}
                  </span>
                </div>

                {/* Step Title styled as div to protect semantic heading budget */}
                <div
                  className={`text-xl font-bold text-slate-950 mb-2 leading-snug transition-colors ${theme.titleHover}`}
                >
                  {step.title}
                </div>

                <p className="text-sm text-slate-700 leading-relaxed mb-6 font-normal">
                  {step.shortDesc}
                </p>
              </div>

              {/* Deliverables snippet */}
              <div className={`pt-4 border-t ${theme.divider} space-y-1.5`}>
                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                  Deliverable Highlights
                </div>
                <div className="text-xs text-slate-700 flex items-center gap-1.5">
                  <span
                    className={`w-1.5 h-1.5 rounded-full bg-slate-400 transition-colors shrink-0 ${theme.dotHover}`}
                  />
                  <span className="line-clamp-1">{step.keyDeliverables[0]}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Link to Deep Methodology Page */}
      <div className="text-center pt-2">
        <Link
          href="/our-approach"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-slate-900 bg-white border border-black/[0.08] hover:bg-slate-50 transition-colors shadow-xs"
        >
          <span>Explore Complete 6-Stage Methodology</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
