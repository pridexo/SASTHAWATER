export const SOLUTIONS = [
  {
    code: 'ETP',
    slug: 'etp',
    name: 'Effluent Treatment Plant',
    category: 'Treatment',
    heroTitle: 'Effluent treatment plants. Engineered for complex industrial streams.',
    summary:
      'Sastha Water Technology designs and supplies ETP installations for textile dyeing, printing, food, and surface-finishing facilities—integrating flow equalization, physico-chemical clarification, biological oxidation, media polishing, and filter press sludge dewatering.',
    primaryObjective: 'COD / BOD reduction, color precipitation, pH stability',
    capacityRange: '15 KLD to 2,500+ KLD',
    image: '/images/treatment_etp_clarifier.webp',
    architectureSteps: [
      {
        num: '01.',
        title: 'Screening & Flow Equalization',
        desc: 'Fine screens trap suspended fibers while aerated holding tanks stabilize batch flow, pH, and temperature surges.',
      },
      {
        num: '02.',
        title: 'Physico-Chemical Clarification',
        desc: 'Controlled dosing of coagulants (PAC), lime, and polyelectrolytes precipitates color and colloidal solids into settling basins.',
      },
      {
        num: '03.',
        title: 'Biological Aeration & Oxidation',
        desc: 'Diffused-air biological reactors sustain acclimated cultures that break down dissolved BOD and organic load.',
      },
      {
        num: '04.',
        title: 'Sand/Carbon Polishing & Sludge Dewatering',
        desc: 'Dual-media filtration sharpens clarity while plate-and-frame filter presses compact settled sludge into cakes.',
      },
    ],
    applications: [
      'Textile dyeing, bleaching & knitwear wet processing',
      'Fabric printing & garment washing ranges',
      'Food, dairy & agro-industrial processing lines',
      'Engineering, plating & surface finishing units',
    ],
    relatedSlugs: ['stp', 'mbr', 'ro'],
  },
  {
    code: 'STP',
    slug: 'stp',
    name: 'Industrial Sewage Treatment Plant',
    category: 'Treatment',
    heroTitle: 'Industrial sewage treatment. Reliable reuse for utilities & campuses.',
    summary:
      'Treat washroom, toilet, and canteen wastewater safely for non-potable site reuse across industrial townships, commercial campuses, and utility makeup.',
    primaryObjective: 'BOD / TSS reduction, odor control, utility reuse',
    capacityRange: '25 KLD to 1,000+ KLD',
    image: '/images/treatment_etp_clarifier.webp',
    architectureSteps: [
      {
        num: '01.',
        title: 'Bar Screening & Oil/Grease Trap',
        desc: 'Removes coarse solids, plastics, and kitchen fats before equalization.',
      },
      {
        num: '02.',
        title: 'Biological MBBR / SBR Reactor',
        desc: 'Submerged media or sequencing batch aeration reduces organic load with minimal footprint.',
      },
      {
        num: '03.',
        title: 'Secondary Clarification',
        desc: 'Tube-settler lamella basins separate biological floc cleanly from treated water.',
      },
      {
        num: '04.',
        title: 'Pressure Sand, Carbon & Disinfection',
        desc: 'Polishes turbidity and odor for safe flushing, gardening, and cooling tower makeup.',
      },
    ],
    applications: [
      'Industrial factory blocks & worker hostels',
      'Commercial parks, hospitals & educational campuses',
      'Residential townships & utility reuse loops',
    ],
    relatedSlugs: ['etp', 'mbr', 'compact-mbr'],
  },
  {
    code: 'MBR',
    slug: 'mbr',
    name: 'Membrane Bioreactor',
    category: 'Membrane',
    heroTitle: 'Membrane bioreactors. High-clarity biological permeate for RO feed.',
    summary:
      'Pair biological digestion with fine membrane separation inside a compact tank, delivering low-SDI permeate ready for Reverse Osmosis.',
    primaryObjective: 'High-MLSS biological digestion, low-SDI permeate',
    capacityRange: '20 KLD to 1,500+ KLD',
    image: '/assets/mbr_membrane_cassette_1796903208752-BxHLV1IT.jpg',
    architectureSteps: [
      {
        num: '01.',
        title: 'Fine Screening (1–2 mm)',
        desc: 'Protects hollow-fiber or flat-sheet membrane cassettes from lint and hair.',
      },
      {
        num: '02.',
        title: 'High-MLSS Aeration Tank',
        desc: 'Concentrated biomass degrades stubborn organics in a smaller civil footprint.',
      },
      {
        num: '03.',
        title: 'Submerged Membrane Filtration',
        desc: '0.02–0.04 µm pores retain bacteria and colloids without secondary clarifiers.',
      },
      {
        num: '04.',
        title: 'Air Scouring & Automated CIP',
        desc: 'Continuous coarse-bubble scouring and periodic chemical cleaning preserve flux.',
      },
    ],
    applications: [
      'Space-constrained textile & food plants',
      'High-clarity RO feedwater pretreatment',
      'Brownfield ETP capacity upgrades',
    ],
    relatedSlugs: ['etp', 'ro', 'uf'],
  },
  {
    code: 'RO',
    slug: 'ro',
    name: 'Reverse Osmosis',
    category: 'Membrane',
    heroTitle: 'High-recovery reverse osmosis. Soft process water from treated effluent.',
    summary:
      'Separate dissolved salts cleanly to recover soft process water for factory reuse while minimizing brine reject volume.',
    primaryObjective: 'TDS desalination, hardness removal, soft permeate reuse',
    capacityRange: '10 KLD to 2,000+ KLD',
    image: '/images/membrane_ro_skid.webp',
    architectureSteps: [
      {
        num: '01.',
        title: 'Micron Cartridge & Antiscalant Dosing',
        desc: '5 µm and 1 µm polishing with targeted antiscalants prevents membrane scaling.',
      },
      {
        num: '02.',
        title: 'Multi-Stage High-Pressure Array',
        desc: 'Fouling-resistant spiral-wound elements operate across 2–3 stages for 75–85% recovery.',
      },
      {
        num: '03.',
        title: 'Permeate Reuse Routing',
        desc: 'Low-TDS soft water returns directly to dyeing baths, boilers, and cooling towers.',
      },
      {
        num: '04.',
        title: 'Brine Reject & CIP Skid',
        desc: 'Concentrated reject feeds MEE/ATFD thermal recovery while dedicated CIP restores flux.',
      },
    ],
    applications: [
      'Textile dyeing & wet-processing water reuse',
      'Boiler & cooling tower makeup water',
      'ZLD membrane concentration stage',
    ],
    relatedSlugs: ['mbr', 'mee', 'zld'],
  },
  {
    code: 'MEE',
    slug: 'mee',
    name: 'Multiple Effect Evaporator',
    category: 'Thermal & ZLD',
    heroTitle: 'Multiple effect evaporators. Cascaded steam recovery for high-TDS brine.',
    summary:
      'Vacuum-assisted multi-effect thermal evaporators that concentrate RO brine and recover clean distilled condensate.',
    primaryObjective: 'High-salinity brine concentration, distilled condensate recovery',
    capacityRange: '5 KLD to 300+ KLD',
    image: '/images/evaporator_zld_system.webp',
    architectureSteps: [
      {
        num: '01.',
        title: 'Pre-Heating & Deaeration',
        desc: 'Recovers sensible heat from outgoing condensate to pre-warm incoming RO reject.',
      },
      {
        num: '02.',
        title: 'Cascaded Falling / Forced-Circulation Effects',
        desc: 'Reuses latent steam heat across 3–5 effects under vacuum to cut boiler steam demand.',
      },
      {
        num: '03.',
        title: 'Condensate Recovery',
        desc: 'Low-TDS distilled condensate is cooled and returned to process or boiler feed.',
      },
      {
        num: '04.',
        title: 'Thickened Slurry Transfer',
        desc: 'High-solids concentrate discharges steadily to the ATFD for final salt drying.',
      },
    ],
    applications: [
      'RO reject concentration in textile ZLD plants',
      'High-TDS chemical & pharmaceutical streams',
      'Distilled water recovery for process reuse',
    ],
    relatedSlugs: ['ro', 'atfd', 'zld'],
  },
  {
    code: 'ATFD',
    slug: 'atfd',
    name: 'Agitated Thin Film Dryer',
    category: 'Thermal & ZLD',
    heroTitle: 'Agitated thin film dryers. Converting evaporator slurry to dry salts.',
    summary:
      'Steam-jacketed rotary thin-film dryers that evaporate residual moisture from dense brine into bagged solid salts.',
    primaryObjective: 'Residual moisture evaporation, dry salt bagging',
    capacityRange: '50 kg/hr to 2,500+ kg/hr',
    image: '/assets/atfd_dryer_unit_1796903210187-DT2-dApg.jpg',
    architectureSteps: [
      {
        num: '01.',
        title: 'Controlled Slurry Feeding',
        desc: 'Meters concentrated MEE brine into the top distribution ring.',
      },
      {
        num: '02.',
        title: 'Thin-Film Wiper Heat Transfer',
        desc: 'Precision rotor blades spread a uniform thin film against the steam-jacketed wall.',
      },
      {
        num: '03.',
        title: 'Dry Salt Discharge',
        desc: 'Crystallized mixed salts fall cleanly through the bottom rotary airlock for bagging.',
      },
      {
        num: '04.',
        title: 'Vapor Condenser & Scrubber',
        desc: 'Recovers evaporated vapor as condensate while scrubbing non-condensables.',
      },
    ],
    applications: [
      'Final ZLD salt solidification after MEE',
      'High-salinity textile & dye-intermediate brines',
      'Zero liquid discharge compliance',
    ],
    relatedSlugs: ['mee', 'zld', 'ro'],
  },
  {
    code: 'UF / MF',
    slug: 'uf',
    name: 'Ultrafiltration & Microfiltration',
    category: 'Membrane',
    heroTitle: 'Ultrafiltration skids. Colloidal & microbial barrier before RO.',
    summary:
      'Pressurized hollow-fiber UF/MF modules removing suspended solids, colloids, and bacteria to protect downstream RO.',
    primaryObjective: 'SDI < 3 pretreatment, colloidal & bacterial barrier',
    capacityRange: '20 KLD to 2,000+ KLD',
    image: '/assets/mbr_membrane_cassette_1796903208752-BxHLV1IT.jpg',
    architectureSteps: [
      {
        num: '01.',
        title: '100 µm Disc / Basket Strainer',
        desc: 'Removes coarse particulates before hollow-fiber modules.',
      },
      {
        num: '02.',
        title: 'Hollow-Fiber UF Filtration',
        desc: '0.02 µm pore barrier blocks colloids, turbidity, and microorganisms.',
      },
      {
        num: '03.',
        title: 'Automated Backwash & CEB',
        desc: 'PLC-timed air-scour backwash and chemically enhanced backwash keep TMP stable.',
      },
      {
        num: '04.',
        title: 'RO Feed Buffer',
        desc: 'Delivers consistent low-SDI filtrate to high-pressure RO skids.',
      },
    ],
    applications: [
      'Tertiary polishing after ETP / STP clarifiers',
      'RO membrane protection & SDI reduction',
      'Surface water & cooling blowdown recovery',
    ],
    relatedSlugs: ['mbr', 'ro', 'etp'],
  },
  {
    code: 'COMPACT MBR',
    slug: 'compact-mbr',
    name: 'Compact Containerized MBR',
    category: 'Membrane',
    heroTitle: 'Compact MBR units. Plug-and-play biological membrane skids.',
    summary:
      'Pre-engineered modular MBR packages for space-constrained factories and commercial facilities.',
    primaryObjective: 'Rapid deployment, compact footprint, reuse-grade permeate',
    capacityRange: '10 KLD to 150 KLD',
    image: '/assets/mbr_membrane_cassette_1796903208752-BxHLV1IT.jpg',
    architectureSteps: [
      {
        num: '01.',
        title: 'Skid-Mounted Fine Screen',
        desc: 'Compact inlet screening integrated on the main frame.',
      },
      {
        num: '02.',
        title: 'Packaged Aeration & Membrane Zone',
        desc: 'Factory-assembled FRP/MSRL tank with submerged cassettes and blowers.',
      },
      {
        num: '03.',
        title: 'Pre-Wired PLC Control Panel',
        desc: 'Automated level, blower, permeate, and backwash sequencing.',
      },
      {
        num: '04.',
        title: 'Modular Expansion',
        desc: 'Add parallel skids as plant production capacity grows.',
      },
    ],
    applications: [
      'Garment units & commercial campuses with tight civil space',
      'Remote site sewage & greywater reuse',
      'Fast-track plant commissioning',
    ],
    relatedSlugs: ['mbr', 'stp', 'ro'],
  },
  {
    code: 'ZLD',
    slug: 'zld',
    name: 'Zero Liquid Discharge',
    category: 'Thermal & ZLD',
    heroTitle: 'Zero liquid discharge plants. Closed-loop water recovery & dry salt separation.',
    summary:
      'End-to-end ETP, RO, MEE, and ATFD integration achieving maximum water recovery and zero liquid effluent discharge.',
    primaryObjective: 'Closed-loop water reuse, TNPCB / CPCB ZLD compliance',
    capacityRange: '25 KLD to 2,500+ KLD',
    image: '/images/evaporator_zld_system.webp',
    architectureSteps: [
      {
        num: '01.',
        title: 'ETP & Biological Clarification',
        desc: 'Removes color, suspended solids, and organics from raw dye-house or process effluent.',
      },
      {
        num: '02.',
        title: 'UF & Multi-Stage RO Recovery',
        desc: 'Reclaims 75–85% of water as low-TDS soft permeate for production.',
      },
      {
        num: '03.',
        title: 'MEE Brine Concentration',
        desc: 'Evaporates RO reject under vacuum to recover pure distilled condensate.',
      },
      {
        num: '04.',
        title: 'ATFD Salt Drying & Reuse Loop',
        desc: 'Converts dense slurry to bagged solid salts while routing all recovered water back to plant.',
      },
    ],
    applications: [
      'Tiruppur & Erode textile dyeing and bleaching clusters',
      'Chemical, pharma & high-TDS industrial estates',
      'Plants targeting 95%+ closed-loop water recovery',
    ],
    relatedSlugs: ['etp', 'ro', 'mee'],
  },
]

