export interface ServiceFAQ {
  q: string;
  a: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  heroSubtitle: string;
  overview: string[];
  keyBenefits: string[];
  focusAreas: string[];
  operationalScope: string[];
  icon: string;
  featuredImage: string;
  metaTitle: string;
  metaDescription: string;
  faqs: ServiceFAQ[];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "integrated-facility-management",
    slug: "integrated-facility-management",
    title: "Integrated Facility Management (IFM)",
    shortDescription:
      "Coordinated single-point facility management across Hard FM MEP, HVAC, and Soft FM cleaning, security, and AMC vendor governance in Dubai.",
    heroSubtitle:
      "Unified operational oversight, single-point SLA & KPI accountability, and rigorous vendor management designed to keep UAE facilities safe, compliant, and operating at peak performance.",
    overview: [
      "Blue Sphere delivers single-source Integrated Facilities Management (IFM) Dubai solutions designed to eliminate operational silos across modern commercial, healthcare, and industrial estates.",
      "Our framework unifies Hard FM (MEP, HVAC cooling, predictive PPM, building controls) and Soft FM (hygiene, physical security, waste management, pest control) under a centralized command structure with single-point SLA & KPI accountability.",
      "We administer vendor & AMC governance with proactive CAFM / CMMS monitoring, ensuring asset owners throughout Dubai Silicon Oasis, DIFC, and Business Bay achieve predictable operating expenditures and ISO 41001-aligned service delivery.",
    ],
    keyBenefits: [
      "Single-point SLA & KPI accountability across all Hard & Soft FM maintenance vendors",
      "Consolidated Annual Maintenance Contracts (AMC) oversight reducing supplier friction",
      "Unified CAFM digital job-tracking and verified contractor service delivery",
      "Rigorous adherence to Dubai Municipality and Civil Defense safety standards",
      "Predictable OPEX operational expenditure budgeting and lifecycle asset protection",
    ],
    focusAreas: [
      "Hard FM MEP & HVAC Preventive Planned Maintenance (PPM)",
      "Soft FM Cleaning, Hygiene, Security & Waste Services",
      "Single-Point SLA & Contractor KPI Governance",
      "Vendor & AMC Lifecycle Contract Administration",
      "CAFM Work Order & Escalation Architecture",
    ],
    operationalScope: [
      "24/7 helpdesk incident escalation & contractor dispatching",
      "Periodic MEP & HVAC system performance audits",
      "Multi-vendor SLA auditing and service-level penalty tracking",
      "Standard Operating Procedure (SOP) design and enforcement",
    ],
    icon: "Building",
    featuredImage: "/images/dubai-commercial-facility-management-hero.jpg",
    metaTitle: "Integrated Facilities Management Dubai | Hard & Soft IFM Services",
    metaDescription:
      "Integrated Facilities Management (IFM) in Dubai. Single-point SLA accountability, Hard & Soft FM coordination (MEP, HVAC, PPM), and AMC vendor governance.",
    faqs: [
      {
        q: "What does Integrated Facilities Management (IFM) cover at Blue Sphere Dubai?",
        a: "Our IFM solution covers the unified oversight of Hard FM (MEP engineering, HVAC chillers, electrical, plumbing, PPM) and Soft FM (commercial cleaning, security, facade maintenance, waste handling) under a single management contract with strict KPI and SLA governance.",
      },
      {
        q: "How does Blue Sphere ensure AMC vendor accountability across Dubai properties?",
        a: "We utilize real-time CAFM monitoring, unannounced quality audits, and contractor SLA scorecards to ensure that every specialist vendor adheres strictly to Dubai Municipality, Civil Defense, and contractual maintenance schedules.",
      },
      {
        q: "Can Blue Sphere manage mixed-use towers and master communities in Dubai?",
        a: "Yes. We manage corporate high-rises in DIFC and Business Bay, multi-tenant developments in Dubai Silicon Oasis, and sprawling industrial complexes in JAFZA with tailored multi-tier operational staffing.",
      },
    ],
  },
  {
    id: "fm-advisory-consultancy",
    slug: "fm-advisory-consultancy",
    title: "FM Advisory & Strategic Consultancy",
    shortDescription:
      "Strategic FM consultancy, asset condition surveys, snagging and building handover oversight, and RERA reserve fund studies across Dubai & the UAE.",
    heroSubtitle:
      "Strategic FM advisory, lifecycle CAPEX planning, asset condition surveys, and ISO 41001 / SFG20 framework design to safeguard high-value real estate investments.",
    overview: [
      "Effective facility operations require strategic foresight long before day-to-day maintenance begins. Blue Sphere delivers independent FM Consultancy Dubai services tailored to institutional investors, property developers, and asset owners.",
      "We conduct thorough Asset Condition Surveys, building snagging and handover oversight, and RERA / Lifecycle Reserve Fund Studies that project 10-to-30-year replacement cycles for critical MEP, facade, and vertical transit assets.",
      "Our advisory team engineers bespoke ISO 41001 and SFG20 maintenance governance frameworks, aligning building operational strategies with UAE green codes, CAPEX optimization, and sustainable asset appreciation.",
    ],
    keyBenefits: [
      "Actionable intelligence from comprehensive physical Asset Condition Surveys",
      "Independent snagging and de-snagging oversight during contractor building handovers",
      "Accurate RERA reserve fund studies protecting owners associations from sudden special levies",
      "Long-term CAPEX and OPEX forecasting aligned with SFG20 standards",
      "Custom FM operating models designed around ISO 41001 international standards",
    ],
    focusAreas: [
      "Asset Condition Surveys & Dilapidation Reporting",
      "Building Handover, Snagging & Commissioning Oversight",
      "RERA Reserve Fund Studies & Lifecycle Cost Modeling",
      "CAPEX & OPEX Multi-Year Budget Formulation",
      "ISO 41001 & SFG20 Operational Framework Design",
      "Vendor Procurement Tender Preparation & Evaluation",
    ],
    operationalScope: [
      "MEP lifecycle degradation assessments",
      "Warranty claim verification and contractor sign-off audits",
      "Reserve fund cash-flow modeling and statutory reporting",
      "Procurement strategy and performance-based contract drafting",
    ],
    icon: "Briefcase",
    featuredImage: "/images/dubai-fm-advisory-consultancy-boardroom.jpg",
    metaTitle: "FM Advisory & Consultancy Dubai | Asset Condition Surveys & Handover",
    metaDescription:
      "Strategic FM consultancy in Dubai. Asset condition surveys, snagging and building handover oversight, RERA reserve fund studies, and ISO 41001 framework design.",
    faqs: [
      {
        q: "What is an FM Asset Condition Survey and why is it essential in Dubai?",
        a: "An Asset Condition Survey provides a forensic physical and operational assessment of all MEP, HVAC, architectural, and life-safety systems. It establishes baseline asset health, identifies deferred maintenance, and forecasts remaining useful life for CAPEX planning.",
      },
      {
        q: "How does Blue Sphere assist developers during building handover and snagging?",
        a: "Our FM consultants conduct rigorous snagging audits before statutory handover, verifying that all MEP installations, civil finishes, and life-safety systems meet design specifications and Dubai regulatory standards, eliminating post-occupancy developer liabilities.",
      },
      {
        q: "Are your reserve fund studies compliant with Dubai RERA and Mollak regulations?",
        a: "Yes. Our lifecycle reserve fund studies strictly adhere to Dubai Real Estate Regulatory Agency (RERA) and Jointly Owned Property (JOP) guidelines, establishing accurate 10 to 30 year sinking funds.",
      },
    ],
  },
  {
    id: "operational-support",
    slug: "operational-support",
    title: "Facility Operational Support",
    shortDescription:
      "Hands-on operational support, CAFM / CMMS workflow administration, 24/7 helpdesk coordination, and multi-vendor SLA auditing across UAE properties.",
    heroSubtitle:
      "Day-to-day operational governance bridging corporate strategy with ground-level technical execution across commercial and institutional facilities in Dubai.",
    overview: [
      "Reliable building performance hinges on seamless coordination between occupants, building management, and specialized technical contractors. Blue Sphere provides agile facility operational support across Dubai.",
      "We administer CAFM / CMMS workflow platforms, oversee 24/7 technical helpdesk response, coordinate scheduled contractor maintenance, and track work order resolution against strict SLA benchmarks.",
      "By conducting rigorous multi-vendor SLA auditing, we ensure every facilities partner fulfills their contractual scope without service dilution or billing irregularities.",
    ],
    keyBenefits: [
      "Centralized CAFM / CMMS administration with automated work order tracking",
      "24/7 helpdesk and rapid emergency contractor mobilization across Dubai",
      "Continuous multi-vendor SLA auditing to prevent service drift",
      "Standardized operating procedures (SOP) across multi-site portfolios",
      "Real-time management dashboards for incident response and tenant feedback",
    ],
    focusAreas: [
      "CAFM / CMMS Workflow Administration & Data Analytics",
      "24/7 Helpdesk & Contractor Synchronization",
      "Multi-Vendor SLA Auditing & Penalty Verification",
      "Tenant Liaison, Service Requests & Escalation Paths",
      "Standard Operating Procedure (SOP) Governance",
    ],
    operationalScope: [
      "Helpdesk ticket triage and specialist contractor assignment",
      "On-site quality inspections of completed PPM work orders",
      "Multi-vendor KPI scorecards and monthly operational reporting",
      "Shift-handover logs and operational risk mitigation",
    ],
    icon: "Layers",
    featuredImage: "/images/operational-support-cafm-helpdesk-dubai.jpg",
    metaTitle: "Facility Operational Support Dubai | CAFM & 24/7 Contractor Governance",
    metaDescription:
      "Operational facility management support in Dubai. CAFM / CMMS administration, 24/7 contractor helpdesk coordination, and multi-vendor SLA auditing.",
    faqs: [
      {
        q: "What CAFM / CMMS platforms can Blue Sphere administer?",
        a: "We have deep expertise deploying and administering leading CAFM and CMMS platforms including Maximo, FSI Concept Evolution, Planon, and MRI Software, as well as lightweight cloud maintenance tracking tools.",
      },
      {
        q: "How does your 24/7 helpdesk handle emergency technical breakdowns?",
        a: "Our helpdesk operates under strict SLA response tiers: Critical emergency incidents (such as major water leaks, total power outages, or chiller failures) receive contractor mobilization within 30 to 60 minutes across Dubai.",
      },
      {
        q: "How do you audit contractor performance in multi-vendor environments?",
        a: "We execute daily random site spot-checks, review closed work order logs against photographic evidence, and audit subcontractor timesheets against access control gate data.",
      },
    ],
  },
  {
    id: "safety-compliance",
    slug: "safety-compliance",
    title: "Safety & Regulatory Compliance Support",
    shortDescription:
      "Dubai Civil Defense (DCD) compliance documentation, Dubai Municipality health & safety controls, HSE risk assessments, and ISO 45001 audit readiness.",
    heroSubtitle:
      "Disciplined statutory compliance oversight, life-safety system audits, and HSE risk governance designed to protect occupants and eliminate regulatory penalties in the UAE.",
    overview: [
      "Operating real estate in the UAE entails strict compliance with federal laws, Dubai Civil Defense (DCD) codes, and Dubai Municipality health and environment mandates. Blue Sphere embeds institutional safety governance into your daily operations.",
      "We manage DCD life-safety compliance documentation, coordinate annual firefighting and fire alarm maintenance certificates, conduct comprehensive HSE risk assessments, and organize mandatory evacuation drills.",
      "Our compliance architects align your facility records with ISO 45001 Occupational Health & Safety standards, ensuring complete audit readiness during unannounced municipal and civil inspections.",
    ],
    keyBenefits: [
      "Guaranteed audit readiness for Dubai Civil Defense and Dubai Municipality inspections",
      "Complete documentation archives for fire alarm, suppression, and emergency lighting AMCs",
      "Forensic HSE risk assessments and Job Safety Analysis (JSA) for high-risk maintenance",
      "Implementation of ISO 45001 occupational health & safety management protocols",
      "Elimination of statutory fines, shutdown notices, and landlord liabilities",
    ],
    focusAreas: [
      "Dubai Civil Defense (DCD) Compliance Documentation & Certificates",
      "Dubai Municipality Public Health & Environmental Safety Controls",
      "Comprehensive HSE Risk Assessments & Method Statement Reviews",
      "ISO 45001 Occupational Health & Safety Alignment",
      "Life-Safety Equipment Maintenance Auditing (Alarms, Sprinklers, Pumps)",
      "Emergency Evacuation Planning & Annual Drill Facilitation",
    ],
    operationalScope: [
      "Statutory compliance register maintenance and certificate renewals",
      "Hot-work, confined space, and working-at-height permit verification",
      "Indoor environmental quality (IEQ) and water tank microbiological testing logs",
      "Incident investigation, reporting, and corrective action management",
    ],
    icon: "ShieldAlert",
    featuredImage: "/images/safety-regulatory-compliance-dcd-dubai.jpg",
    metaTitle: "Safety & Regulatory Compliance Support Dubai | DCD & Municipality Audits",
    metaDescription:
      "Dubai Civil Defense (DCD) compliance, Dubai Municipality safety controls, HSE risk assessments, and ISO 45001 audit readiness for UAE commercial facilities.",
    faqs: [
      {
        q: "What Dubai Civil Defense (DCD) compliance records are required for commercial buildings?",
        a: "Commercial facilities must maintain valid annual DCD maintenance contracts with approved fire contractors, 24x7 Hassantuk system integration certificates, quarterly fire system inspection logs, and records of bi-annual fire drills.",
      },
      {
        q: "How does Blue Sphere assist with Dubai Municipality health & hygiene inspections?",
        a: "We maintain certified water tank cleaning and microbiological test reports, grease trap disposal manifests, pest control treatment logs by DM-approved providers, and IAQ air quality records.",
      },
      {
        q: "Can Blue Sphere assist facilities in achieving ISO 45001 certification?",
        a: "Yes. We design and implement complete Occupational Health and Safety Management Systems (OHSMS) tailored to ISO 45001 standards, conduct pre-audit gap analyses, and guide clients through the formal certification audit.",
      },
    ],
  },
  {
    id: "performance-efficiency",
    slug: "performance-efficiency",
    title: "Facility Performance & Operational Efficiency",
    shortDescription:
      "PPM optimization, vendor KPI scoring, energy profiling, and OPEX operational cost reduction for commercial and healthcare assets in Dubai.",
    heroSubtitle:
      "Engineering-driven operational optimization designed to reduce equipment breakdown, cut OPEX expenditures, and elevate technical productivity across UAE facilities.",
    overview: [
      "Uncontrolled operating expenditures and recurring equipment failures stem from reactive maintenance practices. Blue Sphere transitions facilities to data-backed Preventive & Predictive Maintenance (PPM) optimization models.",
      "We conduct detailed operational bottleneck analyses, implement rigorous vendor KPI scoring mechanisms, and audit building automation system (BAS / BMS) schedules to eliminate energy waste and equipment short-cycling.",
      "Our continuous performance reviews systematically lower OPEX operational costs in Dubai properties while extending the reliable duty-cycle of chillers, air handling units, pumps, and electrical switchgear.",
    ],
    keyBenefits: [
      "Measurable OPEX operational cost reduction without sacrificing comfort or safety",
      "Transition from reactive firefighting to precision Preventive & Predictive Maintenance (PPM)",
      "Objective contractor KPI scoring holding service providers to verifiable deliverables",
      "BMS optimization eliminating simultaneous heating/cooling and excessive runtime",
      "Transparent executive reporting on maintenance ROI and equipment uptime",
    ],
    focusAreas: [
      "Preventive & Predictive Maintenance (PPM) Schedule Optimization",
      "Vendor KPI Scoring, Performance Benchmarking & SLA Auditing",
      "Operational Cost (OPEX) Reduction Strategies Dubai",
      "Building Management System (BMS) Calibration & Run-Hour Balancing",
      "Spare Parts Inventory Rationalization & Critical Spares Governance",
    ],
    operationalScope: [
      "Chiller plant efficiency (kW/TR) monitoring and optimization",
      "Vibration analysis and thermographic electrical panel inspections",
      "Monthly vendor performance scorecards with financial rebate linkage",
      "Utility consumption trend analysis and anomaly detection",
    ],
    icon: "Gauge",
    featuredImage: "/images/performance-operational-efficiency-ppm-dubai.jpg",
    metaTitle: "Facility Performance & Efficiency Dubai | PPM & OPEX Cost Reduction",
    metaDescription:
      "Facility performance and operational efficiency in Dubai. Preventive PPM optimization, vendor KPI scoring, BMS calibration, and measurable OPEX cost reduction.",
    faqs: [
      {
        q: "How does PPM optimization reduce OPEX in Dubai commercial buildings?",
        a: "By auditing OEM maintenance frequencies against real-world load conditions and asset age, we eliminate redundant service calls, prevent catastrophic failures, and optimize chiller/fan energy consumption, typically yielding 12-25% OPEX savings.",
      },
      {
        q: "What metrics are included in Blue Sphere vendor KPI scorecards?",
        a: "Our scorecards evaluate First-Time-Fix rate (FTFR), Mean-Time-To-Respond (MTTR), Mean-Time-To-Repair (MTTR), planned vs. reactive work order ratios, and tenant satisfaction survey ratings.",
      },
      {
        q: "How do you optimize HVAC performance in extreme Dubai summer conditions?",
        a: "We calibrate chilled water flow balancing, verify AHU actuator function, program nighttime pre-cooling cycles, and conduct condenser coil thermal descaling to prevent summer peak tripping.",
      },
    ],
  },
  {
    id: "sustainability",
    slug: "sustainability",
    title: "Sustainability & Value Enhancement",
    shortDescription:
      "DEWA energy and water efficiency audits, HVAC energy optimization, green building operations UAE, and ISO 14001 / ISO 50001 sustainable practices.",
    heroSubtitle:
      "Responsible stewardship frameworks, DEWA utility optimization, and green building governance that lower carbon footprint and maximize long-term asset valuations.",
    overview: [
      "Sustainability in the UAE built environment has evolved from a branding exercise to a regulatory imperative and financial advantage. Blue Sphere integrates resource conservation directly into daily building operations.",
      "We execute thorough DEWA Energy & Water Efficiency Audits, optimize central chiller plant performance, implement smart irrigation controls, and align facility procedures with Dubai Green Building Regulations (Al Sa'fat).",
      "Our sustainability advisory establishes ISO 14001 Environmental Management and ISO 50001 Energy Management workflows, driving verifiable utility savings while preserving asset valuation over multi-decade ownership horizons.",
    ],
    keyBenefits: [
      "Immediate reduction in DEWA electricity and water utility bills through targeted retro-commissioning",
      "Full alignment with Dubai Green Building Regulations (Al Sa'fat) and UAE Net Zero 2050 goals",
      "ISO 14001 & ISO 50001 management framework integration and audit preparedness",
      "Long-term physical asset preservation reducing premature capital replacement",
      "Enhanced commercial marketability and higher rental yields for eco-conscious corporate tenants",
    ],
    focusAreas: [
      "DEWA Energy & Water Efficiency Audits & Tariff Optimization",
      "HVAC Chiller Plant Energy Optimization & Variable Speed Control",
      "Green Building Operations UAE (Al Sa'fat & Estidama Compliance)",
      "ISO 14001 (Environmental) & ISO 50001 (Energy Management) Alignment",
      "Indoor Air Quality (IAQ) & Sustainable Waste Diversion Programs",
      "Long-Term Asset Preservation & Lifecycle ESG Strategy",
    ],
    operationalScope: [
      "Sub-metering installation advisory and energy baseline modeling",
      "Cooling tower water recovery and greywater reuse auditing",
      "Solar PV feasibility reviews and clean energy integration",
      "Annual sustainability reporting and carbon footprint tracking",
    ],
    icon: "Leaf",
    featuredImage: "/images/sustainability-dewa-energy-efficiency-dubai.jpg",
    metaTitle: "Facility Sustainability & Value Enhancement Dubai | DEWA Energy Audits",
    metaDescription:
      "Sustainable facility management in Dubai. DEWA energy and water efficiency audits, HVAC optimization, Al Sa'fat compliance, and ISO 14001 / 50001 practices.",
    faqs: [
      {
        q: "What does a DEWA energy and water audit evaluate?",
        a: "Our audit assesses historical consumption bills, power factor penalties, chiller kW/TR efficiency, pump VFD modulation, lighting power density, and water flow rates across sanitary fixtures and irrigation systems.",
      },
      {
        q: "How does Blue Sphere help buildings comply with Dubai's Al Sa'fat Green Building System?",
        a: "We audit building operational parameters against mandatory Al Sa'fat rating tiers (Bronze, Silver, Gold, Platinum), implement required energy sub-metering, optimize ventilation rates, and ensure compliant waste sorting.",
      },
      {
        q: "What is the ROI on facility sustainability and HVAC retro-commissioning?",
        a: "Most HVAC optimization and water conservation initiatives in Dubai deliver a full capital payback within 14 to 24 months through direct DEWA tariff reductions.",
      },
    ],
  },
];