export const PACKAGES = [
  {
    id: "excel-mis",
    name: "Excel & MIS",
    priceLabel: "₹7,999",
    tag: "For growing teams",
    desc: "Clean reporting and clear monthly performance visibility.",
    features: [
      "Excel data cleaning & consolidation",
      "One management dashboard",
      "Sales and monthly performance summary",
      "Up to 2 data sources",
      "2 revision rounds",
    ],
  },
  {
    id: "power-bi",
    name: "Power BI Dashboard",
    priceLabel: "₹19,999",
    tag: "Most popular",
    popular: true,
    desc: "Interactive dashboards that help teams make faster decisions.",
    features: [
      "Data cleaning and modelling",
      "Up to 3 dashboard pages",
      "10–15 business KPIs",
      "DAX measures and filters",
      "Handover walkthrough + 15-day bug support",
    ],
  },
  {
    id: "advanced-bi",
    name: "Advanced BI",
    priceLabel: "₹39,999",
    tag: "For complex reporting",
    desc: "A connected BI solution across multiple business data sources.",
    features: [
      "Multiple data sources / SQL integration",
      "Up to 5 dashboard pages",
      "20–30 business KPIs",
      "Refresh configuration",
      "Documentation + 30-day bug support",
    ],
  },
  {
    id: "monthly-support",
    name: "Monthly BI Support",
    priceLabel: "₹4,999/mo",
    tag: "Recurring support",
    desc: "Ongoing dashboard maintenance and reporting assistance.",
    features: [
      "Monthly dashboard health check",
      "Minor report changes",
      "Data validation support",
      "Monthly review call",
      "Scope agreed before kickoff",
    ],
  },
] as const;

export const PACKAGE_MAP = Object.fromEntries(PACKAGES.map((p) => [p.id, p]));
