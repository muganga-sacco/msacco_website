import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { captureEvent, captureException } from "../../lib/posthog.js";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
const API_ORIGIN = API_BASE.replace(/\/api\/?$/, "");

const benefits = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" />
      </svg>
    ),
    title: "Competitive Salary",
    desc: "Industry-leading compensation packages with performance bonuses",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    title: "Health Insurance",
    desc: "Comprehensive medical coverage for you and your family",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="8" r="6" /><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
    title: "Professional Development",
    desc: "Training programs and opportunities for career advancement",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Team Culture",
    desc: "Collaborative environment with supportive colleagues",
  },
];

const steps = [
  { num: 1, color: "#2d6a4f", bg: "#e8f0eb", title: "Submit Application", desc: "Complete application through Career platform" },
  { num: 2, color: "#2d6a4f", bg: "#e8f0eb", title: "Exams and Interviews", desc: "Shortlisted candidates will be invited for Exams" },
  { num: 3, color: "#2d6a4f", bg: "#e8f0eb", title: "Result", desc: "Results will be published on Muganga Sacco Website" },
  { num: 4, color: "#2d6a4f", bg: "#e8f0eb", title: "Offer", desc: "Successful candidates receive formal job offers" },
];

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
    <>
      {source.map((g, i) => (
        <div key={i}>
          {g.title && (
            <p style={{ fontWeight: 700, margin: "14px 0 6px", color: "#1a1a14" }}>
              {String.fromCharCode(65 + letter++)}. {g.title}
            </p>
          )}
          <ul style={{ margin: "6px 0 0 0", paddingLeft: 22 }}>
            {g.items.map((item, n) => (
              <li key={n} style={{ marginBottom: 4, lineHeight: 1.65, color: "#1a1a14", fontSize: "0.9rem" }}>{stripLeadingBullet(item)}</li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

// ── A4-style recruitment notice rendered inside the detail modal ──────────
function RecruitmentNotice({ job }) {
  const bulletList = (items) =>
    Array.isArray(items) && items.length > 0 ? (
      <ul style={{ margin: "6px 0 0 0", paddingLeft: 22 }}>
        {items.map((item, i) => (
          <li key={i} style={{ marginBottom: 4, lineHeight: 1.65, color: "#1a1a14", fontSize: "0.9rem" }}>
            {stripLeadingBullet(item)}
          </li>
        ))}
      </ul>
    ) : null;

  const sectionHead = (text) => (
    <h3 style={{
      fontFamily: "Arial, sans-serif",
      fontSize: "0.9rem",
      fontWeight: 700,
      color: "#1a1a14",
      textTransform: "uppercase",
      margin: "20px 0 8px",
      letterSpacing: "0.01em",
    }}>{text}</h3>
  );

  return (
    /* A4 paper container */
    <div style={{
      width: "100%",
      maxWidth: 794,         /* 210mm ≈ 794px at 96dpi */
      margin: "0 auto",
      background: "#fff",
      fontFamily: "Arial, sans-serif",
      fontSize: "0.9rem",
      color: "#1a1a14",
      lineHeight: 1.6,
    }}>
      {/* Header */}
      <p style={{ fontWeight: 700, fontSize: "0.95rem", margin: "0 0 10px", textTransform: "uppercase" }}>
        RECRUITMENT NOTICE N° {job.notice_number}
      </p>
      <p style={{ margin: "0 0 20px", lineHeight: 1.65, textAlign: "justify" }}>
        {job.notice_intro}
      </p>

      {/* Meta dates */}
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginBottom: 20, fontSize: "0.84rem", color: "#5a5a4a" }}>
        {job.publication_date && (
          <span>
            <strong>Publication Date:</strong> {formatDate(job.publication_date)}
          </span>
        )}
        {job.deadline && (
          <span style={{ color: "#c1440e" }}>
            <strong>Deadline:</strong> {formatDate(job.deadline)}
          </span>
        )}
      </div>

      {/* Section 1 — Recruitment Details */}
      {sectionHead("1. Recruitment Details:")}
      <p style={{ margin: "0 0 6px" }}>
        Position: <strong>{job.position_title}</strong>
      </p>
      {job.department && (
        <p style={{ margin: "0 0 6px" }}>
          Department: <strong>{job.department}</strong>
        </p>
      )}
      {job.staff_count != null && (
        <p style={{ margin: "0 0 6px" }}>
          Number of needed staff members: <strong>{job.staff_count}</strong>
        </p>
      )}
      {job.employment_period && (
        <p style={{ margin: "0 0 10px" }}>
          Employment period: <strong>{job.employment_period}</strong>
        </p>
      )}
      {Array.isArray(job.locations) && job.locations.length > 0 && (
        <>
          <p style={{ margin: "0 0 4px", fontWeight: 700 }}>Working place:</p>
          <ul style={{ margin: "0 0 10px", paddingLeft: 22 }}>
            {job.locations.map((loc, i) => (
              <li key={i} style={{ marginBottom: 4, lineHeight: 1.65 }}>
                {loc.area_name}
                {loc.office_description && (
                  <span style={{ color: "#1a4a2e" }}> ({loc.office_description})</span>
                )}
              </li>
            ))}
          </ul>
        </>
      )}

      {/* Job Purpose */}
      {job.job_purpose && (
        <>
          {sectionHead("Job Purpose Statement")}
          <p style={{ margin: "0 0 10px", lineHeight: 1.65, textAlign: "justify" }}>
            {job.job_purpose}
          </p>
        </>
      )}

      {/* Section 2 — Key Responsibilities */}
      {((Array.isArray(job.responsibility_groups) && job.responsibility_groups.some(g => g.items?.length))
        || (Array.isArray(job.responsibilities) && job.responsibilities.length > 0)) && (
        <>
          {sectionHead("2. Key Responsibilities")}
          <ResponsibilityGroups groups={job.responsibility_groups} items={job.responsibilities} />
        </>
      )}

      {/* Section 3 — Key Measurable Goals */}
      {Array.isArray(job.goals) && job.goals.length > 0 && (
        <>
          {sectionHead("3. Key Measurable Goals")}
          {bulletList(job.goals)}
        </>
      )}

      {/* Section 4 — Skills & Competencies */}
      {Array.isArray(job.skills) && job.skills.length > 0 && (
        <>
          {sectionHead("4. Skills & Competencies")}
          {bulletList(job.skills)}
        </>
      )}

      {/* Section 5 — Requirements */}
      {Array.isArray(job.requirements) && job.requirements.length > 0 && (
        <>
          {sectionHead("5. Requirements")}
          {bulletList(job.requirements)}
        </>
      )}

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
  );
}

function ExamResultsSection() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("written");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
    fetch(`${API_BASE}/exam-results?category=${activeTab}`)
      .then((res) => res.json())
      .then((json) => {
        if (json.success) {
          setResults(
            (json.data || []).map((r) => ({
              id: r.id,
              title: r.title,
              published: formatDate(r.published_at),
              isLatest: r.is_latest,
              url: r.file_url ? API_ORIGIN + r.file_url : "#",
            }))
          );
        } else {
          setError(true);
        }
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [activeTab]);

  const viewAllLabel =
    activeTab === "written"
      ? "View all written exam results"
      : "View all oral / final results";

  return (
    <div className="exam-results-section">
      <div className="er-header">
        <div className="er-header-left">
          <div className="er-header-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="9" y1="15" x2="15" y2="15"/>
              <line x1="9" y1="11" x2="15" y2="11"/>
            </svg>
          </div>
          <div>
            <h2>Exam Results &amp; Interview Notices</h2>
            <p>Stay updated on written exam results, interview schedules and final results.</p>
          </div>
        </div>
        <button className="er-updates-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          Latest Updates
        </button>
      </div>

      <div className="er-tabs">
        <button
          className={`er-tab${activeTab === "written" ? " er-tab--active" : ""}`}
          onClick={() => setActiveTab("written")}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
            <rect x="9" y="3" width="6" height="4" rx="1"/>
          </svg>
          Written Exam Results
        </button>
        <button
          className={`er-tab${activeTab === "oral" ? " er-tab--active" : ""}`}
          onClick={() => setActiveTab("oral")}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
          Oral Interview / Final Results
        </button>
      </div>

      <div className="er-list">
        {loading ? (
          <div className="er-state">Loading...</div>
        ) : error ? (
          <div className="er-state">Failed to load results. Please try again later.</div>
        ) : results.length === 0 ? (
          <div className="er-state">No results published yet. Check back soon.</div>
        ) : (
          results.map((item) => (
            <div className="er-item" key={item.id}>
              <div className="er-item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <circle cx="9" cy="14" r="2"/>
                  <path d="M13 20l-2-2 2-2"/>
                </svg>
              </div>
              <div className="er-item-body">
                <div className="er-item-title">
                  {item.title}
                  {item.isLatest && <span className="er-latest-badge">Latest</span>}
                </div>
                <div className="er-item-date">Published on: {item.published}</div>
              </div>
              <button
                className="er-action-btn"
                onClick={() => navigate(`/exam-result/${item.id}`, { state: { title: item.title, published: item.published, url: item.url } })}
                aria-label={`View results for ${item.title}`}
              >
                View Results
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </button>
            </div>
          ))
        )}
      </div>

      {!loading && !error && results.length > 0 && (
        <div className="er-view-all">
          <a href="#">{viewAllLabel} &gt;</a>
        </div>
      )}
    </div>
  );
}

export default function Careers() {
  const navigate = useNavigate();
  const [openings, setOpenings] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/careers?is_active=true&limit=20`);
        const json = await res.json();
        if (json.success) {
          setOpenings(
            (json.data || []).map((j) => ({
              id: j.id,
              notice_number: j.notice_number || "",
              notice: j.notice || "",
              notice_intro: j.notice_intro || "",
              position_title: j.position_title || "",
              department: j.department || "",
              locations: Array.isArray(j.locations) ? j.locations : [],
              employment_period: j.employment_period || "",
              staff_count: j.staff_count ?? null,
              publication_date: j.publication_date || "",
              deadline: j.deadline || "",
            }))
          );
        }
      } catch (err) {
        captureException(err, { flow: "careers_list_loading" });
        console.error("Failed to fetch careers:", err);
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  const openJobModal = async (job) => {
    setSelectedJob({ ...job, _loading: true });
    setModalLoading(true);
    try {
      const res = await fetch(`${API_BASE}/careers/${job.id}`);
      const json = await res.json();
      if (json.success && json.data) {
        const d = json.data;
        setSelectedJob({
          id: d.id,
          notice_number: d.notice_number || "",
          notice: d.notice || "",
          notice_intro: d.notice_intro || "",
          position_title: d.position_title || "",
          department: d.department || "",
          employment_period: d.employment_period || "",
          staff_count: d.staff_count ?? null,
          job_purpose: d.job_purpose || "",
          publication_date: d.publication_date || "",
          deadline: d.deadline || "",
          locations: Array.isArray(d.locations) ? d.locations : [],
          responsibilities: Array.isArray(d.responsibilities) ? d.responsibilities : [],
          responsibility_groups: Array.isArray(d.responsibility_groups) ? d.responsibility_groups : [],
          goals: Array.isArray(d.goals) ? d.goals : [],
          skills: Array.isArray(d.skills) ? d.skills : [],
          requirements: Array.isArray(d.requirements) ? d.requirements : [],
          _loading: false,
        });
      }
    } catch (err) {
      captureException(err, { flow: "career_details_loading", job_id: job.id });
      console.error("Failed to fetch job detail:", err);
      setSelectedJob((prev) => prev ? { ...prev, _loading: false } : null);
    } finally {
      setModalLoading(false);
    }
  };

  return (
    <div className="careers-page">
      {/* HERO */}
      <div className="c-hero">
        <h1>Join Our Team</h1>
        <p>
          Be part of a mission-driven organization that empowers healthcare workers.
          Explore exciting career opportunities at Muganga SACCO.
        </p>
      </div>

      {/* WHY WORK WITH US */}
      <div className="why-section">
        <h2>Why Work With Us?</h2>
        <p>Join a team dedicated to making a difference in the lives of healthcare professionals.</p>
        <div className="benefits-grid">
          {benefits.map((b, i) => (
            <div className="benefit-card" key={i}>
              <div className="benefit-icon">{b.icon}</div>
              <h3>{b.title}</h3>
              <p>{b.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CURRENT OPENINGS */}
      <div className="openings-section">
        <h2>Current Openings</h2>
        <p>Explore our latest job opportunities and find the perfect role for your skills and experience.</p>
        {!loaded ? (
          <div className="spinner-wrap">Loading...</div>
        ) : openings.length === 0 ? (
          <p style={{ textAlign: "center", color: "#9a9a8a", padding: "40px 0" }}>No open positions at this time. Check back later.</p>
        ) : (
          <div className="openings-grid">
            {openings.map((job) => (
              <div className="job-card" key={job.id}>
                <div className="job-meta">
                  {job.employment_period && (
                    <span className="full-time-badge">{job.employment_period}</span>
                  )}
                </div>

                {/* Notice number as heading label */}
                {job.notice_number && (
                  <div style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "#1a4a2e",
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    marginBottom: 4,
                  }}>
                    RECRUITMENT NOTICE N° {job.notice_number}
                  </div>
                )}

                <div className="job-title">Position: {job.position_title}</div>

                {(job.department || (job.locations || []).some(l => l.area_name)) && (
                  <div className="job-details" style={{ flexDirection: "column", gap: 4, margin: "6px 0 8px" }}>
                    {job.department && (
                      <span className="job-detail"><strong>Department:</strong> {job.department}</span>
                    )}
                    {(job.locations || []).some(l => l.area_name) && (
                      <span className="job-detail">
                        <strong>Location:</strong>{" "}
                        {(job.locations || []).map(l => l.area_name).filter(Boolean).join(", ")}
                      </span>
                    )}
                  </div>
                )}

                {job.notice_intro && (
                  <p className="job-desc" style={{ marginBottom: 8 }}>{job.notice_intro}</p>
                )}

                <div className="job-details" style={{ flexDirection: "column", gap: 4 }}>
                  {job.staff_count != null && (
                    <span className="job-detail">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                      </svg>
                      Number of needed staff members: <strong>{job.staff_count}</strong>
                    </span>
                  )}
                </div>

                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 8, fontSize: "0.8rem", color: "#6a6a5a" }}>
                  {job.publication_date && (
                    <span>Published: {formatDate(job.publication_date)}</span>
                  )}
                  {job.deadline && (
                    <span style={{ color: "#c1440e", fontWeight: 600 }}>
                      Deadline: {formatDate(job.deadline)}
                    </span>
                  )}
                </div>

                <button className="apply-btn" style={{ marginTop: 14 }} onClick={() => openJobModal(job)}>
                  More details
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* JOB DETAIL MODAL */}
      {selectedJob && (
        <div className="modal-overlay" onClick={() => setSelectedJob(null)}>
          <div
            className="job-modal"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: 860, width: "100%" }}
          >
            <button className="modal-close" onClick={() => setSelectedJob(null)} aria-label="Close">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>

            {selectedJob._loading ? (
              <div className="job-modal-loading">Loading job details…</div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column" }}>
                {/* A4 notice */}
                <div style={{
                  background: "#fff",
                  border: "1px solid #e4e0d8",
                  borderRadius: 10,
                  padding: "32px 36px",
                  marginBottom: 20,
                  overflowY: "auto",
                  maxHeight: "70vh",
                }}>
                  <RecruitmentNotice job={selectedJob} />
                </div>

                {/* Apply button */}
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button
                    className="job-modal-apply"
                    onClick={() => {
                      captureEvent("career_application_started", {
                        job_id: selectedJob.id,
                        employment_period: selectedJob.employment_period,
                        source: "job_details_modal",
                      });
                      setSelectedJob(null);
                      navigate(`/apply/${selectedJob.id}`);
                    }}
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* EXAM RESULTS & INTERVIEW NOTICES */}
      <ExamResultsSection />

      {/* HOW TO APPLY */}
      <div className="how-section">
        <h2>How to Apply</h2>
        <p>Our recruitment process is designed to be transparent and efficient.</p>
        <div className="steps-row">
          {steps.map((s) => (
            <div className="step-item" key={s.num}>
              <div className="step-num" style={{ background: s.bg, color: s.color }}>{s.num}</div>
              <div className="step-title">{s.title}</div>
              <div className="step-desc">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
