export interface SectorFAQ {
  q: string;
  a: string;
}

export interface SectorItem {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  oneSentenceDesc: string;
  overview: string[];
  operationalPriorities: string[];
  keyConsiderations: string[];
  focusAreas: string[];
  image: string;
  heroImage: string;
  metaTitle: string;
  metaDescription: string;
  faqs: SectorFAQ[];
}

export const SECTORS_DATA: SectorItem[] = [
  {
    id: "commercial",
    slug: "commercial",
    name: "Commercial Office Towers & Corporate Estates",
    tagline: "Preserving Corporate Prestige in DIFC, Business Bay & Dubai Silicon Oasis",
    oneSentenceDesc:
      "Supporting prime commercial office towers, corporate headquarters, and business parks across Dubai with unified IFM and tenant-first operational excellence.",
    overview: [
      "High-rise commercial towers and corporate business parks across DIFC, Business Bay, and Dubai Silicon Oasis demand flawless facility management standards to attract and retain premium tenants.",
      "Blue Sphere provides integrated operational management and strategic FM advisory for commercial assets. We align daily building engineering with tenant satisfaction, energy consciousness, indoor air quality (IAQ), and long-term asset appreciation.",
      "From high-traffic vertical transportation and access control oversight to central HVAC chiller plant balancing and lobby presentation, our single-point governance ensures seamless commercial operations.",
    ],
    operationalPriorities: [
      "Grade-A corporate reception, lobby presentation, and common-area cleaning standards",
      "Chilled water HVAC optimization balancing thermal comfort with DEWA energy efficiency",
      "Vertical transportation (elevators/escalators) maintenance and safety certificate compliance",
      "Access control systems, turnstiles, and 24/7 security concierge synchronization",
      "Tenancy fit-out coordination, snagging reviews, and contractor permits to work",
    ],
    keyConsiderations: [
      "Delivering frictionless tenant experience for Fortune 500 and regional corporate occupiers",
      "After-hours scheduling for heavy MEP preventive maintenance and facade window cleaning",
      "Adherence to Dubai Green Building Regulations (Al Sa'fat) and indoor air quality standards",
      "Transparent financial reporting, service charge modeling, and RERA reserve fund alignment",
    ],
    focusAreas: [
      "Commercial High-Rise Tower IFM & MEP Operations",
      "Tenant Experience, Helpdesk & Concierge Coordination",
      "DEWA Energy Audits & HVAC Cooling Optimization",
      "Facade Access Maintenance & Building Envelope Care",
      "Corporate Asset Value Preservation & Handover Snagging",
    ],
    image: "/images/dubai-commercial-facility-management-hero.jpg",
    heroImage: "/images/commercial-office-towers-business-bay-detail.jpg",
    metaTitle: "Commercial Towers Facility Management Dubai | DIFC, Business Bay & DSO",
    metaDescription:
      "Facility management for commercial office towers and business parks in DIFC, Business Bay, and Dubai Silicon Oasis. Tenant satisfaction and MEP optimization.",
    faqs: [
      {
        q: "How does Blue Sphere maintain Grade-A standards in high-rise commercial towers?",
        a: "We deploy dedicated on-site FM supervisors, enforce rigorous SLA/KPI governance on MEP and janitorial contractors, and conduct continuous audits of lobby aesthetics, indoor air quality, and elevator ride comfort.",
      },
      {
        q: "How do you coordinate tenant fit-outs and contractor access in multi-tenant buildings?",
        a: "We administer structured Tenant Fit-Out Manuals, review MEP engineering submittals, manage security access and freight elevator bookings, and conduct comprehensive pre- and post-fitout inspections.",
      },
      {
        q: "Can Blue Sphere assist with service charge budgeting under Dubai Mollak?",
        a: "Yes. Our FM advisory team prepares detailed operational and maintenance budgets, lifecycle reserve fund calculations, and Mollak-compliant expense allocations for property owners and owners associations.",
      },
    ],
  },
  {
    id: "industrial",
    slug: "industrial",
    name: "Industrial Establishments & Logistics Hubs",
    tagline: "Resilient Operations for Demanding Logistics Hubs in JAFZA, DIC & DIP",
    oneSentenceDesc:
      "Supporting heavy industrial complexes, manufacturing plants, and distribution centers across JAFZA, Dubai Industrial City, and Dubai Investments Park.",
    overview: [
      "Industrial estates, temperature-controlled distribution centers, and manufacturing plants operate under intensive operational cycles where facility downtime directly damages supply chains.",
      "Blue Sphere provides robust facility management across Dubai Industrial City (DIC), Jebel Ali Free Zone (JAFZA), and Dubai Investments Park (DIP). We emphasize industrial structural resilience, high-voltage electrical safety, and seamless vehicular circulation.",
      "Our technical teams implement predictive maintenance on loading docks, overhead cranes, high-bay LED lighting, and industrial ventilation, ensuring full compliance with Dubai Municipality industrial regulations.",
    ],
    operationalPriorities: [
      "Heavy-duty infrastructure resilience and structural condition monitoring across yards",
      "Preventive maintenance of high-cycle loading bay levelers, sectional doors, and cold-store seals",
      "Strict enforcement of industrial HSE safety controls, ATEX zones, and hazardous material storage",
      "High-bay lighting, substation maintenance, and power factor correction to avoid DEWA surcharges",
      "Spill containment, trade effluent monitoring, and Dubai Municipality environment compliance",
    ],
    keyConsiderations: [
      "24/7 continuous operational cycles requiring zero-downtime maintenance windows",
      "High asset utilization rates demanding predictive vibration and thermographic testing",
      "Sprawling logistics compound perimeters requiring synchronized access and CCTV surveillance",
      "Coordination with cross-docking schedules and heavy vehicle fleet movements",
    ],
    focusAreas: [
      "Logistics Warehouses & Cold Storage Facility Support",
      "Industrial Loading Dock & Yard Traffic Circulation",
      "Dubai Municipality Industrial Hygiene & Waste Compliance",
      "High-Voltage Substation & Transformer Maintenance Audits",
      "Occupational Safety (ISO 45001) & Hazardous Material Protocols",
    ],
    image: "/images/industrial-logistics-facility-management-dubai.jpg",
    heroImage: "/images/industrial-warehouse-operations-logistics-detail.jpg",
    metaTitle: "Industrial & Logistics FM Support Dubai | JAFZA, DIC & DIP Hubs",
    metaDescription:
      "Industrial facilities management and logistics hub support across JAFZA, Dubai Industrial City, and DIP. Heavy-duty maintenance, loading docks, and HSE safety.",
    faqs: [
      {
        q: "What types of industrial assets does Blue Sphere support in the UAE?",
        a: "We support ambient and temperature-controlled logistics warehouses, manufacturing compounds, chemical storage facilities, cross-dock logistics hubs, and industrial yards across JAFZA, DIC, and DIP.",
      },
      {
        q: "How do you manage occupational health & safety in heavy industrial facilities?",
        a: "We implement ISO 45001 safety management systems, mandate Job Safety Analyses (JSA) for hazardous operations, enforce PPE compliance, and maintain comprehensive hazardous substance storage manifests.",
      },
      {
        q: "How do you prevent costly loading dock and cold-store downtime?",
        a: "We implement monthly PPM regimes on dock levelers, hydraulic seals, and rapid-rise doors, combined with 24/7 emergency technician dispatch to prevent refrigerated logistics chain disruptions.",
      },
    ],
  },
  {
    id: "healthcare",
    slug: "healthcare",
    name: "Non-Clinical Healthcare & Hospital FM Support",
    tagline: "Disciplined Operational Reliability Safeguarding Care Continuity Across Dubai",
    oneSentenceDesc:
      "Providing non-clinical hospital and healthcare facility operational governance, clean environment protocols, and utility continuity aligned with DHA and MOHAP standards.",
    overview: [
      "Healthcare facilities, polyclinics, day-surgery hospitals, and specialized medical centers operate under zero-tolerance conditions where facility reliability directly impacts clinical care.",
      "Blue Sphere delivers non-clinical facility management support designed to relieve healthcare leadership of operational burdens. We oversee critical MEP redundancy, medical gas pipe inspections, clean air filtration, and sterile zone hygiene protocols.",
      "Our frameworks align healthcare infrastructure with Dubai Health Authority (DHA) and UAE Ministry of Health and Prevention (MOHAP) facility guidelines without making clinical claims.",
    ],
    operationalPriorities: [
      "Uninterrupted clean utility continuity (isolated emergency power, pure water, medical gas oversight)",
      "HEPA filtration and differential pressure monitoring in operating theatres and isolation suites",
      "Strict adherence to Dubai Health Authority (DHA) facility maintenance and hygiene standards",
      "Medical waste storage procedural oversight and certified biomedical contractor coordination",
      "Rapid-response emergency maintenance protocols with zero patient area disruption",
    ],
    keyConsiderations: [
      "Heightened infection prevention and control (IPC) protocols during all maintenance activities",
      "Strict separation of technical contractor service circulation and clinical patient corridors",
      "Exhaustive documentation trails and audit readiness for DHA accreditation reviews",
      "Rigorous acoustic and vibration control to maintain quiet, healing environments",
    ],
    focusAreas: [
      "Non-Clinical Hospital Infrastructure Continuity",
      "DHA & MOHAP Facility Standards & Audit Documentation",
      "Cleanroom & Operating Suite HVAC Differential Pressure Governance",
      "Water Tank Disinfection & Legionella Microbiological Testing",
      "Medical Waste Transfer Procedural Oversight",
    ],
    image: "/images/healthcare-hospital-facility-management-dubai.jpg",
    heroImage: "/images/hospital-sterile-facility-operations-detail.jpg",
    metaTitle: "Non-Clinical Healthcare & Hospital FM Dubai | DHA & MOHAP Support",
    metaDescription:
      "Non-clinical hospital and healthcare facility management in Dubai. Critical MEP continuity, clean environment protocols, and DHA / MOHAP audit readiness.",
    faqs: [
      {
        q: "Does Blue Sphere provide clinical or medical staffing?",
        a: "No. Blue Sphere specializes exclusively in non-clinical facility engineering, MEP infrastructure continuity, specialized medical gas and HVAC maintenance oversight, and general healthcare facility operations.",
      },
      {
        q: "How do you ensure HVAC systems meet DHA sterile requirements?",
        a: "We monitor HEPA filter integrity, room air change rates (ACH), temperature and relative humidity, and positive/negative room pressure differentials in accordance with DHA guidelines and ISO 14644 cleanroom standards.",
      },
      {
        q: "What protocols are followed during emergency maintenance in hospital patient areas?",
        a: "Technicians use portable containment tents, negative air scrubbers, HEPA vacuums, and non-disruptive scheduling, verified by IPC clearance before any physical work begins.",
      },
    ],
  },
  {
    id: "clubs-leisure",
    slug: "clubs-leisure",
    name: "Clubs & Leisure Facilities",
    tagline: "Elevating Member Experiences Across Dubai Sports, Wellness & Beach Clubs",
    oneSentenceDesc:
      "Supporting welcoming, safe, functional, and pristinely presented leisure environments for members, visitors, and premier venue operators across the UAE.",
    overview: [
      "Private sports clubs, health and fitness complexes, golf clubs, and beachside wellness resorts represent dynamic commercial environments where member satisfaction and aesthetic luxury are paramount.",
      "Blue Sphere provides specialized operational support tailored to the hospitality rhythm of premier Dubai leisure assets. We coordinate swimming pool filtration, gym equipment PPM, spa thermal systems, and acoustic acoustics.",
      "Our backstage operational synchronization guarantees that routine technical servicing never compromises the member journey, upholding pristine presentation seven days a week.",
    ],
    operationalPriorities: [
      "Pristine amenity presentation, hygiene oversight, and luxury common-area finishes",
      "Swimming pool, spa, sauna, and hydrotherapy mechanical plant maintenance",
      "Specialized fitness and gym equipment preventive maintenance scheduling",
      "Event preparation, private banqueting setups, and rapid turnover coordination",
      "Acoustic balancing and indoor thermal climate control during peak member hours",
    ],
    keyConsiderations: [
      "Discreet operational presence and white-glove etiquette in front-of-house zones",
      "Vigilant water safety and chemical balance protocols for aquatic amenities",
      "Seamless synchronization with hospitality, food and beverage, and fitness teams",
      "Preservation of high-end architectural woodwork, stone, and specialized sports flooring",
    ],
    focusAreas: [
      "Luxury Leisure Club & Sports Complex IFM",
      "Aquatic Center, Pool & Spa Chemical Systems Governance",
      "High-Traffic Wellness Facility Hygiene & Sanitization",
      "Hospitality Event Turnaround & Facilities Staging",
      "Specialized Sports Surface & Fixture Lifecycle Preservation",
    ],
    image: "/images/clubs-leisure-facility-management-dubai.jpg",
    heroImage: "/images/clubs-leisure-sports-wellness-detail.jpg",
    metaTitle: "Clubs & Leisure Facility Management Dubai | Sports & Wellness Assets",
    metaDescription:
      "Facility management for private clubs, sports complexes, and wellness venues in Dubai. Pool filtration, gym equipment PPM, and pristine presentation.",
    faqs: [
      {
        q: "How do you manage pool and spa chemical safety in leisure facilities?",
        a: "We conduct automated digital water quality telemetry, log chlorine and pH levels hourly, and perform certified third-party microbiological water testing to meet Dubai Municipality public pool safety codes.",
      },
      {
        q: "Can Blue Sphere handle facility preparations for high-profile club events?",
        a: "Yes. We coordinate temporary power distribution, crowd flow barriers, dedicated janitorial event squads, and rapid post-event reinstatement.",
      },
      {
        q: "How do your teams work without disrupting members and guests?",
        a: "All heavy maintenance, plant inspections, and deep chemical treatments are executed strictly during night curfew hours, leaving daytime facilities pristine.",
      },
    ],
  },
  {
    id: "parks-public-spaces",
    slug: "parks-public-spaces",
    name: "Parks & Public Realm Landscapes",
    tagline: "Stewardship of Community Assets, Botanical Gardens & Civic Landscapes in Dubai",
    oneSentenceDesc:
      "Supporting the sustainable management of public realm landscapes, municipal plazas, and botanical open spaces with advanced irrigation and civic safety controls.",
    overview: [
      "Civic parks, public plazas, commercial waterfront promenades, and master community green spaces require dedicated operational stewardship that balances heavy pedestrian footfall with water conservation.",
      "Blue Sphere brings structured oversight to public realm environments across Dubai. We focus on visitor safety, pathway lighting integrity, smart weather-adjusted irrigation, and coordinated landscape maintenance.",
      "Our practices safeguard valuable civic infrastructure while cultivating inviting, resilient, and accessible outdoor environments for residents, tourists, and event organizers.",
    ],
    operationalPriorities: [
      "Public safety oversight across walkways, play structures, and water features",
      "Smart weather-adjusted irrigation scheduling utilizing TSE treated sewage effluent",
      "Pathway lighting, architectural illumination, and safety barrier integrity monitoring",
      "Structured waste containment, recycling stations, and public amenity cleanliness",
      "Seasonal weather adaptation, storm drain clearance, and landscape resilience",
    ],
    keyConsiderations: [
      "Uncompromising public accessibility and barrier-free civic pathways",
      "Conservation of treated landscape irrigation water in arid Dubai climate conditions",
      "Multi-stakeholder coordination with municipal authorities and master community developers",
      "Rapid post-weekend and post-public-holiday cleanup and restoration operations",
    ],
    focusAreas: [
      "Public Realm Landscape & Civic Plaza Operations",
      "TSE Water Conservation & Smart Irrigation Management",
      "Public Safety, Wayfinding & Outdoor Lighting Maintenance",
      "Public Realm Asset Preservation & Hardscape Restoration",
      "Community Event Infrastructure & Environmental Cleanliness",
    ],
    image: "/images/parks-public-realm-open-spaces-dubai.jpg",
    heroImage: "/images/parks-recreation-grounds-irrigation-detail.jpg",
    metaTitle: "Parks & Public Realm Facility Management Dubai | Civic Landscapes",
    metaDescription:
      "Facility management for parks, public realm landscapes, and civic plazas in Dubai. Smart irrigation, outdoor safety, hardscape care, and community asset stewardship.",
    faqs: [
      {
        q: "How does Blue Sphere optimize irrigation water use across public parks in Dubai?",
        a: "We utilize smart weather-station linked controllers, soil moisture sensors, and drip-irrigation networks fed by Treated Sewage Effluent (TSE), cutting water consumption while preserving lush botanical health.",
      },
      {
        q: "What safety protocols are followed for public playgrounds and outdoor amenities?",
        a: "Our inspectors conduct monthly structural and impact surface testing according to international play safety standards, promptly repairing shade canopies, ground rubber padding, and equipment latches.",
      },
      {
        q: "Can Blue Sphere manage large municipal open spaces during public festivals?",
        a: "Yes. We supply dedicated waste management squads, portable power generation logistics, barrier crowd management support, and continuous pathway sanitization throughout major public festivals.",
      },
    ],
  },
];