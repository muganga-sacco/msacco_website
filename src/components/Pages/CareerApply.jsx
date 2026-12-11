import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { captureEvent, captureException, logError, logInfo } from "../../lib/posthog.js";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const TABS = ["Personal Info", "Documents", "References"];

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

function formatDate(d) {
  const iso = calendarDate(d);
  if (!iso) return "";
  const [y, m, day] = iso.split("-").map(Number);
  return new Date(y, m - 1, day).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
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

function ResponsibilityGroups({ groups, items }) {
  const titled = Array.isArray(groups) && groups.some(g => (g.title || "").trim());
  const source = titled
    ? groups.filter(g => Array.isArray(g.items) && g.items.length)
    : [{ title: "", items: items || [] }];
  if (!source.some(g => g.items?.length)) return null;
  let letter = 0;
  return (
    <div style={{ marginBottom: 16 }}>
      <h4 style={{ fontFamily: "Arial, sans-serif", fontSize: "0.88rem", fontWeight: 700, color: "#1a1a14", marginBottom: 6, textTransform: "uppercase" }}>
        2. Key Responsibilities
      </h4>
      {source.map((g, i) => (
        <div key={i}>
          {g.title && (
            <p style={{ fontWeight: 700, margin: "12px 0 6px", color: "#1a1a14" }}>
              {String.fromCharCode(65 + letter++)}. {g.title}
            </p>
          )}
          <ul style={{ listStyle: "disc", paddingLeft: 20, margin: 0 }}>
            {g.items.map((item, n) => (
              <li key={n} style={{ fontSize: "0.84rem", color: "#5a5a4a", lineHeight: 1.65 }}>{stripLeadingBullet(item)}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function BulletSection({ heading, items }) {
  if (!Array.isArray(items) || items.length === 0) return null;
  return (
    <div style={{ marginBottom: 16 }}>
      <h4 style={{ fontFamily: "Arial, sans-serif", fontSize: "0.88rem", fontWeight: 700, color: "#1a1a14", marginBottom: 6, textTransform: "uppercase" }}>
        {heading}
      </h4>
      <ul style={{ listStyle: "disc", paddingLeft: 20, margin: 0 }}>
        {items.map((item, i) => (
          <li key={i} style={{ fontSize: "0.84rem", color: "#5a5a4a", lineHeight: 1.65 }}>{stripLeadingBullet(item)}</li>
        ))}
      </ul>
    </div>
  );
}

export default function CareerApply() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [tab, setTab] = useState(0);
  const [errors, setErrors] = useState({});
  const [showJobDetail, setShowJobDetail] = useState(false);

  const [form, setForm] = useState({
    full_name: "",
    date_of_birth: "",
    phone: "",
    email: "",
    marital_status: "",
    gender: "",
    reference_1_name: "", reference_1_email: "", reference_1_phone: "",
    reference_2_name: "", reference_2_email: "", reference_2_phone: "",
    reference_3_name: "", reference_3_email: "", reference_3_phone: "",
  });

  const [files, setFiles] = useState({
    id_copy: null,
    cv: null,
    academic_paper: null,
    professional_cert: [],
    cover_letter: null,
    other_documents: null,
  });

  useEffect(() => {
    (async () => {
      try {
        const r = await fetch(`${API_BASE}/careers/${jobId}`);
        const j = await r.json();
        if (j.success && j.data) {
          const d = j.data;
          setJob({
            ...d,
            locations: Array.isArray(d.locations) ? d.locations : [],
            responsibilities: Array.isArray(d.responsibilities) ? d.responsibilities : [],
            goals: Array.isArray(d.goals) ? d.goals : [],
            skills: Array.isArray(d.skills) ? d.skills : [],
            requirements: Array.isArray(d.requirements) ? d.requirements : [],
          });
        }
      } catch (_) {}
      setLoading(false);
    })();
  }, [jobId]);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));
  const addCerts = (e) => {
    const picked = [...(e.target.files || [])];
    e.target.value = "";
    if (!picked.length) return;
    const notPdf = picked.filter(f => !f.name.toLowerCase().endsWith(".pdf"));
    const tooBig = picked.filter(f => f.size > 10 * 1024 * 1024);
    if (notPdf.length || tooBig.length) {
      setErrors(prev => ({
        ...prev,
        professional_cert: notPdf.length
          ? "Professional qualification certificates must be PDF files"
          : "Each PDF must be 10 MB or smaller",
      }));
      return;
    }
    setErrors(prev => { const next = { ...prev }; delete next.professional_cert; return next; });
    setFiles(f => ({
      ...f,
      professional_cert: [...f.professional_cert, ...picked].slice(0, 10),
    }));
  };
  const removeCert = (index) => {
    setFiles(f => ({ ...f, professional_cert: f.professional_cert.filter((_, i) => i !== index) }));
  };

  const setFile = (k, maxMB) => (e) => {
    const file = e.target.files?.[0] || null;
    if (file && maxMB && file.size > maxMB * 1024 * 1024) {
      setErrors(prev => ({ ...prev, [k]: `File must be ${maxMB} MB or smaller` }));
      e.target.value = "";
      return;
    }
    setErrors(prev => { const next = { ...prev }; delete next[k]; return next; });
    setFiles(f => ({ ...f, [k]: file }));
  };

  const validateTab = (t) => {
    const e = {};
    if (t === 0) {
      if (!form.full_name.trim()) e.full_name = "Name is required";
      if (!form.date_of_birth) e.date_of_birth = "Date of birth is required";
      if (!form.marital_status) e.marital_status = "Marital status is required";
      if (!form.gender) e.gender = "Gender is required";
      if (!form.phone.trim() && !form.email.trim()) e.phone_email = "Phone or Email is required";
    } else if (t === 1) {
      if (!files.id_copy) e.id_copy = "Copy of ID is required";
      if (!files.cv) e.cv = "CV is required";
      if (!files.academic_paper) e.academic_paper = "Academic paper is required";
      if (!files.cover_letter) e.cover_letter = "Cover letter is required";
    } else if (t === 2) {
      if (!form.reference_1_name.trim()) e.reference_1_name = "Reference 1 name is required";
      if (!form.reference_1_email.trim()) e.reference_1_email = "Reference 1 email is required";
      if (!form.reference_1_phone.trim()) e.reference_1_phone = "Reference 1 phone is required";
    }
    return e;
  };

  const nextTab = () => {
    const v = validateTab(tab);
    setErrors(v);
    if (Object.keys(v).length) return;
    setTab(t => Math.min(t + 1, TABS.length - 1));
  };

  const prevTab = () => {
    setErrors({});
    setTab(t => Math.max(t - 1, 0));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const all = { ...validateTab(0), ...validateTab(1), ...validateTab(2) };
    setErrors(all);
    if (Object.keys(all).length) {
      const docError = all.id_copy || all.cv || all.academic_paper || all.cover_letter;
      setTab(all.reference_1_name ? 2 : docError ? 1 : 0);
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      // Use job_posting_id per updated API contract
      fd.append("job_posting_id", jobId);
      Object.entries(form).forEach(([k, val]) => fd.append(k, val));
      Object.entries(files).forEach(([k, file]) => {
        if (Array.isArray(file)) file.forEach(item => fd.append(k, item));
        else if (file) fd.append(k, file);
      });

      const r = await fetch(`${API_BASE}/careers/apply`, { method: "POST", body: fd });
      const j = await r.json();
      if (!j.success) throw new Error(j.message || "Submission failed");
      captureEvent("career_application_submitted", {
        job_id: jobId,
        employment_period: job?.employment_period,
      });
      logInfo("career application submission completed", {
        flow: "career_application_submission",
        status: "success",
        job_id: jobId,
      });
      setSubmitted(true);
    } catch (err) {
      captureException(err, { flow: "career_application_submission", job_id: jobId });
      logError("career application submission failed", {
        flow: "career_application_submission",
        status: "failed",
        job_id: jobId,
      });
      setErrors({ submit: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div style={{ maxWidth: 520, margin: "80px auto", textAlign: "center", fontFamily: "'Source Sans 3', sans-serif", padding: "0 20px" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>✓</div>
        <h2 style={{ fontFamily: "Arial, sans-serif", fontSize: "1.6rem", color: "#1a1a14", marginBottom: 8 }}>Application Submitted</h2>
        <p style={{ color: "#7a7a6a", lineHeight: 1.6, marginBottom: 24 }}>Thank you for applying. We will review your application and contact you if you are shortlisted.</p>
        <Link to="/careers" style={{ color: "#1a4a2e", fontWeight: 600 }}>Browse more jobs →</Link>
      </div>
    );
  }

  const isLastTab = tab === TABS.length - 1;

  const inputStyle = {
    width: "100%", padding: "11px 14px", border: "1px solid #d4d0c8", borderRadius: 8,
    fontSize: "0.9rem", fontFamily: "'Source Sans 3', sans-serif", background: "#fff",
    outline: "none", boxSizing: "border-box",
  };
  const labelStyle = { display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#1a1a14", marginBottom: 5 };
  const errorStyle = { fontSize: "0.78rem", color: "#c0392b", marginTop: 3 };
  const groupStyle = { marginBottom: 18 };
  const rowStyle = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 };
  const G = "#1a4a2e";

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", padding: "40px 20px 80px", fontFamily: "'Source Sans 3', sans-serif" }}>
      <Link to="/careers" style={{ color: "#7a7a6a", fontSize: "0.85rem", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 4, marginBottom: 24 }}>
        ← Back to careers
      </Link>

      <h1 style={{ fontFamily: "Arial, sans-serif", fontSize: "1.7rem", color: "#1a1a14", marginBottom: 4 }}>
        Apply for {job ? job.position_title : "this position"}
      </h1>
      {job && (job.department || (job.locations || []).some(l => l.area_name)) && (
        <div style={{ margin: "8px 0 4px", color: "#1a1a14", fontSize: "0.95rem", lineHeight: 1.6 }}>
          {job.department && <div><strong>Department:</strong> {job.department}</div>}
          {(job.locations || []).some(l => l.area_name) && (
            <div><strong>Location:</strong> {(job.locations || []).map(l => l.area_name).filter(Boolean).join(", ")}</div>
          )}
        </div>
      )}
      {job && job.employment_period && (
        <p style={{ color: "#7a7a6a", fontSize: "0.92rem", marginBottom: 28 }}>
          {job.employment_period}
        </p>
      )}

      {/* Job detail summary */}
      {job && (
        <div style={{ marginBottom: 32 }}>
          {/* Meta bar */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 14 }}>
            {job.deadline && (
              <div style={{ background: "#fdecea", borderRadius: 8, padding: "8px 14px", fontSize: "0.82rem" }}>
                <span style={{ color: "#9a5a4a", fontWeight: 600, display: "block", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 2 }}>Deadline</span>
                <span style={{ color: "#c1440e", fontWeight: 700 }}>
                  {formatDate(job.deadline)}
                </span>
              </div>
            )}
            {job.publication_date && (
              <div style={{ background: "#e8f0eb", borderRadius: 8, padding: "8px 14px", fontSize: "0.82rem" }}>
                <span style={{ color: "#6a7a6a", fontWeight: 600, display: "block", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 2 }}>Published</span>
                <span style={{ color: "#1a4a2e", fontWeight: 700 }}>{formatDate(job.publication_date)}</span>
              </div>
            )}
            {job.staff_count != null && (
              <div style={{ background: "#f0ede6", borderRadius: 8, padding: "8px 14px", fontSize: "0.82rem" }}>
                <span style={{ color: "#8a7a6a", fontWeight: 600, display: "block", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 2 }}>Staff Needed</span>
                <span style={{ color: "#1a1a14", fontWeight: 700 }}>{job.staff_count}</span>
              </div>
            )}
            {job.employment_period && (
              <div style={{ background: "#f0ede6", borderRadius: 8, padding: "8px 14px", fontSize: "0.82rem" }}>
                <span style={{ color: "#8a7a6a", fontWeight: 600, display: "block", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 2 }}>Employment Period</span>
                <span style={{ color: "#1a1a14", fontWeight: 700 }}>{job.employment_period}</span>
              </div>
            )}
          </div>

          {/* Toggle full description */}
          <button
            type="button"
            onClick={() => setShowJobDetail(v => !v)}
            style={{
              background: "none", border: "1px solid #d4d0c8", borderRadius: 8,
              padding: "8px 16px", fontSize: "0.83rem", color: "#5a5a4a",
              cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
              fontFamily: "'Source Sans 3', sans-serif",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
            </svg>
            {showJobDetail ? "Hide job description" : "View full job description"}
          </button>

          {showJobDetail && (
            <div style={{
              background: "#fafaf7", border: "1px solid #e4e0d8", borderRadius: 12,
              padding: "28px 26px", marginTop: 12, fontFamily: "Arial, sans-serif",
              fontSize: "0.9rem", lineHeight: 1.6,
            }}>
              {/* Notice header */}
              {job.notice_number && (
                <p style={{ fontWeight: 700, fontSize: "0.9rem", textTransform: "uppercase", margin: "0 0 8px" }}>
                  RECRUITMENT NOTICE N° {job.notice_number}
                </p>
              )}
              {job.notice_intro && (
                <p style={{ margin: "0 0 16px", color: "#1a1a14", textAlign: "justify" }}>{job.notice_intro}</p>
              )}

              {/* Recruitment details */}
              <h4 style={{ fontSize: "0.88rem", fontWeight: 700, color: "#1a1a14", textTransform: "uppercase", margin: "0 0 8px" }}>
                1. Recruitment Details:
              </h4>
              <p style={{ margin: "0 0 4px" }}>Position: <strong>{job.position_title}</strong></p>
              {job.department && (
                <p style={{ margin: "0 0 4px" }}>Department: <strong>{job.department}</strong></p>
              )}
              {job.staff_count != null && (
                <p style={{ margin: "0 0 4px" }}>Number of needed staff members: <strong>{job.staff_count}</strong></p>
              )}
              {job.employment_period && (
                <p style={{ margin: "0 0 10px" }}>Employment period: <strong>{job.employment_period}</strong></p>
              )}
              {job.locations?.length > 0 && (
                <>
                  <p style={{ margin: "0 0 4px", fontWeight: 700 }}>Working place:</p>
                  <ul style={{ margin: "0 0 12px", paddingLeft: 22 }}>
                    {job.locations.map((loc, i) => (
                      <li key={i} style={{ marginBottom: 4, color: "#1a1a14" }}>
                        {loc.area_name}
                        {loc.office_description && <span style={{ color: "#1a4a2e" }}> ({loc.office_description})</span>}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {job.job_purpose && (
                <>
                  <p style={{ fontWeight: 700, textTransform: "uppercase", margin: "12px 0 6px" }}>Job Purpose Statement</p>
                  <p style={{ margin: "0 0 12px", color: "#1a1a14", textAlign: "justify" }}>{job.job_purpose}</p>
                </>
              )}

              <ResponsibilityGroups groups={job.responsibility_groups} items={job.responsibilities} />
              <BulletSection heading="3. Key Measurable Goals" items={job.goals} />
              <BulletSection heading="4. Skills & Competencies" items={job.skills} />
              <BulletSection heading="5. Requirements" items={job.requirements} />
              {job.notice && (
                <p style={{
                  fontWeight: 700,
                  fontSize: "1rem",
                  margin: "22px 0 0",
                  paddingTop: 14,
                  borderTop: "3px solid #1a4a2e",
                  lineHeight: 1.5,
                  color: "#111",
                }}>
                  {job.notice}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Tab indicators */}
      <div style={{ display: "flex", gap: 0, marginBottom: 24, background: "#f0ede6", borderRadius: 10, padding: 3 }}>
        {TABS.map((label, i) => (
          <button key={i} onClick={() => { setErrors({}); setTab(i); }} type="button"
            style={{
              flex: 1, padding: "10px 0", border: "none", borderRadius: 8,
              background: i === tab ? "#fff" : "transparent",
              color: i === tab ? G : "#8a8a7a",
              fontWeight: i === tab ? 700 : 500, fontSize: "0.85rem",
              cursor: "pointer", transition: "all .2s", boxShadow: i === tab ? "0 1px 4px rgba(0,0,0,.08)" : "none",
            }}
          >{label}</button>
        ))}
      </div>

      <form onSubmit={handleSubmit} style={{ background: "#fafaf7", borderRadius: 14, padding: "32px 30px", border: "1px solid #e4e0d8" }}>
        {errors.submit && (
          <div style={{ background: "#fdecea", color: "#c0392b", padding: "10px 14px", borderRadius: 8, marginBottom: 18, fontSize: "0.85rem" }}>{errors.submit}</div>
        )}

        {/* ──── Tab 0: Personal Info ──── */}
        {tab === 0 && <>
          <div style={groupStyle}>
            <label style={labelStyle}>Full Name *</label>
            <input style={inputStyle} placeholder="e.g., Jean-Paul Hategekimana" value={form.full_name} onChange={set("full_name")} />
            {errors.full_name && <div style={errorStyle}>{errors.full_name}</div>}
          </div>

          <div style={{ ...rowStyle, ...groupStyle }}>
            <div>
              <label style={labelStyle}>Date of Birth *</label>
              <input style={inputStyle} type="date" value={form.date_of_birth} onChange={set("date_of_birth")} />
              {errors.date_of_birth && <div style={errorStyle}>{errors.date_of_birth}</div>}
            </div>
            <div>
              <label style={labelStyle}>Gender *</label>
              <select style={inputStyle} value={form.gender} onChange={set("gender")}>
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
              {errors.gender && <div style={errorStyle}>{errors.gender}</div>}
            </div>
          </div>

          <div style={{ ...rowStyle, ...groupStyle }}>
            <div>
              <label style={labelStyle}>Phone Number {!form.email.trim() ? "*" : ""}</label>
              <input style={inputStyle} placeholder="e.g., 0788xxxxxx" value={form.phone} onChange={set("phone")} />
            </div>
            <div>
              <label style={labelStyle}>Email {!form.phone.trim() ? "*" : ""}</label>
              <input style={inputStyle} placeholder="e.g., jean@example.com" value={form.email} onChange={set("email")} />
            </div>
          </div>
          {errors.phone_email && <div style={{ ...errorStyle, marginTop: -14, marginBottom: 18 }}>{errors.phone_email}</div>}

          <div style={groupStyle}>
            <label style={labelStyle}>Marital Status *</label>
            <select style={inputStyle} value={form.marital_status} onChange={set("marital_status")}>
              <option value="">Select status</option>
              <option value="Married">Married</option>
              <option value="Single">Single</option>
              <option value="Divorced">Divorced</option>
              <option value="Widowed">Widowed</option>
              <option value="Others">Others</option>
            </select>
            {errors.marital_status && <div style={errorStyle}>{errors.marital_status}</div>}
          </div>
        </>}

        {/* ──── Tab 1: Documents ──── */}
        {tab === 1 && <>
          <div style={groupStyle}>
            <label style={labelStyle}>Copy of ID *</label>
            <input className="file-input" type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={setFile("id_copy")} style={inputStyle} />
            {files.id_copy && <div style={{ fontSize: "0.78rem", color: G, marginTop: 4 }}>✓ {files.id_copy.name}</div>}
            {errors.id_copy && <div style={errorStyle}>{errors.id_copy}</div>}
          </div>

          <div style={groupStyle}>
            <label style={labelStyle}>CV *</label>
            <input className="file-input" type="file" accept=".pdf,.doc,.docx" onChange={setFile("cv")} style={inputStyle} />
            {files.cv && <div style={{ fontSize: "0.78rem", color: G, marginTop: 4 }}>✓ {files.cv.name}</div>}
            {errors.cv && <div style={errorStyle}>{errors.cv}</div>}
          </div>

          <div style={groupStyle}>
            <label style={labelStyle}>Academic Paper / Degree *</label>
            <input className="file-input" type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={setFile("academic_paper")} style={inputStyle} />
            {files.academic_paper && <div style={{ fontSize: "0.78rem", color: G, marginTop: 4 }}>✓ {files.academic_paper.name}</div>}
            {errors.academic_paper && <div style={errorStyle}>{errors.academic_paper}</div>}
          </div>

          <div style={groupStyle}>
            <label style={labelStyle}>Professional Qualification Certificate <span style={{ fontWeight: 400, color: "#8a8a7a", fontSize: "0.8rem" }}>(optional · PDF, more than one allowed)</span></label>
            <input className="file-input" type="file" accept=".pdf,application/pdf" multiple onChange={addCerts} style={inputStyle} />
            {files.professional_cert.map((file, i) => (
              <div key={`${file.name}-${i}`} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.78rem", color: G, marginTop: 4 }}>
                <span>✓ {file.name}</span>
                <button type="button" onClick={() => removeCert(i)} style={{ border: "none", background: "none", color: "#c0392b", cursor: "pointer", fontWeight: 700 }}>Remove</button>
              </div>
            ))}
            {errors.professional_cert && <div style={errorStyle}>{errors.professional_cert}</div>}
          </div>

          <div style={groupStyle}>
            <label style={labelStyle}>Cover Letter * <span style={{ fontWeight: 400, color: "#8a8a7a", fontSize: "0.8rem" }}>(max 10 MB)</span></label>
            <input className="file-input" type="file" accept=".pdf,.doc,.docx" onChange={setFile("cover_letter", 10)} style={inputStyle} />
            {files.cover_letter && <div style={{ fontSize: "0.78rem", color: G, marginTop: 4 }}>✓ {files.cover_letter.name}</div>}
            {errors.cover_letter && <div style={errorStyle}>{errors.cover_letter}</div>}
          </div>

          <div style={groupStyle}>
            <label style={labelStyle}>Other Documents / Certificate</label>
            <input className="file-input" type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={setFile("other_documents")} style={inputStyle} />
            {files.other_documents && <div style={{ fontSize: "0.78rem", color: G, marginTop: 4 }}>✓ {files.other_documents.name}</div>}
          </div>
        </>}

        {/* ──── Tab 2: References ──── */}
        {tab === 2 && <>
          <h3 style={{ fontFamily: "Arial, sans-serif", fontSize: "1rem", color: "#1a1a14", marginBottom: 14 }}>References (3 required)</h3>
          {[1, 2, 3].map((n) => (
            <div key={n} style={{ background: "#fff", borderRadius: 10, border: "1px solid #e4e0d8", padding: "16px 18px", marginBottom: 12 }}>
              <div style={{ fontSize: "0.82rem", fontWeight: 600, color: G, marginBottom: 10 }}>Reference {n}</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                <div>
                  <label style={{ ...labelStyle, fontSize: "0.8rem" }}>Full Name *</label>
                  <input style={inputStyle} placeholder="Full name" value={form[`reference_${n}_name`]} onChange={set(`reference_${n}_name`)} />
                  {errors[`reference_${n}_name`] && <div style={errorStyle}>{errors[`reference_${n}_name`]}</div>}
                </div>
                <div>
                  <label style={{ ...labelStyle, fontSize: "0.8rem" }}>Email *</label>
                  <input style={inputStyle} placeholder="Email" value={form[`reference_${n}_email`]} onChange={set(`reference_${n}_email`)} />
                  {errors[`reference_${n}_email`] && <div style={errorStyle}>{errors[`reference_${n}_email`]}</div>}
                </div>
                <div>
                  <label style={{ ...labelStyle, fontSize: "0.8rem" }}>Phone *</label>
                  <input style={inputStyle} placeholder="Phone" value={form[`reference_${n}_phone`]} onChange={set(`reference_${n}_phone`)} />
                  {errors[`reference_${n}_phone`] && <div style={errorStyle}>{errors[`reference_${n}_phone`]}</div>}
                </div>
              </div>
            </div>
          ))}
        </>}

        {/* ──── Navigation buttons ──── */}
        <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
          {tab > 0 && (
            <button type="button" onClick={prevTab} style={{
              flex: 1, padding: 14, background: "#fff", color: G, border: `1.5px solid ${G}`,
              borderRadius: 9, fontSize: "1rem", fontWeight: 600, cursor: "pointer",
              fontFamily: "'Source Sans 3', sans-serif",
            }}>
              ← Previous
            </button>
          )}
          {!isLastTab ? (
            <button type="button" onClick={nextTab} style={{
              flex: 1, padding: 14, background: G, color: "#fff", border: "none",
              borderRadius: 9, fontSize: "1rem", fontWeight: 600, cursor: "pointer",
              fontFamily: "'Source Sans 3', sans-serif",
            }}>
              Next →
            </button>
          ) : (
            <button type="submit" disabled={submitting} style={{
              flex: 1, padding: 14, background: submitting ? "#9aba9a" : G, color: "#fff",
              border: "none", borderRadius: 9, fontSize: "1rem", fontWeight: 600,
              cursor: submitting ? "not-allowed" : "pointer",
              fontFamily: "'Source Sans 3', sans-serif",
            }}>
              {submitting ? "Submitting..." : "Submit Application"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
