import { useState, useEffect } from "react";

// ══════════════════════════════════════════════════════════════════════════
//  ICONS
// ══════════════════════════════════════════════════════════════════════════
const ShieldIcon = ({ size = 20 }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>);
const LogoutIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>);
const ArrowLeftIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>);
const PlusIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>);
const EditIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="14" height="14"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>);
const TrashIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="14" height="14"><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" /></svg>);
const CloseIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>);
const BoxIcon = ({ size = 24 }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>);
const UsersIcon = ({ size = 24 }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>);
const BriefcaseIcon = ({ size = 24 }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>);
const NewsIcon = ({ size = 24 }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>);
const TrendIcon = ({ size = 24 }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>);
const VideoIcon = ({ size = 24 }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}><circle cx="12" cy="12" r="10" /><polygon points="10 8 16 12 10 16 10 8" /></svg>);
const SettingsIcon = ({ size = 24 }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>);
const ServerIcon = ({ size = 24 }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}><rect x="2" y="2" width="20" height="8" rx="2" ry="2" /><rect x="2" y="14" width="20" height="8" rx="2" ry="2" /><line x1="6" y1="6" x2="6.01" y2="6" /><line x1="6" y1="18" x2="6.01" y2="18" /></svg>);
const FileIcon = ({ size = 24 }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="16 13 12 17 8 13" /></svg>);
const GlobeIcon = ({ size = 24 }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>);
const EyeIcon = ({ open }) => open ? (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>) : (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></svg>);
const UserCircleIcon = ({ size = 80 }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>);

// ══════════════════════════════════════════════════════════════════════════
//  DATA
// ══════════════════════════════════════════════════════════════════════════
const INITIAL_PRODUCTS = [
  { id: 1, type: "Loan",    featured: false, name: "Business Loans",      desc: "Grow your healthcare practice or side business",  rate: "12%", amount: "Up to RWF 50,000,000",  features: ["Fast approval", "Flexible repayment"] },
  { id: 2, type: "Loan",    featured: true,  name: "Giriwawe Home Loans", desc: "Affordable housing loans for health workers",      rate: "10%", amount: "Up to RWF 100,000,000", features: ["Low interest", "Long tenure"] },
  { id: 3, type: "Loan",    featured: false, name: "Emergency Loans",     desc: "Quick access to funds when you need them most",   rate: "15%", amount: "Up to RWF 10,000,000",  features: ["Same-day disbursement"] },
  { id: 4, type: "Loan",    featured: false, name: "Personal Loans",      desc: "Flexible loans for your personal needs",          rate: "14%", amount: "Up to RWF 20,000,000",  features: ["No collateral required"] },
  { id: 5, type: "Loan",    featured: false, name: "Education Loans",     desc: "Invest in your professional development",         rate: "11%", amount: "Up to RWF 30,000,000",  features: ["Grace period available"] },
  { id: 6, type: "Loan",    featured: false, name: "Asset Financing",     desc: "Purchase equipment and vehicles",                 rate: "13%", amount: "Up to RWF 80,000,000",  features: ["Asset-backed", "Long tenure"] },
  { id: 7, type: "Savings", featured: false, name: "Voluntary Savings",   desc: "Flexible savings with competitive returns",       rate: "8%",  amount: "No minimum balance",     features: ["Withdraw anytime"] },
  { id: 8, type: "Savings", featured: true,  name: "Fixed Deposit",       desc: "Lock your savings for higher returns",            rate: "12%", amount: "Minimum RWF 1,000,000", features: ["Higher returns", "Fixed tenure"] },
  { id: 9, type: "Savings", featured: false, name: "Junior Savings",      desc: "Build a bright future for your children",         rate: "9%",  amount: "No minimum balance",     features: ["Parent-managed", "Zero fees"] },
];

const today = new Date().toISOString().split("T")[0];

const VALID_USER = "admin";
const VALID_PASS = "muganga2024";

/* ── API ───────────────────────────────────────────── */
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
const API_ORIGIN = API_BASE.replace(/\/api\/?$/, "");

function apiHeaders() {
  const token = localStorage.getItem("accessToken");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

// Normalize an application row: API uses has_read (snake_case), frontend uses hasRead
function toFrontendApplication(a) {
  if (!a) return a;
  return { ...a, hasRead: a.has_read !== undefined ? !!a.has_read : !!a.hasRead };
}

// Toggle read/unread on the server. Returns a promise resolving to the new has_read value.
function toggleApplicationRead(id, hasRead) {
  return fetch(`${API_BASE}/careers/applications/${id}/read`, {
    method: "PATCH",
    headers: apiHeaders(),
    body: JSON.stringify({ has_read: hasRead }),
  })
    .then(r => {
      if (r.status === 401) throw new Error("Session expired — please log in again");
      if (r.status === 403) throw new Error("You don't have permission to update applications");
      return r.json();
    })
    .then(j => {
      if (!j.success) throw new Error(j.message || "Update failed");
      return j.data?.has_read !== undefined ? !!j.data.has_read : hasRead;
    });
}

function NewBadge() {
  return (
    <span style={{
      display: "inline-block", background: "#fdeaea", color: "#c0392b",
      fontSize: "0.62rem", fontWeight: 700, padding: "2px 8px", borderRadius: 10,
      marginLeft: 8, letterSpacing: "0.05em", verticalAlign: "middle", whiteSpace: "nowrap"
    }}>NEW</span>
  );
}

function toApiProduct(fp) {
  const typeMap = { loan: "loan", savings: "savings" };
  return {
    type: typeMap[fp.type?.toLowerCase()] || fp.type?.toLowerCase() || "loan",
    title: fp.name || "",
    description: fp.desc || "",
    interest_rate: String(fp.rate || "").trim(),
    interest_period: fp.interestPeriod || "yearly",
    min_amount: String(fp.minAmount || "").trim() || "",
    max_amount: String(fp.maxAmount || "").trim() || "",
    features: Array.isArray(fp.features) ? fp.features.filter(f => String(f || "").trim()) : [],
    is_featured: !!fp.featured,
    eligibility: Array.isArray(fp.eligibility) ? fp.eligibility.filter(f => String(f || "").trim()) : [],
    required_documents: Array.isArray(fp.requiredDocuments) ? fp.requiredDocuments.filter(f => String(f || "").trim()) : [],
    application_process: fp.applicationProcess || "",
    image_url: fp.imageUrl || "",
    targeted_customers: Array.isArray(fp.targetedCustomers) ? fp.targetedCustomers.filter(f => String(f || "").trim()) : [],
    benefits: Array.isArray(fp.benefits) ? fp.benefits.filter(f => String(f || "").trim()) : [],
    required_forms: Array.isArray(fp.requiredForms) ? fp.requiredForms.filter(f => String(f || "").trim()) : [],
  };
}

function toFrontendProduct(api) {
  return {
    id: api.id,
    type: api.type === "loan" ? "Loan" : "Savings",
    name: api.title,
    desc: api.description || "",
    rate: String(api.interest_rate || ""),
    interestPeriod: api.interest_period || "yearly",
    minAmount: api.min_amount || "",
    maxAmount: api.max_amount || "",
    features: api.features || [],
    featured: api.is_featured || false,
    eligibility: api.eligibility || [],
    requiredDocuments: api.required_documents || [],
    applicationProcess: api.application_process || "",
    imageUrl: api.image_url || "",
    targetedCustomers: api.targeted_customers || [],
    benefits: api.benefits || [],
    requiredForms: api.required_forms || [],
  };
}

function toApiBoardMember(fp) {
  return { name: fp.name, role: (fp.role||"").toLowerCase().replace(/ /g,"_")||"member", bio: fp.bio||"", image_url: fp.image||"", board_type: fp.board_type||"board_of_directors", sort_order: fp.sort_order ?? 0 };
}
function toFrontendBoardMember(api) {
  return { id: api.id, name: api.name, role: (api.role||"").replace(/_/g," ").replace(/\b\w/g,c=>c.toUpperCase()), image: api.image_url||"", bio: api.bio||"", board_type: api.board_type||"board_of_directors", sort_order: api.sort_order ?? 0 };
}

function calendarDate(value) {
  if (!value) return "";
  const s = String(value).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const parsed = new Date(s);
  if (Number.isNaN(parsed.getTime())) return "";
  const y = parsed.getFullYear();
  const m = String(parsed.getMonth() + 1).padStart(2, "0");
  const d = String(parsed.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatCalendarDate(value) {
  const iso = calendarDate(value);
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function stripLeadingBullet(value) {
  let text = String(value ?? "");
  const mark = /^[\s\u00a0]*(?:[\u2022\u2023\u2043\u2219\u25aa\u25cf\u25e6\u00b7\u27a2\uE000-\uF8FF•]|[-*–—]\s+)\s*/;
  let prev;
  do {
    prev = text;
    text = text.replace(mark, "");
  } while (text !== prev);
  return text;
}

function toApiJob(fp) {
  return {
    notice_number:    fp.notice_number    || "",
    notice_intro:     fp.notice_intro     || "",
    notice:           fp.notice           || "",
    position_title:   fp.position_title   || "",
    department:       fp.department       || "",
    responsibility_groups: (fp.responsibility_groups || [])
      .map(g => ({
        title: (g.title || "").trim(),
        items: (g.items || []).map(s => stripLeadingBullet(s).trim()).filter(Boolean),
      }))
      .filter(g => g.title || g.items.length),
    staff_count:      fp.staff_count      ? parseInt(fp.staff_count, 10) : null,
    employment_period: fp.employment_period || "",
    job_purpose:      fp.job_purpose      || "",
    publication_date: fp.publication_date  || null,
    deadline:         fp.deadline          || null,
    locations:        Array.isArray(fp.locations)
      ? fp.locations.filter(l => l.area_name && l.area_name.trim())
      : [],
    responsibilities: Array.isArray(fp.responsibilities)
      ? fp.responsibilities.map(r => stripLeadingBullet(r).trim()).filter(Boolean)
      : [],
    goals: Array.isArray(fp.goals)
      ? fp.goals.map(r => stripLeadingBullet(r).trim()).filter(Boolean)
      : [],
    skills: Array.isArray(fp.skills)
      ? fp.skills.map(r => stripLeadingBullet(r).trim()).filter(Boolean)
      : [],
    requirements: Array.isArray(fp.requirements)
      ? fp.requirements.map(r => stripLeadingBullet(r).trim()).filter(Boolean)
      : [],
  };
}
function toFrontendJob(api) {
  return {
    id:               api.id,
    notice_number:    api.notice_number    || "",
    notice_intro:     api.notice_intro     || "",
    notice:           api.notice           || "",
    position_title:   api.position_title   || "",
    department:       api.department       || "",
    responsibility_groups: Array.isArray(api.responsibility_groups) && api.responsibility_groups.length
      ? api.responsibility_groups.map(g => ({
          title: g.title || "",
          items: (g.items || []).map(s => stripLeadingBullet(s)),
        }))
      : [{ title: "", items: Array.isArray(api.responsibilities) ? api.responsibilities.map(s => stripLeadingBullet(s)) : [] }],
    staff_count:      api.staff_count      ?? "",
    employment_period: api.employment_period || "",
    job_purpose:      api.job_purpose      || "",
    publication_date: calendarDate(api.publication_date),
    deadline:         calendarDate(api.deadline),
    locations:        Array.isArray(api.locations)      ? api.locations      : [],
    responsibilities: Array.isArray(api.responsibilities) ? api.responsibilities.map(s => stripLeadingBullet(s)) : [],
    goals:            Array.isArray(api.goals)           ? api.goals.map(s => stripLeadingBullet(s))           : [],
    skills:           Array.isArray(api.skills)          ? api.skills.map(s => stripLeadingBullet(s))          : [],
    requirements:     Array.isArray(api.requirements)    ? api.requirements.map(s => stripLeadingBullet(s))    : [],
  };
}

// ══════════════════════════════════════════════════════════════════════════
//  STYLES
// ══════════════════════════════════════════════════════════════════════════


// ══════════════════════════════════════════════════════════════════════════
//  SHARED HELPERS
// ══════════════════════════════════════════════════════════════════════════
function ChangePasswordModal({ onClose, onSuccess }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {
    if (!currentPassword || !newPassword) {
      setError("Enter your current password and a new password.");
      return;
    }
    if (newPassword.length < 8 || !/[A-Z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
      setError("New password must be at least 8 characters and include an uppercase letter and a number.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const r = await fetch(`${API_BASE}/auth/change-password`, {
        method: "PUT",
        headers: apiHeaders(),
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.success) {
        const detail = Array.isArray(j.errors) && j.errors[0]?.msg;
        throw new Error(detail || j.message || "Could not change password");
      }
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
      onSuccess();
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div>
            <div className="modal-title">Change password</div>
            <div className="modal-sub">This updates the password for your admin account</div>
          </div>
          <button className="modal-close" onClick={onClose}><CloseIcon /></button>
        </div>
        <div className="form-group">
          <label className="form-label">Current password</label>
          <input className="form-input" type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} autoComplete="current-password" />
        </div>
        <div className="form-group">
          <label className="form-label">New password</label>
          <input className="form-input" type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} autoComplete="new-password" />
        </div>
        <div className="form-group">
          <label className="form-label">Confirm new password</label>
          <input className="form-input" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} autoComplete="new-password" onKeyDown={e => e.key === "Enter" && handleSubmit()} />
        </div>
        {error && <p style={{ color: "#c0392b", fontSize: 12.5, margin: "4px 0 0" }}>{error}</p>}
        <div className="modal-footer">
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
          <button className="submit-btn" onClick={handleSubmit} disabled={saving}>{saving ? "Saving..." : "Update password"}</button>
        </div>
      </div>
    </div>
  );
}

function TopNav({ user, onLogout }) {
  const [showPassword, setShowPassword] = useState(false);
  const isAdmin = (user?.role || "").toLowerCase() === "admin";
  return (
    <nav className="nav">
      <div className="nav-brand"><span className="nav-brand-icon"><ShieldIcon size={19} /></span>Muganga SACCO Admin</div>
      <div className="nav-right">
        <span className="nav-user">👋 {user?.name || user}</span>
        {isAdmin && <button className="logout-btn" onClick={() => setShowPassword(true)}>Change password</button>}
        <button className="logout-btn" onClick={onLogout}><LogoutIcon /> Logout</button>
      </div>
      {showPassword && <ChangePasswordModal onClose={() => setShowPassword(false)} onSuccess={onLogout} />}
    </nav>
  );
}

function SubHeader({ title, onBack }) {
  return (
    <div className="mgmt-subheader">
      <button className="back-btn" onClick={onBack}><ArrowLeftIcon /> Back to Dashboard</button>
      <div className="subheader-divider" />
      <span className="subheader-title">{title}</span>
    </div>
  );
}

function ConfirmModal({ name, onClose, onConfirm }) {
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal confirm-modal">
        <div className="confirm-emoji">🗑️</div>
        <div className="confirm-title">Are you sure?</div>
        <div className="confirm-sub">You are about to delete <strong>{name}</strong>. This action cannot be undone.</div>
        <div className="confirm-footer">
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
          <button className="danger-btn" onClick={onConfirm}>Yes, Delete</button>
        </div>
      </div>
    </div>
  );
}

function useToast() {
  const [toast, setToast] = useState(null);
  const fire = (msg, color = "#14532d") => { setToast({ msg, color }); setTimeout(() => setToast(null), 2500); };
  const Toast = toast ? <div className="toast" style={{ background: toast.color }}>{toast.msg}</div> : null;
  return [fire, Toast];
}

function SubsectionList({ groups, setGroups }) {
  const setGroup = (i, patch) => setGroups(groups.map((g, idx) => idx === i ? { ...g, ...patch } : g));
  return (
    <>
      {groups.map((g, i) => (
        <div key={i} style={{ border: "1px solid #e4e0d8", borderRadius: 10, padding: 12, marginBottom: 10, background: "#fafaf7" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "#1a4a2e" }}>
              {g.title.trim() ? `Subsection ${String.fromCharCode(65 + groups.slice(0, i).filter(x => x.title.trim()).length)}` : "Items without a subsection"}
            </span>
            {groups.length > 1 && (
              <button type="button" className="dyn-remove" onClick={() => setGroups(groups.filter((_, idx) => idx !== i))}>Remove</button>
            )}
          </div>
          <input
            className="form-input"
            style={{ marginBottom: 8 }}
            placeholder="Subsection title, e.g. Public Relations and Strategic Communications"
            value={g.title}
            onChange={e => setGroup(i, { title: e.target.value })}
          />
          <DynList
            items={g.items.length ? g.items : [""]}
            setItems={items => setGroup(i, { items })}
            placeholder="Responsibility"
          />
        </div>
      ))}
      <button type="button" className="add-dyn-btn" onClick={() => setGroups([...groups, { title: "", items: [""] }])}>
        <PlusIcon /> Add subsection
      </button>
    </>
  );
}

function DynList({ items, setItems, placeholder }) {
  const update = (i, v) => { const a = [...items]; a[i] = stripLeadingBullet(v); setItems(a); };
  const remove = (i) => setItems(items.filter((_, idx) => idx !== i));
  const add    = () => setItems([...items, ""]);
  return (
    <>
      <div className="dyn-list">
        {items.map((it, i) => (
          <div className="dyn-row" key={i}>
            <input className="dyn-input" placeholder={`${placeholder} ${i + 1}`} value={it} onChange={e => update(i, e.target.value)} />
            {items.length > 1 && <button className="dyn-remove" onClick={() => remove(i)}>×</button>}
          </div>
        ))}
      </div>
      <button className="add-dyn-btn" onClick={add}><PlusIcon /> Add {placeholder}</button>
    </>
  );
}

function jobTypeBadge(t) {
  if (t === "Part-time") return "badge badge-parttime";
  if (t === "Contract")  return "badge badge-contract";
  return "badge badge-fulltime";
}

// ══════════════════════════════════════════════════════════════════════════
//  LOGIN
// ══════════════════════════════════════════════════════════════════════════
function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);

  const triggerShake =  () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Please fill in all fields.");
      triggerShake();
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Invalid credentials. Please try again.");
      }

      localStorage.setItem("accessToken", result.data.accessToken);
      localStorage.setItem("refreshToken", result.data.refreshToken);
      localStorage.setItem("user", JSON.stringify(result.data.user));

      onLogin(result.data.user);
    } catch (err) {
      console.error("Login API error:", err);
      if (email === VALID_USER && password === VALID_PASS) {
        const fallbackUser = { name: "Admin", email, role: "admin" };
        localStorage.setItem("user", JSON.stringify(fallbackUser));
        onLogin(fallbackUser);
        return;
      }
      setError(err.message || "Login failed. Please try again.");
      triggerShake();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-root">
      <div className={`login-card${shake ? " shake" : ""}`}>
        <div className="login-icon-wrap"><ShieldIcon size={32} /></div>
        <h1 className="login-title">Admin Login</h1>
        <p className="login-sub">Muganga SACCO Content Management</p>

        <div className="field-group">
          <label className="field-label">Email</label>
          <input
            className="field-input"
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={e => {
              setEmail(e.target.value);
              setError("");
            }}
            onKeyDown={e => e.key === "Enter" && handleLogin()}
          />
        </div>

        <div className="field-group">
          <label className="field-label">Password</label>
          <div className="input-wrap">
            <input
              className="field-input has-toggle"
              type={showPass ? "text" : "password"}
              placeholder="Enter password"
              value={password}
              onChange={e => {
                setPassword(e.target.value);
                setError("");
              }}
              onKeyDown={e => e.key === "Enter" && handleLogin()}
            />
            <button
              className="toggle-btn"
              type="button"
              onClick={() => setShowPass(v => !v)}
              tabIndex={-1}
            >
              <EyeIcon open={showPass} />
            </button>
          </div>
        </div>

        {error && <p className="error-msg"><span>⚠</span> {error}</p>}

        <button
          className="login-btn"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? <><span className="spinner" /> Signing in...</> : "Login"}
        </button>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  MANAGE PRODUCTS