export const FEATURED_SYSTEM_SLUGS = ['etp', 'stp', 'mbr', 'ro', 'mee', 'atfd']

export const SERVICES = [
  {
    code: '01 · O&M',
    shortCode: 'O&M',
    slug: 'operations-maintenance',
    title: 'Operations & Maintenance',
    heroTitle: 'Plant Operations & Maintenance. Steady daily performance across shifts.',
    subtitle: 'Trained plant operators, daily water lab logs, and membrane care',
    description:
      'Experienced plant operators manage chemical dosing, filter press dewatering cycles, membrane CIP cleaning, and parameter shift logs so ETP, RO, and ZLD lines maintain stable operation.',
    image: '/images/water_reuse_sample.webp',
    bullets: [
      'Dedicated shift operators and engineering supervision on site',
      'Daily logging across pH, TDS, COD, membrane differential pressure & permeate flow',
      'Filter press sludge dewatering management and chemical preparation',
      'Scheduled RO and UF clean-in-place cycles to preserve element life',
    ],
    approachTitle: 'Tailored around site hours',
    approachText: 'Full-shift plant operation teams tailored to your factory production schedule.',
  },
  {
    code: '02 · AMC',
    shortCode: 'AMC',
    slug: 'annual-maintenance-contract',
    title: 'Annual Maintenance Contract',
    heroTitle: 'Annual Maintenance Contracts. Preventive care & priority support.',
    subtitle: 'Scheduled preventive inspections, calibration, and breakdown support',
    description:
      'Structured preventive visits cover high-pressure pumps, blowers, dosing systems, pressure vessels, control panels, and flow/quality instruments under clear annual maintenance terms.',
    image: '/images/membrane_ro_skid.webp',
    bullets: [
      'Planned monthly or quarterly mechanical and electrical audits',
      'Sensor calibration across pH, ORP, conductivity, and flowmeters',
      'Seal, bearing, valve, and dosing diaphragm preventive maintenance',
      'Priority troubleshooting support across Tamil Nadu and India',
    ],
    approachTitle: 'Predictable uptime',
    approachText: 'Scheduled preventive maintenance visits backed by our Tiruppur engineering desk.',
  },
  {
    code: '03 · DEWATERING',
    shortCode: 'DEWATERING',
    slug: 'sludge-dewatering-equipment',
    title: 'Sludge Dewatering & Plant Upgrades',
    heroTitle: 'Sludge Dewatering & Plant Upgrades. Filter presses & brownfield retrofits.',
    subtitle: 'Filter presses, membrane retrofits, and capacity debottlenecking',
    description:
      'We manufacture and supply plate-and-frame filter presses, multi-disc screw presses, fine-bubble diffuser grids, and stainless-steel cartridge filter housings for new and brownfield upgrades.',
    image: '/images/treatment_etp_clarifier.webp',
    bullets: [
      'Mild-steel & polypropylene filter presses sized to plant sludge throughput',
      'Continuous multi-disc screw presses for oily and biological sludges',
      'Diffused aeration and tube-settler clarifier mechanism retrofits',
      'Fabricated stainless-steel bag and jumbo cartridge filter housings',
    ],
    approachTitle: 'Built for corrosive streams',
    approachText: 'Custom-sized presses, housings, and retrofits engineered for industrial sludge.',
  },
  {
    code: '04 · CHEMICALS',
    shortCode: 'CHEMICALS',
    slug: 'spares-consumables-chemicals',
    title: 'Treatment Chemicals, Spares & Consumables',
    heroTitle: 'Treatment Chemicals & Spares. Reliable stock via Sri Sastha Traders.',
    subtitle: 'Coagulants, antiscalants, RO membranes, filter press cloths & spares',
    description:
      'Supported by Sri Sastha Traders in Murugampalayam, Tiruppur, we supply bulk Poly Aluminium Chloride (PAC), cationic/anionic polyelectrolytes, RO antiscalants, membranes, filter cloths, and pump spares.',
    image: '/images/water_reuse_sample.webp',
    bullets: [
      'Poly Aluminium Chloride (PAC) and specialized ETP decolorants',
      'Cationic & anionic polyelectrolytes for clarifiers and filter presses',
      'RO antiscalants, biocides, and membrane CIP cleaning formulations',
      'RO/UF membranes, micron cartridges, filter press cloths & dosing spares',
    ],
    approachTitle: 'Prompt regional dispatch',
    approachText: 'Single-source chemical and consumable replenishment from our Tiruppur depot.',
  },
]

