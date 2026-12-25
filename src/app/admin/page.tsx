"use client";
import { useEffect, useMemo, useState } from "react";
import { BarChart3, Download, LogOut, Mail, MessageCircle, RefreshCw, Search, ShieldCheck } from "lucide-react";

// inside your page JSX:
<SampleDashboards />;

type Enquiry = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  industry: string;
  package_name: string;
  budget: string;
  tools: string;
  timeline: string;
  requirements: string;
  additional: string;
  status: string;
  is_read: boolean;
  created_at: string;
};

export default function AdminInbox() {
  const [logged, setLogged] = useState(false);
  const [email, setEmail] = useState("datanexs.digital@gmail.com");
  const [password, setPassword] = useState("");
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<Enquiry | null>(null);

  async function load() {
    const r = await fetch("/api/admin/enquiries");
    const d = await r.json();
    if (!r.ok) {
      setLogged(false);
      if (r.status !== 401) setError(d.error || "Unable to load inbox");
    } else {
      setEnquiries(d.enquiries);
      setLogged(true);
      setError("");
    }
  }

  useEffect(() => { load(); }, []);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const r = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const d = await r.json();
    if (!r.ok) { setError(d.error); return; }
    setPassword("");
    load();
  }

  async function updateEnquiry(id: string, patch: { status?: string; is_read?: boolean }) {
    const r = await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
    if (!r.ok) { setError("Could not update enquiry"); return; }
    setEnquiries((prev) => prev.map((x) => (x.id === id ? { ...x, ...patch } : x)));
    if (active?.id === id) setActive({ ...active, ...patch });
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setLogged(false);
    setEnquiries([]);
  }

  function exportCsv() {
    const header = ["ID","Date","Name","Email","Phone","Company","Country","Package","Budget","Status","Read","Requirements"];
    const rows = enquiries.map((e) => [
      e.id, e.created_at, e.name, e.email, e.phone, e.company, e.country,
      e.package_name, e.budget, e.status, e.is_read ? "Yes" : "No",
      (e.requirements || "").replace(/\r?\n/g, " "),
    ]);
    const csv = [header, ...rows].map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "datanexs-enquiries.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  const filtered = useMemo(
    () => enquiries.filter((o) =>
      `${o.id} ${o.name} ${o.email} ${o.company} ${o.package_name}`.toLowerCase().includes(query.toLowerCase())
    ),
    [enquiries, query]
  );
  const unreadCount = enquiries.filter((e) => !e.is_read).length;

  if (!logged) {
    return (
      <main className="admin-login">
        <form onSubmit={login}>
            <div className="brand">
              <img src="/logo.png" alt="Datanexs" className="brand-logo" />
              <span>Datanexs<small>ADMIN INBOX</small></span>
            </div>
            <h1>Welcome back.</h1><p>Sign in to view customer enquiries and notifications.</p>
          <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
          <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
          {error && <div className="notice">{error}</div>}
          <button className="btn primary full">Sign in securely</button>
          <a href="/" className="back-link">← Back to website</a>
        </form>
      </main>
    );
  }

  return (
    <main className="admin-shell">
      <header className="admin-top">
        <div className="brand"><span className="brand-mark"><BarChart3 /></span><span>Datanexs<small>ADMIN INBOX</small></span></div>
        <div className="admin-actions">
          <span><ShieldCheck size={15} /> {unreadCount} unread</span>
          <button onClick={exportCsv}><Download size={15} /> CSV</button>
          <button onClick={load}><RefreshCw size={15} /> Refresh</button>
          <button onClick={logout}><LogOut size={15} /> Logout</button>
        </div>
      </header>

      <div className="admin-content">
        <div className="admin-title">
          <div><span className="eyebrow">INBOX & NOTIFICATIONS</span><h1>Customer enquiries</h1></div>
          <a href="/" className="back-link">View website ↗</a>
        </div>

        <div className="admin-stats">
          <div><small>Total Enquiries</small><b>{enquiries.length}</b></div>
          <div><small>Unread</small><b>{unreadCount}</b></div>
          <div><small>New / Active</small><b>{enquiries.filter((e)=>e.status==="new"||e.status==="contacted"||e.status==="discussion").length}</b></div>
          <div><small>Completed</small><b>{enquiries.filter((e)=>e.status==="completed").length}</b></div>
        </div>

        <div className="orders-panel">
          <div className="orders-heading">
            <h2>Inbox</h2>
            <div className="searchbox"><Search size={16} /><input placeholder="Search enquiries…" value={query} onChange={(e)=>setQuery(e.target.value)} /></div>
          </div>
          {error && <div className="notice">{error}</div>}
          <div className="table-scroll">
            <table>
              <thead>
                <tr><th>Ref</th><th>Customer</th><th>Package</th><th>Budget</th><th>Status</th><th></th></tr>
              </thead>
              <tbody>
                {filtered.map((o) => (
                  <tr key={o.id} style={{ fontWeight: o.is_read ? 400 : 700, background: o.is_read ? "transparent" : "#f4f8ff" }}>
                    <td><b>{o.id}</b><small>{new Date(o.created_at).toLocaleDateString()}</small></td>
                    <td>{o.name}{!o.is_read ? " •" : ""}<small>{o.email}</small></td>
                    <td>{o.package_name}</td>
                    <td>{o.budget || "-"}</td>
                    <td>
                      <select value={o.status} onChange={(e) => updateEnquiry(o.id, { status: e.target.value })}>
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="discussion">Discussion</option>
                        <option value="quotation_sent">Quotation Sent</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="archived">Archived</option>
                      </select>
                    </td>
                    <td>
                      <button
                        className="view-btn"
                        onClick={() => {
                          setActive(o);
                          if (!o.is_read) updateEnquiry(o.id, { is_read: true });
                        }}
                      >
                        Open
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!filtered.length && <p className="empty">No enquiries yet.</p>}
          </div>
        </div>
      </div>

      {active && (
        <div className="modal-backdrop" onClick={() => setActive(null)}>
          <div className="order-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActive(null)}>×</button>
            <span className="eyebrow">ENQUIRY DETAILS</span>
            <h2>{active.id}</h2>
            <h3>{active.name} · {active.company || "Individual"}</h3>
            <p>{active.email} · {active.phone} · {active.country}</p>
            <div style={{ display: "flex", gap: 10, margin: "12px 0" }}>
              <a className="btn secondary" href={`https://wa.me/${active.phone.replace(/\D/g, "")}`} target="_blank">
                <MessageCircle size={15} /> WhatsApp
              </a>
              <a className="btn primary" href={`mailto:${active.email}?subject=Re:%20Datanexs%20Enquiry%20${active.id}`}>
                <Mail size={15} /> Reply Email
              </a>
            </div>
            <hr />
            <b>{active.package_name}</b> · Budget: {active.budget || "-"} · Tools: {active.tools || "-"} · Timeline: {active.timeline || "-"}
            <h4>Requirements</h4>
            <p className="requirements">{active.requirements}</p>
            <h4>Additional details</h4>
            <p className="requirements">{active.additional || "-"}</p>
          </div>
        </div>
      )}
    </main>
  );
}