// ══════════════════════════════════════════════════════════════════════════
function ProductModal({ initial, onClose, onSave }) {
  const [fire, Toast] = useToast();
  const isEdit = !!initial;
  const defaultForm = {
    type: "Loan", name: "", desc: "", rate: "", minAmount: "", maxAmount: "",
    interestPeriod: "yearly",
    features: ["", "", ""], featured: false,
    eligibility: ["", "", ""], requiredDocuments: ["", "", ""], applicationProcess: "",
    imageUrl: "", targetedCustomers: ["", "", ""], benefits: ["", "", ""], requiredForms: ["", "", ""],
  };
  const [form, setForm] = useState(initial ? { ...initial, features: [...(initial.features || [])], eligibility: [...(initial.eligibility || [])], requiredDocuments: [...(initial.requiredDocuments || [])], targetedCustomers: [...(initial.targetedCustomers || [])], benefits: [...(initial.benefits || [])], requiredForms: [...(initial.requiredForms || [])] } : { ...defaultForm });
  const [imgErr, setImgErr] = useState(false);
  const [uploading, setUploading] = useState(false);
  function updateField(k, v) { setForm(f => ({ ...f, [k]: v })); }

  const handleImageUpload = async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const token = localStorage.getItem("accessToken");
      const r = await fetch(`${API_BASE}/upload`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: fd
      });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Upload failed");
      updateField("imageUrl", j.data.url);
      setImgErr(false);
      fire("Image uploaded ✓", "#166534");
    } catch (err) {
      fire(err.message, "#c0392b");
    } finally {
      setUploading(false);
    }
  };
  function updateFeat(i, v) { setForm(f => { const a = [...f.features]; a[i] = v; return { ...f, features: a }; }); }
  function addFeat() { setForm(f => ({ ...f, features: [...f.features, ""] })); }
  function remFeat(i) { setForm(f => ({ ...f, features: f.features.filter((_, idx) => idx !== i) })); }
  function updateElig(i, v) { setForm(f => { const a = [...f.eligibility]; a[i] = v; return { ...f, eligibility: a }; }); }
  function addElig() { setForm(f => ({ ...f, eligibility: [...f.eligibility, ""] })); }
  function remElig(i) { setForm(f => ({ ...f, eligibility: f.eligibility.filter((_, idx) => idx !== i) })); }
  function updateDoc(i, v) { setForm(f => { const a = [...f.requiredDocuments]; a[i] = v; return { ...f, requiredDocuments: a }; }); }
  function addDoc() { setForm(f => ({ ...f, requiredDocuments: [...f.requiredDocuments, ""] })); }
  function remDoc(i) { setForm(f => ({ ...f, requiredDocuments: f.requiredDocuments.filter((_, idx) => idx !== i) })); }
  function updateCust(i, v) { setForm(f => { const a = [...f.targetedCustomers]; a[i] = v; return { ...f, targetedCustomers: a }; }); }
  function addCust() { setForm(f => ({ ...f, targetedCustomers: [...f.targetedCustomers, ""] })); }
  function remCust(i) { setForm(f => ({ ...f, targetedCustomers: f.targetedCustomers.filter((_, idx) => idx !== i) })); }
  function updateBen(i, v) { setForm(f => { const a = [...f.benefits]; a[i] = v; return { ...f, benefits: a }; }); }
  function addBen() { setForm(f => ({ ...f, benefits: [...f.benefits, ""] })); }
  function remBen(i) { setForm(f => ({ ...f, benefits: f.benefits.filter((_, idx) => idx !== i) })); }
  function updateFormField(i, v) { setForm(f => { const a = [...f.requiredForms]; a[i] = v; return { ...f, requiredForms: a }; }); }
  function addFormField() { setForm(f => ({ ...f, requiredForms: [...f.requiredForms, ""] })); }
  function remFormField(i) { setForm(f => ({ ...f, requiredForms: f.requiredForms.filter((_, idx) => idx !== i) })); }
  function handleSave() {
    const features = Array.isArray(form.features) ? form.features.filter(f => String(f || "").trim()) : [];
    const eligibility = Array.isArray(form.eligibility) ? form.eligibility.filter(f => String(f || "").trim()) : [];
    const requiredDocuments = Array.isArray(form.requiredDocuments) ? form.requiredDocuments.filter(f => String(f || "").trim()) : [];
    const targetedCustomers = Array.isArray(form.targetedCustomers) ? form.targetedCustomers.filter(f => String(f || "").trim()) : [];
    const benefits = Array.isArray(form.benefits) ? form.benefits.filter(f => String(f || "").trim()) : [];
    const requiredForms = Array.isArray(form.requiredForms) ? form.requiredForms.filter(f => String(f || "").trim()) : [];
    onSave({ ...form, features, eligibility, requiredDocuments, targetedCustomers, benefits, requiredForms });
  }
  return (
    <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal">
        <div className="modal-header">
          <div><div className="modal-title">{isEdit ? "Edit Product" : "Add New Product"}</div><div className="modal-sub">Fill in the product details below</div></div>
          <button className="modal-close" onClick={onClose} type="button"><CloseIcon /></button>
        </div>
        <div className="form-group"><label className="form-label">Product Type</label><select className="form-select" value={form.type} onChange={e => updateField("type", e.target.value)}><option value="Loan">Loan</option><option value="Savings">Savings</option></select></div>
        <div className="form-group"><label className="form-label">Product Name</label><input className="form-input" placeholder="e.g., Business Loans" value={form.name} onChange={e => updateField("name", e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Description</label><textarea className="form-textarea" placeholder="Brief description of the product" value={form.desc} onChange={e => updateField("desc", e.target.value)} /></div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Interest Rate</label><input className="form-input" placeholder="e.g., 12%, 8 - 12%, Negotiable" value={form.rate} onChange={e => updateField("rate", e.target.value)} /></div>
          <div className="form-group"><label className="form-label">Min Amount</label><input className="form-input" placeholder="e.g., 50,000 RWF" value={form.minAmount} onChange={e => updateField("minAmount", e.target.value)} /></div>
          <div className="form-group"><label className="form-label">Max Amount</label><input className="form-input" placeholder="e.g., 500,000 RWF" value={form.maxAmount} onChange={e => updateField("maxAmount", e.target.value)} /></div>
        </div>
        <div className="form-group"><label className="form-label">Interest Period</label><select className="form-select" value={form.interestPeriod} onChange={e => updateField("interestPeriod", e.target.value)}><option value="yearly">Yearly (per annum)</option><option value="monthly">Monthly</option></select></div>
        <div className="form-group"><label className="form-label">Features</label>
          <div className="dyn-list">{form.features.map((f, i) => (<div className="dyn-row" key={i}><input className="dyn-input" placeholder={`Feature ${i + 1}`} value={f} onChange={e => updateFeat(i, e.target.value)} />{form.features.length > 1 && <button className="dyn-remove" onClick={() => remFeat(i)} type="button">×</button>}</div>))}</div>
          <button className="add-dyn-btn" onClick={addFeat} type="button"><PlusIcon /> Add Feature</button>
        </div>
        <label className="checkbox-row"><input type="checkbox" checked={form.featured} onChange={e => updateField("featured", e.target.checked)} /><span className="checkbox-label">Mark as Featured</span></label>

        <div className="form-group"><label className="form-label">Eligibility</label>
          <div className="dyn-list">{form.eligibility.map((f, i) => (<div className="dyn-row" key={i}><input className="dyn-input" placeholder={`Eligibility ${i + 1}`} value={f} onChange={e => updateElig(i, e.target.value)} />{form.eligibility.length > 1 && <button className="dyn-remove" onClick={() => remElig(i)} type="button">×</button>}</div>))}</div>
          <button className="add-dyn-btn" onClick={addElig} type="button"><PlusIcon /> Add Criterion</button>
        </div>

        <div className="form-group"><label className="form-label">Targeted Customers</label>
          <div className="dyn-list">{form.targetedCustomers.map((f, i) => (<div className="dyn-row" key={i}><input className="dyn-input" placeholder={`Customer ${i + 1}`} value={f} onChange={e => updateCust(i, e.target.value)} />{form.targetedCustomers.length > 1 && <button className="dyn-remove" onClick={() => remCust(i)} type="button">×</button>}</div>))}</div>
          <button className="add-dyn-btn" onClick={addCust} type="button"><PlusIcon /> Add Customer</button>
        </div>

        <div className="form-group"><label className="form-label">Benefits</label>
          <div className="dyn-list">{form.benefits.map((f, i) => (<div className="dyn-row" key={i}><input className="dyn-input" placeholder={`Benefit ${i + 1}`} value={f} onChange={e => updateBen(i, e.target.value)} />{form.benefits.length > 1 && <button className="dyn-remove" onClick={() => remBen(i)} type="button">×</button>}</div>))}</div>
          <button className="add-dyn-btn" onClick={addBen} type="button"><PlusIcon /> Add Benefit</button>
        </div>

        <div className="form-group"><label className="form-label">Required Documents</label>
          <div className="dyn-list">{form.requiredDocuments.map((f, i) => (<div className="dyn-row" key={i}><input className="dyn-input" placeholder={`Document ${i + 1}`} value={f} onChange={e => updateDoc(i, e.target.value)} />{form.requiredDocuments.length > 1 && <button className="dyn-remove" onClick={() => remDoc(i)} type="button">×</button>}</div>))}</div>
          <button className="add-dyn-btn" onClick={addDoc} type="button"><PlusIcon /> Add Document</button>
        </div>

        <div className="form-group"><label className="form-label">Requirements</label>
          <div className="dyn-list">{form.requiredForms.map((f, i) => (<div className="dyn-row" key={i}><input className="dyn-input" placeholder={`Form ${i + 1}`} value={f} onChange={e => updateFormField(i, e.target.value)} />{form.requiredForms.length > 1 && <button className="dyn-remove" onClick={() => remFormField(i)} type="button">×</button>}</div>))}</div>
          <button className="add-dyn-btn" onClick={addFormField} type="button"><PlusIcon /> Add Form</button>
        </div>

        <div className="form-group"><label className="form-label">Application Process</label>
          <textarea className="form-textarea" placeholder="Describe the application process" value={form.applicationProcess} onChange={e => updateField("applicationProcess", e.target.value)} />
        </div>

        <div className="form-group"><label className="form-label">Product Image</label>
          <div className="img-preview-row">
            <div className="img-preview-circle">
              {form.imageUrl && !imgErr
                ? <img src={form.imageUrl.startsWith("/") ? API_ORIGIN + form.imageUrl : form.imageUrl} alt="preview" onError={() => setImgErr(true)} style={{ width:"100%", height:"100%", objectFit:"cover", borderRadius:"50%" }} />
                : <BoxIcon size={28} />
              }
            </div>
            <div style={{ flex:1 }}>
              <input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploading} style={{ fontSize:"0.8rem" }} />
              {uploading && <span style={{ marginLeft:8, fontSize:12, color:"#166534" }}>Uploading...</span>}
              {form.imageUrl && <span style={{ marginLeft:8, fontSize:12, color:"#166534" }}>✓ {form.imageUrl.split("/").pop()}</span>}
              <p className="form-hint" style={{ margin:"4px 0 0" }}>Upload an image for the product card, or paste a URL below</p>
            </div>
          </div>
          <input className="form-input" placeholder="Or paste image URL directly" value={form.imageUrl} onChange={e => { updateField("imageUrl", e.target.value); setImgErr(false); }} style={{ marginTop:8 }} />
        </div>

        <div className="modal-footer"><button className="cancel-btn" onClick={onClose} type="button">Cancel</button><button className="submit-btn" onClick={handleSave} type="button">{isEdit ? "Save Changes" : "Create Product"}</button></div>
      </div>
      {Toast}
    </div>
  );
}