export const MARQUEE_SECTORS = [
  'Textile Dyeing & Bleaching',
  'Knitwear Wet Processing',
  'Garment Washing & Finishing',
  'Fabric Printing & Sizing Mills',
  'Food, Dairy & Agro Processing',
  'Engineering & Surface Finishing',
  'Boiler & Cooling Tower Makeup',
  'Commercial & Campus Sewage Reuse',
]

export const ARCHITECTURE_PILLARS = [
  {
    step: '01 · TREAT',
    accent: 'text-[#1F6F9B]',
    title: 'Clarify industrial effluent',
    description:
      'Balance flow surges and remove color, suspended solids, oils, and biological organics through ETP and MBR stages.',
  },
  {
    step: '02 · RECOVER',
    accent: 'text-[#092668]',
    title: 'Reclaim permeate & condensate',
    description:
      'Separate dissolved salts cleanly using Reverse Osmosis and Multiple Effect Evaporation to maximize usable water return.',
  },
  {
    step: '03 · REUSE & DEWATER',
    accent: 'text-[#407816]',
    title: 'Reuse water & solidify salts',
    description:
      'Route verified soft water back to production while compacting sludge with filter presses and drying salts via ATFD.',
  },
]

export const PIPELINE_STAGES = [
  {
    num: '01',
    code: 'INLET',
    subtitle: 'Inlet and flow equalization',
    title: 'Raw Effluent',
    description:
      'Industrial wastewater enters from production lines with variable flow rates, temperature shifts, suspended fibers, dissolved salts, and fluctuating pH.',
    separated: 'Coarse debris, lint fibers, and flow/pH surges balanced in holding tanks',
    state: 'Raw mixed stream · Elevated COD, color & variable pH',
    recovery: 'Baseline feed stream (characterised via water analysis)',
    image: '/images/treatment_etp_clarifier.webp',
    clarity: 34,
    barGradient: 'from-[#8A6949] to-[#1F6F9B]',
    specSlug: null,
  },
  {
    num: '02',
    code: 'ETP',
    subtitle: 'Chemical and biological treatment',
    title: 'Effluent Treatment Plant',
    description:
      'Physico-chemical dosing precipitates dyes and colloidal dirt while biological reactors reduce biodegradable organics prior to membrane separation.',
    separated: 'Suspended solids, color, oils & grease, and biodegradable organics',
    state: 'Clarified & neutralized biological effluent',
    recovery: 'Indicative primary & biological clarification stage',
    image: '/images/treatment_etp_clarifier.webp',
    clarity: 34,
    barGradient: 'from-[#8A6949] to-[#1F6F9B]',
    specSlug: 'etp',
  },
  {
    num: '03',
    code: 'MBR',
    subtitle: 'Biological digestion with fine membrane separation',
    title: 'Membrane Bioreactor',
    description:
      'Submerged fine-pore membranes retain active biomass directly inside the bioreactor, producing clarified low-turbidity permeate suitable for RO.',
    separated: 'Fine colloidal biomass, bacteria & residual suspended solids',
    state: 'Clarified permeate prepared for Reverse Osmosis',
    recovery: 'Indicative low-SDI permeate feed (site-dependent)',
    image: '/assets/mbr_membrane_cassette_1796903208752-BxHLV1IT.jpg',
    clarity: 58,
    barGradient: 'from-[#1F6F9B] to-[#3B8BB8]',
    specSlug: 'mbr',
  },
  {
    num: '04',
    code: 'RO',
    subtitle: 'High-pressure desalination',
    title: 'Reverse Osmosis',
    description:
      'Multi-stage pressurized RO membranes separate dissolved salts cleanly, yielding soft process water alongside a smaller concentrated reject stream.',
    separated: 'Dissolved salts (TDS), hardness ions & residual organics',
    state: 'Soft process permeate plus concentrated brine reject',
    recovery: 'Indicative 75–85% permeate recovery (depends on feed TDS)',
    image: '/images/membrane_ro_skid.webp',
    clarity: 80,
    barGradient: 'from-[#1F6F9B] to-[#092668]',
    specSlug: 'ro',
  },
  {
    num: '05',
    code: 'MEE',
    subtitle: 'Multiple-effect thermal evaporation',
    title: 'Multiple Effect Evaporator',
    description:
      'Evaporates concentrated RO brine under vacuum while cascading latent steam heat across effects to recover clean distilled condensate.',
    separated: 'Distilled water vapor from high-salinity brine concentrate',
    state: 'Low-TDS cooled condensate plus thickened slurry',
    recovery: 'Indicative condensate recovery from reject brine',
    image: '/images/evaporator_zld_system.webp',
    clarity: 90,
    barGradient: 'from-[#092668] to-[#1F6F9B]',
    specSlug: 'mee',
  },
  {
    num: '06',
    code: 'ATFD',
    subtitle: 'Agitated thin-film drying',
    title: 'Agitated Thin Film Dryer',
    description:
      'Heated rotary wiper blades spread dense evaporator slurry across a steam-jacketed wall to evaporate remaining moisture into dry solid salts.',
    separated: 'Residual moisture from crystallized mixed salts',
    state: 'Bagged dry solid salts with minimal liquid carryover',
    recovery: 'Solid salt residue stage (site-dependent composition)',
    image: '/assets/atfd_dryer_unit_1796903210187-DT2-dApg.jpg',
    clarity: 96,
    barGradient: 'from-[#1F6F9B] to-[#407816]',
    specSlug: 'atfd',
  },
  {
    num: '07',
    code: 'REUSE',
    subtitle: 'Verified production & utility reuse',
    title: 'Recovered Water',
    description:
      'Tested permeate and condensate that meet target water quality parameters are routed back to production, boilers, cooling towers, or approved reuse.',
    separated: 'Inline quality verification prior to utility distribution',
    state: 'Tested soft water routed for production or utility reuse',
    recovery: 'Indicative closed-loop recovery (dependent on feedwater & testing)',
    image: '/images/treatment_etp_clarifier.webp',
    clarity: 34,
    barGradient: 'from-[#8A6949] to-[#1F6F9B]',
    specSlug: 'zld',
    ctaCode: 'REUSE',
  },
]
