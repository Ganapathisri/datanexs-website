"use client";

import { useState } from "react";

type ToolFilter = "all" | "powerbi" | "tableau";

const SHOWCASES = [
  {
    id: "powerbi",
    tool: "powerbi" as const,
    badge: "Power BI · Sample Data",
    title: "Executive BI Suite (Sales MTD, D2C P&L, Churn)",
    description:
      "Table-centric management views with period filters, net contribution margin, and retention tracking.",
    image: "/images/powerbi-samples.png",
    alt: "Datanexs Power BI sample dashboards showcase",
  },
  {
    id: "tableau",
    tool: "tableau" as const,
    badge: "Tableau · Sample Data",
    title: "Automated Revenue & Subscription Portfolio",
    description:
      "Regional branch tracking, marketplace channel breakdowns, and subscriber growth trends.",
    image: "/images/tableau-samples.png",
    alt: "Datanexs Tableau sample dashboards showcase",
  },
];

export default function SampleDashboards() {
  const [filter, setFilter] = useState<ToolFilter>("all");

  const visible =
    filter === "all" ? SHOWCASES : SHOWCASES.filter((item) => item.tool === filter);

  return (
    <section id="samples" className="mx-auto max-w-6xl px-6 py-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
            Sample Dashboards
          </p>
          <h2 className="mt-1 text-3xl font-bold text-slate-900">
            Turn Weekly Spreadsheets into Live Executive Views
          </h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            Built with anonymized sample data to show how Datanexs structures KPIs,
            filters, and P&amp;L tables for founders.
          </p>
        </div>

        <div className="flex gap-2">
          {(["all", "powerbi", "tableau"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                filter === tab
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {tab === "all" ? "All" : tab === "powerbi" ? "Power BI" : "Tableau"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {visible.map((item) => (
          <article
            key={item.id}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="aspect-video w-full overflow-hidden bg-slate-100">
              <img
                src={item.image}
                alt={item.alt}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6">
              <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                {item.badge}
              </span>
              <h3 className="mt-3 text-xl font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{item.description}</p>
              <a
                href="#enquiry"
                className="mt-4 inline-block text-sm font-semibold text-slate-900 underline underline-offset-4"
              >
                Request a 15-min report audit →
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
