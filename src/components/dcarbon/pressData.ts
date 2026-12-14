export type PressCategory =
  | "All Categories"
  | "Solar Owners"
  | "Industry Partners"
  | "REC Buyers";

export interface PressSection {
  id: string;
  label: string;
  paragraphs?: string[];
  bullets?: string[];
  callout?: string;
  inlineImageAfter?: {
    src: string;
    alt: string;
  };
}

export interface PressFaqItem {
  q: string;
  a: string;
}

export interface PressRelease {
  id: string;
  category: Exclude<PressCategory, "All Categories">;
  date: string;
  headline: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  sections: PressSection[];
  faqs?: PressFaqItem[];
}

export const PRESS_RELEASES: PressRelease[] = [
  {
    id: "solar-power-savings",
    category: "Industry Partners",
    date: "January 15, 2024",
    headline: "Solar Power Savings for California Homeowners",
    excerpt:
      "Choosing rooftop solar is a smart move for Californians, especially when paired with storage and certified Renewable Energy Certificates (RECs) under NEM 3.0.",
    image: "/projects/rec-website/solar-owners/residential.jpg",
    imageAlt: "Modern California home with rooftop and pergola solar arrays",
    sections: [
      {
        id: "overview",
        label: "Solar Power Savings for California Homeowners",
        paragraphs: [
          "Choosing rooftop solar is a smart move for Californians, especially if you drive an electric vehicle (EV). Solar power not only lowers energy costs but also has strong support from the state. This has made California a top solar producer in the U.S., covering about 29% of the nation’s solar power.",
          "Yet, with recent policy changes like Net Energy Metering (NEM) 3.0, fully eliminating your bill has become harder. Now, combining solar with energy storage (like batteries) and generating Renewable Energy Certificates (RECs) is key to getting the most financial gain. Programs like the Federal Solar Tax Credit—cutting 30% off the installation cost through income tax benefits—and California’s own rebate program for solar batteries under the Self-Generation Incentive Program (SGIP) are vital. These incentives are creating the path for a sustainable energy future in California and reaching our 100% renewable energy targets.",
        ],
      },
      {
        id: "key-takeaways",
        label: "Key Takeaways",
        bullets: [
          "California produces about 29% of the USA’s total solar energy.",
          "Net Energy Metering 3.0 has reduced the direct utility bill export returns on solar power.",
          "The Federal Solar Tax Credit allows a 30% cost reduction on total installation.",
          "California’s SGIP provides rebates for solar battery installations.",
          "Incentives like SGIP for battery storage and REC generation are crucial for maximizing savings with solar power.",
        ],
        callout:
          "Want more info on solar incentives such as REC generation and their benefits? Call our specialists at 858-888-0679.",
      },
      {
        id: "california-incentives",
        label: "Understanding California's Solar Incentives",
        paragraphs: [
          "California homeowners have much to gain from solar incentives aimed at encouraging the use of renewable energy. Included in these incentives are the Federal Solar Tax Credit, the Self-Generation Incentive Program (SGIP), and Net Metering. Each of these offers unique benefits to those who choose to go solar. With DCarbon’s Solar Target program, solar owners can now also benefit from the generation of Renewable Energy Certificates (RECs) more easily.",
        ],
      },
      {
        id: "federal-tax-credit",
        label: "Federal Solar Tax Credit",
        paragraphs: [
          "The Federal Solar Tax Credit, or Investment Tax Credit (ITC), plays a huge role in California’s solar benefits. It lets homeowners deduct 30% of their solar panel installation cost from their federal taxes. The benefit stays at 30% through 2032, stepping down to 26% in 2033 and 22% in 2034 before expiring in 2035.",
          "A significant portion—64% of recent solar buyers in California—have used this credit. While it requires federal tax liability to claim in full, any unused credit rolls forward into subsequent tax years, making going solar far more affordable.",
        ],
      },
      {
        id: "sgip",
        label: "Self-Generation Incentive Program (SGIP)",
        paragraphs: [
          "The Self-Generation Incentive Program (SGIP) is overseen by the California Public Utilities Commission (CPUC) and serves as a key driver of clean-energy resilience by offering rebates for solar battery storage systems. Homeowners living in high fire-threat districts or qualifying communities can receive rebates up to $200+ per kWh of stored energy depending on system size—improving energy independence and protection during grid outages.",
        ],
      },
      {
        id: "net-metering",
        label: "Net Metering",
        paragraphs: [
          "Net metering stands as a foundational element of California’s solar incentives. The Net Energy Metering (NEM) program allows solar system owners to earn bill credits for excess clean energy sent back to the grid. Key net metering tariffs are operated by utilities including LADWP, Pacific Gas & Electric (PG&E), San Diego Gas & Electric (SDG&E), and Southern California Edison (SCE).",
          "Even though updated export rates under NEM 3.0 lowered the value of midday exports compared to legacy tariffs, pairing rooftop solar with battery storage and certified REC monetization continues to deliver compelling long-term financial and environmental returns.",
        ],
      },
      {
        id: "solar-target-recs",
        label:
          "DCarbon Solutions Solar Target program and Renewable Energy Certificates",
        paragraphs: [
          "DCarbon Solutions developed the Solar Target program to help offset reduced utility export incentives and strengthen residential solar economics across California. The Solar Target program allows homeowners to accumulate points for verified renewable energy produced and exported to the grid—with each kWh of surplus solar generation earning 1 point.",
          "Under the program, DCarbon registers each qualifying solar system to track utility-verified production and generate serialized Renewable Energy Certificates (RECs). By bundling thousands of distributed solar rooftops together, DCarbon places certified REC packages with utilities and corporations working toward 100% renewable energy goals. Participants redeem their points for cash or rewards—unlocking up to $1,000+ per year depending on system size and market conditions without changing how their home operates.",
        ],
      },
      {
        id: "cut-costs",
        label: "How does solar power help cut costs for homeowners in California",
        paragraphs: [
          "Solar power is a proven hedge for California homeowners against utility rate surges and volatile fuel prices. Even following April 2023’s NEM 3.0 transition, well-sized solar installations can save households tens of thousands of dollars over a 25-year system lifespan.",
          "Layering federal and state incentives—including the 30% Federal ITC, SGIP battery rebates ($150–$200/kWh), DAC-SASH low-income incentives, and California PACE financing—significantly reduces net upfront cost. With modern residential systems averaging roughly $12,600–$17,100 before incentives and solar batteries shifting surplus daytime generation to evening peak hours, homeowners achieve rapid payback periods while unlocking incremental quarterly revenue through certified TRECs.",
        ],
        inlineImageAfter: {
          src: "/projects/rec-website/careers/why-impact.jpg",
          alt: "California residential neighborhood equipped with high-efficiency rooftop solar panels",
        },
      },
      {
        id: "conclusion",
        label: "Conclusion",
        paragraphs: [
          "California leads the nation in residential solar adoption, with nearly 2 million homes powered by rooftop panels. Beyond monthly electricity bill reductions and federal tax credits, real estate data across Southern California shows homes with owned solar systems sell for an average premium of roughly 4.1%.",
          "By combining rooftop generation, smart storage, utility bill credits, and DCarbon’s zero-upfront-cost TREC monetization program, California homeowners turn clean energy independence into a durable financial asset while powering a 100% renewable grid.",
        ],
      },
    ],
    faqs: [
      {
        q: "How does solar power help cut costs for homeowners in California?",
        a: "Solar power slashes electricity bills by generating low-cost clean energy on site, reducing exposure to utility rate hikes. Federal and state incentives reduce upfront installation costs, while net metering and certified RECs reward excess energy exported to the grid.",
      },
      {
        q: "What are the financial benefits of installing solar panels in California?",
        a: "Homeowners enjoy lower monthly electricity bills, stronger property resale value, federal and state incentives like the 30% ITC and SGIP storage rebates, plus recurring TREC revenue through DCarbon.",
      },
      {
        q: "How does the Federal Solar Tax Credit (ITC) work?",
        a: "The Federal Solar Tax Credit provides a 30% tax credit on eligible solar installation costs deducted directly from federal income taxes. Any unused credit carries forward to future tax years before stepping down after 2032.",
      },
      {
        q: "What is California's Self-Generation Incentive Program (SGIP)?",
        a: "California’s SGIP offers rebates for installing home battery storage alongside solar—lowering upfront storage costs, strengthening outage resilience, and unlocking additional savings during peak tariff hours.",
      },
      {
        q: "What is net metering and how does it benefit homeowners?",
        a: "Net metering allows solar homeowners to receive utility bill credits for surplus clean electricity exported to the local grid, lowering overall monthly energy expenses.",
      },
      {
        q: "Are there property tax exclusions for solar panel installations in California?",
        a: "California’s active solar energy system property tax exclusion prevents newly installed residential solar systems from increasing your assessed home property taxes.",
      },
      {
        q: "How can homeowners in low-income households benefit from solar power installations?",
        a: "Programs such as DAC-SASH provide substantial upfront incentives for qualifying low-income households—dramatically lowering or covering installation costs so clean solar energy is accessible to everyone.",
      },
      {
        q: "Are renewable energy certificates (RECs) part of the incentives available in California?",
        a: "Yes. RECs represent the verified environmental attributes of every 1,000 kWh (1 MWh) of clean solar electricity generated. Through DCarbon Solutions, California homeowners can certify and monetize those RECs at zero upfront cost.",
      },
    ],
  },
  {
    id: "instapull-connectivity",
    category: "Solar Owners",
    date: "February 18, 2026",
    headline:
      "DCarbon Expands Zero-Hardware InstaPull Connectivity Across California Solar Utilities",
    excerpt:
      "Homeowners and commercial operators across PG&E, SCE, and SDG&E can now authorize automated interval meter sync in under two minutes to unlock quarterly TREC revenue.",
    image: "/projects/rec-website/help-center/guide-technical.jpg",
    imageAlt: "Solar field engineer reviewing automated utility telemetry",
    sections: [
      {
        id: "overview",
        label: "Zero-Hardware Utility Connectivity",
        paragraphs: [
          "SAN DIEGO, CA — DCarbon Solutions today announced expanded InstaPull OAuth utility integration coverage across California’s major Investor-Owned Utilities, removing the need for secondary hardware meters or manual utility bill uploads.",
          "Once authorized, DCarbon’s read-only data engine automatically validates 15-minute solar export intervals for monthly WREGIS reporting—without affecting Net Energy Metering (NEM) bill credits, ITC tax benefits, or utility service plans.",
        ],
      },
      {
        id: "key-benefits",
        label: "Key Capabilities for Solar Owners",
        bullets: [
          "Two-minute secure OAuth utility meter authorization from mobile or desktop",
          "Zero extra metering hardware, truck rolls, or site downtime",
          "Automated monthly WREGIS vintage verification and quarterly statements",
        ],
      },
      {
        id: "eligibility",
        label: "Who Qualifies",
        paragraphs: [
          "Eligible residential and commercial solar installations in California and Arizona under 15 years old with Permission to Operate (PTO) can enroll free of charge and receive transparent quarterly payouts as verified TRECs settle.",
        ],
      },
    ],
  },
  {
    id: "rec-regulatory-compliance",
    category: "Industry Partners",
    date: "January 29, 2026",
    headline:
      "Unlocking the California Solar Market: How DCarbon Solutions Automates REC Regulatory Compliance",
    excerpt:
      "An overview of the platform’s success in obtaining government approvals for solar facility owners through automated CEC RPS and WREGIS document management.",
    image: "/projects/rec-website/help-center/guide-regulatory.jpg",
    imageAlt: "California residential solar array with verified utility electric meter",
    sections: [
      {
        id: "overview",
        label: "Automating CEC RPS & WREGIS Certification",
        paragraphs: [
          "SAN DIEGO, CA — DCarbon Solutions has rolled out an upgraded compliance automation layer built specifically for California solar contractors, EPCs, and third-party ownership (TPO) portfolio operators.",
          "The platform automates Permission to Operate (PTO) verification, CEC RPS eligibility documentation, and bundled WREGIS generator registration—absorbing 100% of upfront registry and Qualified Reporting Entity (QRE) overhead.",
        ],
      },
      {
        id: "partner-impact",
        label: "Impact for Solar EPCs & Portfolio Owners",
        bullets: [
          "Cuts distributed solar certification timelines to under three months",
          "Retroactively monetizes eligible installs dating back up to 13–15 years",
          "Eliminates spreadsheet tracking and manual registry submissions",
        ],
      },
    ],
  },
  {
    id: "referral-ecosystem",
    category: "REC Buyers",
    date: "January 12, 2026",
    headline:
      "DCarbon Launches Partner & Referral Ecosystem Unlocking Up to 80% Lifetime Revenue Share",
    excerpt:
      "Solar contractors, finance lenders, and TPO asset managers gain turnkey REC portfolio management, real-time performance visibility, and transparent residual splits.",
    image: "/projects/rec-website/media-center/press-referral.jpg",
    imageAlt: "Solar EPC and DCarbon partnership leads reviewing portfolio agreements",
    sections: [
      {
        id: "overview",
        label: "Unified Industry Partner Program",
        paragraphs: [
          "SAN DIEGO, CA — DCarbon Solutions introduced its unified Industry Partner Program, structured around tailored revenue-sharing models for solar EPCs (up to 35% residual share for 7 years), home-improvement lenders, sales agents, and TPO leasing portfolios (up to 80% lifetime revenue split).",
        ],
      },
      {
        id: "scale",
        label: "Institutional Pricing Power",
        paragraphs: [
          "By aggregating distributed residential and commercial assets into institutional tranches, DCarbon commands stronger market pricing than individual solar systems can achieve independently—while delivering zero-cost portfolio health dashboards and early inverter-downtime alerts.",
        ],
      },
    ],
  },
  {
    id: "community-choice-aggregators",
    category: "Solar Owners",
    date: "December 19, 2025",
    headline:
      "California Community Choice Aggregators Tap Distributed Solar TRECs Ahead of 2027 RPS Mandates",
    excerpt:
      "As California RPS targets climb toward 52% renewables by 2027, CCAs and utilities are securing local, WREGIS-verified small-scale solar certificates.",
    image: "/projects/rec-website/media-center/press-cca.jpg",
    imageAlt: "Sunlit California town community rooftops equipped with distributed solar panels",
    sections: [
      {
        id: "overview",
        label: "Rising 2027 California RPS Demand",
        paragraphs: [
          "SAN DIEGO, CA — With California’s Renewables Portfolio Standard (RPS) rising to 52% by 2027 and 60% by 2030, demand for verifiable in-state renewable attributes has driven forward TREC pricing up more than 2x year-over-year.",
        ],
      },
      {
        id: "community-value",
        label: "Local Community Solar Provenance",
        paragraphs: [
          "DCarbon works directly with California Community Choice Aggregators (CCAs), load-serving entities, and REC brokers to deliver book-and-claim PCC3 compliance RECs sourced directly from California households and local businesses—carrying monthly vintage and utility-territory provenance.",
        ],
      },
    ],
  },
  {
    id: "renewable-energy-certificates",
    category: "REC Buyers",
    date: "November 14, 2025",
    headline:
      "Verified Distributed Solar RECs Power Transparent Scope 2 & Circular-Economy ESG Reporting",
    excerpt:
      "Corporate RE100 buyers and ESG advisors adopt time-and-location California distributed solar certificates with end-to-end WREGIS retirement audit trails.",
    image: "/projects/rec-website/media-center/press-recs.jpg",
    imageAlt: "Contemporary sustainable California corporate headquarters with rooftop solar canopies",
    sections: [
      {
        id: "overview",
        label: "Audit-Ready Scope 2 Decarbonization",
        paragraphs: [
          "SAN DIEGO, CA — Corporate energy managers preparing for stricter Scope 2 hourly matching and RE100 reporting standards are increasingly turning to distributed solar RECs that combine regulatory rigor with measurable community impact.",
          "DCarbon Solutions provides optional Green-e Energy certification alongside granular time-and-location generation logs, ensuring every retired WREGIS certificate tells an auditable, circular-economy story supporting California families and small businesses.",
        ],
      },
    ],
  },
];
