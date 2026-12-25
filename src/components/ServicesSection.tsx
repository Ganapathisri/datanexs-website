"use client";

import { useState } from "react";
import { BarChart3, Database, FileSpreadsheet, Sparkles } from "lucide-react";

type SectionTab = "services" | "samples";
type ToolTab = "powerbi" | "tableau";

export default function ServicesSection() {
  const [sectionTab, setSectionTab] = useState<SectionTab>("services");
  const [toolTab, setToolTab] = useState<ToolTab>("powerbi");

  return (
    <section id="services" className="section wrap">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="section-heading">
          <span className="eyebrow">WHAT WE DO</span>
          <h2>
            Analytics that works
            <br />
            <em>for your business.</em>
          </h2>
          <p>
            From spreadsheet automation to executive BI dashboards, we turn
            disconnected data into a clear operating picture.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Services and sample dashboards"
          className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={sectionTab === "services"}
            onClick={() => setSectionTab("services")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              sectionTab === "services"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Services
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={sectionTab === "samples"}
            onClick={() => setSectionTab("samples")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition ${
              sectionTab === "samples"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Sparkles className="h-4 w-4" />
            Sample Dashboards
          </button>
        </div>
      </div>

      {sectionTab === "services" ? (
        <div className="service-grid mt-8">
          <article className="service-card">
            <span className="icon-box">
              <BarChart3 />
            </span>
            <h3>Power BI &amp; Tableau</h3>
            <p>
              Interactive dashboards, KPI tracking, executive reporting and data
              storytelling.
            </p>
            <div className="mt-4 flex items-center gap-4">
              <a href="#enquiry">Discuss dashboard →</a>
              <button
                type="button"
                onClick={() => {
                  setSectionTab("samples");
                  setToolTab("powerbi");
                }}
                className="text-sm font-semibold text-blue-600 underline underline-offset-4"
              >
                View samples
              </button>
            </div>
          </article>

          <article className="service-card">
            <span className="icon-box">
              <Database />
            </span>
            <h3>SQL &amp; Data Solutions</h3>
            <p>
              Query development, data modelling, validation and reliable
              reporting datasets.
            </p>
            <a href="#enquiry">Discuss data needs →</a>
          </article>

          <article className="service-card">
            <span className="icon-box">
              <FileSpreadsheet />
            </span>
            <h3>Excel &amp; MIS Automation</h3>
            <p>
              Reduce manual work with structured reports, automated summaries and
              templates.
            </p>
            <a href="#enquiry">Automate reporting →</a>
          </article>
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div className="inline-flex rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setToolTab("powerbi")}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  toolTab === "powerbi"
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Power BI
              </button>
              <button
                type="button"
                onClick={() => setToolTab("tableau")}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  toolTab === "tableau"
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Tableau
              </button>
            </div>

            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              Sample Data Preview
            </span>
          </div>

          {toolTab === "powerbi" ? (
            <div className="mt-6">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                <img
                  src="/images/powerbi-samples.png"
                  alt="Power BI sample dashboards: Sales MTD, D2C P&L, Subscription and Churn"
                  className="w-full object-cover"
                />
              </div>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    Power BI Executive Suite
                  </h3>
                  <p className="text-sm text-slate-600">
                    Sales &amp; Revenue MTD, D2C E-Commerce P&amp;L, and
                    Subscription &amp; Churn views.
                  </p>
                </div>
                <a
                  href="#enquiry"
                  className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Request Power BI setup →
                </a>
              </div>
            </div>
          ) : (
            <div className="mt-6">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                <img
                  src="/images/tableau-samples.png"
                  alt="Tableau sample dashboards: Revenue Tracker, D2C P&L, Subscription Metrics"
                  className="w-full object-cover"
                />
              </div>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    Tableau Analytics Portfolio
                  </h3>
                  <p className="text-sm text-slate-600">
                    Regional branch revenue tracking, channel margin tables, and
                    growth trends.
                  </p>
                </div>
                <a
                  href="#enquiry"
                  className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Request Tableau setup →
                </a>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
