import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { publicUrl } from "../../utils/publicUrl";
import {
  Home, Briefcase, PlusCircle, Globe, Smartphone, CreditCard,
  ArrowRight, CheckCircle2, TrendingUp,
  Users, Shield, Clock, Percent, Phone, Download, MonitorSmartphone,
  Play, Heart, Car, GraduationCap, Landmark, PiggyBank, Wallet,
} from "lucide-react";
import lnrsCircle from "../../Images/LNRS Provider-Circle.jpg";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

// ── Brand tokens ──────────────────────────────────────────────
const G  = "#1a5c2a";
const O  = "#e8622a";
const LG = "#f0f7f2";

// ── Quick-action cards ────────────────────────────────────────
const QUICK = [
  { icon: <MonitorSmartphone size={32} strokeWidth={1.5} color={G} />, title: "Install Mobile App",  sub: "Bank and manage your account on the go.", path: "/digital" },
  { icon: <Download           size={32} strokeWidth={1.5} color={G} />, title: "Download Forms",      sub: "Access important documents anytime.", path: "/forms" },
  { icon: <Phone              size={32} strokeWidth={1.5} color={G} />, title: "Contact Us",          sub: "Get help from our friendly team.", path: "/contactus" },
];

// ── Loan products ─────────────────────────────────────────────
const ICON_MAP = {
  home: Home, briefcase: Briefcase, plus: PlusCircle, globe: Globe,
  heart: Heart, car: Car, graduation: GraduationCap, land: Landmark,
  piggy: PiggyBank, wallet: Wallet, phone: Smartphone, credit: CreditCard,
  trend: TrendingUp, shield: Shield, clock: Clock, users: Users,
};
function getIcon(name, size = 24) {
  const C = ICON_MAP[(name || "").toLowerCase()] || Home;
  return <C size={size} strokeWidth={1.5} color="white" />;
}

// ── Savings options ───────────────────────────────────────────
const SAVINGS = [
  { title: "Voluntary Savings",  sub: "Save regularly at your own pace" },
  { title: "Term deposit",      sub: "Saving for a period of time and get your saving with interest" },
  { title: "Compursory Savings",     sub: "Save 5% of your salary for your better future." },
  { title: "Zigama Savings",     sub: "Save towards your goals with a structured savings plan." },
];

// ── Digital services ──────────────────────────────────────────
const DIGITAL = [
  { icon: <Globe              size={30} strokeWidth={1.5} color={G} />, label: "Internet Banking" },
  { icon: <Smartphone         size={30} strokeWidth={1.5} color={G} />, label: "Mobile-USSD" },
  { icon: <MonitorSmartphone  size={30} strokeWidth={1.5} color={G} />, label: "Mobile app" },
  { icon: <CreditCard         size={30} strokeWidth={1.5} color={G} />, label: "Debit Card" },
];

// ── Why choose ────────────────────────────────────────────────
const WHY = [
  { icon: <Percent    size={26} strokeWidth={1.5} color={G} />, title: "Lowest Interest Rates",  sub: "Competitive and fair rates tailored for our members." },
  { icon: <TrendingUp size={26} strokeWidth={1.5} color={G} />, title: "Competitive Returns",    sub: "Earn attractive returns on savings with our flexible savings accounts." },
  { icon: <Globe      size={26} strokeWidth={1.5} color={G} />, title: "Digital Banking",        sub: "Access your account anytime, anywhere with our secure platforms." },
  { icon: <Users      size={26} strokeWidth={1.5} color={G} />, title: "Community Support",      sub: "Together we build financial wellbeing for Rwanda's healthcare community." },
  { icon: <Clock      size={26} strokeWidth={1.5} color={G} />, title: "Fast Approval",          sub: "Get loan decisions within appropriate period." },
  { icon: <Shield     size={26} strokeWidth={1.5} color={G} />, title: "Secure & Regulated",     sub: "Licensed and regulated by BNR to ensure your funds are safe." },
];

// ── Video guides ──────────────────────────────────────────────