function ManageProducts({ user, onBack, onLogout }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [fire, Toast] = useToast();

  useEffect(() => {
    fetch(`${API_BASE}/products`)
      .then(r => r.json())
      .then(res => {
        if (res.success) setProducts((res.data || []).map(toFrontendProduct));
        else fire("Failed to load products", "#c0392b");
      })
      .catch(() => fire("Failed to load products", "#c0392b"))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async data => {
    try {
      const body = toApiProduct(data);
      console.log("API request payload:", JSON.stringify(body));
      const r = await fetch(`${API_BASE}/products`, {
        method: "POST", headers: apiHeaders(),
        body: JSON.stringify(body),
      });
      const j = await r.json();
      console.log("API response:", JSON.stringify(j));
      if (!r.ok || !j.success) throw new Error(j.message || "Create failed");
      setProducts(p => [...p, toFrontendProduct(j.data)]);
      setShowAdd(false);
      fire("✓ Product created!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  const handleUpdate = async data => {
    try {
      const r = await fetch(`${API_BASE}/products/${editing.id}`, {
        method: "PUT", headers: apiHeaders(),
        body: JSON.stringify(toApiProduct(data)),
      });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Update failed");
      setProducts(p => p.map(x => x.id === editing.id ? toFrontendProduct(j.data) : x));
      setEditing(null);
      fire("✓ Product updated!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  const handleDelete = async () => {
    try {
      const r = await fetch(`${API_BASE}/products/${deleting.id}`, {
        method: "DELETE", headers: apiHeaders(),
      });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Delete failed");
      setProducts(p => p.filter(x => x.id !== deleting.id));
      setDeleting(null);
      fire("Product deleted.", "#c0392b");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  return (
    <div className="mgmt-root">
      <TopNav user={user} onLogout={onLogout} /><SubHeader title="Manage Products" onBack={onBack} />
      <main className="mgmt-main">
        <div className="mgmt-header"><div><h1 className="mgmt-page-title">Products</h1><p className="page-sub">Manage loan and savings products</p></div><button className="add-btn" onClick={() => setShowAdd(true)}><PlusIcon /> Add Product</button></div>
        {loading ? (
          <p style={{ textAlign: "center", padding: 40, color: "#8aaa8a" }}>Loading products...</p>
        ) : (
          <div className="products-grid">
            {products.map(p => (
              <div className="product-card" key={p.id}>
                <div className="product-card-top"><div className="badges"><span className={`badge ${p.type === "Loan" ? "badge-loan" : "badge-savings"}`}>{p.type}</span>{p.featured && <span className="badge badge-featured">Featured</span>}</div>
                  {p.imageUrl ? <img src={p.imageUrl.startsWith("/") ? API_ORIGIN + p.imageUrl : p.imageUrl} alt="" style={{ width:36, height:36, borderRadius:8, objectFit:"cover" }} onError={(e) => { e.target.style.display="none"; }} /> : <span className="card-icon-muted"><BoxIcon size={18} /></span>}
                </div>
                <div className="product-name">{p.name}</div><div className="product-desc">{p.desc}</div>
                <div className="product-rate">{p.rate}</div><div className="product-amount">{[p.minAmount, p.maxAmount].filter(Boolean).join(" – ")}</div>
                <div className="card-actions"><button className="edit-btn" onClick={() => setEditing(p)}><EditIcon /> Edit</button><button className="delete-btn" onClick={() => setDeleting(p)}><TrashIcon /> Delete</button></div>
              </div>
            ))}
          </div>
        )}
      </main>
      {showAdd  && <ProductModal onClose={() => setShowAdd(false)} onSave={handleCreate} />}
      {editing  && <ProductModal initial={editing} onClose={() => setEditing(null)} onSave={handleUpdate} />}
      {deleting && <ConfirmModal name={deleting.name} onClose={() => setDeleting(null)} onConfirm={handleDelete} />}
      {Toast}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  MANAGE OTHER SERVICES
// ══════════════════════════════════════════════════════════════════════════
const serviceDefaultForm = {
  title: "", description: "", interest_rate: "", max_amount: "",
  features: ["", "", ""], eligibility: ["", "", ""], requiredDocuments: ["", "", ""],
  applicationProcess: "", featured: false, imageUrl: "",
  targetedCustomers: ["", "", ""], benefits: ["", "", ""], requiredForms: ["", "", ""],
};

function ServiceModal({ initial, onClose, onSave }) {
  const [form, setForm] = useState(initial ? { ...initial, features: [...(initial.features || [])], eligibility: [...(initial.eligibility || [])], requiredDocuments: [...(initial.requiredDocuments || [])], targetedCustomers: [...(initial.targetedCustomers || [])], benefits: [...(initial.benefits || [])], requiredForms: [...(initial.requiredForms || [])] } : { ...serviceDefaultForm });
  const [imgErr, setImgErr] = useState(false);
  const [uploading, setUploading] = useState(false);

  function updateField(k, v) { setForm(f => ({ ...f, [k]: v })); }

  const handleImageUpload = async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const r = await fetch(`${API_BASE}/upload`, { method: "POST", headers: { Authorization: `Bearer ${localStorage.getItem("accessToken")}` }, body: fd });
      const j = await r.json();
      if (j.success) { updateField("imageUrl", j.data?.url || j.url || ""); setImgErr(false); }
      else { setImgErr(true); }
    } catch { setImgErr(true); }
    setUploading(false);
  };

  return (
    <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal">
        <div className="modal-header">
          <div><div className="modal-title">{initial ? "Edit Service" : "Add New Service"}</div><div className="modal-sub">Fill in the service details below</div></div>
          <button className="modal-close" onClick={onClose} type="button"><CloseIcon /></button>
        </div>
        <div className="form-group"><label className="form-label">Service Name</label><input className="form-input" placeholder="e.g., Account Opening" value={form.title} onChange={e => updateField("title", e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Description</label><textarea className="form-textarea" placeholder="Brief description" value={form.description} onChange={e => updateField("description", e.target.value)} /></div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Rate</label><input className="form-input" placeholder="e.g., 5%" value={form.interest_rate} onChange={e => updateField("interest_rate", e.target.value)} /></div>
          <div className="form-group"><label className="form-label">Max Amount</label><input className="form-input" placeholder="e.g., Up to RWF 10M" value={form.max_amount} onChange={e => updateField("max_amount", e.target.value)} /></div>
        </div>
        <div className="form-group"><label className="form-label">Features</label>
          <div className="dyn-list">{form.features.map((f, i) => (<div className="dyn-row" key={i}><input className="dyn-input" placeholder={`Feature ${i + 1}`} value={f} onChange={e => { const n = [...form.features]; n[i] = e.target.value; setForm(f => ({ ...f, features: n })); }} />{form.features.length > 1 && <button className="dyn-remove" onClick={() => { setForm(f => ({ ...f, features: f.features.filter((_, j) => j !== i) })); }} type="button">×</button>}</div>))}</div>
          <button className="add-dyn-btn" onClick={() => { setForm(f => ({ ...f, features: [...f.features, ""] })); }} type="button"><PlusIcon /> Add Feature</button>
        </div>
        <div className="form-group"><label className="form-label">Eligibility</label>
          <div className="dyn-list">{form.eligibility.map((f, i) => (<div className="dyn-row" key={i}><input className="dyn-input" placeholder={`Eligibility ${i + 1}`} value={f} onChange={e => { const n = [...form.eligibility]; n[i] = e.target.value; setForm(f => ({ ...f, eligibility: n })); }} />{form.eligibility.length > 1 && <button className="dyn-remove" onClick={() => { setForm(f => ({ ...f, eligibility: f.eligibility.filter((_, j) => j !== i) })); }} type="button">×</button>}</div>))}</div>
          <button className="add-dyn-btn" onClick={() => { setForm(f => ({ ...f, eligibility: [...f.eligibility, ""] })); }} type="button"><PlusIcon /> Add Eligibility</button>
        </div>
        <div className="form-group"><label className="form-label">Required Documents</label>
          <div className="dyn-list">{form.requiredDocuments.map((f, i) => (<div className="dyn-row" key={i}><input className="dyn-input" placeholder={`Document ${i + 1}`} value={f} onChange={e => { const n = [...form.requiredDocuments]; n[i] = e.target.value; setForm(f => ({ ...f, requiredDocuments: n })); }} />{form.requiredDocuments.length > 1 && <button className="dyn-remove" onClick={() => { setForm(f => ({ ...f, requiredDocuments: f.requiredDocuments.filter((_, j) => j !== i) })); }} type="button">×</button>}</div>))}</div>
          <button className="add-dyn-btn" onClick={() => { setForm(f => ({ ...f, requiredDocuments: [...f.requiredDocuments, ""] })); }} type="button"><PlusIcon /> Add Document</button>
        </div>

        <div className="form-group"><label className="form-label">Targeted Customers</label>
          <div className="dyn-list">{form.targetedCustomers.map((f, i) => (<div className="dyn-row" key={i}><input className="dyn-input" placeholder={`Customer ${i + 1}`} value={f} onChange={e => { const n = [...form.targetedCustomers]; n[i] = e.target.value; setForm(f => ({ ...f, targetedCustomers: n })); }} />{form.targetedCustomers.length > 1 && <button className="dyn-remove" onClick={() => { setForm(f => ({ ...f, targetedCustomers: f.targetedCustomers.filter((_, j) => j !== i) })); }} type="button">×</button>}</div>))}</div>
          <button className="add-dyn-btn" onClick={() => { setForm(f => ({ ...f, targetedCustomers: [...f.targetedCustomers, ""] })); }} type="button"><PlusIcon /> Add Customer</button>
        </div>

        <div className="form-group"><label className="form-label">Benefits</label>
          <div className="dyn-list">{form.benefits.map((f, i) => (<div className="dyn-row" key={i}><input className="dyn-input" placeholder={`Benefit ${i + 1}`} value={f} onChange={e => { const n = [...form.benefits]; n[i] = e.target.value; setForm(f => ({ ...f, benefits: n })); }} />{form.benefits.length > 1 && <button className="dyn-remove" onClick={() => { setForm(f => ({ ...f, benefits: f.benefits.filter((_, j) => j !== i) })); }} type="button">×</button>}</div>))}</div>
          <button className="add-dyn-btn" onClick={() => { setForm(f => ({ ...f, benefits: [...f.benefits, ""] })); }} type="button"><PlusIcon /> Add Benefit</button>
        </div>

        <div className="form-group"><label className="form-label">Required Forms</label>
          <div className="dyn-list">{form.requiredForms.map((f, i) => (<div className="dyn-row" key={i}><input className="dyn-input" placeholder={`Form ${i + 1}`} value={f} onChange={e => { const n = [...form.requiredForms]; n[i] = e.target.value; setForm(f => ({ ...f, requiredForms: n })); }} />{form.requiredForms.length > 1 && <button className="dyn-remove" onClick={() => { setForm(f => ({ ...f, requiredForms: f.requiredForms.filter((_, j) => j !== i) })); }} type="button">×</button>}</div>))}</div>
          <button className="add-dyn-btn" onClick={() => { setForm(f => ({ ...f, requiredForms: [...f.requiredForms, ""] })); }} type="button"><PlusIcon /> Add Form</button>
        </div>

        <div className="form-group"><label className="form-label">Application Process</label><textarea className="form-textarea" placeholder="Describe the application process" value={form.applicationProcess} onChange={e => updateField("applicationProcess", e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Image</label>
          <input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploading} style={{ fontSize: 13 }} />
          {uploading && <span style={{ marginLeft: 8, fontSize: 12, color: "#888" }}>Uploading...</span>}
          {imgErr && <span style={{ marginLeft: 8, fontSize: 12, color: "#c0392b" }}>Upload failed</span>}
          {form.imageUrl && <div style={{ marginTop: 6 }}><img src={form.imageUrl.startsWith("/") ? API_ORIGIN + form.imageUrl : form.imageUrl} alt="" style={{ width:60, height:60, borderRadius:6, objectFit:"cover" }} /></div>}
        </div>
        <div className="form-group">
          <label className="form-label">Image URL</label>
          <input className="form-input" placeholder="Or paste image URL directly" value={form.imageUrl} onChange={e => updateField("imageUrl", e.target.value)} />
        </div>
        <label className="checkbox-row"><input type="checkbox" checked={form.featured} onChange={e => updateField("featured", e.target.checked)} /><span className="checkbox-label">Mark as Featured</span></label>
        <div className="modal-footer"><button className="cancel-btn" onClick={onClose}>Cancel</button><button className="submit-btn" onClick={() => onSave(form)}><PlusIcon size={15} /> {initial ? "Update" : "Create"} Service</button></div>
      </div>
    </div>
  );
}

function ManageServices({ user, onBack, onLogout }) {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [fire, Toast] = useToast();

  const fetchServices = () => {
    setLoading(true);
    fetch(`${API_BASE}/other-services`)
      .then(r => r.json())
      .then(res => {
        if (res.success) setServices(toFrontendList(res.data || []));
        else setServices([]);
      })
      .catch(() => setServices([]))
      .finally(() => setLoading(false));
  };

  useEffect(fetchServices, []);

  function toFrontendList(data) {
    return data.map(s => ({
      id: s.id,
      title: s.title,
      description: s.description || "",
      rate: String(s.interest_rate || ""),
      amount: s.max_amount ? `Up to RWF ${Number(s.max_amount).toLocaleString()}` : "",
      featured: s.is_featured || false,
      imageUrl: s.image_url || "",
      features: s.features || [],
      eligibility: s.eligibility || [],
      requiredDocuments: s.required_documents || [],
      applicationProcess: s.application_process || "",
      targetedCustomers: s.targeted_customers || [],
      benefits: s.benefits || [],
      requiredForms: s.required_forms || [],
    }));
  }

  function toApi(fp) {
    const rawAmt  = String(fp.max_amount || "").replace(/[^0-9]/g, "").trim();
    return {
      title: fp.title || "",
      description: fp.description || "",
      interest_rate: String(fp.interest_rate || "").trim(),
      max_amount: rawAmt ? parseInt(rawAmt, 10) || null : null,
      features: Array.isArray(fp.features) ? fp.features.filter(f => String(f || "").trim()) : [],
      eligibility: Array.isArray(fp.eligibility) ? fp.eligibility.filter(f => String(f || "").trim()) : [],
      required_documents: Array.isArray(fp.requiredDocuments) ? fp.requiredDocuments.filter(f => String(f || "").trim()) : [],
      application_process: fp.applicationProcess || "",
      is_featured: !!fp.featured,
      image_url: fp.imageUrl || "",
      targeted_customers: Array.isArray(fp.targetedCustomers) ? fp.targetedCustomers.filter(f => String(f || "").trim()) : [],
      benefits: Array.isArray(fp.benefits) ? fp.benefits.filter(f => String(f || "").trim()) : [],
      required_forms: Array.isArray(fp.requiredForms) ? fp.requiredForms.filter(f => String(f || "").trim()) : [],
    };
  }

  const handleCreate = async (form) => {
    try {
      const r = await fetch(`${API_BASE}/other-services`, {
        method: "POST", headers: apiHeaders(), body: JSON.stringify(toApi(form)),
      });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Create failed");
      setShowAdd(false);
      fetchServices();
      fire("Service created!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  const handleUpdate = async (form) => {
    try {
      const r = await fetch(`${API_BASE}/other-services/${editing.id}`, {
        method: "PUT", headers: apiHeaders(), body: JSON.stringify(toApi(form)),
      });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Update failed");
      setEditing(null);
      fetchServices();
      fire("Service updated!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  const handleDelete = async () => {
    try {
      const r = await fetch(`${API_BASE}/other-services/${deleting.id}`, {
        method: "DELETE", headers: apiHeaders(),
      });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Delete failed");
      setServices(p => p.filter(x => x.id !== deleting.id));
      setDeleting(null);
      fire("Service deleted.", "#c0392b");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  return (
    <div className="mgmt-root">
      <TopNav user={user} onLogout={onLogout} /><SubHeader title="Manage Other Services" onBack={onBack} />
      <main className="mgmt-main">
        <div className="mgmt-header"><div><h1 className="mgmt-page-title">Other Services</h1><p className="page-sub">Manage additional member services</p></div><button className="add-btn" onClick={() => setShowAdd(true)}><PlusIcon /> Add Service</button></div>
        {loading ? (
          <p style={{ textAlign: "center", padding: 40, color: "#8aaa8a" }}>Loading services...</p>
        ) : !services.length ? (
          <p style={{ textAlign: "center", padding: 40, color: "#8aaa8a" }}>No services yet. Click "Add Service" to create one.</p>
        ) : (
          <div className="products-grid">
            {services.map(s => (
              <div className="product-card" key={s.id}>
                <div className="product-card-top">
                  <div className="badges">{s.featured && <span className="badge badge-featured">Featured</span>}</div>
                  {s.imageUrl ? <img src={s.imageUrl.startsWith("/") ? API_ORIGIN + s.imageUrl : s.imageUrl} alt="" style={{ width:36, height:36, borderRadius:8, objectFit:"cover" }} onError={(e) => { e.target.style.display="none"; }} /> : <span className="card-icon-muted"><ServerIcon size={18} /></span>}
                </div>
                <div className="product-name">{s.title}</div>
                <div className="product-desc">{s.description}</div>
                <div className="product-rate">{s.rate}</div>
                <div className="product-amount">{s.amount}</div>
                <div className="card-actions"><button className="edit-btn" onClick={() => setEditing(s)}><EditIcon /> Edit</button><button className="delete-btn" onClick={() => setDeleting(s)}><TrashIcon /> Delete</button></div>
              </div>
            ))}
          </div>
        )}
      </main>
      {showAdd  && <ServiceModal onClose={() => setShowAdd(false)} onSave={handleCreate} />}
      {editing  && <ServiceModal initial={editing} onClose={() => setEditing(null)} onSave={handleUpdate} />}
      {deleting && <ConfirmModal name={deleting.title} onClose={() => setDeleting(null)} onConfirm={handleDelete} />}
      {Toast}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  MANAGE BOARD MEMBERS
// ══════════════════════════════════════════════════════════════════════════
const BOARD_TYPES = [
  { value: "board_of_directors", label: "Board of Directors" },
  { value: "supervisory_board", label: "Supervisory Board" },
  { value: "management_team", label: "Management Team" },
];

function BoardMemberModal({ initial, onClose, onSave }) {
  const isEdit = !!initial;
  const [form, setForm] = useState(initial ? { ...initial } : { name: "", role: "", image: "", bio: "", board_type: "board_of_directors", sort_order: 0 });
  const [imgError, setImgError] = useState(false);
  const [uploading, setUploading] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleImageUpload = async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const r = await fetch(`${API_BASE}/upload`, { method: "POST", headers: { Authorization: `Bearer ${localStorage.getItem("accessToken")}` }, body: fd });
      const j = await r.json();
      if (j.success) { set("image", j.data?.url || j.url || ""); setImgError(false); }
      else { setImgError(true); }
    } catch { setImgError(true); }
    setUploading(false);
  };

  const handleSave = () => { if (!form.name.trim() || !form.role.trim()) return; onSave({ ...form }); };
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div><div className="modal-title">{isEdit ? "Edit Board Member" : "Add New Board Member"}</div><div className="modal-sub">Fill in the board member details below</div></div>
          <button className="modal-close" onClick={onClose}><CloseIcon /></button>
        </div>
        <div className="img-preview-row">
          <div className="img-preview-circle">
            {form.image && !imgError ? <img src={form.image} alt="preview" onError={() => setImgError(true)} /> : <span className="img-preview-placeholder"><UserCircleIcon size={36} /></span>}
          </div>
          <div style={{ flex: 1 }}>
            <label className="form-label">Image</label>
            <input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploading} style={{ fontSize: 13, marginBottom: 6 }} />
            {uploading && <span style={{ marginLeft: 8, fontSize: 12, color: "#888" }}>Uploading...</span>}
            <input className="form-input" placeholder="Or paste image URL" value={form.image} onChange={e => { set("image", e.target.value); setImgError(false); }} />
          </div>
        </div>
        <div className="form-group"><label className="form-label">Board Type</label><select className="form-select" value={form.board_type} onChange={e => set("board_type", e.target.value)}>{BOARD_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}</select></div>
        <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" placeholder="Dr. John Doe" value={form.name} onChange={e => set("name", e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Role / Position</label><input className="form-input" placeholder="Board Chairperson" value={form.role} onChange={e => set("role", e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Ranking / Sort Order (1–30, 1 = first)</label><input className="form-input" type="number" min="1" max="30" placeholder="1" value={form.sort_order ?? 0} onChange={e => { const v = parseInt(e.target.value) || 0; set("sort_order", v < 1 ? 1 : v > 30 ? 30 : v); }} /></div>
        <div className="form-group"><label className="form-label">Biography</label><textarea className="form-textarea" placeholder="Brief biography and qualifications" value={form.bio} onChange={e => set("bio", e.target.value)} /></div>
        <div className="modal-footer"><button className="cancel-btn" onClick={onClose}>Cancel</button><button className="submit-btn" onClick={handleSave}>{isEdit ? "Save Changes" : "Add Member"}</button></div>
      </div>
    </div>
  );
}

const BOARD_TYPE_LABEL = { board_of_directors: "Board of Directors", supervisory_board: "Supervisory Board", management_team: "Management Team" };
const BOARD_TYPE_COLOR = { board_of_directors: "#166534", supervisory_board: "#b45309", management_team: "#0e5a6e" };

function ManageBoard({ user, onBack, onLogout }) {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [typeFilter, setTypeFilter] = useState("all");
  const [fire, Toast] = useToast();

  useEffect(() => {
    fetch(`${API_BASE}/board/members`)
      .then(r => r.json())
      .then(res => { if (res.success) setMembers((res.data || []).map(toFrontendBoardMember)); else fire("Failed to load members", "#c0392b"); })
      .catch(() => fire("Failed to load members", "#c0392b"))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async data => {
    try {
      const r = await fetch(`${API_BASE}/board/members`, { method: "POST", headers: apiHeaders(), body: JSON.stringify(toApiBoardMember(data)) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Create failed");
      setMembers(p => [...p, toFrontendBoardMember(j.data)]); setShowAdd(false); fire("✓ Board member added!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };
  const handleUpdate = async data => {
    try {
      const r = await fetch(`${API_BASE}/board/members/${editing.id}`, { method: "PUT", headers: apiHeaders(), body: JSON.stringify(toApiBoardMember(data)) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Update failed");
      setMembers(p => p.map(x => x.id === editing.id ? toFrontendBoardMember(j.data) : x)); setEditing(null); fire("✓ Member updated!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };
  const handleDelete = async () => {
    try {
      const r = await fetch(`${API_BASE}/board/members/${deleting.id}`, { method: "DELETE", headers: apiHeaders() });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Delete failed");
      setMembers(p => p.filter(x => x.id !== deleting.id)); setDeleting(null); fire("Member deleted.", "#c0392b");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  const filtered = typeFilter === "all" ? members : members.filter(m => m.board_type === typeFilter);

  return (
    <div className="mgmt-root">
      <TopNav user={user} onLogout={onLogout} /><SubHeader title="Manage Board Members" onBack={onBack} />
      <main className="mgmt-main">
        <div className="mgmt-header"><div><h1 className="mgmt-page-title">Board Members</h1><p className="page-sub">Manage board member profiles</p></div><button className="add-btn" onClick={() => setShowAdd(true)}><PlusIcon /> Add Member</button></div>
        <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
          {[{ value: "all", label: "All" }, ...BOARD_TYPES].map(t => (
            <button key={t.value} onClick={() => setTypeFilter(t.value)} style={{ padding: "6px 14px", borderRadius: 20, border: typeFilter === t.value ? "2px solid #14532d" : "1px solid #d0d0d0", background: typeFilter === t.value ? "#e6f4ec" : "#fff", color: typeFilter === t.value ? "#14532d" : "#555", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>{t.label}</button>
          ))}
        </div>
        {loading ? (
          <p style={{ textAlign: "center", padding: 40, color: "#8aaa8a" }}>Loading members...</p>
        ) : (
          <div className="board-grid">
            {filtered.map(m => (
              <div className="board-card" key={m.id}>
                <div className="board-avatar-wrap">
                  {m.image ? <img className="board-avatar-img" src={m.image} alt={m.name} onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} /> : null}
                  <span className="board-avatar-placeholder" style={{ display: m.image ? "none" : "flex" }}><UserCircleIcon size={50} /></span>
                </div>
                <div className="board-name">{m.name}</div><div className="board-role">{m.role}</div>
                {m.sort_order > 0 && <div style={{ fontSize: 11, fontWeight: 700, color: "#166534", marginBottom: 4 }}>Rank: {m.sort_order}</div>}
                <div style={{ fontSize: 11, fontWeight: 600, color: BOARD_TYPE_COLOR[m.board_type] || "#555", marginBottom: 6 }}>{BOARD_TYPE_LABEL[m.board_type] || m.board_type}</div>
                <div className="board-bio">{m.bio}</div>
                <div className="card-actions"><button className="edit-btn" onClick={() => setEditing(m)}><EditIcon /> Edit</button><button className="delete-btn" onClick={() => setDeleting(m)}><TrashIcon /> Delete</button></div>
              </div>
            ))}
          </div>
        )}
      </main>
      {showAdd  && <BoardMemberModal onClose={() => setShowAdd(false)} onSave={handleCreate} />}
      {editing  && <BoardMemberModal initial={editing} onClose={() => setEditing(null)} onSave={handleUpdate} />}
      {deleting && <ConfirmModal name={deleting.name} onClose={() => setDeleting(null)} onConfirm={handleDelete} />}
      {Toast}
    </div>
  );
}

// ── Exam Result form modal (add / edit a single entry) ───────────────────
function ExamResultFormModal({ initial, onClose, onSave }) {
  const isEdit = !!initial;
  const [form, setForm] = useState(
    initial
      ? { ...initial }
      : { title: "", category: "written", published_at: "", is_latest: false }
  );
  const [file, setFile] = useState(null);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => {
    if (!form.title.trim() || !form.published_at) return;
    // on create, file is required; on edit it's optional
    if (!isEdit && !file) return;
    onSave({ ...form, file });
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div>
            <div className="modal-title">{isEdit ? "Edit Exam Result" : "Add Exam Result"}</div>
            <div className="modal-sub">Fill in the result details below</div>
          </div>
          <button className="modal-close" onClick={onClose}><CloseIcon /></button>
        </div>

        <div className="form-group">
          <label className="form-label">Title</label>
          <input className="form-input" placeholder="e.g., Loan Officer – Written Exam Results" value={form.title} onChange={e => set("title", e.target.value)} />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Category</label>
            <select className="form-select" value={form.category} onChange={e => set("category", e.target.value)}>
              <option value="written">Written Exam Results</option>
              <option value="oral">Oral Interview / Final Results</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Published Date</label>
            <input className="form-input" type="date" value={form.published_at} onChange={e => set("published_at", e.target.value)} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">
            {isEdit ? "Replace File (PDF / DOC)" : "Upload File (PDF / DOC) *"}
          </label>
          <input
            className="form-input"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={e => setFile(e.target.files?.[0] || null)}
            style={{ padding: "8px 12px", cursor: "pointer" }}
          />
          {isEdit && initial?.file_url && !file && (
            <div style={{ fontSize: "0.78rem", color: "#7a7a6a", marginTop: 4 }}>
              Current file: <a href={initial.file_url} target="_blank" rel="noopener noreferrer" style={{ color: "#1a4a2e" }}>view existing</a>
            </div>
          )}
          {file && (
            <div style={{ fontSize: "0.78rem", color: "#2d6a4f", marginTop: 4 }}>
              ✓ {file.name}
            </div>
          )}
        </div>

        <label className="checkbox-row">
          <input type="checkbox" checked={form.is_latest} onChange={e => set("is_latest", e.target.checked)} />
          <span className="checkbox-label">Mark as Latest <span style={{ color: "#9a9a8a", fontWeight: 400 }}>(clears Latest from others in same category)</span></span>
        </label>

        <div className="modal-footer">
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
          <button className="submit-btn" onClick={handleSave}>{isEdit ? "Save Changes" : "Add Result"}</button>
        </div>
      </div>
    </div>
  );
}

// ── Exam Results manager modal (the full list + CRUD) ────────────────────
function ExamResultsModal({ onClose, user }) {
  const [tab, setTab] = useState("written");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [fire, Toast] = useToast();

  const loadResults = (category) => {
    setLoading(true);
    fetch(`${API_BASE}/exam-results?category=${category}`, { headers: apiHeaders() })
      .then(r => r.json())
      .then(res => { if (res.success) setResults(res.data || []); else fire("Failed to load results", "#c0392b"); })
      .catch(() => fire("Failed to load results", "#c0392b"))
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadResults(tab); }, [tab]);

  const handleCreate = async (data) => {
    try {
      const fd = new FormData();
      fd.append("title", data.title);
      fd.append("category", data.category);
      fd.append("published_at", data.published_at);
      fd.append("is_latest", String(data.is_latest));
      fd.append("file", data.file);
      const token = localStorage.getItem("accessToken");
      const r = await fetch(`${API_BASE}/exam-results`, {
        method: "POST",
        headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: fd,
      });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Create failed");
      setShowAdd(false);
      loadResults(tab);
      fire("✓ Result added!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  const handleUpdate = async (data) => {
    try {
      const fd = new FormData();
      fd.append("title", data.title);
      fd.append("category", data.category);
      fd.append("published_at", data.published_at);
      fd.append("is_latest", String(data.is_latest));
      if (data.file) fd.append("file", data.file); // only if a new file was chosen
      const token = localStorage.getItem("accessToken");
      const r = await fetch(`${API_BASE}/exam-results/${editing.id}`, {
        method: "PUT",
        headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: fd,
      });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Update failed");
      setEditing(null);
      loadResults(tab);
      fire("✓ Result updated!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  const handleDelete = async () => {
    try {
      const r = await fetch(`${API_BASE}/exam-results/${deleting.id}`, { method: "DELETE", headers: apiHeaders() });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Delete failed");
      setDeleting(null);
      loadResults(tab);
      fire("Result removed.", "#c0392b");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  const fmtDate = d => {
    if (!d) return "";
    try { return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }); }
    catch { return d; }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 680, width: "100%" }}>
        <div className="modal-header">
          <div>
            <div className="modal-title">Exam Results &amp; Interview Notices</div>
            <div className="modal-sub">Add, edit or remove published results</div>
          </div>
          <button className="modal-close" onClick={onClose}><CloseIcon /></button>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 0, borderBottom: "2px solid #e4e0d8", marginBottom: 20 }}>
          {[{ key: "written", label: "Written Exam Results" }, { key: "oral", label: "Oral / Final Results" }].map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              style={{
                padding: "10px 20px", border: "none", background: tab === t.key ? "#1a4a2e" : "transparent",
                color: tab === t.key ? "#fff" : "#7a7a6a", fontWeight: 600, fontSize: "0.85rem",
                cursor: "pointer", borderRadius: "8px 8px 0 0", borderBottom: tab === t.key ? "2px solid #1a4a2e" : "2px solid transparent",
                marginBottom: -2, fontFamily: "inherit", transition: "all 0.15s"
              }}
            >{t.label}</button>
          ))}
          <button
            onClick={() => setShowAdd(true)}
            style={{
              marginLeft: "auto", display: "flex", alignItems: "center", gap: 6,
              padding: "8px 16px", background: "#1a4a2e", color: "#fff",
              border: "none", borderRadius: 8, fontWeight: 600, fontSize: "0.83rem",
              cursor: "pointer", fontFamily: "inherit", alignSelf: "center", marginBottom: 4
            }}
          ><PlusIcon /> Add Result</button>
        </div>

        {/* List */}
        {loading ? (
          <p style={{ textAlign: "center", padding: "32px 0", color: "#9a9a8a", fontSize: "0.9rem" }}>Loading...</p>
        ) : results.length === 0 ? (
          <p style={{ textAlign: "center", padding: "32px 0", color: "#9a9a8a", fontSize: "0.9rem" }}>No results published yet.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 0, border: "1px solid #e4e0d8", borderRadius: 12, overflow: "hidden" }}>
            {results.map((item, idx) => (
              <div key={item.id} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "14px 16px",
                borderBottom: idx < results.length - 1 ? "1px solid #f0ece4" : "none",
                background: "#fff"
              }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <span style={{ fontWeight: 600, fontSize: "0.9rem", color: "#1a1a14" }}>{item.title}</span>
                    {item.is_latest && (
                      <span style={{ background: "#c1440e", color: "#fff", fontSize: "0.65rem", fontWeight: 700, padding: "2px 8px", borderRadius: 20 }}>Latest</span>
                    )}
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "#9a9a8a", marginTop: 2 }}>Published: {fmtDate(item.published_at)}</div>
                </div>
                <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                  <button className="edit-btn" onClick={() => setEditing(item)}><EditIcon /> Edit</button>
                  <button className="delete-btn" onClick={() => setDeleting(item)}><TrashIcon /> Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="modal-footer" style={{ marginTop: 20 }}>
          <button className="cancel-btn" onClick={onClose}>Close</button>
        </div>
      </div>

      {showAdd  && <ExamResultFormModal onClose={() => setShowAdd(false)} onSave={handleCreate} />}
      {editing  && <ExamResultFormModal initial={editing} onClose={() => setEditing(null)} onSave={handleUpdate} />}
      {deleting && <ConfirmModal name={deleting.title} onClose={() => setDeleting(null)} onConfirm={handleDelete} />}
      {Toast}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  APPLICATION DETAIL MODAL
// ══════════════════════════════════════════════════════════════════════════
// ════════════════════════════════════════════════════════════════════════
//  REFERENCES MODAL
// ════════════════════════════════════════════════════════════════════════
function ReferencesModal({ app, onClose }) {
  const refs = [
    { label: "Reference 1", name: app.reference_1_name, email: app.reference_1_email, phone: app.reference_1_phone },
    { label: "Reference 2", name: app.reference_2_name, email: app.reference_2_email, phone: app.reference_2_phone },
    { label: "Reference 3", name: app.reference_3_name, email: app.reference_3_email, phone: app.reference_3_phone },
  ].filter(r => r.name);

  const downloadPDF = () => {
    const rows = refs.map(r =>
      '<tr><td>' + r.label + '</td><td>' + r.name + '</td><td>' + (r.email || '—') + '</td><td>' + (r.phone || '—') + '</td></tr>'
    ).join('');
    const html =
      '<!DOCTYPE html><html><head><meta charset="utf-8"/>' +
      '<title>References – ' + (app.full_name || 'Applicant') + '</title>' +
      '<style>' +
      'body{font-family:Arial,sans-serif;padding:32px;color:#1a1a14}' +
      'h2{color:#1a4a2e;margin-bottom:4px}' +
      '.sub{color:#555;font-size:0.9rem;margin-bottom:20px}' +
      'table{width:100%;border-collapse:collapse;font-size:0.9rem}' +
      'th{background:#1a4a2e;color:#fff;padding:10px 12px;text-align:left;font-size:0.78rem;text-transform:uppercase;letter-spacing:0.04em}' +
      'td{padding:10px 12px;border-bottom:1px solid #e8e4da}' +
      'tr:nth-child(even) td{background:#f7f5f0}' +
      '</style></head><body>' +
      '<h2>References</h2>' +
      '<div class="sub">Applicant: <strong>' + (app.full_name || '') + '</strong> &nbsp;|&nbsp; Position: ' + (app.job_title || '—') + '</div>' +
      '<table><thead><tr><th>#</th><th>Name</th><th>Email</th><th>Phone</th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table>' +
      '</body></html>';
    const w = window.open('', '_blank', 'width=800,height=560');
    w.document.write(html);
    w.document.close();
    w.focus();
    setTimeout(() => w.print(), 400);
  };

  const downloadExcel = () => {
    const esc = v => '"' + (v || '').replace(/"/g, '""') + '"';
    const csv = [
      'Reference,Name,Email,Phone',
      ...refs.map(r => [esc(r.label), esc(r.name), esc(r.email), esc(r.phone)].join(','))
    ].join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'references-' + (app.full_name || 'applicant').replace(/\s+/g, '-') + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="modal-overlay" style={{ zIndex: 1300 }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 640, width: "100%" }}>
        <div className="modal-header">
          <div>
            <div className="modal-title">References</div>
            <div className="modal-sub">{app.full_name}</div>
          </div>
          <button className="modal-close" onClick={onClose}><CloseIcon /></button>
        </div>

        {refs.length === 0 ? (
          <div style={{ padding: "32px 0", textAlign: "center", color: "#9a9a8a", fontSize: "0.9rem" }}>
            No references provided.
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.88rem" }}>
              <thead>
                <tr style={{ background: "#1a4a2e" }}>
                  {["#", "Name", "Email", "Phone"].map(h => (
                    <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: "#fff", fontWeight: 700, fontSize: "0.76rem", textTransform: "uppercase", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {refs.map((r, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? "#fff" : "#f7f5f0" }}>
                    <td style={{ padding: "10px 14px", color: "#7a7a6a", fontWeight: 700, fontSize: "0.78rem", textTransform: "uppercase" }}>{r.label}</td>
                    <td style={{ padding: "10px 14px", fontWeight: 600, color: "#1a1a14" }}>{r.name}</td>
                    <td style={{ padding: "10px 14px", color: "#2d6a4f" }}>{r.email || <span style={{ color: "#bbb" }}>—</span>}</td>
                    <td style={{ padding: "10px 14px", color: "#555" }}>{r.phone || <span style={{ color: "#bbb" }}>—</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="modal-footer" style={{ marginTop: 16, justifyContent: "flex-end", gap: 8 }}>
          <button className="cancel-btn" onClick={downloadPDF} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="14" height="14"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            Export PDF
          </button>
          <button className="cancel-btn" onClick={downloadExcel} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="14" height="14"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>
            Export Excel
          </button>
          <button className="cancel-btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

function ApplicationDetailModal({ app, onClose, isAdmin, onDelete, onToggleRead, readBusy }) {
  const [showRefs, setShowRefs] = useState(false);
  const fmtDate = d => {
    if (!d) return "—";
    try { return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }); }
    catch { return d; }
  };
  // Build a full URL for a file path stored as "/uploads/filename"
  const fileUrl = path => path ? `${API_ORIGIN}${path}` : null;

  const row = (label, value) => (
    <div style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: "1px solid #f0ece4" }}>
      <span style={{ width: 160, flexShrink: 0, fontWeight: 600, fontSize: "0.82rem", color: "#7a7a6a", textTransform: "uppercase", letterSpacing: "0.03em" }}>{label}</span>
      <span style={{ flex: 1, fontSize: "0.9rem", color: "#1a1a14", wordBreak: "break-word" }}>{value || "—"}</span>
    </div>
  );
  const fileRow = (label, path, name) => {
    const url = fileUrl(path);
    return (
      <div style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: "1px solid #f0ece4" }}>
        <span style={{ width: 160, flexShrink: 0, fontWeight: 600, fontSize: "0.82rem", color: "#7a7a6a", textTransform: "uppercase", letterSpacing: "0.03em" }}>{label}</span>
        {url
          ? <a href={url} target="_blank" rel="noopener noreferrer"
              style={{ color: "#2d6a4f", fontWeight: 600, fontSize: "0.9rem", textDecoration: "underline", wordBreak: "break-word" }}>{name || label}</a>
          : <span style={{ fontSize: "0.9rem", color: "#9a9a8a" }}>—</span>}
      </div>
    );
  };

  return (
    <>
    <div className="modal-overlay" style={{ zIndex: 1100 }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 580, width: "100%" }}>
        <div className="modal-header">
          <div>
            <div className="modal-title">Application Details</div>
            <div className="modal-sub">{app.full_name}</div>
          </div>
          <button className="modal-close" onClick={onClose}><CloseIcon /></button>
        </div>
        <div style={{ maxHeight: "60vh", overflowY: "auto", paddingRight: 4 }}>
          {/* Header card */}
          <div style={{ background: "#f7f5f0", borderRadius: 10, padding: "14px 16px", marginBottom: 16, display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#1a4a2e", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ color: "#fff", fontWeight: 700, fontSize: "1.1rem" }}>
                {(app.full_name || "?")[0].toUpperCase()}
              </span>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "1rem", color: "#1a1a14" }}>
                {app.full_name}
                {app.hasRead === false
                  ? <NewBadge />
                  : <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 18, height: 18, borderRadius: "50%", background: "#e8f5ee", marginLeft: 8, verticalAlign: "middle" }}>
                      <svg viewBox="0 0 12 12" width="11" height="11" fill="none"><polyline points="2,6 5,9 10,3" stroke="#1a4a2e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </span>
                }
              </div>
              <div style={{ fontSize: "0.82rem", color: "#2d6a4f", marginTop: 2 }}>Applied for: <strong>{app.job_title || "—"}</strong></div>
            </div>
          </div>

          {/* Personal info */}
          {row("Email", app.email)}
          {row("Phone", app.phone)}
          {row("Date of Birth", fmtDate(app.date_of_birth))}
          {row("Gender", app.gender)}
          {row("Marital Status", app.marital_status)}
          {row("Position", app.job_title)}
          {app.job_notice_number && row("Notice N°", app.job_notice_number)}
          {app.job_employment_period && row("Employment Period", app.job_employment_period)}
          {row("Applied On", fmtDate(app.created_at))}

          {/* Documents */}
          {fileRow("CV / Resume", app.cv_file_url, app.cv_file_name)}
          {fileRow("ID Copy", app.id_file_url, app.id_file_name)}
          {fileRow("Academic Paper", app.academic_file_url, app.academic_file_name)}
          {(Array.isArray(app.professional_certs) && app.professional_certs.length
            ? app.professional_certs
            : (app.professional_cert_url ? [{ url: app.professional_cert_url, name: app.professional_cert_name }] : [])
          ).map((cert, i, list) => fileRow(list.length > 1 ? `Professional Certificate ${i + 1}` : "Professional Qualification Certificate", cert.url, cert.name))}
          {fileRow("Cover Letter", app.cover_letter_url, app.cover_letter_name)}
          {fileRow("Other Docs", app.other_docs_url, app.other_docs_name)}

        </div>
        <div className="modal-footer" style={{ marginTop: 16 }}>
          {/* {isAdmin && (
            <button className="delete-btn" onClick={onDelete} style={{ marginRight: "auto" }}>
              <TrashIcon /> Delete Application
            </button>
          )}*/}
          {(app.reference_1_name || app.reference_2_name || app.reference_3_name) && (
            <button className="cancel-btn" onClick={() => setShowRefs(true)} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="14" height="14"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              View References
            </button>
          )}
          {onToggleRead && (
            <button
              className={app.hasRead === false ? "submit-btn" : "cancel-btn"}
              onClick={() => onToggleRead(app)}
              disabled={readBusy}
              style={{ opacity: readBusy ? 0.6 : 1, minWidth: 140 }}
            >
              {readBusy ? "Working…" : app.hasRead === false ? "Mark as Read" : "Mark as Unread"}
            </button>
          )}
          <button className="cancel-btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
    {showRefs && <ReferencesModal app={app} onClose={() => setShowRefs(false)} />}
    </>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  VIEW APPLICANTS MODAL
// ══════════════════════════════════════════════════════════════════════════
function ApplicationsModal({ onClose, user, job }) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading]           = useState(true);
  const [selected, setSelected]         = useState(null);
  const [deleting, setDeleting]         = useState(null);
  const [fire, Toast]                   = useToast();
  const isAdmin = ["admin", "hr"].includes(user?.role);

  useEffect(() => {
    const url = `${API_BASE}/careers/applications${job ? `?job_posting_id=${job.id}&limit=100` : ""}`;
    fetch(url, { headers: apiHeaders() })
      .then(r => r.json())
      .then(res => {
        if (res.success) setApplications((res.data || []).map(toFrontendApplication));
        else fire("Failed to load applications", "#c0392b");
      })
      .catch(() => fire("Failed to load applications", "#c0392b"))
      .finally(() => setLoading(false));
  }, []);

  const [readBusy, setReadBusy] = useState(false);
  const handleToggleRead = app => {
    // Look up current hasRead from live state to avoid stale-closure issues
    const current = applications.find(a => a.id === app.id) || app;
    const next = current.hasRead === false; // unread -> mark read; read -> mark unread (for ApplicationsModal)
    setReadBusy(true);
    toggleApplicationRead(app.id, next)
      .then(hasRead => {
        setApplications(prev => prev.map(a => a.id === app.id ? { ...a, hasRead } : a));
        setSelected(prev => prev && prev.id === app.id ? { ...prev, hasRead } : prev);
        fire(`Application marked as ${hasRead ? "read" : "unread"}`, hasRead ? "#1a4a2e" : "#c0392b");
      })
      .catch(e => fire(e.message || "Failed to update application", "#c0392b"))
      .finally(() => setReadBusy(false));
  };

  const handleDelete = () => {
    fetch(`${API_BASE}/careers/applications/${deleting.id}`, { method: "DELETE", headers: apiHeaders() })
      .then(r => {
        if (r.status === 401) throw new Error("Session expired — please log in again");
        if (r.status === 403) throw new Error("You don't have permission to delete applications");
        return r.json();
      })
      .then(j => {
        if (!j.success) throw new Error(j.message || "Delete failed");
        setApplications(prev => prev.filter(a => a.id !== deleting.id));
        setDeleting(null);
        setSelected(null);
        fire("Application deleted.", "#c0392b");
      })
      .catch(e => { fire(e.message, "#c0392b"); setDeleting(null); });
  };

  const fmtDate = d => {
    if (!d) return "—";
    try { return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }); }
    catch { return d; }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 820, width: "100%" }}>
        <div className="modal-header">
          <div>
            <div className="modal-title">Job Applications</div>
            <div className="modal-sub">{job ? `Applicants for: ${job.position_title}` : "People who applied to your job postings"}</div>
          </div>
          <button className="modal-close" onClick={onClose}><CloseIcon /></button>
        </div>

        {loading ? (
          <p style={{ textAlign: "center", padding: "40px 0", color: "#9a9a8a", fontSize: "0.9rem" }}>Loading applications...</p>
        ) : applications.length === 0 ? (
          <p style={{ textAlign: "center", padding: "40px 0", color: "#9a9a8a", fontSize: "0.9rem" }}>No applications received yet.</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16, maxHeight: "62vh", overflowY: "auto", paddingRight: 4 }}>
            {applications.map(app => (
              <div key={app.id} style={{
                background: "#fff", border: "1.5px solid #e4e0d8", borderRadius: 14,
                padding: "18px 16px", display: "flex", flexDirection: "column", gap: 8,
                boxShadow: "0 1px 4px rgba(0,0,0,0.05)", transition: "box-shadow 0.15s",
              }}>
                {/* Avatar + Name */}
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: "50%", background: "#1a4a2e",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
                  }}>
                    <span style={{ color: "#fff", fontWeight: 700, fontSize: "1rem" }}>
                      {(app.full_name || "?")[0].toUpperCase()}
                    </span>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: "0.92rem", color: "#1a1a14", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {app.full_name}
                      {app.hasRead === false
                        ? <NewBadge />
                        : <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 18, height: 18, borderRadius: "50%", background: "#e8f5ee", marginLeft: 8, verticalAlign: "middle", flexShrink: 0 }}>
                            <svg viewBox="0 0 12 12" width="11" height="11" fill="none"><polyline points="2,6 5,9 10,3" stroke="#1a4a2e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          </span>
                      }
                    </div>
                    <div style={{ fontSize: "0.75rem", color: "#9a9a8a", marginTop: 1 }}>{fmtDate(app.created_at)}</div>
                  </div>
                </div>

                {/* Info rows */}
                <div style={{ fontSize: "0.82rem", color: "#4a4a3a", display: "flex", flexDirection: "column", gap: 4 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="#7a9a7a" strokeWidth="2" width="13" height="13"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{app.email || "—"}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="#7a9a7a" strokeWidth="2" width="13" height="13"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.65 3.5 2 2 0 0 1 3.63 1.32h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6.09 6.09l.86-.86a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/></svg>
                    <span>{app.phone || "—"}</span>
                  </div>
                </div>

                {/* Job badge */}
                <div style={{ marginTop: 2 }}>
                  <span style={{
                    display: "inline-block", background: "#e8f5ee", color: "#1a4a2e",
                    fontSize: "0.75rem", fontWeight: 600, padding: "3px 10px", borderRadius: 20,
                    maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap"
                  }}>
                    {app.job_title || "Open Position"}
                  </span>
                </div>

                {/* View more */}
                <button
                  onClick={() => setSelected(app)}
                  style={{
                    marginTop: "auto", width: "100%", padding: "8px 0", background: "#1a4a2e",
                    color: "#fff", border: "none", borderRadius: 8, fontWeight: 600,
                    fontSize: "0.82rem", cursor: "pointer", fontFamily: "inherit",
                    transition: "background 0.15s"
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = "#2d6a4f"}
                  onMouseLeave={e => e.currentTarget.style.background = "#1a4a2e"}
                >
                  View More
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="modal-footer" style={{ marginTop: 20 }}>
          <span style={{ fontSize: "0.82rem", color: "#9a9a8a" }}>
            {applications.length} application{applications.length !== 1 ? "s" : ""}
            {applications.some(a => a.hasRead === false) && (
              <strong style={{ color: "#c0392b", marginLeft: 8 }}>
                {applications.filter(a => a.hasRead === false).length} new
              </strong>
            )}
          </span>
          <button className="cancel-btn" onClick={onClose}>Close</button>
        </div>
      </div>
      {selected && <ApplicationDetailModal app={selected} onClose={() => setSelected(null)} isAdmin={isAdmin} onDelete={() => setDeleting(selected)} onToggleRead={handleToggleRead} readBusy={readBusy} />}
      {deleting && <ConfirmModal name={deleting.full_name} onClose={() => setDeleting(null)} onConfirm={handleDelete} />}
      {Toast}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  MANAGE CAREERS
// ══════════════════════════════════════════════════════════════════════════

/** Dynamic list of location objects: { area_name, office_description } */
function LocationList({ items, setItems }) {
  const update = (i, field, v) => {
    const a = items.map((it, idx) => idx === i ? { ...it, [field]: v } : it);
    setItems(a);
  };
  const remove = (i) => setItems(items.filter((_, idx) => idx !== i));
  const add = () => setItems([...items, { area_name: "", office_description: "" }]);
  return (
    <>
      <div className="dyn-list">
        {items.map((it, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 10, background: "#fafaf7", border: "1px solid #e4e0d8", borderRadius: 8, padding: "10px 12px" }}>
            <div className="dyn-row" style={{ alignItems: "center" }}>
              <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#1a4a2e" }}>Location {i + 1}</span>
              {items.length > 1 && (
                <button className="dyn-remove" onClick={() => remove(i)} type="button">×</button>
              )}
            </div>
            <input
              className="dyn-input"
              placeholder="Area name (e.g., Nyagatare & Gatsibo Health Catchment Area)"
              value={it.area_name}
              onChange={e => update(i, "area_name", e.target.value)}
            />
            <input
              className="dyn-input"
              placeholder="Office description (e.g., Office based at Nyagatare Level 2 Teaching Hospital)"
              value={it.office_description}
              onChange={e => update(i, "office_description", e.target.value)}
            />
          </div>
        ))}
      </div>
      <button className="add-dyn-btn" onClick={add} type="button"><PlusIcon /> Add Location</button>
    </>
  );
}

function JobModal({ initial, onClose, onSave }) {
  const isEdit = !!initial;
  const blank = {
    notice_number:    "",
    notice_intro:     "",
    notice:           "",
    position_title:   "",
    department:       "",
    staff_count:      "",
    employment_period: "",
    job_purpose:      "",
    publication_date: "",
    deadline:         "",
    locations:        [{ area_name: "", office_description: "" }],
    responsibility_groups: [{ title: "", items: ["", ""] }],
    goals:            ["", ""],
    skills:           ["", ""],
    requirements:     ["", ""],
  };
  const [form, setForm] = useState(initial
    ? {
        ...initial,
        locations:        [...(initial.locations        || [{ area_name: "", office_description: "" }])],
        responsibility_groups: (initial.responsibility_groups || [{ title: "", items: initial.responsibilities || ["", ""] }])
          .map(g => ({ title: g.title || "", items: [...(g.items?.length ? g.items : [""])] })),
        goals:            [...(initial.goals             || ["", ""])],
        skills:           [...(initial.skills            || ["", ""])],
        requirements:     [...(initial.requirements      || ["", ""])],
      }
    : { ...blank }
  );
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => {
    if (!form.position_title.trim() || !form.notice_number.trim()) return;
    onSave(form);
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div><div className="modal-title">{isEdit ? "Edit Job Posting" : "Add New Job Posting"}</div><div className="modal-sub">Recruitment notice details</div></div>
          <button className="modal-close" onClick={onClose}><CloseIcon /></button>
        </div>

        <div className="form-group">
          <label className="form-label">Notice Number *</label>
          <input className="form-input" placeholder="e.g., 001/11/2026" value={form.notice_number} onChange={e => set("notice_number", e.target.value)} />
        </div>

        <div className="form-group">
          <label className="form-label">Notice Introduction *</label>
          <textarea className="form-textarea" rows={3} placeholder="e.g., MUGANGA SACCO wishes to recruit the competent and self-driven staff…" value={form.notice_intro} onChange={e => set("notice_intro", e.target.value)} />
        </div>

        <div className="form-group">
          <label className="form-label">Notice</label>
          <textarea className="form-textarea" rows={2} placeholder="e.g., Kindly note that only shortlisted candidates will be contacted for Written Exam." value={form.notice || ""} onChange={e => set("notice", e.target.value)} />
          <p style={{ margin: "6px 0 0", fontSize: "0.78rem", color: "#6a7a6a" }}>Shown in bold at the end of this job on the Careers page, after the requirements.</p>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Position Title *</label>
            <input className="form-input" placeholder="e.g., Customer Relationship Officer" value={form.position_title} onChange={e => set("position_title", e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Number of Staff Needed</label>
            <input className="form-input" type="number" min="1" placeholder="e.g., 2" value={form.staff_count} onChange={e => set("staff_count", e.target.value)} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Department</label>
          <input className="form-input" placeholder="e.g., Business Development" value={form.department || ""} onChange={e => set("department", e.target.value)} />
        </div>

        <div className="form-group">
          <label className="form-label">Employment Period *</label>
          <input className="form-input" placeholder="e.g., Open-ended period (Full-time)" value={form.employment_period} onChange={e => set("employment_period", e.target.value)} />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Publication Date</label>
            <input className="form-input" type="date" value={form.publication_date} onChange={e => set("publication_date", e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Deadline to Apply</label>
            <input className="form-input" type="date" value={form.deadline} onChange={e => set("deadline", e.target.value)} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Job Purpose</label>
          <textarea className="form-textarea" rows={3} placeholder="Describe the job purpose…" value={form.job_purpose} onChange={e => set("job_purpose", e.target.value)} />
        </div>

        <div className="form-group">
          <label className="form-label">Working Locations</label>
          <LocationList items={form.locations} setItems={v => set("locations", v)} />
        </div>

        <div className="form-group">
          <label className="form-label">Key Responsibilities</label>
          <p style={{ margin: "0 0 8px", fontSize: "0.78rem", color: "#6a7a6a" }}>
            Leave the subsection title blank for a plain list. Add a subsection to if available.
          </p>
          <SubsectionList
            groups={form.responsibility_groups || [{ title: "", items: [""] }]}
            setGroups={v => set("responsibility_groups", v)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Key Measurable Goals</label>
          <DynList items={form.goals} setItems={v => set("goals", v)} placeholder="Goal" />
        </div>

        <div className="form-group">
          <label className="form-label">Skills &amp; Competencies</label>
          <DynList items={form.skills} setItems={v => set("skills", v)} placeholder="Skill / Competency" />
        </div>

        <div className="form-group">
          <label className="form-label">Requirements</label>
          <DynList items={form.requirements} setItems={v => set("requirements", v)} placeholder="Requirement" />
        </div>

        <div className="modal-footer">
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
          <button className="submit-btn" onClick={handleSave}>{isEdit ? "Save Changes" : "Create Job"}</button>
        </div>
      </div>
    </div>
  );
}

function ManageCareers({ user, onBack, onLogout }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [showExamResults, setShowExamResults] = useState(false);
  const [viewApplicantsJob, setViewApplicantsJob] = useState(null); // { id, title } or null
  const [fire, Toast] = useToast();

  useEffect(() => {
    fetch(`${API_BASE}/careers`)
      .then(r => r.json())
      .then(res => { if (res.success) setJobs((res.data || []).map(toFrontendJob)); else fire("Failed to load jobs", "#c0392b"); })
      .catch(() => fire("Failed to load jobs", "#c0392b"))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async data => {
    try {
      const r = await fetch(`${API_BASE}/careers`, { method: "POST", headers: apiHeaders(), body: JSON.stringify(toApiJob(data)) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Create failed");
      setJobs(p => [toFrontendJob(j.data), ...p]); setShowAdd(false); fire("✓ Job posting created!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };
  const handleUpdate = async data => {
    try {
      const r = await fetch(`${API_BASE}/careers/${editing.id}`, { method: "PUT", headers: apiHeaders(), body: JSON.stringify(toApiJob(data)) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Update failed");
      setJobs(p => p.map(x => x.id === editing.id ? toFrontendJob(j.data) : x)); setEditing(null); fire("✓ Job posting updated!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };
  const handleDelete = async () => {
    try {
      const r = await fetch(`${API_BASE}/careers/${deleting.id}`, { method: "DELETE", headers: apiHeaders() });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Delete failed");
      setJobs(p => p.filter(x => x.id !== deleting.id)); setDeleting(null); fire("Job posting deleted.", "#c0392b");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  const fmtDate = d => formatCalendarDate(d);

  return (
    <div className="mgmt-root">
      <TopNav user={user} onLogout={onLogout} /><SubHeader title="Manage Careers" onBack={onBack} />
      <main className="mgmt-main">
        <div className="mgmt-header">
          <div><h1 className="mgmt-page-title">Job Openings</h1><p className="page-sub">Manage recruitment notices</p></div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="add-btn" style={{ background: "#2d6a4f" }} onClick={() => setShowExamResults(true)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" width="16" height="16"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/></svg>
              Exam Results
            </button>
            <button className="add-btn" onClick={() => setShowAdd(true)}><PlusIcon /> Add Job</button>
          </div>
        </div>

        {loading ? (
          <p style={{ textAlign: "center", padding: 40, color: "#8aaa8a" }}>Loading jobs...</p>
        ) : (
          <div className="jobs-list">
            {jobs.map(j => (
              <div className="job-card" key={j.id}>
                <div className="job-card-left">
                  <div className="job-card-top">
                    <span className="badge badge-fulltime">{j.employment_period || "Open-ended"}</span>
                    {j.notice_number && (
                      <span className="badge badge-dept">N° {j.notice_number}</span>
                    )}
                  </div>
                  <div className="job-title">{j.position_title}</div>
                  {j.notice_intro && (
                    <div className="job-desc" style={{ marginBottom: 6 }}>{j.notice_intro}</div>
                  )}
                  {j.staff_count && (
                    <div style={{ fontSize: "0.78rem", color: "#6a7a6a", marginBottom: 4 }}>
                      Staff needed: <strong>{j.staff_count}</strong>
                    </div>
                  )}
                  <div className="card-actions">
                    <button className="edit-btn" onClick={() => setEditing(j)}><EditIcon /> Edit</button>
                    <button className="delete-btn" onClick={() => setDeleting(j)}><TrashIcon /> Delete</button>
                    <button className="edit-btn" style={{ background: "#e8f5ee", color: "#1a4a2e", borderColor: "#b7d9c4" }} onClick={() => setViewApplicantsJob(j)}>
                      <UsersIcon size={14} /> Applicants
                    </button>
                  </div>
                  {j.deadline && <div className="job-meta">Deadline: {fmtDate(j.deadline)}</div>}
                </div>
                <div className="job-card-right">
                  <span className="job-icon-muted"><BriefcaseIcon size={20} /></span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {showAdd  && <JobModal onClose={() => setShowAdd(false)} onSave={handleCreate} />}
      {editing  && <JobModal initial={editing} onClose={() => setEditing(null)} onSave={handleUpdate} />}
      {deleting && <ConfirmModal name={deleting.position_title} onClose={() => setDeleting(null)} onConfirm={handleDelete} />}
      {showExamResults && <ExamResultsModal user={user} onClose={() => setShowExamResults(false)} />}
      {viewApplicantsJob && <ApplicationsModal user={user} job={viewApplicantsJob} onClose={() => setViewApplicantsJob(null)} />}
      {Toast}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  APPLICANT DETAIL MODAL (full page view)
// ══════════════════════════════════════════════════════════════════════════
function ApplicantDetailModal({ app, onClose, isAdmin, onDelete, onToggleRead, readBusy }) {
  const [showRefs, setShowRefs] = useState(false);
  const fmtDate = d => {
    if (!d) return "—";
    try { return new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }); }
    catch { return d; }
  };

  const row = (label, value) => (
    <div style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: "1px solid #f0ece4" }}>
      <span style={{ width: 160, flexShrink: 0, fontWeight: 600, fontSize: "0.82rem", color: "#7a7a6a", textTransform: "uppercase", letterSpacing: "0.03em" }}>{label}</span>
      <span style={{ flex: 1, fontSize: "0.9rem", color: "#1a1a14", wordBreak: "break-word" }}>{value || "—"}</span>
    </div>
  );

  const docRow = (label, url, name, fallback) => {
    if (!url) return null;
    // Use the saved original name if present; otherwise fall back to the
    // generic label — the multer-generated name (app-xxxx) is not meaningful
    const displayName = name || fallback;
    return (
      <div style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: "1px solid #f0ece4" }}>
        <span style={{ width: 160, flexShrink: 0, fontWeight: 600, fontSize: "0.82rem", color: "#7a7a6a", textTransform: "uppercase", letterSpacing: "0.03em" }}>{label}</span>
        <a href={`${API_ORIGIN}${url}`} target="_blank" rel="noreferrer"
          style={{ flex: 1, fontSize: "0.9rem", color: "#2d6a4f", fontWeight: 600, textDecoration: "underline", wordBreak: "break-word" }}>
          {displayName}
        </a>
      </div>
    );
  };

  const refRow = (n, name, email, phone) => !name ? null : row(n, `${name}${email ? " · " + email : ""}${phone ? " · " + phone : ""}`);

  return (
    <>
    <div className="modal-overlay" style={{ zIndex: 1200 }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 680, width: "100%" }}>
        <div className="modal-header">
          <div>
            <div className="modal-title">
              Applicant Details
              {app.hasRead === false
                ? <NewBadge />
                : <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 18, height: 18, borderRadius: "50%", background: "#e8f5ee", marginLeft: 8, verticalAlign: "middle" }}>
                    <svg viewBox="0 0 12 12" width="11" height="11" fill="none"><polyline points="2,6 5,9 10,3" stroke="#1a4a2e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
              }
            </div>
            <div className="modal-sub">{app.full_name}</div>
          </div>
          <button className="modal-close" onClick={onClose}><CloseIcon /></button>
        </div>
        <div style={{ maxHeight: "60vh", overflowY: "auto", paddingRight: 4 }}>
          {/* Personal */}
          {row("Full Name", app.full_name)}
          {row("Email", app.email)}
          {row("Phone", app.phone)}
          {row("Date of Birth", fmtDate(app.date_of_birth))}
          {row("Gender", app.gender)}
          {row("Marital Status", app.marital_status)}

          {/* Job */}
          <div style={{ marginTop: 12, marginBottom: 4, fontWeight: 700, fontSize: "0.78rem", color: "#7a7a6a", textTransform: "uppercase", letterSpacing: "0.05em" }}>Applied Job</div>
          {row("Position", app.job_title)}
          {row("Department", app.job_department)}
          {row("Employment Type", app.job_employment_type)}
          {row("Location", app.job_location)}

          {/* Documents */}
          <div style={{ marginTop: 12, marginBottom: 4, fontWeight: 700, fontSize: "0.78rem", color: "#7a7a6a", textTransform: "uppercase", letterSpacing: "0.05em" }}>Documents</div>
          {docRow("ID Copy", app.id_file_url, app.id_file_name, "ID copy")}
          {docRow("CV", app.cv_file_url, app.cv_file_name, "CV")}
          {docRow("Academic Paper", app.academic_file_url, app.academic_file_name, "Academic paper")}
          {(Array.isArray(app.professional_certs) && app.professional_certs.length
            ? app.professional_certs
            : (app.professional_cert_url ? [{ url: app.professional_cert_url, name: app.professional_cert_name }] : [])
          ).map((cert, i, list) => docRow(list.length > 1 ? `Professional Certificate ${i + 1}` : "Professional Qualification Certificate", cert.url, cert.name, "Professional certificate"))}
          {docRow("Cover Letter", app.cover_letter_url, app.cover_letter_name, "Cover letter")}
          {docRow("Other Docs", app.other_docs_url, app.other_docs_name, "Other documents")}

          {row("Applied On", fmtDate(app.created_at))}
        </div>
        <div className="modal-footer" style={{ marginTop: 16 }}>
          {/*  {isAdmin && (
                <button className="delete-btn" onClick={onDelete} style={{ marginRight: "auto" }}>
              <TrashIcon /> Delete Application
            </button>
          )}*/}
          {(app.reference_1_name || app.reference_2_name || app.reference_3_name) && (
            <button className="cancel-btn" onClick={() => setShowRefs(true)} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="14" height="14"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              View References
            </button>
          )}
          {onToggleRead && (
            <button
              className={app.hasRead === false ? "submit-btn" : "cancel-btn"}
              onClick={() => onToggleRead(app)}
              disabled={readBusy}
              style={{ opacity: readBusy ? 0.6 : 1, minWidth: 140 }}
            >
              {readBusy ? "Working…" : app.hasRead === false ? "Mark as Read" : "Mark as Unread"}
            </button>
          )}
          <button className="cancel-btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
    {showRefs && <ReferencesModal app={app} onClose={() => setShowRefs(false)} />}
    </>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  MANAGE APPLICANTS
// ══════════════════════════════════════════════════════════════════════════
function ManageApplicants({ user, onBack, onLogout }) {
  const [applications, setApplications] = useState([]);
  const [pagination, setPagination]   = useState({ page: 1, pages: 1, total: 0 });
  const [page, setPage]               = useState(1);
  const [careerId, setCareerId]       = useState("");
  const [filter, setFilter]          = useState("all"); // "all" | "unread"
  const [unreadCount, setUnreadCount] = useState(null);
  const [readVersion, setReadVersion] = useState(0);
  const [readBusy, setReadBusy]       = useState(false);
  const [jobs, setJobs]               = useState([]);
  const [loading, setLoading]          = useState(true);
  const [selected, setSelected]        = useState(null);
  const [deleting, setDeleting]        = useState(null);
  const [fire, Toast]                  = useToast();
  const isAdmin = ["admin", "hr"].includes(user?.role);

  const LIMIT = 20;

  useEffect(() => {
    setLoading(true);
    const url = `${API_BASE}/careers/applications?page=${page}&limit=${LIMIT}`
      + `${careerId ? `&career_id=${careerId}` : ""}`
      + `${filter === "unread" ? "&has_read=false" : ""}`;
    fetch(url, { headers: apiHeaders() })
      .then(r => r.json())
      .then(res => {
        if (res.success) {
          setApplications((res.data || []).map(toFrontendApplication));
          setPagination(res.pagination || { page, pages: 1, total: (res.data || []).length });
        } else fire(res.message || "Failed to load applications", "#c0392b");
      })
      .catch(() => fire("Failed to load applications", "#c0392b"))
      .finally(() => setLoading(false));
  }, [page, careerId, filter]);

  // Unread count (shown on the Unread tab / header); refetched after read state changes
  useEffect(() => {
    const url = `${API_BASE}/careers/applications?page=1&limit=1&has_read=false${careerId ? `&career_id=${careerId}` : ""}`;
    fetch(url, { headers: apiHeaders() })
      .then(r => r.json())
      .then(res => { if (res.success && res.pagination && typeof res.pagination.total === "number") setUnreadCount(res.pagination.total); })
      .catch(() => {});
  }, [careerId, readVersion]);

  useEffect(() => {
    fetch(`${API_BASE}/careers`)
      .then(r => r.json())
      .then(res => { if (res.success) setJobs(res.data || []); })
      .catch(() => {});
  }, []);

  const openApplicant = id => {
    fetch(`${API_BASE}/careers/applications/${id}`, { headers: apiHeaders() })
      .then(r => r.json())
      .then(res => { if (res.success) setSelected(toFrontendApplication(res.data)); else fire(res.message || "Failed to load applicant", "#c0392b"); })
      .catch(() => fire("Failed to load applicant", "#c0392b"));
  };

  const handleDelete = () => {
    fetch(`${API_BASE}/careers/applications/${deleting.id}`, { method: "DELETE", headers: apiHeaders() })
      .then(r => {
        if (r.status === 401) throw new Error("Session expired — please log in again");
        if (r.status === 403) throw new Error("You don't have permission to delete applications");
        return r.json();
      })
      .then(j => {
        if (!j.success) throw new Error(j.message || "Delete failed");
        // Remove row locally and adjust pagination total
        setApplications(prev => prev.filter(a => a.id !== deleting.id));
        setPagination(prev => {
          const newTotal = Math.max(0, (prev.total || 0) - 1);
          const newPages = Math.max(1, Math.ceil(newTotal / LIMIT));
          return { ...prev, total: newTotal, pages: newPages };
        });
        setDeleting(null);
        fire("Application deleted.", "#c0392b");
      })
      .catch(e => { fire(e.message, "#c0392b"); setDeleting(null); });
  };

  const handleToggleRead = app => {
    const next = app.hasRead === false; // unread -> mark read; read -> mark unread
    setReadBusy(true);
    toggleApplicationRead(app.id, next)
      .then(hasRead => {
        setSelected(prev => prev && prev.id === app.id ? { ...prev, hasRead } : prev);
        if (hasRead && filter === "unread") {
          // Row no longer matches the Unread filter: drop it and adjust totals
          setApplications(prev => prev.filter(a => a.id !== app.id));
          setPagination(prev => {
            const newTotal = Math.max(0, (prev.total || 0) - 1);
            const newPages  = Math.max(1, Math.ceil(newTotal / LIMIT));
            return { ...prev, total: newTotal, pages: newPages, page: Math.min(prev.page, newPages) };
          });
        } else {
          setApplications(prev => prev.map(a => a.id === app.id ? { ...a, hasRead } : a));
        }
        setReadVersion(v => v + 1);
        fire(`Application marked as ${hasRead ? "read" : "unread"}`, hasRead ? "#1a4a2e" : "#c0392b");
      })
      .catch(e => fire(e.message || "Failed to update application", "#c0392b"))
      .finally(() => setReadBusy(false));
  };

  const fmtDate = d => {
    if (!d) return "—";
    try { return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }); }
    catch { return d; }
  };

  return (
    <div className="mgmt-root">
      <TopNav user={user} onLogout={onLogout} /><SubHeader title="Applicants" onBack={onBack} />
      <main className="mgmt-main">
        <div className="mgmt-header">
          <div><h1 className="mgmt-page-title">Applicants</h1><p className="page-sub">People who applied to your job postings</p></div>
          <div style={{ display: "flex", gap: 12, alignItems: "flex-end", flexWrap: "wrap" }}>
            <div style={{ display: "flex", border: "1.5px solid #e4e0d8", borderRadius: 10, overflow: "hidden", background: "#fff" }}>
              <button
                onClick={() => { setFilter("all"); setPage(1); }}
                style={{
                  padding: "9px 18px", border: "none", cursor: "pointer", fontFamily: "inherit",
                  fontSize: "0.82rem", fontWeight: 700,
                  background: filter === "all" ? "#1a4a2e" : "#fff",
                  color: filter === "all" ? "#fff" : "#7a7a6a",
                }}
              >All</button>
              <button
                onClick={() => { setFilter("unread"); setPage(1); }}
                style={{
                  padding: "9px 18px", border: "none", cursor: "pointer", fontFamily: "inherit",
                  fontSize: "0.82rem", fontWeight: 700, display: "flex", alignItems: "center", gap: 6,
                  background: filter === "unread" ? "#1a4a2e" : "#fff",
                  color: filter === "unread" ? "#fff" : "#7a7a6a",
                }}
              >
                Unread
                {filter !== "unread" && unreadCount > 0 && (
                  <span style={{ background: "#c0392b", color: "#fff", borderRadius: 10, padding: "1px 7px", fontSize: "0.68rem", fontWeight: 700 }}>{unreadCount}</span>
                )}
              </button>
            </div>
            <div className="form-group" style={{ minWidth: 240, margin: 0 }}>
              <select className="form-select" value={careerId} onChange={e => { setCareerId(e.target.value); setPage(1); }}>
                <option value="">All jobs</option>
                {jobs.map(j => <option key={j.id} value={j.id}>{j.title}</option>)}
              </select>
            </div>
          </div>
        </div>

        {loading ? (
          <p style={{ textAlign: "center", padding: 40, color: "#8aaa8a" }}>Loading applications...</p>
        ) : applications.length === 0 ? (
          <p style={{ textAlign: "center", padding: 40, color: "#8aaa8a" }}>{filter === "unread" ? "No unread applications." : "No applications found."}</p>
        ) : (
          <div style={{ border: "1px solid #e4e0d8", borderRadius: 12, overflow: "hidden", background: "#fff" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.88rem" }}>
              <thead>
                <tr style={{ background: "#f7f5f0", textAlign: "left", color: "#7a7a6a", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                  {["Full Name", "Email", "Phone", "Gender", "Date of Birth", "Applied For", "Applied On", ...(isAdmin ? [""] : [])].map(h => (
                    <th key={h} style={{ padding: "12px 14px", fontWeight: 700, whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {applications.map((a, i) => (
                <tr key={a.id} style={{ borderBottom: i < applications.length - 1 ? "1px solid #f0ece4" : "none", background: a.hasRead === false ? "#fffdf7" : "transparent" }}
                    onMouseEnter={e => e.currentTarget.style.background = "#f9faf7"}
                    onMouseLeave={e => e.currentTarget.style.background = a.hasRead === false ? "#fffdf7" : "transparent"}>
                    <td style={{ padding: "12px 14px", fontWeight: 600, color: "#1a1a14", cursor: "pointer", whiteSpace: "nowrap" }} onClick={() => openApplicant(a.id)}>
                      {a.hasRead === false
                        ? <>
                            <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: "#c0392b", marginRight: 8, verticalAlign: "middle" }} />
                            {a.full_name || "—"}
                            <NewBadge />
                          </>
                        : <>
                            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 18, height: 18, borderRadius: "50%", background: "#e8f5ee", marginRight: 8, verticalAlign: "middle", flexShrink: 0 }}>
                              <svg viewBox="0 0 12 12" width="11" height="11" fill="none"><polyline points="2,6 5,9 10,3" stroke="#1a4a2e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            </span>
                            {a.full_name || "—"}
                          </>
                      }
                    </td>
                    <td style={{ padding: "12px 14px", color: "#4a4a3a", cursor: "pointer" }} onClick={() => openApplicant(a.id)}>{a.email || "—"}</td>
                    <td style={{ padding: "12px 14px", color: "#4a4a3a", cursor: "pointer" }} onClick={() => openApplicant(a.id)}>{a.phone || "—"}</td>
                    <td style={{ padding: "12px 14px", color: "#4a4a3a", cursor: "pointer" }} onClick={() => openApplicant(a.id)}>{a.gender || "—"}</td>
                    <td style={{ padding: "12px 14px", color: "#4a4a3a", cursor: "pointer" }} onClick={() => openApplicant(a.id)}>{fmtDate(a.date_of_birth)}</td>
                    <td style={{ padding: "12px 14px", color: "#4a4a3a", cursor: "pointer" }} onClick={() => openApplicant(a.id)}>{a.job_title || "—"}</td>
                    <td style={{ padding: "12px 14px", color: "#4a4a3a", whiteSpace: "nowrap", cursor: "pointer" }} onClick={() => openApplicant(a.id)}>{fmtDate(a.created_at)}</td>
                    {isAdmin && (
                      <td style={{ padding: "12px 14px" }} onClick={e => e.stopPropagation()}>
                        {/*  <button className="delete-btn" onClick={() => setDeleting(a)}><TrashIcon /> Delete</button>*/}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, marginTop: 20 }}>
          <button className="cancel-btn" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={pagination.page <= 1}>‹ Prev</button>
          <span style={{ fontSize: "0.85rem", color: "#7a7a6a" }}>
            Page {pagination.page} of {pagination.pages || 1} · {pagination.total} application{pagination.total !== 1 ? "s" : ""}
          </span>
          <button className="cancel-btn" onClick={() => setPage(p => Math.min(pagination.pages || 1, p + 1))} disabled={pagination.page >= (pagination.pages || 1)}>Next ›</button>
        </div>
      </main>

      {selected && <ApplicantDetailModal app={selected} onClose={() => setSelected(null)} isAdmin={isAdmin} onDelete={() => { setDeleting(selected); setSelected(null); }} onToggleRead={handleToggleRead} readBusy={readBusy} />}
      {deleting && <ConfirmModal name={deleting.full_name} onClose={() => setDeleting(null)} onConfirm={handleDelete} />}
      {Toast}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  MANAGE NEWS (popup modal)
// ══════════════════════════════════════════════════════════════════════════
function NewsFormModal({ initial, onClose, onSave }) {
  const isEdit = !!initial;
  const [form, setForm] = useState(initial ? { ...initial, sort_order: initial.sort_order ?? 0 } : {
    title: "", excerpt: "", content: "", tag: "", image_url: "", file_url: "",
    is_featured: false, status: "draft", section: "news", subsection: "", sort_order: 0
  });
  const [uploading, setUploading] = useState(false);
  const [fire, Toast] = useToast();
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const handleSave = () => { if (!form.title.trim()) return; onSave({ ...form }); };

  const handleFileUpload = async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const token = localStorage.getItem("accessToken");
      const r = await fetch(`${API_BASE}/upload`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: fd });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Upload failed");
      set("file_url", j.data.url);
      fire("File uploaded ✓", "#166534");
    } catch (err) {
      fire(err.message, "#c0392b");
    } finally {
      setUploading(false);
    }
  };

  const SECTIONS = ["news", "announcements", "publications", "tender"];
  const SUBSECTIONS = ["annual_report", "financial_report"];

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div><div className="modal-title">{isEdit ? "Edit Article" : "Add New Article"}</div><div className="modal-sub">Fill in the article details below</div></div>
          <button className="modal-close" onClick={onClose}><CloseIcon /></button>
        </div>
        <div className="form-group"><label className="form-label">Title *</label><input className="form-input" placeholder="Article title" value={form.title} onChange={e => set("title", e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Excerpt</label><textarea className="form-textarea" placeholder="Brief summary for preview cards" value={form.excerpt} onChange={e => set("excerpt", e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Content</label><textarea className="form-textarea" style={{ minHeight: 140 }} placeholder="Full article content (HTML supported)" value={form.content} onChange={e => set("content", e.target.value)} /></div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Section</label>
            <select className="form-select" value={form.section} onChange={e => set("section", e.target.value)}>
              {SECTIONS.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
            </select>
          </div>
          <div className="form-group"><label className="form-label">Image URL</label><input className="form-input" placeholder="https://..." value={form.image_url} onChange={e => set("image_url", e.target.value)} /></div>
        </div>
        {form.section === "publications" && (
          <div className="form-group"><label className="form-label">Publication Type</label>
            <select className="form-select" value={form.subsection} onChange={e => set("subsection", e.target.value)}>
              <option value="">Select type...</option>
              {SUBSECTIONS.map(s => <option key={s} value={s}>{s.replace(/_/g, " ").replace(/\b\w/g, x => x.toUpperCase())}</option>)}
            </select>
          </div>
        )}
        <div className="form-row">
          <div className="form-group"><label className="form-label">Tag / Category</label><input className="form-input" placeholder="e.g., loans, savings" value={form.tag} onChange={e => set("tag", e.target.value)} /></div>
          <div className="form-group"><label className="form-label">Status</label>
            <select className="form-select" value={form.status} onChange={e => set("status", e.target.value)}>
              <option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option>
            </select>
          </div>
        </div>
        <div className="form-group"><label className="form-label">Sort Order (lower numbers appear first, 0 = default)</label><input className="form-input" type="number" min="0" placeholder="0" value={form.sort_order ?? 0} onChange={e => set("sort_order", parseInt(e.target.value) || 0)} /></div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Attach File (PDF, DOC, etc.)</label>
            <input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx" onChange={handleFileUpload} disabled={uploading} />
            {uploading && <span style={{ marginLeft: 8, fontSize: 12, color: "#166534" }}>Uploading...</span>}
            {form.file_url && <span style={{ marginLeft: 8, fontSize: 12, color: "#166534" }}>✓ {form.file_url.split("/").pop()}</span>}
          </div>
          <div className="form-group" style={{ display: "flex", alignItems: "flex-end", paddingBottom: 18 }}>
            <label className="checkbox-row" style={{ marginBottom: 0 }}>
              <input type="checkbox" checked={form.is_featured} onChange={e => set("is_featured", e.target.checked)} />
              <span className="checkbox-label">Featured Article</span>
            </label>
          </div>
        </div>
        <div className="modal-footer">
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
          <button className="submit-btn" onClick={handleSave}>{isEdit ? "Save Changes" : "Create Article"}</button>
        </div>
      </div>
      {Toast}
    </div>
  );
}

function ManageNews({ user, onClose, onLogout }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [fire, Toast] = useToast();

  const fetchNews = () => {
    setLoading(true);
    fetch(`${API_BASE}/news?limit=100&page=1`)
      .then(r => r.json())
      .then(res => { if (res.success) setArticles(res.data || []); else fire("Failed to load news", "#c0392b"); })
      .catch(() => fire("Failed to load news", "#c0392b"))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchNews(); }, []);

  const handleCreate = async data => {
    try {
      const r = await fetch(`${API_BASE}/news`, { method: "POST", headers: apiHeaders(), body: JSON.stringify(data) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Create failed");
      setArticles(p => [j.data, ...p]); setShowAdd(false); fire("✓ Article created!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  const handleUpdate = async data => {
    try {
      const r = await fetch(`${API_BASE}/news/${editing.id}`, { method: "PUT", headers: apiHeaders(), body: JSON.stringify(data) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Update failed");
      setArticles(p => p.map(x => x.id === editing.id ? j.data : x)); setEditing(null); fire("✓ Article updated!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  const handleDelete = async () => {
    try {
      const r = await fetch(`${API_BASE}/news/${deleting.id}`, { method: "DELETE", headers: apiHeaders() });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Delete failed");
      setArticles(p => p.filter(x => x.id !== deleting.id)); setDeleting(null); fire("Article deleted.", "#c0392b");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  const fmtDate = d => d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 760, maxHeight: "85vh" }}>
        <div className="modal-header">
          <div><div className="modal-title">Manage News</div><div className="modal-sub">Publish news and announcements</div></div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button className="add-btn" onClick={() => setShowAdd(true)}><PlusIcon /> Add Article</button>
            <button className="modal-close" onClick={onClose}><CloseIcon /></button>
          </div>
        </div>
        {loading ? (
          <p style={{ textAlign: "center", padding: 40, color: "#8aaa8a" }}>Loading articles...</p>
        ) : !articles.length ? (
          <p style={{ textAlign: "center", padding: 40, color: "#8aaa8a" }}>No articles yet. Click "Add Article" to create one.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {articles.map(a => (
              <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", background: "#fafafa", border: "1.5px solid #e4ede4", borderRadius: 10 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
                    <strong style={{ fontSize: 14, color: "#0d1f0d" }}>{a.title}</strong>
                    <span className="badge badge-account" style={{ fontSize: 10, padding: "2px 7px", textTransform: "capitalize" }}>{a.section || "news"}{a.subsection ? ` · ${a.subsection.replace(/_/g, " ")}` : ""}</span>
                    <span className={`badge ${a.status === "published" ? "badge-featured" : a.status === "archived" ? "" : "badge-savings"}`} style={{ fontSize: 10.5, padding: "2px 7px", textTransform: "capitalize" }}>{a.status}</span>
                    {a.is_featured && <span className="badge badge-featured" style={{ fontSize: 10.5, padding: "2px 7px" }}>Featured</span>}
                  </div>
                  <div style={{ fontSize: 12.5, color: "#8aaa8a" }}>{a.tag && <span>{a.tag} · </span>}{fmtDate(a.published_at || a.created_at)}{a.sort_order > 0 && <span style={{ marginLeft: 6, fontWeight: 700, color: "#166534" }}>· Sort: {a.sort_order}</span>}</div>
                </div>
                <div className="card-actions">
                  <button className="edit-btn" onClick={() => setEditing(a)}><EditIcon /> Edit</button>
                  <button className="delete-btn" onClick={() => setDeleting(a)}><TrashIcon /> Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {showAdd  && <NewsFormModal onClose={() => setShowAdd(false)} onSave={handleCreate} />}
      {editing  && <NewsFormModal initial={editing} onClose={() => setEditing(null)} onSave={handleUpdate} />}
      {deleting && <ConfirmModal name={deleting.title} onClose={() => setDeleting(null)} onConfirm={handleDelete} />}
      {Toast}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  MANAGE TRENDS (popup modal)
// ══════════════════════════════════════════════════════════════════════════
const TREND_TABS = [
  { id: "kpis",     label: "KPIs" },
  { id: "savings",  label: "Savings" },
  { id: "loans",    label: "Loans" },
  { id: "insights", label: "Insights" },
];

const ts = { display: "flex", gap: 10, marginBottom: 20, borderBottom: "1.5px solid #e4ede4", paddingBottom: 0 };
const tabActive = { padding: "10px 18px", border: "none", background: "#166534", color: "#fff", borderRadius: "8px 8px 0 0", fontFamily: "'DM Sans',sans-serif", fontSize: 13.5, fontWeight: 600, cursor: "pointer" };
const tabInactive = { padding: "10px 18px", border: "none", background: "none", color: "#6b7f6b", fontFamily: "'DM Sans',sans-serif", fontSize: 13.5, fontWeight: 500, cursor: "pointer", transition: "color .15s" };

function ManageTrends({ user, onClose, onLogout }) {
  const [tab, setTab] = useState("kpis");
  const [fire, Toast] = useToast();

  /* ── KPIs ── */
  const [kpis, setKpis] = useState([]); const [kpiLoading, setKpiLoading] = useState(true);
  const [showKpiAdd, setShowKpiAdd] = useState(false); const [editingKpi, setEditingKpi] = useState(null); const [deletingKpi, setDeletingKpi] = useState(null);
  const fetchKpis = () => { setKpiLoading(true); fetch(`${API_BASE}/trends/kpis`).then(r=>r.json()).then(res=>{if(res.success)setKpis(res.data||[]);else fire("Failed to load KPIs","#c0392b")}).catch(()=>fire("Failed to load KPIs","#c0392b")).finally(()=>setKpiLoading(false)) };
  const kpiCrud = useCrud(`${API_BASE}/trends/kpis`, setKpis, fire);

  /* ── Savings ── */
  const [savings, setSavings] = useState([]); const [savLoading, setSavLoading] = useState(true);
  const [showSavAdd, setShowSavAdd] = useState(false); const [editingSav, setEditingSav] = useState(null); const [deletingSav, setDeletingSav] = useState(null);
  const fetchSavings = () => { setSavLoading(true); fetch(`${API_BASE}/trends/savings`).then(r=>r.json()).then(res=>{if(res.success)setSavings(res.data||[]);else fire("Failed to load savings","#c0392b")}).catch(()=>fire("Failed to load savings","#c0392b")).finally(()=>setSavLoading(false)) };
  const savCrud = useCrud(`${API_BASE}/trends/savings`, setSavings, fire);

  /* ── Loans ── */
  const [loans, setLoans] = useState([]); const [loanLoading, setLoanLoading] = useState(true);
  const [showLoanAdd, setShowLoanAdd] = useState(false); const [editingLoan, setEditingLoan] = useState(null); const [deletingLoan, setDeletingLoan] = useState(null);
  const fetchLoans = () => { setLoanLoading(true); fetch(`${API_BASE}/trends/loans`).then(r=>r.json()).then(res=>{if(res.success)setLoans(res.data||[]);else fire("Failed to load loans","#c0392b")}).catch(()=>fire("Failed to load loans","#c0392b")).finally(()=>setLoanLoading(false)) };
  const loanCrud = useCrud(`${API_BASE}/trends/loans`, setLoans, fire);

  /* ── Insights ── */
  const [insights, setInsights] = useState([]); const [insLoading, setInsLoading] = useState(true);
  const [showInsAdd, setShowInsAdd] = useState(false); const [editingIns, setEditingIns] = useState(null); const [deletingIns, setDeletingIns] = useState(null);
  const fetchInsights = () => { setInsLoading(true); fetch(`${API_BASE}/trends/insights`).then(r=>r.json()).then(res=>{if(res.success)setInsights(res.data||[]);else fire("Failed to load insights","#c0392b")}).catch(()=>fire("Failed to load insights","#c0392b")).finally(()=>setInsLoading(false)) };
  const insCrud = useCrud(`${API_BASE}/trends/insights`, setInsights, fire);

  useEffect(() => { if (tab==="kpis") fetchKpis(); else if (tab==="savings") fetchSavings(); else if (tab==="loans") fetchLoans(); else if (tab==="insights") fetchInsights(); }, [tab]);

  const listItem = (item, fields, onEdit, onDelete) => (
    <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", background: "#fafafa", border: "1.5px solid #e4ede4", borderRadius: 10 }}>
      <div style={{ flex: 1, minWidth: 0, fontSize: 13.5, color: "#0d1f0d" }}>
        {fields.map((f, i) => <span key={f}>{i > 0 && <span style={{ color: "#c8dcc8", margin: "0 8px" }}>|</span>}<strong>{item[f]}</strong></span>)}
      </div>
      <div className="card-actions">
        <button className="edit-btn" onClick={() => onEdit(item)}><EditIcon /> Edit</button>
        <button className="delete-btn" onClick={() => onDelete(item)}><TrashIcon /> Delete</button>
      </div>
    </div>
  );

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 760, maxHeight: "85vh" }}>
        <div className="modal-header">
          <div><div className="modal-title">Manage Trends & Stats</div><div className="modal-sub">Update financial indicators and charts</div></div>
          <button className="modal-close" onClick={onClose}><CloseIcon /></button>
        </div>
        <div style={ts}>{TREND_TABS.map(t => <button key={t.id} style={tab===t.id?tabActive:tabInactive} onClick={()=>setTab(t.id)}>{t.label}</button>)}</div>

        {/* KPIs */}
        {tab === "kpis" && <>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 14 }}><button className="add-btn" onClick={()=>setShowKpiAdd(true)}><PlusIcon /> Add KPI</button></div>
          {kpiLoading ? <p style={{textAlign:"center",padding:28,color:"#8aaa8a"}}>Loading...</p> : !kpis.length ? <p style={{textAlign:"center",padding:28,color:"#8aaa8a"}}>No KPIs yet.</p> :
          <div style={{display:"flex",flexDirection:"column",gap:10}}>{kpis.map(k => listItem(k, ["label","value"], ()=>setEditingKpi(k), ()=>setDeletingKpi(k)))}</div>}
        </>}

        {/* Savings */}
        {tab === "savings" && <>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 14 }}><button className="add-btn" onClick={()=>setShowSavAdd(true)}><PlusIcon /> Add Record</button></div>
          {savLoading ? <p style={{textAlign:"center",padding:28,color:"#8aaa8a"}}>Loading...</p> : !savings.length ? <p style={{textAlign:"center",padding:28,color:"#8aaa8a"}}>No savings data yet.</p> :
          <div style={{display:"flex",flexDirection:"column",gap:10}}>{savings.map(s => listItem(s, ["period","label","amount"], ()=>setEditingSav(s), ()=>setDeletingSav(s)))}</div>}
        </>}

        {/* Loans */}
        {tab === "loans" && <>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 14 }}><button className="add-btn" onClick={()=>setShowLoanAdd(true)}><PlusIcon /> Add Category</button></div>
          {loanLoading ? <p style={{textAlign:"center",padding:28,color:"#8aaa8a"}}>Loading...</p> : !loans.length ? <p style={{textAlign:"center",padding:28,color:"#8aaa8a"}}>No loan distribution data yet.</p> :
          <div style={{display:"flex",flexDirection:"column",gap:10}}>{loans.map(l => listItem(l, ["label","percentage"], ()=>setEditingLoan(l), ()=>setDeletingLoan(l)))}</div>}
        </>}

        {/* Insights */}
        {tab === "insights" && <>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 14 }}><button className="add-btn" onClick={()=>setShowInsAdd(true)}><PlusIcon /> Add Insight</button></div>
          {insLoading ? <p style={{textAlign:"center",padding:28,color:"#8aaa8a"}}>Loading...</p> : !insights.length ? <p style={{textAlign:"center",padding:28,color:"#8aaa8a"}}>No insights yet.</p> :
          <div style={{display:"flex",flexDirection:"column",gap:10}}>{insights.map(i => listItem(i, ["title","body"], ()=>setEditingIns(i), ()=>setDeletingIns(i)))}</div>}
        </>}
      </div>

      {/* KPI Modal */}
      {showKpiAdd && <TrendForm fields={["label","value","change_pct","icon","sort_order"]} booleans={["is_positive"]} onClose={()=>setShowKpiAdd(false)} onSave={d=>kpiCrud.create(d,()=>{setShowKpiAdd(false);fetchKpis()})} />}
      {editingKpi && <TrendForm initial={editingKpi} fields={["label","value","change_pct","icon","sort_order","is_active"]} booleans={["is_positive"]} onClose={()=>setEditingKpi(null)} onSave={d=>kpiCrud.update(editingKpi.id,d,()=>{setEditingKpi(null);fetchKpis()})} />}
      {deletingKpi && <ConfirmModal name={deletingKpi.label} onClose={()=>setDeletingKpi(null)} onConfirm={()=>kpiCrud.remove(deletingKpi.id,()=>{setDeletingKpi(null);fetchKpis()})} />}

      {/* Savings Modal */}
      {showSavAdd && <TrendForm fields={["period","amount","label","year","quarter"]} onClose={()=>setShowSavAdd(false)} onSave={d=>savCrud.create(d,()=>{setShowSavAdd(false);fetchSavings()})} />}
      {editingSav && <TrendForm initial={editingSav} fields={["period","amount","label","year","quarter"]} onClose={()=>setEditingSav(null)} onSave={d=>savCrud.update(editingSav.id,d,()=>{setEditingSav(null);fetchSavings()})} />}
      {deletingSav && <ConfirmModal name={deletingSav.period||deletingSav.label} onClose={()=>setDeletingSav(null)} onConfirm={()=>savCrud.remove(deletingSav.id,()=>{setDeletingSav(null);fetchSavings()})} />}

      {/* Loan Modal */}
      {showLoanAdd && <TrendForm fields={["label","percentage","color","sort_order"]} onClose={()=>setShowLoanAdd(false)} onSave={d=>loanCrud.create(d,()=>{setShowLoanAdd(false);fetchLoans()})} />}
      {editingLoan && <TrendForm initial={editingLoan} fields={["label","percentage","color","sort_order","is_active"]} onClose={()=>setEditingLoan(null)} onSave={d=>loanCrud.update(editingLoan.id,d,()=>{setEditingLoan(null);fetchLoans()})} />}
      {deletingLoan && <ConfirmModal name={deletingLoan.label} onClose={()=>setDeletingLoan(null)} onConfirm={()=>loanCrud.remove(deletingLoan.id,()=>{setDeletingLoan(null);fetchLoans()})} />}

      {/* Insight Modal */}
      {showInsAdd && <TrendForm fields={["title","body","sort_order"]} onClose={()=>setShowInsAdd(false)} onSave={d=>insCrud.create(d,()=>{setShowInsAdd(false);fetchInsights()})} />}
      {editingIns && <TrendForm initial={editingIns} fields={["title","body","sort_order","is_active"]} onClose={()=>setEditingIns(null)} onSave={d=>insCrud.update(editingIns.id,d,()=>{setEditingIns(null);fetchInsights()})} />}
      {deletingIns && <ConfirmModal name={deletingIns.title} onClose={()=>setDeletingIns(null)} onConfirm={()=>insCrud.remove(deletingIns.id,()=>{setDeletingIns(null);fetchInsights()})} />}
      {Toast}
    </div>
  );
}

/* ── Reusable trend form & CRUD helper ── */
function TrendForm({ initial, fields, booleans = [], onClose, onSave }) {
  const isEdit = !!initial;
  const init = {};
  fields.forEach(f => init[f] = initial?.[f] ?? "");
  booleans.forEach(b => init[b] = initial?.[b] ?? false);
  const [form, setForm] = useState(init);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const handleSave = () => { if (!fields.some(f => form[f] === "")) onSave(form); };
  const labelMap = { change_pct: "Change %", sort_order: "Sort Order", is_positive: "Positive Trend?" };
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div><div className="modal-title">{isEdit ? "Edit" : "Add"} Entry</div></div>
          <button className="modal-close" onClick={onClose}><CloseIcon /></button>
        </div>
        {fields.map(f => f.startsWith("is_") || booleans.includes(f) ? null :
          f === "body" ? (
            <div className="form-group" key={f}><label className="form-label">{labelMap[f] || f.charAt(0).toUpperCase()+f.slice(1)}</label><textarea className="form-textarea" placeholder={f} value={form[f]} onChange={e=>set(f,e.target.value)} /></div>
          ) : f === "sort_order" ? (
            <div className="form-group" key={f}><label className="form-label">Sort Order</label><input className="form-input" type="number" placeholder="0" value={form[f]} onChange={e=>set(f,parseInt(e.target.value)||0)} /></div>
          ) : (
            <div className="form-group" key={f}><label className="form-label">{labelMap[f] || f.charAt(0).toUpperCase()+f.slice(1)}</label><input className="form-input" placeholder={f} value={form[f]} onChange={e=>set(f,e.target.value)} /></div>
          )
        )}
        {booleans.map(b => (
          <label className="checkbox-row" key={b} style={{ marginBottom: 12 }}>
            <input type="checkbox" checked={form[b]} onChange={e=>set(b,e.target.checked)} />
            <span className="checkbox-label">{labelMap[b] || b.replace(/_/g," ").replace(/\b\w/g,c=>c.toUpperCase())}</span>
          </label>
        ))}
        {fields.includes("color") && (
          <div className="form-group"><label className="form-label">Color</label><input className="form-input" type="color" value={form.color||"#166534"} onChange={e=>set("color",e.target.value)} /></div>
        )}
        <div className="modal-footer"><button className="cancel-btn" onClick={onClose}>Cancel</button><button className="submit-btn" onClick={handleSave}>{isEdit ? "Save Changes" : "Create"}</button></div>
      </div>
    </div>
  );
}

function useCrud(baseUrl, setData, fire) {
  const create = async (data, done) => {
    try {
      const r = await fetch(baseUrl, { method: "POST", headers: apiHeaders(), body: JSON.stringify(data) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Create failed");
      done(); fire("✓ Created!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };
  const update = async (id, data, done) => {
    try {
      const r = await fetch(`${baseUrl}/${id}`, { method: "PUT", headers: apiHeaders(), body: JSON.stringify(data) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Update failed");
      done(); fire("✓ Updated!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };
  const remove = async (id, done) => {
    try {
      const r = await fetch(`${baseUrl}/${id}`, { method: "DELETE", headers: apiHeaders() });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Delete failed");
      done(); fire("Deleted.", "#c0392b");
    } catch (e) { fire(e.message, "#c0392b"); }
  };
  return { create, update, remove };
}

// ══════════════════════════════════════════════════════════════════════════
//  MANAGE GUIDES (popup modal)
// ══════════════════════════════════════════════════════════════════════════
const GUIDE_CATS = ["getting_started","loans","digital_services","education","savings"];

function GuideFormModal({ initial, onClose, onSave }) {
  const isEdit = !!initial;
  const [form, setForm] = useState(initial ? { ...initial } : {
    title: "", description: "", category: "getting_started", duration: "",
    thumbnail: "", video_url: "", is_featured: false, sort_order: 0
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const handleSave = () => { if (!form.title.trim() || !form.video_url.trim()) return; onSave({ ...form }); };
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div><div className="modal-title">{isEdit ? "Edit Guide" : "Add New Guide"}</div><div className="modal-sub">Manage tutorial video</div></div>
          <button className="modal-close" onClick={onClose}><CloseIcon /></button>
        </div>
        <div className="form-group"><label className="form-label">Title *</label><input className="form-input" placeholder="e.g., How to Apply for a Loan" value={form.title} onChange={e=>set("title",e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Description</label><textarea className="form-textarea" placeholder="Brief description of the guide" value={form.description} onChange={e=>set("description",e.target.value)} /></div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Category</label>
            <select className="form-select" value={form.category} onChange={e=>set("category",e.target.value)}>
              {GUIDE_CATS.map(c => <option key={c} value={c}>{c.replace(/_/g," ").replace(/\b\w/g,x=>x.toUpperCase())}</option>)}
            </select>
          </div>
          <div className="form-group"><label className="form-label">Duration</label><input className="form-input" placeholder="e.g., 5:30" value={form.duration} onChange={e=>set("duration",e.target.value)} /></div>
        </div>
        <div className="form-group"><label className="form-label">Video URL *</label><input className="form-input" placeholder="https://youtube.com/..." value={form.video_url} onChange={e=>set("video_url",e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Thumbnail URL</label><input className="form-input" placeholder="https://..." value={form.thumbnail} onChange={e=>set("thumbnail",e.target.value)} /></div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Sort Order</label><input className="form-input" type="number" placeholder="0" value={form.sort_order} onChange={e=>set("sort_order",parseInt(e.target.value)||0)} /></div>
          <div className="form-group" style={{ display: "flex", alignItems: "flex-end", paddingBottom: 18 }}>
            <label className="checkbox-row" style={{ marginBottom: 0 }}>
              <input type="checkbox" checked={form.is_featured} onChange={e=>set("is_featured",e.target.checked)} />
              <span className="checkbox-label">Featured</span>
            </label>
          </div>
        </div>
        <div className="modal-footer"><button className="cancel-btn" onClick={onClose}>Cancel</button><button className="submit-btn" onClick={handleSave}>{isEdit ? "Save Changes" : "Create Guide"}</button></div>
      </div>
    </div>
  );
}

function ManageGuides({ user, onClose, onLogout }) {
  const [guides, setGuides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [fire, Toast] = useToast();

  const fetchGuides = () => {
    setLoading(true);
    fetch(`${API_BASE}/guides`)
      .then(r => r.json())
      .then(res => { if (res.success) setGuides(res.data || []); else fire("Failed to load guides", "#c0392b"); })
      .catch(() => fire("Failed to load guides", "#c0392b"))
      .finally(() => setLoading(false));
  };
  useEffect(() => { fetchGuides(); }, []);

  const crud = useCrud(`${API_BASE}/guides`, null, fire);

  const handleCreate = async data => {
    try {
      const r = await fetch(`${API_BASE}/guides`, { method: "POST", headers: apiHeaders(), body: JSON.stringify(data) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Create failed");
      setShowAdd(false); fetchGuides(); fire("✓ Guide created!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };
  const handleUpdate = async data => {
    try {
      const r = await fetch(`${API_BASE}/guides/${editing.id}`, { method: "PUT", headers: apiHeaders(), body: JSON.stringify(data) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Update failed");
      setEditing(null); fetchGuides(); fire("✓ Guide updated!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };
  const handleDelete = async () => {
    try { await crud.remove(deleting.id, () => setDeleting(null)); fetchGuides(); }
    catch (e) { fire(e.message, "#c0392b"); }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 760, maxHeight: "85vh" }}>
        <div className="modal-header">
          <div><div className="modal-title">Manage Video Guides</div><div className="modal-sub">Manage tutorial videos for users</div></div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button className="add-btn" onClick={() => setShowAdd(true)}><PlusIcon /> Add Guide</button>
            <button className="modal-close" onClick={onClose}><CloseIcon /></button>
          </div>
        </div>
        {loading ? (
          <p style={{ textAlign: "center", padding: 40, color: "#8aaa8a" }}>Loading guides...</p>
        ) : !guides.length ? (
          <p style={{ textAlign: "center", padding: 40, color: "#8aaa8a" }}>No guides yet.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {guides.map(g => (
              <div key={g.id} style={{ position:"relative", display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", background: "#fafafa", border: "1.5px solid #e4ede4", borderRadius: 10 }}>
                {g.sort_order > 0 && <div style={{ fontSize: 11, fontWeight: 700, color: "#166534", marginBottom: 4, position: "absolute", top: 6, left: 6 }}>Rank: {g.sort_order}</div>}
                <div style={{ width: 80, height: 52, borderRadius: 8, overflow: "hidden", background: "#e4ede4", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#8aaa8a" }}>
                  {g.thumbnail ? <img src={g.thumbnail} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={e=>{e.target.style.display="none";e.target.nextSibling.style.display="flex"}} /> : null}
                  <span style={{display: g.thumbnail?"none":"flex"}}><VideoIcon size={18} /></span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3, flexWrap: "wrap" }}>
                    <strong style={{ fontSize: 14, color: "#0d1f0d" }}>{g.title}</strong>
                    {g.is_featured && <span className="badge badge-featured" style={{ fontSize: 10.5, padding: "2px 7px" }}>Featured</span>}
                  </div>
                  <div style={{ fontSize: 12.5, color: "#8aaa8a" }}>
                    <span>{g.category?.replace(/_/g," ").replace(/\b\w/g,x=>x.toUpperCase())}</span>
                    {g.duration && <span> · {g.duration}</span>}
                  </div>
                </div>
                <div className="card-actions">
                  <button className="edit-btn" onClick={() => setEditing(g)}><EditIcon /> Edit</button>
                  <button className="delete-btn" onClick={() => setDeleting(g)}><TrashIcon /> Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {showAdd  && <GuideFormModal onClose={()=>setShowAdd(false)} onSave={handleCreate} />}
      {editing  && <GuideFormModal initial={editing} onClose={()=>setEditing(null)} onSave={handleUpdate} />}
      {deleting && <ConfirmModal name={deleting.title} onClose={()=>setDeleting(null)} onConfirm={handleDelete} />}
      {Toast}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  MANAGE SETTINGS (popup modal)
// ══════════════════════════════════════════════════════════════════════════
const SETT_TABS = [
  { id: "site",     label: "Site Info" },
  { id: "socials",  label: "Social Links" },
  { id: "banners",  label: "Hero Banners" },
  { id: "featured", label: "Featured Products" },
  { id: "toggles",  label: "Feature Toggles" },
  { id: "users",    label: "Users" },
];

function ManageSettings({ user, onClose, onLogout }) {
  const [tab, setTab] = useState("site");
  const [fire, Toast] = useToast();
  const [saving, setSaving] = useState(false);
  const crud = useCrud("", null, fire);

  /* ── Site Info ── */
  const [site, setSite] = useState(null);
  const [siteLoading, setSiteLoading] = useState(true);
  const fetchSite = () => {
    setSiteLoading(true);
    fetch(`${API_BASE}/settings/site`).then(r=>r.json()).then(res=>{if(res.success)setSite(res.data||{});else fire("Failed to load settings","#c0392b")}).catch(()=>fire("Failed to load settings","#c0392b")).finally(()=>setSiteLoading(false));
  };
  useEffect(() => { if (tab==="site") fetchSite(); }, [tab]);
  const handleSaveSite = async () => {
    setSaving(true);
    try {
      const r = await fetch(`${API_BASE}/settings/site`, { method: "PUT", headers: apiHeaders(), body: JSON.stringify(site) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message||"Save failed");
      fire("✓ Site settings saved!");
    } catch (e) { fire(e.message, "#c0392b"); } finally { setSaving(false); }
  };

  /* ── Social Links ── */
  const [socials, setSocials] = useState([]); const [socLoading, setSocLoading] = useState(true);
  const [showSocAdd, setShowSocAdd] = useState(false); const [editingSoc, setEditingSoc] = useState(null); const [deletingSoc, setDeletingSoc] = useState(null);
  const fetchSocials = () => { setSocLoading(true); fetch(`${API_BASE}/settings/socials`).then(r=>r.json()).then(res=>{if(res.success)setSocials(res.data||[]);else fire("Failed","#c0392b")}).catch(()=>fire("Failed","#c0392b")).finally(()=>setSocLoading(false)) };

  /* ── Banners ── */
  const [banners, setBanners] = useState([]); const [banLoading, setBanLoading] = useState(true);
  const [showBanAdd, setShowBanAdd] = useState(false); const [editingBan, setEditingBan] = useState(null); const [deletingBan, setDeletingBan] = useState(null);
  const fetchBanners = () => { setBanLoading(true); fetch(`${API_BASE}/settings/banners`).then(r=>r.json()).then(res=>{if(res.success)setBanners(res.data||[]);else fire("Failed","#c0392b")}).catch(()=>fire("Failed","#c0392b")).finally(()=>setBanLoading(false)) };

  /* ── Featured Products ── */
  const [allProducts, setAllProducts] = useState([]); const [fpLoading, setFpLoading] = useState(true);
  const fetchAllProducts = () => { setFpLoading(true); fetch(`${API_BASE}/products?is_active=true&limit=100`).then(r=>r.json()).then(res=>{if(res.success)setAllProducts(res.data||[]);else fire("Failed","#c0392b")}).catch(()=>fire("Failed","#c0392b")).finally(()=>setFpLoading(false)) };
  const toggleFeatured = async (p) => {
    try {
      const r = await fetch(`${API_BASE}/products/${p.id}`, { method: "PUT", headers: apiHeaders(), body: JSON.stringify({ is_featured: !p.is_featured }) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Failed");
      setAllProducts(prev => prev.map(x => x.id === p.id ? { ...x, is_featured: !x.is_featured } : x));
      fire(j.data?.is_featured ? "✓ Marked as featured" : "Removed from featured");
    } catch (e) { fire(e.message, "#c0392b"); }
  };
  const [editingFp, setEditingFp] = useState(null);
  const updateFeaturedLabel = async (p, label) => {
    try {
      const r = await fetch(`${API_BASE}/products/${p.id}`, { method: "PUT", headers: apiHeaders(), body: JSON.stringify({ featured_label: label }) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Failed");
      setAllProducts(prev => prev.map(x => x.id === p.id ? { ...x, featured_label: label } : x));
      fire("✓ Label updated");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  /* ── Toggles ── */
  const [toggles, setToggles] = useState([]); const [togLoading, setTogLoading] = useState(true);
  const [showTogAdd, setShowTogAdd] = useState(false); const [editingTog, setEditingTog] = useState(null); const [deletingTog, setDeletingTog] = useState(null);
  const fetchToggles = () => { setTogLoading(true); fetch(`${API_BASE}/settings/toggles`).then(r=>r.json()).then(res=>{if(res.success)setToggles(res.data||[]);else fire("Failed","#c0392b")}).catch(()=>fire("Failed","#c0392b")).finally(()=>setTogLoading(false)) };

  /* ── Users ── */
  const [userList, setUserList] = useState([]); const [usrLoading, setUsrLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null); const [deletingUser, setDeletingUser] = useState(null);
  const fetchUsers = () => { setUsrLoading(true); fetch(`${API_BASE}/settings/users`, { headers: apiHeaders() }).then(r=>r.json()).then(res=>{if(res.success)setUserList(res.data||[]);else fire("Failed","#c0392b")}).catch(()=>fire("Failed","#c0392b")).finally(()=>setUsrLoading(false)) };

  useEffect(() => {
    if (tab==="socials") fetchSocials(); else if (tab==="banners") fetchBanners();
    else if (tab==="featured") fetchAllProducts();
    else if (tab==="toggles") fetchToggles(); else if (tab==="users") fetchUsers();
  }, [tab]);

  const setSiteField = (k, v) => setSite(s => ({ ...s, [k]: v }));

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 760, maxHeight: "85vh" }}>
        <div className="modal-header">
          <div><div className="modal-title">Manage Settings</div><div className="modal-sub">Configure website settings</div></div>
          <button className="modal-close" onClick={onClose}><CloseIcon /></button>
        </div>
        <div style={ts}>{SETT_TABS.map(t => <button key={t.id} style={tab===t.id?tabActive:tabInactive} onClick={()=>setTab(t.id)}>{t.label}</button>)}</div>

        {/* Site Info */}
        {tab === "site" && <>{siteLoading ? <p style={{textAlign:"center",padding:28,color:"#8aaa8a"}}>Loading...</p> : <>
          <div className="form-group"><label className="form-label">Site Name</label><input className="form-input" value={site?.site_name||""} onChange={e=>setSiteField("site_name",e.target.value)} /></div>
          <div className="form-group"><label className="form-label">Tagline</label><input className="form-input" value={site?.tagline||""} onChange={e=>setSiteField("tagline",e.target.value)} /></div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Logo URL</label><input className="form-input" value={site?.logo_url||""} onChange={e=>setSiteField("logo_url",e.target.value)} /></div>
            <div className="form-group"><label className="form-label">Favicon URL</label><input className="form-input" value={site?.favicon_url||""} onChange={e=>setSiteField("favicon_url",e.target.value)} /></div>
          </div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" value={site?.email||""} onChange={e=>setSiteField("email",e.target.value)} /></div>
            <div className="form-group"><label className="form-label">Phone</label><input className="form-input" value={site?.phone||""} onChange={e=>setSiteField("phone",e.target.value)} /></div>
          </div>
          <div className="form-group"><label className="form-label">Address</label><input className="form-input" value={site?.address||""} onChange={e=>setSiteField("address",e.target.value)} /></div>
          <div className="form-group"><label className="form-label">About</label><textarea className="form-textarea" style={{minHeight:100}} value={site?.about||""} onChange={e=>setSiteField("about",e.target.value)} /></div>
          <div className="modal-footer"><button className="submit-btn" onClick={handleSaveSite} disabled={saving}>{saving ? "Saving..." : "Save Settings"}</button></div>
        </>}</>}

        {/* Social Links */}
        {tab === "socials" && <>
          <div style={{display:"flex",justifyContent:"flex-end",marginBottom:14}}><button className="add-btn" onClick={()=>setShowSocAdd(true)}><PlusIcon /> Add Social Link</button></div>
          {socLoading ? <p style={{textAlign:"center",padding:28,color:"#8aaa8a"}}>Loading...</p> : !socials.length ? <p style={{textAlign:"center",padding:28,color:"#8aaa8a"}}>No social links yet.</p> :
          <div style={{display:"flex",flexDirection:"column",gap:10}}>{socials.map(s => <div key={s.id} style={{display:"flex",alignItems:"center",gap:14,padding:"12px 16px",background:"#fafafa",border:"1.5px solid #e4ede4",borderRadius:10}}>
            <div style={{flex:1,minWidth:0,fontSize:13.5,color:"#0d1f0d"}}><strong>{s.platform}</strong><span style={{color:"#c8dcc8",margin:"0 8px"}}>|</span>{s.url}</div>
            <div className="card-actions"><button className="edit-btn" onClick={()=>setEditingSoc(s)}><EditIcon/> Edit</button><button className="delete-btn" onClick={()=>setDeletingSoc(s)}><TrashIcon/> Delete</button></div>
          </div>)}</div>}
        </>}

        {/* Banners */}
        {tab === "banners" && <>
          <div style={{display:"flex",justifyContent:"flex-end",marginBottom:14}}><button className="add-btn" onClick={()=>setShowBanAdd(true)}><PlusIcon /> Add Banner</button></div>
          {banLoading ? <p style={{textAlign:"center",padding:28,color:"#8aaa8a"}}>Loading...</p> : !banners.length ? <p style={{textAlign:"center",padding:28,color:"#8aaa8a"}}>No banners yet.</p> :
          <div style={{display:"flex",flexDirection:"column",gap:10}}>{banners.map(b => <div key={b.id} style={{display:"flex",alignItems:"center",gap:14,padding:"12px 16px",background:"#fafafa",border:"1.5px solid #e4ede4",borderRadius:10}}>
            <div style={{flex:1,minWidth:0,fontSize:13.5,color:"#0d1f0d"}}><strong>{b.title}</strong><span style={{color:"#c8dcc8",margin:"0 8px"}}>|</span>{b.page||"all"}</div>
            <div className="card-actions"><button className="edit-btn" onClick={()=>setEditingBan(b)}><EditIcon/> Edit</button><button className="delete-btn" onClick={()=>setDeletingBan(b)}><TrashIcon/> Delete</button></div>
          </div>)}</div>}
        </>}

        {/* Featured Products */}
        {tab === "featured" && <>
          {fpLoading ? <p style={{textAlign:"center",padding:28,color:"#8aaa8a"}}>Loading...</p> : !allProducts.length ? <p style={{textAlign:"center",padding:28,color:"#8aaa8a"}}>No products yet. Create products first.</p> :
          <div style={{display:"flex",flexDirection:"column",gap:10,maxHeight:"55vh",overflowY:"auto",paddingRight:4}}>
            {allProducts.map(p => {
              const isFav = p.is_featured;
              return (
                <div key={p.id} style={{display:"flex",alignItems:"center",gap:14,padding:"12px 16px",background:isFav?"#f0f7f2":"#fafafa",border:`1.5px solid ${isFav?"#1a5c2a":"#e4ede4"}`,borderRadius:10,transition:"all .2s"}}>
                  <div style={{width:36,height:36,borderRadius:8,background:isFav?"#1a5c2a":"#e4ede4",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    <svg viewBox="0 0 24 24" fill="none" stroke={isFav?"white":"#8aaa8a"} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="18" height="18"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:13.5,color:"#0d1f0d"}}><strong>{p.title}</strong><span style={{color:"#c8dcc8",margin:"0 8px"}}>|</span>{p.type==="loan"?"Loan":"Savings"}{p.interest_rate ? <span style={{marginLeft:8,fontSize:11,opacity:.6}}>{p.interest_rate}</span> : null}</div>
                    {isFav && p.featured_label && <div style={{fontSize:11,color:"#1a5c2a",marginTop:2}}>Label: {p.featured_label}</div>}
                  </div>
                  <button onClick={()=>toggleFeatured(p)} style={{background:isFav?"#1a5c2a":"white",color:isFav?"white":"#1a5c2a",border:`1.5px solid ${isFav?"#1a5c2a":"#e4ede4"}`,borderRadius:6,padding:"6px 14px",fontSize:12,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap"}}>
                    {isFav ? "★ Featured" : "Feature"}
                  </button>
                  {isFav && <button onClick={()=>setEditingFp(p)} style={{background:"white",color:"#1a5c2a",border:"1.5px solid #e4ede4",borderRadius:6,padding:"6px 12px",fontSize:12,fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"}}><EditIcon/> Label</button>}
                </div>
              );
            })}
          </div>}
        </>}

        {/* Toggles */}
        {tab === "toggles" && <>
          <div style={{display:"flex",justifyContent:"flex-end",marginBottom:14}}><button className="add-btn" onClick={()=>setShowTogAdd(true)}><PlusIcon /> Add Toggle</button></div>
          {togLoading ? <p style={{textAlign:"center",padding:28,color:"#8aaa8a"}}>Loading...</p> : !toggles.length ? <p style={{textAlign:"center",padding:28,color:"#8aaa8a"}}>No feature toggles yet.</p> :
          <div style={{display:"flex",flexDirection:"column",gap:10}}>{toggles.map(t => <div key={t.key} style={{display:"flex",alignItems:"center",gap:14,padding:"12px 16px",background:"#fafafa",border:"1.5px solid #e4ede4",borderRadius:10}}>
            <div style={{flex:1,minWidth:0,fontSize:13.5,color:"#0d1f0d"}}>
              <strong>{t.key}</strong><span style={{color:"#c8dcc8",margin:"0 8px"}}>|</span>{t.label}
              <span style={{marginLeft:8}} className={`badge ${t.is_enabled?"badge-featured":"badge-savings"}`}>{t.is_enabled?"ON":"OFF"}</span>
            </div>
            <div className="card-actions"><button className="edit-btn" onClick={()=>setEditingTog(t)}><EditIcon/> Edit</button><button className="delete-btn" onClick={()=>setDeletingTog(t)}><TrashIcon/> Delete</button></div>
          </div>)}</div>}
        </>}

        {/* Users */}
        {tab === "users" && <>
          {usrLoading ? <p style={{textAlign:"center",padding:28,color:"#8aaa8a"}}>Loading...</p> : !userList.length ? <p style={{textAlign:"center",padding:28,color:"#8aaa8a"}}>No users found.</p> :
          <div style={{display:"flex",flexDirection:"column",gap:10}}>{userList.map(u => <div key={u.id} style={{display:"flex",alignItems:"center",gap:14,padding:"12px 16px",background:"#fafafa",border:"1.5px solid #e4ede4",borderRadius:10}}>
            <div style={{flex:1,minWidth:0,fontSize:13.5,color:"#0d1f0d"}}>
              <strong>{u.name}</strong><span style={{color:"#c8dcc8",margin:"0 8px"}}>|</span>{u.email}
              <span className={`badge ${u.role==="admin"?"badge-loan":"badge-dept"}`} style={{marginLeft:8,fontSize:10.5,padding:"2px 7px"}}>{u.role}</span>
              <span className={`badge ${u.is_active?"badge-featured":""}`} style={{marginLeft:4,fontSize:10.5,padding:"2px 7px"}}>{u.is_active?"Active":"Inactive"}</span>
            </div>
            <div className="card-actions"><button className="edit-btn" onClick={()=>setEditingUser(u)}><EditIcon/> Edit</button><button className="delete-btn" onClick={()=>setDeletingUser(u)}><TrashIcon/> Delete</button></div>
          </div>)}</div>}
        </>}
      </div>

      {/* Social Form */}
      {showSocAdd && <SettForm fields={["platform","url","icon","sort_order"]} onClose={()=>setShowSocAdd(false)} onSave={async d=>{try{const r=await fetch(`${API_BASE}/settings/socials`,{method:"POST",headers:apiHeaders(),body:JSON.stringify(d)});const j=await r.json();if(!r.ok||!j.success)throw new Error(j.message||"Failed");setShowSocAdd(false);fetchSocials();fire("✓ Created!")}catch(e){fire(e.message,"#c0392b")}}} />}
      {editingSoc && <SettForm initial={editingSoc} fields={["platform","url","icon","sort_order","is_active"]} onClose={()=>setEditingSoc(null)} onSave={async d=>{try{const r=await fetch(`${API_BASE}/settings/socials/${editingSoc.id}`,{method:"PUT",headers:apiHeaders(),body:JSON.stringify(d)});const j=await r.json();if(!r.ok||!j.success)throw new Error(j.message||"Failed");setEditingSoc(null);fetchSocials();fire("✓ Updated!")}catch(e){fire(e.message,"#c0392b")}}} />}
      {deletingSoc && <ConfirmModal name={deletingSoc.platform} onClose={()=>setDeletingSoc(null)} onConfirm={async()=>{try{const r=await fetch(`${API_BASE}/settings/socials/${deletingSoc.id}`,{method:"DELETE",headers:apiHeaders()});const j=await r.json();if(!r.ok||!j.success)throw new Error(j.message||"Failed");setDeletingSoc(null);fetchSocials();fire("Deleted.","#c0392b")}catch(e){fire(e.message,"#c0392b")}}} />}

      {/* Banner Form */}
      {showBanAdd && <SettForm fields={["title","subtitle","image_url","cta_label","cta_link","page","sort_order"]} onClose={()=>setShowBanAdd(false)} onSave={async d=>{try{const r=await fetch(`${API_BASE}/settings/banners`,{method:"POST",headers:apiHeaders(),body:JSON.stringify(d)});const j=await r.json();if(!r.ok||!j.success)throw new Error(j.message||"Failed");setShowBanAdd(false);fetchBanners();fire("✓ Created!")}catch(e){fire(e.message,"#c0392b")}}} />}
      {editingBan && <SettForm initial={editingBan} fields={["title","subtitle","image_url","cta_label","cta_link","page","sort_order","is_active"]} onClose={()=>setEditingBan(null)} onSave={async d=>{try{const r=await fetch(`${API_BASE}/settings/banners/${editingBan.id}`,{method:"PUT",headers:apiHeaders(),body:JSON.stringify(d)});const j=await r.json();if(!r.ok||!j.success)throw new Error(j.message||"Failed");setEditingBan(null);fetchBanners();fire("✓ Updated!")}catch(e){fire(e.message,"#c0392b")}}} />}
      {deletingBan && <ConfirmModal name={deletingBan.title} onClose={()=>setDeletingBan(null)} onConfirm={async()=>{try{const r=await fetch(`${API_BASE}/settings/banners/${deletingBan.id}`,{method:"DELETE",headers:apiHeaders()});const j=await r.json();if(!r.ok||!j.success)throw new Error(j.message||"Failed");setDeletingBan(null);fetchBanners();fire("Deleted.","#c0392b")}catch(e){fire(e.message,"#c0392b")}}} />}

      {/* Featured Label Editor */}
      {editingFp && <FeaturedLabelEditor product={editingFp} onClose={()=>setEditingFp(null)} onSave={label=>{updateFeaturedLabel(editingFp,label);setEditingFp(null);}} />}

      {/* Toggle Form */}
      {showTogAdd && <SettForm fields={["key","label","description"]} booleans={["is_enabled"]} onClose={()=>setShowTogAdd(false)} onSave={async d=>{try{const r=await fetch(`${API_BASE}/settings/toggles`,{method:"POST",headers:apiHeaders(),body:JSON.stringify(d)});const j=await r.json();if(!r.ok||!j.success)throw new Error(j.message||"Failed");setShowTogAdd(false);fetchToggles();fire("✓ Created!")}catch(e){fire(e.message,"#c0392b")}}} />}
      {editingTog && <SettForm initial={editingTog} fields={["label","description"]} booleans={["is_enabled"]} onClose={()=>setEditingTog(null)} onSave={async d=>{try{const r=await fetch(`${API_BASE}/settings/toggles/${editingTog.key}`,{method:"PUT",headers:apiHeaders(),body:JSON.stringify(d)});const j=await r.json();if(!r.ok||!j.success)throw new Error(j.message||"Failed");setEditingTog(null);fetchToggles();fire("✓ Updated!")}catch(e){fire(e.message,"#c0392b")}}} />}
      {deletingTog && <ConfirmModal name={deletingTog.key} onClose={()=>setDeletingTog(null)} onConfirm={async()=>{try{const r=await fetch(`${API_BASE}/settings/toggles/${deletingTog.key}`,{method:"DELETE",headers:apiHeaders()});const j=await r.json();if(!r.ok||!j.success)throw new Error(j.message||"Failed");setDeletingTog(null);fetchToggles();fire("Deleted.","#c0392b")}catch(e){fire(e.message,"#c0392b")}}} />}

      {/* User Form */}
      {editingUser && <SettForm initial={editingUser} fields={["name","role","is_active"]} booleans={["is_active"]} onClose={()=>setEditingUser(null)} onSave={async d=>{try{const r=await fetch(`${API_BASE}/settings/users/${editingUser.id}`,{method:"PUT",headers:apiHeaders(),body:JSON.stringify(d)});const j=await r.json();if(!r.ok||!j.success)throw new Error(j.message||"Failed");setEditingUser(null);fetchUsers();fire("✓ Updated!")}catch(e){fire(e.message,"#c0392b")}}} />}
      {deletingUser && <ConfirmModal name={deletingUser.name} onClose={()=>setDeletingUser(null)} onConfirm={async()=>{try{const r=await fetch(`${API_BASE}/settings/users/${deletingUser.id}`,{method:"DELETE",headers:apiHeaders()});const j=await r.json();if(!r.ok||!j.success)throw new Error(j.message||"Failed");setDeletingUser(null);fetchUsers();fire("Deleted.","#c0392b")}catch(e){fire(e.message,"#c0392b")}}} />}

      {Toast}
    </div>
  );
}

function SettForm({ initial, fields, booleans = [], onClose, onSave }) {
  const isEdit = !!initial;
  const init = {};
  fields.forEach(f => init[f] = initial?.[f] ?? "");
  booleans.forEach(b => init[b] = initial?.[b] ?? false);
  const [form, setForm] = useState(init);
  const [saving, setSaving] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const handleSave = async () => {
    setSaving(true);
    try { await onSave({ ...form }); } finally { setSaving(false); }
  };
  const labelMap = { cta_label: "CTA Label", cta_link: "CTA Link", image_url: "Image URL", sort_order: "Sort Order", is_active: "Active?", is_enabled: "Enabled?" };
  const roleOptions = ["admin","editor","hr","member"];
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div><div className="modal-title">{isEdit ? "Edit" : "Add"} Entry</div></div>
          <button className="modal-close" onClick={onClose}><CloseIcon /></button>
        </div>
        {fields.map(f => {
          if (booleans.includes(f) || f.startsWith("is_")) return null;
          if (f === "description" || f === "subtitle" || f === "body" || f === "about")
            return <div className="form-group" key={f}><label className="form-label">{labelMap[f]||f.charAt(0).toUpperCase()+f.slice(1)}</label><textarea className="form-textarea" placeholder={f} value={form[f]||""} onChange={e=>set(f,e.target.value)} /></div>;
          if (f === "sort_order")
            return <div className="form-group" key={f}><label className="form-label">Sort Order</label><input className="form-input" type="number" placeholder="0" value={form[f]??0} onChange={e=>set(f,parseInt(e.target.value)||0)} /></div>;
          if (f === "role")
            return <div className="form-group" key={f}><label className="form-label">Role</label><select className="form-select" value={form[f]} onChange={e=>set(f,e.target.value)}>{roleOptions.map(r=><option key={r} value={r}>{r.charAt(0).toUpperCase()+r.slice(1)}</option>)}</select></div>;
          if (f === "url")
            return <div className="form-group" key={f}><label className="form-label">URL</label><input className="form-input" placeholder="https://..." value={form[f]||""} onChange={e=>set(f,e.target.value)} /></div>;
          return <div className="form-group" key={f}><label className="form-label">{labelMap[f]||f.charAt(0).toUpperCase()+f.slice(1)}</label><input className="form-input" placeholder={f} value={form[f]||""} onChange={e=>set(f,e.target.value)} /></div>;
        })}
        {booleans.map(b => (
          <label className="checkbox-row" key={b}>
            <input type="checkbox" checked={form[b]} onChange={e=>set(b,e.target.checked)} />
            <span className="checkbox-label">{labelMap[b]||b.replace(/_/g," ").replace(/\b\w/g,c=>c.toUpperCase())}</span>
          </label>
        ))}
        <div className="modal-footer"><button className="cancel-btn" onClick={onClose}>Cancel</button><button className="submit-btn" onClick={handleSave} disabled={saving}>{saving ? "Saving..." : isEdit ? "Save Changes" : "Create"}</button></div>
      </div>
    </div>
  );
}

function FeaturedLabelEditor({ product, onClose, onSave }) {
  const [label, setLabel] = useState(product.featured_label || "");
  const [saving, setSaving] = useState(false);
  const handleSave = async () => { setSaving(true); try { await onSave(label); } finally { setSaving(false); } };
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div><div className="modal-title">Edit Featured Label</div><div className="modal-sub">{product.title}</div></div>
          <button className="modal-close" onClick={onClose}><CloseIcon /></button>
        </div>
        <div className="form-group"><label className="form-label">Label (shown on homepage)</label><input className="form-input" placeholder="e.g. Up to 15 years, Quick approval" value={label} onChange={e => setLabel(e.target.value)} /></div>
        <div className="modal-footer"><button className="cancel-btn" onClick={onClose}>Cancel</button><button className="submit-btn" onClick={handleSave} disabled={saving}>{saving ? "Saving..." : "Save Label"}</button></div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  DASHBOARD
// ══════════════════════════════════════════════════════════════════════════
const DASH_MODULES = [
  { id: "products", icon: <BoxIcon />,       title: "Products",       desc: "Manage loan and savings products",        btn: "Manage Products",    page: "products", roles: ["admin", "editor"] },
  { id: "services", icon: <ServerIcon />,    title: "Other Services", desc: "Manage additional member services",        btn: "Manage Services",  page: "services", roles: ["admin", "editor"] },
  { id: "board",    icon: <UsersIcon />,     title: "Board Members",  desc: "Update board member profiles",              btn: "Manage Board",       page: "board",    roles: ["admin", "editor"] },
  { id: "careers",  icon: <BriefcaseIcon />, title: "Careers",        desc: "Post and manage job openings",      btn: "Manage Careers",  page: "careers",  roles: ["admin", "editor", "hr"] },
  { id: "applicants", icon: <UsersIcon />,   title: "Applicants",      desc: "View job applications",             btn: "View Applicants",  page: "applicants", roles: ["admin", "editor", "hr"] },
  { id: "users",    icon: <UsersIcon />,     title: "Users",          desc: "Manage admin panel users and roles",      btn: "Manage Users",    page: "users",    roles: ["admin", "editor"] },
  { id: "news",     icon: <NewsIcon />,      title: "News & Updates", desc: "Publish news and announcements",    btn: "Manage News",     page: null,       roles: ["admin", "editor"] },
  { id: "trends",   icon: <TrendIcon />,     title: "Trends & Stats", desc: "Update financial indicators",       btn: "Manage Trends",   page: null,       roles: ["admin", "editor"] },
  { id: "videos",   icon: <VideoIcon />,     title: "Video Guides",   desc: "Manage tutorial videos for users",  btn: "Manage Guides",   page: null,       roles: ["admin", "editor"] },
  { id: "settings", icon: <SettingsIcon />,  title: "Settings",       desc: "Configure website settings",        btn: "Manage Settings", page: null,       roles: ["admin", "editor"] },
  { id: "digital",  icon: <GlobeIcon />,    title: "Digital Services", desc: "Manage digital banking services",  btn: "Manage Digital", page: "digital",       roles: ["admin", "editor"] },
  { id: "forms",    icon: <FileIcon />,       title: "Forms",          desc: "Manage downloadable forms for members", btn: "Manage Forms", page: null,       roles: ["admin", "editor"] },
];

function Dashboard({ user, onLogout, onNavigate, onModalOpen }) {
  const [fire, Toast] = useToast();
  const [stats, setStats] = useState(null);
  useEffect(() => {
    fetch(`${API_BASE}/dashboard/stats`)
      .then(r => r.json())
      .then(res => { if (res.success) setStats(res.data); })
      .catch(() => {});
  }, []);
  const s = stats || { products: 0, board: 0, careers: 0, news: 0, other_services: 0 };
  const role = (user?.role || "admin").toLowerCase();
  const isHr = role === "hr";
  return (
    <div className="dash-root">
      <TopNav user={user} onLogout={onLogout} />
      <main className="dash-main">
        <div className="page-header"><h1 className="page-title">Dashboard</h1><p className="page-sub">Manage your website content and settings</p></div>
        <div className="stats-grid">
          {[
            { label: "Total Products",     value: s.products,       sub: "Active products",  icon: <BoxIcon size={18} /> },
            { label: "Other Services",     value: s.other_services, sub: "Active services",  icon: <ServerIcon size={18} /> },
            { label: "Board Members",      value: s.board,          sub: "Active members",   icon: <UsersIcon size={18} /> },
            { label: "Job Openings",       value: s.careers,        sub: "Active positions", icon: <BriefcaseIcon size={18} /> },
            { label: "News Articles",  value: s.news,     sub: "Published articles", icon: <NewsIcon size={18} /> },
          ].filter(s => !isHr || s.label === "Job Openings").map((s, i) => (
            <div className="stat-card" key={i}>
              <div className="stat-header"><span className="stat-label">{s.label}</span><div className="stat-icon">{s.icon}</div></div>
              <div className="stat-value">{s.value}</div><div className="stat-sub">{s.sub}</div>
            </div>
          ))}
        </div>
        <p className="section-label">Content Modules</p>
        <div className="modules-grid">
          {DASH_MODULES.filter(m => !m.roles || m.roles.includes((user?.role || "admin").toLowerCase())).map(m => (
            <div className="module-card" key={m.id}>
              <div className="module-icon-wrap">{m.icon}</div>
              <div className="module-title">{m.title}</div>
              <div className="module-desc">{m.desc}</div>
              <button className="manage-btn" onClick={() => m.page ? onNavigate(m.page) : onModalOpen(m.id)}>{m.btn}</button>
            </div>
          ))}
        </div>
      </main>
      {Toast}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  MANAGE FORMS
// ══════════════════════════════════════════════════════════════════════════
function ManageForms({ user, onClose, onLogout }) {
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [fire, Toast] = useToast();

  const fetchForms = () => {
    setLoading(true);
    fetch(`${API_BASE}/forms`)
      .then(r => r.json())
      .then(res => {
        if (res.success) setForms(res.data || []);
        else setForms([]);
      })
      .catch(() => setForms([]))
      .finally(() => setLoading(false));
  };

  useEffect(fetchForms, []);

  const handleCreate = async (data) => {
    try {
      const r = await fetch(`${API_BASE}/forms`, {
        method: "POST", headers: apiHeaders(),
        body: JSON.stringify({ title: data.title, category: data.category, file_url: data.file_url }),
      });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Create failed");
      setShowAdd(false);
      fetchForms();
      fire("Form created!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  const handleUpdate = async (data) => {
    try {
      const r = await fetch(`${API_BASE}/forms/${editing.id}`, {
        method: "PUT", headers: apiHeaders(),
        body: JSON.stringify({ title: data.title, category: data.category, file_url: data.file_url }),
      });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Update failed");
      setEditing(null);
      fetchForms();
      fire("Form updated!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  const handleDelete = async () => {
    try {
      const r = await fetch(`${API_BASE}/forms/${deleting.id}`, {
        method: "DELETE", headers: apiHeaders(),
      });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Delete failed");
      setForms(p => p.filter(x => x.id !== deleting.id));
      setDeleting(null);
      fire("Form deleted.", "#c0392b");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  return (
    <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" style={{ maxWidth: 640 }}>
        <div className="modal-header">
          <div><div className="modal-title">Manage Forms</div><div className="modal-sub">Upload and manage downloadable forms</div></div>
          <button className="modal-close" onClick={onClose} type="button"><CloseIcon /></button>
        </div>
        <div style={{ padding: "16px 24px", borderBottom: "1px solid #e4e0d8", display: "flex", justifyContent: "flex-end" }}>
          <button className="add-btn" onClick={() => setShowAdd(true)}><PlusIcon /> Add Form</button>
        </div>
        <div style={{ padding: 24, maxHeight: "60vh", overflowY: "auto" }}>
          {loading ? (
            <p style={{ textAlign: "center", color: "#8aaa8a" }}>Loading forms...</p>
          ) : forms.length === 0 ? (
            <p style={{ textAlign: "center", color: "#8aaa8a" }}>No forms yet. Click "Add Form" to upload one.</p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {forms.map(f => (
                  <div key={f.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#f9faf7", borderRadius: 10, padding: "12px 16px", border: "1px solid #e4e0d8" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: "0.92rem", color: "#1a1a14" }}>{f.title}</div>
                      <div style={{ fontSize: "0.78rem", color: "#7a7a6a", marginTop: 2 }}>{f.file_url}</div>
                      <span style={{ fontSize: "0.65rem", fontWeight: 500, background: "#eaf3de", color: "#3B6D11", padding: "2px 6px", borderRadius: 4, marginTop: 4, display: "inline-block" }}>
                        {({ loan: "Loan Forms", account_opening: "Account Opening", other: "Other Forms" })[f.category] || "Other Forms"}
                      </span>
                    </div>
                  <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                    <button className="edit-btn" onClick={() => setEditing(f)}><EditIcon /> Edit</button>
                    <button className="delete-btn" onClick={() => setDeleting(f)}><TrashIcon /> Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        {Toast}
      </div>

      {showAdd && <FormModal onClose={() => setShowAdd(false)} onSave={handleCreate} />}
      {editing && <FormModal initial={editing} onClose={() => setEditing(null)} onSave={handleUpdate} />}
      {deleting && <ConfirmModal name={deleting.title} onClose={() => setDeleting(null)} onConfirm={handleDelete} />}
    </div>
  );
}

function FormModal({ initial, onClose, onSave }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [category, setCategory] = useState(initial?.category || "account_opening");
  const [fileUrl, setFileUrl] = useState(initial?.file_url || "");
  const [uploading, setUploading] = useState(false);
  const [fire, Toast] = useToast();

  const handleFileUpload = async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const token = localStorage.getItem("accessToken");
      const r = await fetch(`${API_BASE}/upload`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Upload failed");
      setFileUrl(j.data.url);
      fire("File uploaded ✓", "#166534");
    } catch (err) {
      fire(err.message, "#c0392b");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = () => {
    if (!title.trim()) { fire("Title is required", "#c0392b"); return; }
    if (!fileUrl) { fire("Please upload a file", "#c0392b"); return; }
    onSave({ title: title.trim(), category, file_url: fileUrl });
  };

  return (
    <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal">
        <div className="modal-header">
          <div><div className="modal-title">{initial ? "Edit Form" : "Add New Form"}</div><div className="modal-sub">Upload a document for members to download</div></div>
          <button className="modal-close" onClick={onClose} type="button"><CloseIcon /></button>
        </div>
        <div className="form-group" style={{ padding: "16px 24px 0" }}>
          <label className="form-label">Form Title</label>
          <input className="form-input" placeholder="e.g., Loan Application Form" value={title} onChange={e => setTitle(e.target.value)} />
        </div>
        <div className="form-group" style={{ padding: "16px 24px 0" }}>
          <label className="form-label">Category</label>
          <select className="form-select" value={category} onChange={e => setCategory(e.target.value)}>
            <option value="account_opening">Account Opening Forms</option>
            <option value="loan">Loan Forms</option>
            <option value="other">Other Forms</option>
          </select>
        </div>
        <div className="form-group" style={{ padding: "16px 24px 0" }}>
          <label className="form-label">File Upload</label>
          <input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx" onChange={handleFileUpload} disabled={uploading} style={{ fontSize: "0.85rem" }} />
          {uploading && <p style={{ fontSize: 12, color: "#166534", margin: "4px 0 0" }}>Uploading...</p>}
          {fileUrl && <p style={{ fontSize: 12, color: "#166534", margin: "4px 0 0" }}>✓ {fileUrl.split("/").pop()}</p>}
          <input className="form-input" placeholder="Or paste file URL directly" value={fileUrl} onChange={e => setFileUrl(e.target.value)} style={{ marginTop: 8 }} />
        </div>
        <div className="modal-footer" style={{ marginTop: 16 }}>
          <button className="cancel-btn" onClick={onClose} type="button">Cancel</button>
          <button className="submit-btn" onClick={handleSave} type="button">{initial ? "Save Changes" : "Create Form"}</button>
        </div>
        {Toast}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  MANAGE DIGITAL SERVICES
// ══════════════════════════════════════════════════════════════════════════
function DigitalServiceFormModal({ initial, onClose, onSave }) {
  const isEdit = !!initial;
  const [form, setForm] = useState(initial ? { ...initial } : {
    title: "", description: "", icon_bg: "#e8f0eb", icon_color: "#2d6a4f",
    features: [], cta_label: "", cta_link: "", image_url: "", sort_order: 0
  });
  const [featureInput, setFeatureInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const addFeature = () => { if (featureInput.trim()) { set("features", [...(form.features || []), featureInput.trim()]); setFeatureInput(""); } };
  const removeFeature = idx => set("features", form.features.filter((_, i) => i !== idx));
  const handleSave = () => { if (!form.title.trim()) return; onSave({ ...form }); };
  const handleImageUpload = async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const r = await fetch(`${API_BASE}/upload`, { method: "POST", headers: { Authorization: `Bearer ${localStorage.getItem("accessToken")}` }, body: fd });
      const j = await r.json();
      if (j.success) set("image_url", j.data?.url || j.url || "");
    } catch {}
    setUploading(false);
  };
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div><div className="modal-title">{isEdit ? "Edit Digital Service" : "Add Digital Service"}</div><div className="modal-sub">Manage digital banking service</div></div>
          <button className="modal-close" onClick={onClose}><CloseIcon /></button>
        </div>
        <div className="form-group"><label className="form-label">Title *</label><input className="form-input" placeholder="e.g., Mobile Banking App" value={form.title} onChange={e => set("title", e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Description</label><textarea className="form-textarea" placeholder="Brief description of the service" value={form.description || ""} onChange={e => set("description", e.target.value)} /></div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">CTA Label</label><input className="form-input" placeholder="e.g., Download App" value={form.cta_label || ""} onChange={e => set("cta_label", e.target.value)} /></div>
          <div className="form-group"><label className="form-label">CTA Link</label><input className="form-input" placeholder="https://..." value={form.cta_link || ""} onChange={e => set("cta_link", e.target.value)} /></div>
        </div>
        <div className="form-group">
          <label className="form-label">Image</label>
          {form.image_url && <img src={form.image_url.startsWith("/") ? API_ORIGIN + form.image_url : form.image_url} alt="" style={{ width: 80, height: 80, borderRadius: 10, objectFit: "cover", marginBottom: 8 }} />}
          <input type="file" accept="image/*" onChange={handleImageUpload} style={{ fontSize: 13 }} />
          {uploading && <p style={{ fontSize: 12, color: "#166534", marginTop: 4 }}>Uploading...</p>}
          <input className="form-input" placeholder="Or paste image URL" value={form.image_url || ""} onChange={e => set("image_url", e.target.value)} style={{ marginTop: 6 }} />
        </div>
        <div className="form-group">
          <label className="form-label">Features</label>
          <div style={{ display: "flex", gap: 6 }}>
            <input className="form-input" placeholder="Add a feature" value={featureInput} onChange={e => setFeatureInput(e.target.value)} onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addFeature())} />
            <button type="button" className="add-btn" onClick={addFeature} style={{ whiteSpace: "nowrap" }}><PlusIcon /> Add</button>
          </div>
          {(form.features || []).length > 0 && (
            <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 4 }}>
              {form.features.map((f, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}>
                  <span style={{ flex: 1 }}>• {f}</span>
                  <button type="button" onClick={() => removeFeature(i)} style={{ background: "none", border: "none", color: "#c0392b", cursor: "pointer", fontSize: 12 }}>✕</button>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="form-group"><label className="form-label">Sort Order</label><input className="form-input" type="number" placeholder="0" value={form.sort_order} onChange={e => set("sort_order", parseInt(e.target.value) || 0)} /></div>
        <div className="modal-footer">
          <button className="cancel-btn" onClick={onClose} type="button">Cancel</button>
          <button className="submit-btn" onClick={handleSave} type="button">{isEdit ? "Save Changes" : "Create Service"}</button>
        </div>
      </div>
    </div>
  );
}

function ManageDigitalServices({ user, onBack, onLogout }) {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [fire, Toast] = useToast();

  const fetchServices = () => {
    setLoading(true);
    fetch(`${API_BASE}/digital-services/admin/all`, { headers: apiHeaders() })
      .then(r => r.json())
      .then(res => { if (res.success) setServices(res.data || []); else fire("Failed to load services", "#c0392b"); })
      .catch(() => fire("Failed to load services", "#c0392b"))
      .finally(() => setLoading(false));
  };
  useEffect(() => { fetchServices(); }, []);

  const handleCreate = async data => {
    try {
      const r = await fetch(`${API_BASE}/digital-services`, { method: "POST", headers: apiHeaders(), body: JSON.stringify(data) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Failed");
      setShowAdd(false); fetchServices(); fire("✓ Service created!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };
  const handleUpdate = async data => {
    try {
      const r = await fetch(`${API_BASE}/digital-services/${editing.id}`, { method: "PUT", headers: apiHeaders(), body: JSON.stringify(data) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Failed");
      setEditing(null); fetchServices(); fire("✓ Service updated!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };
  const handleDelete = async () => {
    try {
      const r = await fetch(`${API_BASE}/digital-services/${deleting.id}`, { method: "DELETE", headers: apiHeaders() });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Failed");
      setDeleting(null); fetchServices(); fire("Service deleted.", "#c0392b");
    } catch (e) { fire(e.message, "#c0392b"); }
  };
  const toggleActive = async svc => {
    try {
      const r = await fetch(`${API_BASE}/digital-services/${svc.id}`, { method: "PUT", headers: apiHeaders(), body: JSON.stringify({ is_active: !svc.is_active }) });
      const j = await r.json();
      if (r.ok && j.success) fetchServices();
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  return (
    <div className="mgmt-root">
      <TopNav user={user} onLogout={onLogout} />
      <SubHeader title="Digital Services" onBack={onBack} />
      <div className="mgmt-main">
        <div className="mgmt-header">
          <div><h1 className="mgmt-page-title">Digital Services</h1><p className="page-sub">Manage digital banking service cards displayed on the /digital page</p></div>
          <button className="add-btn" onClick={() => setShowAdd(true)}><PlusIcon /> Add Service</button>
        </div>
        {loading ? (
          <p style={{ textAlign: "center", padding: 40, color: "#8aaa8a" }}>Loading services...</p>
        ) : !services.length ? (
          <p style={{ textAlign: "center", padding: 40, color: "#8aaa8a" }}>No services yet. Add your first digital service.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {services.map(s => (
              <div key={s.id} style={{ position: "relative", display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", background: "#fafafa", border: "1.5px solid #e4ede4", borderRadius: 10 }}>
                {s.sort_order > 0 && <div style={{ fontSize: 11, fontWeight: 700, color: "#166534" }}>#{s.sort_order}</div>}
                <div style={{ width: 56, height: 56, borderRadius: 10, background: s.icon_bg || "#e8f0eb", flexShrink: 0, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {s.image_url ? <img src={s.image_url.startsWith("/") ? API_ORIGIN + s.image_url : s.image_url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} /> : null}
                  <span style={{ display: s.image_url ? "none" : "flex" }}><GlobeIcon size={22} /></span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3, flexWrap: "wrap" }}>
                    <strong style={{ fontSize: 14, color: "#0d1f0d" }}>{s.title}</strong>
                    {!s.is_active && <span style={{ fontSize: 10, padding: "2px 6px", background: "#fee", color: "#c0392b", borderRadius: 4 }}>Inactive</span>}
                  </div>
                  <div style={{ fontSize: 12.5, color: "#8aaa8a", maxWidth: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {s.description || "No description"}
                    {s.features && s.features.length > 0 && <span> · {s.features.length} features</span>}
                  </div>
                </div>
                <div className="card-actions">
                  <button className="edit-btn" onClick={() => toggleActive(s)} style={{ fontSize: 11 }}>{s.is_active ? "Hide" : "Show"}</button>
                  <button className="edit-btn" onClick={() => setEditing(s)}><EditIcon /> Edit</button>
                  <button className="delete-btn" onClick={() => setDeleting(s)}><TrashIcon /> Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {showAdd && <DigitalServiceFormModal onClose={() => setShowAdd(false)} onSave={handleCreate} />}
      {editing && <DigitalServiceFormModal initial={editing} onClose={() => setEditing(null)} onSave={handleUpdate} />}
      {deleting && <ConfirmModal name={deleting.title} onClose={() => setDeleting(null)} onConfirm={handleDelete} />}
      {Toast}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  MANAGE USERS
// ══════════════════════════════════════════════════════════════════════════
const ROLE_BADGE = { admin: "badge-loan", hr: "badge-account", editor: "badge-savings", member: "badge-dept" };

function roleBadgeClass(role) {
  return `badge ${ROLE_BADGE[String(role || "").toLowerCase()] || "badge-dept"}`;
}

function isOwnRow(u, user) {
  if (!user) return false;
  if (u.id != null && user.id != null) return String(u.id) === String(user.id);
  if (u.email && user.email) return u.email.toLowerCase() === user.email.toLowerCase();
  return false;
}

function ManageUsers({ user, onBack, onLogout }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [fire, Toast] = useToast();

  const fetchUsers = () => {
    setLoading(true);
    fetch(`${API_BASE}/settings/users`, { headers: apiHeaders() })
      .then(r => r.json())
      .then(res => { if (res.success) setUsers(res.data || []); else fire("Failed to load users", "#c0392b"); })
      .catch(() => fire("Failed to load users", "#c0392b"))
      .finally(() => setLoading(false));
  };

  useEffect(fetchUsers, []);

  const handleCreate = async data => {
    try {
      const r = await fetch(`${API_BASE}/settings/users`, {
        method: "POST", headers: apiHeaders(),
        body: JSON.stringify({ name: data.name, email: data.email, password: data.password, role: data.role, is_active: data.is_active }),
      });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Create failed");
      setShowAdd(false);
      fetchUsers();
      fire("✓ User created!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  const handleUpdate = async data => {
    try {
      const r = await fetch(`${API_BASE}/settings/users/${editing.id}`, {
        method: "PUT", headers: apiHeaders(),
        body: JSON.stringify({ name: data.name, role: data.role, is_active: data.is_active }),
      });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Update failed");
      setEditing(null);
      fetchUsers();
      fire("✓ User updated!");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  const handleDelete = async () => {
    try {
      const r = await fetch(`${API_BASE}/settings/users/${deleting.id}`, { method: "DELETE", headers: apiHeaders() });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.message || "Delete failed");
      setUsers(p => p.filter(x => x.id !== deleting.id)); setDeleting(null); fire("User deleted.", "#c0392b");
    } catch (e) { fire(e.message, "#c0392b"); }
  };

  const fmtDate = d => {
    if (!d) return "—";
    try { return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }); }
    catch { return d; }
  };
  const fmtDateTime = d => {
    if (!d) return "—";
    try { return new Date(d).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" }); }
    catch { return d; }
  };

  return (
    <div className="mgmt-root">
      <TopNav user={user} onLogout={onLogout} /><SubHeader title="Manage Users" onBack={onBack} />
      <main className="mgmt-main">
        <div className="mgmt-header"><div><h1 className="mgmt-page-title">Users</h1><p className="page-sub">Manage admin panel users and roles</p></div><button className="add-btn" onClick={() => setShowAdd(true)}><PlusIcon /> Add User</button></div>
        {loading ? (
          <p style={{ textAlign: "center", padding: 40, color: "#8aaa8a" }}>Loading users...</p>
        ) : users.length === 0 ? (
          <p style={{ textAlign: "center", padding: 40, color: "#8aaa8a" }}>No users found.</p>
        ) : (
          <div style={{ border: "1px solid #e4e0d8", borderRadius: 12, overflow: "hidden", background: "#fff" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.88rem" }}>
              <thead>
                <tr style={{ background: "#f7f5f0", textAlign: "left", color: "#7a7a6a", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                  {["Name", "Email", "Role", "Status", "Last Login", "Created", ""].map(h => (
                    <th key={h} style={{ padding: "12px 14px", fontWeight: 700, whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map((u, i) => (
                  <tr key={u.id} style={{ borderBottom: i < users.length - 1 ? "1px solid #f0ece4" : "none" }}
                      onMouseEnter={e => e.currentTarget.style.background = "#f9faf7"}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    <td style={{ padding: "12px 14px", fontWeight: 600, color: "#1a1a14", whiteSpace: "nowrap" }}>
                      {u.name || "—"}{isOwnRow(u, user) && <span style={{ marginLeft: 8, fontSize: "0.68rem", fontWeight: 700, color: "#166534" }}>(you)</span>}
                    </td>
                    <td style={{ padding: "12px 14px", color: "#4a4a3a" }}>{u.email || "—"}</td>
                    <td style={{ padding: "12px 14px" }}><span className={roleBadgeClass(u.role)} style={{ textTransform: "capitalize" }}>{u.role || "member"}</span></td>
                    <td style={{ padding: "12px 14px" }}><span className={`badge ${u.is_active ? "badge-featured" : "badge-dept"}`}>{u.is_active ? "Active" : "Inactive"}</span></td>
                    <td style={{ padding: "12px 14px", color: "#4a4a3a", whiteSpace: "nowrap" }}>{fmtDateTime(u.last_login)}</td>
                    <td style={{ padding: "12px 14px", color: "#4a4a3a", whiteSpace: "nowrap" }}>{fmtDate(u.created_at)}</td>
                    <td style={{ padding: "12px 14px", whiteSpace: "nowrap" }}>
                      <span className="card-actions" style={{ display: "inline-flex", gap: 8 }}>
                        <button className="edit-btn" onClick={() => setEditing(u)}><EditIcon /> Edit</button>
                        {!isOwnRow(u, user) && <button className="delete-btn" onClick={() => setDeleting(u)}><TrashIcon /> Delete</button>}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
      {showAdd  && <UserCreateModal onClose={() => setShowAdd(false)} onSave={handleCreate} />}
      {editing  && <SettForm initial={editing} fields={["name", "role"]} booleans={["is_active"]} onClose={() => setEditing(null)} onSave={handleUpdate} />}
      {deleting && <ConfirmModal name={deleting.name} onClose={() => setDeleting(null)} onConfirm={handleDelete} />}
      {Toast}
    </div>
  );
}

function UserCreateModal({ onClose, onSave }) {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "member", is_active: true });
  const [saving, setSaving] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const handleSubmit = async () => {
    if (!form.name.trim()) return setForm(f => ({ ...f, _err: "Name is required" }));
    if (!form.email.trim()) return setForm(f => ({ ...f, _err: "Email is required" }));
    if (!form.password || form.password.length < 8) return setForm(f => ({ ...f, _err: "Password must be at least 8 characters" }));
    setSaving(true);
    try { await onSave({ ...form, name: form.name.trim(), email: form.email.trim() }); } finally { setSaving(false); }
  };
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div><div className="modal-title">Add User</div><div className="modal-sub">Create a new admin panel user</div></div>
          <button className="modal-close" onClick={onClose}><CloseIcon /></button>
        </div>
        <div className="form-group"><label className="form-label">Name</label><input className="form-input" placeholder="Full name" value={form.name} onChange={e => set("name", e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" placeholder="user@example.com" value={form.email} onChange={e => set("email", e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Password</label><input className="form-input" type="password" placeholder="At least 8 characters" value={form.password} onChange={e => set("password", e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Role</label><select className="form-select" value={form.role} onChange={e => set("role", e.target.value)}>{["admin", "editor", "hr", "member"].map(r => <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>)}</select></div>
        <label className="checkbox-row">
          <input type="checkbox" checked={form.is_active} onChange={e => set("is_active", e.target.checked)} />
          <span className="checkbox-label">Active</span>
        </label>
        {form._err && <p style={{ color: "#c0392b", fontSize: 12.5, margin: "4px 0 0" }}>{form._err}</p>}
        <div className="modal-footer"><button className="cancel-btn" onClick={onClose}>Cancel</button><button className="submit-btn" onClick={handleSubmit} disabled={saving}>{saving ? "Creating..." : "Create User"}</button></div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
//  ROOT
// ══════════════════════════════════════════════════════════════════════════
export default function AdminPanel() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [showNews, setShowNews] = useState(false);
  const [showTrends, setShowTrends] = useState(false);
  const [showGuides, setShowGuides] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showForms, setShowForms] = useState(false);
  const [showDigital, setShowDigital] = useState(false);
  const handleLogout = () => { setUser(null); setPage("dashboard"); setShowNews(false); setShowTrends(false); setShowGuides(false); setShowSettings(false); setShowForms(false); setShowDigital(false); };
  const back = () => setPage("dashboard");
  const handleModalOpen = id => {
    if (id === "news") setShowNews(true);
    else if (id === "trends") setShowTrends(true);
    else if (id === "videos") setShowGuides(true);
    else if (id === "settings") setShowSettings(true);
    else if (id === "forms") setShowForms(true);
  };

  return (
    <>
      
      {!user                     && <LoginPage      onLogin={u => setUser(u)} />}
      {user && page==="dashboard" && <Dashboard      user={user} onLogout={handleLogout} onNavigate={setPage} onModalOpen={handleModalOpen} />}
      {user && page==="products"  && <ManageProducts user={user} onBack={back} onLogout={handleLogout} />}
      {user && page==="services"  && <ManageServices user={user} onBack={back} onLogout={handleLogout} />}
      {user && page==="board"     && <ManageBoard    user={user} onBack={back} onLogout={handleLogout} />}
      {user && page==="careers"   && <ManageCareers  user={user} onBack={back} onLogout={handleLogout} />}
      {user && page==="applicants" && <ManageApplicants user={user} onBack={back} onLogout={handleLogout} />}
      {user && page==="users"     && <ManageUsers     user={user} onBack={back} onLogout={handleLogout} />}
      {user && page==="digital"   && <ManageDigitalServices user={user} onBack={back} onLogout={handleLogout} />}
      {showNews    && <ManageNews    user={user} onClose={() => setShowNews(false)}    onLogout={handleLogout} />}
      {showTrends  && <ManageTrends  user={user} onClose={() => setShowTrends(false)}  onLogout={handleLogout} />}
      {showGuides  && <ManageGuides  user={user} onClose={() => setShowGuides(false)}  onLogout={handleLogout} />}
      {showSettings && <ManageSettings user={user} onClose={() => setShowSettings(false)} onLogout={handleLogout} />}
      {showForms && <ManageForms user={user} onClose={() => setShowForms(false)} onLogout={handleLogout} />}
    </>
  );
}
