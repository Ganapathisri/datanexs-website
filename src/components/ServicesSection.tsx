"use client";

import { useState } from "react";
import { BarChart3, Database, FileSpreadsheet, Sparkles } from "lucide-react";

type SectionTab = "services" | "samples";
type ToolTab = "powerbi" | "tableau";

export default function ServicesSection() {
  const [sectionTab, setSectionTab] = useState<SectionTab>("services");
  const [toolTab, setToolTab] = useState<ToolTab>("powerbi");

  return (
    <section id="enquiry" className="mx-auto max-w-6xl px-6 py-16">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-4xl font-bold tracking-tight text-slate-900">
            Analytics that works{" "}
            <span className="text-blue-600">for your business.</span>
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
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
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <BarChart3 className="h-5 w-5" />
            </div>
            <h3 className="mt-6 text-lg font-semibold text-slate-900">
              Power BI &amp; Tableau
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Interactive dashboards, KPI tracking, executive reporting and data
              storytelling.
            </p>
            <div className="mt-6 flex items-center gap-4 text-sm font-medium">
              <a href="#enquiry" className="text-blue-600 hover:underline">
                Discuss dashboard →
              </a>
              <button
                type="button"
                onClick={() => {
                  setSectionTab("samples");
                  setToolTab("powerbi");
                }}
                className="text-slate-600 underline underline-offset-4 hover:text-slate-900"
              >
                View samples
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Database className="h-5 w-5" />
            </div>
            <h3 className="mt-6 text-lg font-semibold text-slate-900">
              SQL &amp; Data Solutions
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Query development, data modelling, validation and reliable
              reporting datasets.
            </p>
            <a
              href="#enquiry"
              className="mt-6 inline-block text-sm font-medium text-blue-600 hover:underline"
            >
              Discuss data needs →
            </a>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <h3 className="mt-6 text-lg font-semibold text-slate-900">
              Excel &amp; MIS Automation
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Reduce manual work with structured reports, automated summaries and
              templates.
            </p>
            <a
              href="#enquiry"
              className="mt-6 inline-block text-sm font-medium text-blue-600 hover:underline"
            >
              Automate reporting →
            </a>
          </div>
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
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
                    Includes Sales &amp; Revenue MTD, D2C E-Commerce P&amp;L,
                    and Subscription &amp; Churn views.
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
                    Includes regional branch revenue tracking, channel margin
                    tables, and growth trends.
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
