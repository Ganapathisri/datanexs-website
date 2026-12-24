"use client";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  LineChart,
  Mail,
  Menu,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { PACKAGES } from "@/lib/packages";

export default function Home() {
  const [selected, setSelected] = useState("power-bi");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [menu, setMenu] = useState(false);
  const chosen = useMemo(() => PACKAGES.find((p) => p.id === selected)!, [selected]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, packageId: selected }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not submit enquiry.");
      setMessage(
        `Enquiry received! Your reference ID is ${data.enquiryId}. We have notified Datanexs and emailed a confirmation to ${payload.email}.`
      );
      form.reset();
    } catch (err: any) {
      setMessage(err.message || "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <header className="nav wrap">
        <a className="brand" href="#">
          <span className="brand-mark"><BarChart3 size={25} /></span>   
          <span>Datanexs<small>ANALYTICS • BI • CONSULTING</small></span>
        </a>
        <button className="mobile-menu" onClick={() => setMenu(!menu)} aria-label="Toggle menu">
          {menu ? <X /> : <Menu />}
        </button>
        <nav className={menu ? "open" : ""}>
          <a href="#services">Services</a>
          <a href="#packages">Packages</a>
          <a href="#process">How it works</a>
          <a href="#about">About</a>
          <a className="nav-cta" href="#enquiry">Send Enquiry <ArrowRight size={16} /></a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-grid wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse" /> DATA THAT MOVES BUSINESS FORWARD</div>
            <h1>Turn your data into <em>better decisions.</em></h1>
            <p className="hero-sub">
              Practical analytics, powerful dashboards and reporting automation for businesses in India and worldwide.
            </p>
            <div className="hero-actions">
              <a className="btn primary" href="#enquiry">Request a Quote <ArrowRight size={17} /></a>
              <a className="btn secondary" href="https://wa.me/919600058186" target="_blank">
                <MessageCircle size={17} /> WhatsApp
              </a>
            </div>
            <div className="trust-row">
              <span><ShieldCheck size={16} /> Scope confirmed before work begins</span>
              <span><Sparkles size={16} /> Built around your KPIs</span>
            </div>
          </div>

          <div className="dashboard-art">
            <div className="dash-top">
              <div><span className="tiny-label">BUSINESS OVERVIEW</span><h3>Performance snapshot</h3></div>
              <span className="live-pill">● SAMPLE VIEW</span>
            </div>
            <div className="metric-row">
              <div className="metric"><small>Total revenue</small><strong>₹48.6L</strong><span className="up">↗ 12.8%</span></div>
              <div className="metric"><small>Active customers</small><strong>8,420</strong><span className="up">↗ 8.4%</span></div>
            </div>
            <div className="chart-card">
              <div className="chart-head"><b>Revenue trend</b><small>Illustrative data</small></div>
              <div className="bars">{[35,48,40,65,52,78,61,88,70,96,77,100].map((v,i)=><i key={i} style={{height:v+"%"}}/>)}</div>
              <div className="months"><span>JAN</span><span>MAR</span><span>MAY</span><span>JUL</span><span>SEP</span><span>DEC</span></div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section wrap">
        <div className="section-heading">
          <span className="eyebrow">WHAT WE DO</span>
          <h2>Analytics that works<br /><em>for your business.</em></h2>
          <p>From spreadsheet automation to executive BI dashboards, we turn disconnected data into a clear operating picture.</p>
        </div>
        <div className="service-grid">
          <article className="service-card">
            <span className="icon-box"><LineChart /></span>
            <h3>Power BI & Tableau</h3>
            <p>Interactive dashboards, KPI tracking, executive reporting and data storytelling.</p>
            <a href="#enquiry">Discuss dashboard <ArrowRight size={15} /></a>
          </article>
          <article className="service-card">
            <span className="icon-box"><Database /></span>
            <h3>SQL & Data Solutions</h3>
            <p>Query development, data modelling, validation and reliable reporting datasets.</p>
            <a href="#enquiry">Discuss data needs <ArrowRight size={15} /></a>
          </article>
          <article className="service-card">
            <span className="icon-box"><FileSpreadsheet /></span>
            <h3>Excel & MIS Automation</h3>
            <p>Reduce manual work with structured reports, automated summaries and templates.</p>
            <a href="#enquiry">Automate reporting <ArrowRight size={15} /></a>
          </article>
        </div>
      </section>

      <section id="packages" className="packages-section">
        <div className="wrap">
          <div className="section-heading centered">
            <span className="eyebrow">INDICATIVE PACKAGES</span>
            <h2>Choose the right <em>starting point.</em></h2>
            <p>No upfront payment required. Share your requirements and get a tailored quotation.</p>
          </div>
          <div className="package-grid">
            {PACKAGES.map((p) => (
              <article key={p.id} className={"package-card " + ("popular" in p && p.popular ? "featured" : "")}>
                {"popular" in p && p.popular && <div className="popular-label">MOST POPULAR</div>}
                <span className="package-tag">{p.tag}</span>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="price"><strong>{p.priceLabel}</strong><span>starting price</span></div>
                <ul>{p.features.map((f) => <li key={f}><CheckCircle2 size={16} />{f}</li>)}</ul>
                <button
                  className={"popular" in p && p.popular ? "btn primary full" : "btn outline full"}
                  onClick={() => {
                    setSelected(p.id);
                    document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Enquire now <ArrowRight size={16} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="wrap about-inner">
          <div><span className="eyebrow">ABOUT DATANEXS</span><h2>Business context first.<br /><em>Technology second.</em></h2></div>
          <div>
            <p>Datanexs is an analytics and business intelligence consulting practice founded by <b>Selvaganapathi Sekar</b>, based in Chennai, India, serving clients in India and internationally.</p>
            <p>With 9+ years of professional analytics experience, the focus is on useful reporting, dependable data and dashboards that answer real business questions.</p>
            <div className="founder-sign">Selvaganapathi Sekar <small>Founder · Datanexs</small></div>
          </div>
        </div>
      </section>

      <section id="enquiry" className="section wrap order-section">
        <div className="section-heading">
          <span className="eyebrow">SEND AN ENQUIRY</span>
          <h2>Tell us what your business <em>needs.</em></h2>
          <p>Your enquiry goes directly to our Admin Inbox and triggers an instant email confirmation. No payment is collected on this website.</p>
        </div>

        <form className="order-form" onSubmit={submit}>
          <div className="form-intro">
            <div><b>Project enquiry</b><small>Fields marked * are required</small></div>
            <span className="secure"><Mail size={15} /> Email + Inbox</span>
          </div>
          <div className="form-grid">
            <label>Full name *<input name="name" required placeholder="Your name" /></label>
            <label>Business email *<input name="email" type="email" required placeholder="name@company.com" /></label>
            <label>WhatsApp / phone *<input name="phone" required placeholder="+91 98765 43210" /></label>
            <label>Company name<input name="company" placeholder="Your company" /></label>
            <label>Country *<input name="country" required defaultValue="India" /></label>
            <label>Industry
              <select name="industry" defaultValue="">
                <option value="" disabled>Select industry</option>
                {["Manufacturing","Retail / E-commerce","Wholesale / Distribution","Media & Entertainment","Finance","Healthcare","Education","Other"].map((x)=><option key={x}>{x}</option>)}
              </select>
            </label>
            <label className="wide">Interested package *
              <select value={selected} onChange={(e) => setSelected(e.target.value)}>
                {PACKAGES.map((p) => <option value={p.id} key={p.id}>{p.name} — {p.priceLabel}</option>)}
              </select>
            </label>
            <label>Estimated budget
              <select name="budget" defaultValue="Not sure yet">
                <option>Not sure yet</option>
                <option>Under ₹10,000</option>
                <option>₹10,000 – ₹25,000</option>
                <option>₹25,000 – ₹50,000</option>
                <option>₹50,000+</option>
              </select>
            </label>
            <label>Preferred tools
              <select name="tools" defaultValue="Not sure yet">
                <option>Not sure yet</option><option>Power BI</option><option>Tableau</option><option>Excel</option><option>Looker / Looker Studio</option><option>SQL / Database</option><option>Multiple tools</option>
              </select>
            </label>
            <label className="wide">Expected timeline
              <select name="timeline" defaultValue="Flexible">
                <option>Flexible</option><option>Within 1 week</option><option>2–3 weeks</option><option>Within 1 month</option><option>Urgent – discuss</option>
              </select>
            </label>
            <label className="wide">Project requirements *
              <textarea name="requirements" required rows={5} placeholder="Describe your business problem, current reports, data sources, KPIs and expected outcome..." />
            </label>
            <label className="wide">Additional notes (optional)
              <textarea name="additional" rows={3} placeholder="Any constraints, references or preferred contact time." />
            </label>
          </div>
          <div className="order-total">
            <div><small>Selected package</small><b>{chosen.name}</b></div>
            <div className="total-price"><small>Indicative starting price</small><strong>{chosen.priceLabel}</strong></div>
          </div>
          <button className="btn primary full pay-btn" disabled={busy}>
            {busy ? "Submitting enquiry…" : <>Submit Project Enquiry <ArrowRight size={17} /></>}
          </button>
          {message && <div className="notice" role="status">{message}</div>}
        </form>
      </section>

      <footer className="footer">
                                                                                <div className="wrap footer-inner">
                                                                                <div className="brand footer-brand">
                                                                                  <img src="/logo.png" alt="Datanexs" className="brand-logo" />
                                                                                  <span>Datanexs<small>ANALYTICS • BI • CONSULTING</small></span>
                                                                                </div>
          <div className="footer-contact">
            <a href="mailto:Datanexs.digital@gmail.com">Datanexs.digital@gmail.com</a>
            <a href="https://wa.me/919600058186" target="_blank">WhatsApp: +91 96000 58186</a>
            <span>Chennai, India · Serving globally</span>
          </div>
          <div className="footer-bottom">
            © {new Date().getFullYear()} Datanexs. All rights reserved.
            <a href="/admin">Admin Inbox</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