function getYouTubeId(url) {
  if (!url) return null;
  const m = url.match(/(?:v=|youtu\.be\/|\/embed\/|\/shorts\/)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
}

function getYouTubeThumb(url) {
  const id = getYouTubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/mqdefault.jpg` : null;
}

// ─────────────────────────────────────────────────────────────

export default function HomePage(){
  const navigate = useNavigate();
  const [videos, setVideos] = useState([]);
  const [featuredLoans, setFeaturedLoans] = useState([]);
  const [reports, setReports] = useState([]);
  const [hovered, setHovered] = useState(null);
  const [slideIdx, setSlideIdx] = useState(0);

  const SLIDES = [
    { title: "Financial Freedom", text: "At Muganga SACCO, we believe in empowering our members with accessible financial solutions. Our tailored loan products help you achieve your goals while maintaining financial stability." },
    { title: "Grow Your Savings", text: "Build a secure financial future with our competitive savings accounts. Enjoy flexible deposit options, attractive interest rates, and the peace of mind that comes with knowing your money is working for you." },
    { title: "Digital Banking", text: "Access your accounts anytime, anywhere through our secure digital platforms. From mobile banking to online transfers, manage your finances with just a few taps on your device." },
    { title: "Community First", text: "Join a community of over 10,000 members who trust Muganga SACCO. Together, we build financial wellbeing and support the growth of Rwanda's healthcare sector." },
    { title: "Fast & Transparent", text: "Experience quick loan approvals with transparent terms and no hidden fees. Our streamlined process ensures you get the funds you need when you need them most." },
  ];

  useEffect(() => {
    const t = setInterval(() => setSlideIdx(i => (i + 1) % SLIDES.length), 2000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    fetch(`${API_BASE}/guides?limit=10`)
      .then(r => r.json())
      .then(res => { if (res.success) setVideos(res.data || []); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetch(`${API_BASE}/products?type=loan&is_featured=true&is_active=true&limit=5`)
      .then(r => r.json())
      .then(res => { if (res.success) setFeaturedLoans(res.data || []); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetch(`${API_BASE}/news?status=published&section=publications&subsection=annual_report&limit=50`)
      .then(r => r.json())
      .then(res => {
        if (res.success) {
          const all = res.data?.items || res.data || [];
          // filter client-side in case the API ignores query params
          const annualOnly = all.filter(
            r => r.section === "publications" && r.subsection === "annual_report"
          );
          setReports(annualOnly);
        }
      })
      .catch(() => {});
  }, []);



  return (
    <div className="hp">

      {/* ── HERO ── */}
      <section className="hp-hero">
        {/* Left */}
        <div className="hp-hero-copy">
          <h1>
            Empowering Healthcare Professionals to{" "}
            <span style={{ color: G }}>Dream </span>
            and <span style={{ color: O }}>Achieve</span>
          </h1>
          <p>
            Access affordable loans, competitive savings, and digital financial solutions designed specifically for Rwanda's healthcare community.
          </p>
          <div className="hp-hero-btns">
            <button onClick={() => navigate("/products")} className="hp-btn">
              Explore Products <ArrowRight size={16}/>
            </button>
            <button onClick={() => navigate("/membership")} className="hp-btn hp-btn--ghost">
              Open an Account <ArrowRight size={16}/>
            </button>
          </div>
        </div>

        {/* Right — hero video */}
        <div className="hp-hero-media">
          <video src={publicUrl("InternetBanking_vid.mp4")} autoPlay muted loop playsInline />
          <div className="hp-hero-overlay">
            <div className="hp-hero-slides">
              {SLIDES.map((s, i) => (
                <div key={i} className="hp-hero-slide" style={{ opacity: i === slideIdx ? 1 : 0 }}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
            <div className="hp-hero-dots">
              {SLIDES.map((_, i) => (
                <i key={i} className={i === slideIdx ? "on" : ""} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── QUICK ACTIONS ── */}
      <section className="hp-quick">
        <div className="hp-quick-grid">
          {QUICK.map(({icon,title,sub,path})=>(
            <div key={title} onClick={() => navigate(path)}
              onMouseEnter={() => setHovered(title)} onMouseLeave={() => setHovered(null)}
              className="hp-quick-card" style={{ boxShadow: hovered===title ? "0 4px 20px rgba(0,0,0,.12)" : "0 2px 10px rgba(0,0,0,.06)", transform: hovered===title ? "translateY(-2px)" : "none" }}>
              <div className="hp-qa-icon">{icon}</div>
              <div style={{ flex: 1 }}>
                <div className="hp-qa-title">{title}</div>
                <div className="hp-qa-sub">{sub}</div>
              </div>
              <button className="hp-qa-arrow">
                <ArrowRight size={16} color="white"/>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ── LOANS + SMART SAVINGS + SAVINGS OPTIONS ── */}
      <section className="hp-mixed">

        {/* Featured Loan Products */}
        <div className="hp-loans">
          <div className="hp-eyebrow">FEATURED LOAN PRODUCTS</div>
          <div className="hp-loan-list">
            {featuredLoans.length > 0 ? featuredLoans.map(p => (
              <div key={p.id} className="hp-loan-item">
                <div className="hp-loan-ico">{getIcon(p.icon)}</div>
                <div className="hp-loan-name">{p.title}</div>
                <button onClick={() => navigate("/products")} className="hp-loan-more">More Details</button>
              </div>
            )) : [
              { label: "Housing Loan", sub: "Up to 15 years", rate: "10%", icon: "home" },
              { label: "Business Loan", sub: "Up to 15 years", rate: "14%", icon: "briefcase" },
              { label: "Emergency Loan", sub: "Quick approval", rate: "16%", icon: "plus" },
            ].map(f => (
              <div key={f.label} className="hp-loan-item">
                <div className="hp-loan-ico">{getIcon(f.icon)}</div>
                <div className="hp-loan-name">{f.label}</div>
                <button onClick={() => navigate("/products")} className="hp-loan-more">More Details</button>
              </div>
            ))}
          </div>
          <div className="hp-loan-foot">
            {["Flexible repayment","No hidden charges"].map(t=>(
              <div key={t} className="hp-loan-tag">
                <CheckCircle2 size={13}/> {t}
              </div>
            ))}
            <button onClick={() => navigate("/products")} className="hp-btn">More Details</button>
          </div>
        </div>

        {/* Build Your Future */}
        <div className="hp-savings">
          <h2>Build Your Future with<br/>Smart Savings</h2>
          <p>
            Start saving today and earn competitive interest rates on your deposits. Our accounts give you the flexibility to save at your own pace while building financial stability.
          </p>
          <ul className="hp-check-list">
            {["Competitive interest rates on savings","No minimum balance requirements","Flexible withdrawal options"].map(t=>(
              <li key={t}>
                <CheckCircle2 size={18} color={G}/> {t}
              </li>
            ))}
          </ul>
          <button onClick={() => navigate("/membership")} className="hp-btn">
            Open Savings Account <ArrowRight size={16}/>
          </button>
        </div>

        {/* Savings Options */}
        <div className="hp-save-opts">
          <h3>Savings Options for<br/>your Future</h3>
          <div className="hp-save-opts-list">
            {SAVINGS.map(({title,sub})=>(
              <div key={title} className="hp-save-opt">
                <b>{title}</b>
                <span>{sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DIGITAL SERVICES ── */}
      <section className="hp-digital">
        <div className="hp-digital-inner">
          <div>
            <h2>Access Services Digitally</h2>
            <p>Manage your account securely from anywhere. Fast, simple and always within reach.</p>
            <a href="#" onClick={e => { e.preventDefault(); navigate("/digital"); }}>
              Explore digital services <ArrowRight size={15}/>
            </a>
          </div>
          <div className="hp-digital-icons">
            {DIGITAL.map(({icon,label})=>(
              <div key={label} className="hp-digital-item">
                <div className="hp-di-box">{icon}</div>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE ── */}
      <section className="hp-why">
        <div className="hp-why-inner">
          <div>
            <h2>Why Choose<br/>Muganga SACCO?</h2>
            <div className="hp-why-rule"/>
          </div>
          <div className="hp-why-grid">
            {WHY.map(({icon,title,sub})=>(
              <div key={title} className="hp-why-item">
                <div className="hp-wi-ico">{icon}</div>
                <b>{title}</b>
                <p>{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMUNITY + TRUST + VIDEOS + TWITTER ── */}
      <section className="hp-community">
        <div className="hp-community-grid">

          {/* Serving Rwanda */}
          <div>
            <h3>Serving Rwanda's<br/>Healthcare Community</h3>
            <ul className="hp-check-list hp-check-list-sm" style={{ marginBottom: 16 }}>
              {["Solutions designed specifically for our members","Understand your unique financial needs","Supporting your growth and wellbeing","Building a stronger healthcare community together"].map(t=>(
                <li key={t}>
                  <CheckCircle2 size={15} color={G}/> {t}
                </li>
              ))}
            </ul>
            <p className="lead">Join thousands of members who trust Muganga SACCO for their financial journey.</p>
          </div>

          {/* Provider Image */}
          <div className="hp-provider">
            <img src={lnrsCircle} alt="LNRS Provider" />
          </div>

          {/* Video Guides */}
          <div>
            <div className="hp-chead">
              <h3 style={{ margin: 0 }}>Video Guides</h3>
              <a href="#" onClick={e => { e.preventDefault(); navigate("/guides"); }} style={{ color:G, fontSize:13, fontWeight:600, textDecoration:"none", display:"flex", alignItems:"center", gap:4 }}>View all guides <ArrowRight size={14}/></a>
            </div>
            <div className="hp-list-scroll">
              {(videos.length > 4 ? videos.slice(0, 4) : videos).map(v => (
                <div key={v.id} onClick={() => v.video_url && window.open(v.video_url.startsWith("http") ? v.video_url : `https://${v.video_url}`, "_blank")} className="hp-video-row" style={{ cursor: v.video_url ? "pointer" : "default" }}>
                  <div className="hp-video-thumb">
                    {getYouTubeThumb(v.thumbnail || v.video_url) ? (
                      <img src={getYouTubeThumb(v.thumbnail || v.video_url)} alt="" />
                    ) : null}
                    <div className="hp-play-badge">
                      <Play size={18} color="white" fill="white"/>
                    </div>
                    {v.duration && <span style={{ position:"absolute", bottom:3, right:4, color:"white", fontSize:10, fontWeight:700, textShadow:"0 1px 3px rgba(0,0,0,.7)" }}>{v.duration}</span>}
                  </div>
                  <div className="hp-video-meta">
                    <b>{v.title}</b>
                    <span>Watch on YouTube</span>
                  </div>
                </div>
              ))}
              {!videos.length && <p className="hp-empty">No guides available</p>}
            </div>
          </div>

          {/* Publications — Annual Reports */}
          <div>
            <div className="hp-chead">
              <h3 style={{ margin: 0 }}>Publication</h3>
              <p className="hp-sub">Annual Reports</p>
            </div>
            <div className="hp-list-scroll">
              {(() => {
                if (!reports.length) return <p className="hp-empty" style={{ padding:"10px 0", fontSize:12 }}>No reports available</p>;
                const grouped = {};
                reports.forEach(r => {
                  const yr = r.published_at ? new Date(r.published_at).getFullYear() : "Other";
                  if (!grouped[yr]) grouped[yr] = [];
                  grouped[yr].push(r);
                });
                const years = Object.keys(grouped).sort((a,b) => Number(b) - Number(a));
                return years.map(year => (
                  <div key={year}>
                    {grouped[year].map(r => {
                      const isFinancial = r.subsection === "financial_report";
                      return (
                        <div key={r.id} onClick={() => r.file_url && window.open(r.file_url, "_blank")} className="hp-report-row" style={{ cursor: r.file_url ? "pointer" : "default" }}>
                          <div className={`hp-report-ico ${isFinancial ? "o" : "g"}`}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                          </div>
                          <div className="hp-report-meta">
                            <b>{r.title}</b>
                            <span>{isFinancial ? "Financial Report" : "Annual Report"}</span>
                          </div>
                          <svg viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                        </div>
                      );
                    })}
                  </div>
                ));
              })()}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="hp-cta">
        <div className="hp-cta-head">
          <div className="hp-cta-ico">
            <Users size={40} color="white" strokeWidth={1.2}/>
          </div>
          <div>
            <div className="hp-cta-title">Ready to take the next step?</div>
            <div className="hp-cta-sub">Whether you need a loan, want to save, or have questions, we're here to help you achieve your financial goals.</div>
          </div>
        </div>
        <div className="hp-cta-btns">
          <button onClick={() => navigate("/membership")} className="hp-btn hp-btn--white">
            Become a Member
          </button>
          <button onClick={() => window.location.href = "https://ibank.mugangasacco.rw/"} className="hp-btn hp-btn--orange">
            Apply for a Loan
          </button>
        </div>
      </section>

    </div>
  );
}
