/* Signal Glass — asymmetric neo-futurist job verification landing page. Keep evidence-led hierarchy, semantic warning colors, and layered glass depth in this file. */
import SignalBackground from "../SignalBackground";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  ClipboardCheck,
  CloudUpload,
  FileSearch,
  Fingerprint,
  Github,
  Globe2,
  Linkedin,
  LockKeyhole,
  Mail,
  Menu,
  MessageSquareText,
  Network,
  Play,
  Radar,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
  Twitter,
  UploadCloud,
  X,
  Zap,
} from "lucide-react";
import { toast } from "sonner";

const logoUrl = "/manus-storage/signal-guard-logo_a3aca9dc.png";
const heroFieldUrl = "/manus-storage/signal-guard-human-handoff_0b2ca08f.png";
const heroMotionUrl = "/manus-storage/signal-guard-walk-resume_1cc91bd3.mp4";
const streamUrl = "/manus-storage/signal-guard-3d-documents-v2_3cff5554.png";
const orbitUrl = "/manus-storage/signal-guard-3d-shield-v2_296385ad.png";

const listings = [
  {
    title: "Senior Product Designer",
    company: "Northstar Labs",
    meta: "Remote · $145k–$175k · Posted 2h ago",
    score: "98%",
    tag: "Verified",
    icon: CheckCircle2,
  },
  {
    title: "Growth Marketing Lead",
    company: "Fathom Systems",
    meta: "Austin, TX · $118k–$142k · Posted 5h ago",
    score: "94%",
    tag: "Verified",
    icon: CheckCircle2,
  },
  {
    title: "Operations Associate",
    company: "Mercury House",
    meta: "New York, NY · $76k–$91k · Posted 1d ago",
    score: "91%",
    tag: "Verified",
    icon: CheckCircle2,
  },
];

const signals = [
  { label: "Identity mismatch", value: "Detected", tone: "danger" },
  { label: "Salary benchmark", value: "Unusual", tone: "warning" },
  { label: "Domain age", value: "14 days", tone: "danger" },
  { label: "Request pattern", value: "High risk", tone: "danger" },
];

const wheelSegments = [
  { points: "180,180 180,22 338,180", value: "41", label: "identity", tone: "danger" },
  { points: "180,180 338,180 180,338", value: "30", label: "domain", tone: "warning" },
  { points: "180,180 180,338 22,180", value: "17", label: "request", tone: "danger" },
  { points: "180,180 22,180 180,22", value: "12", label: "salary", tone: "warning" },
];

type ScanResult = {
  ml_score: number;
  flag_score: number;
  final_score: number;
  label: string;
  red_flags: string[];
  evidence?: { flag: string; match: string }[];
  top_risky_words?: { word: string; weight: number }[];
  top_safe_words?: { word: string; weight: number }[];
};

const API_URL = (import.meta.env.VITE_API_URL ?? "http://127.0.0.1:5000") + "/predict";

function polar(angle: number, r: number) {
  const rad = (angle * Math.PI) / 180;
  return { x: 150 + r * Math.cos(rad), y: 150 - r * Math.sin(rad) };
}

function arcPath(from: number, to: number, r: number) {
  const p1 = polar(180 - from * 1.8, r);
  const p2 = polar(180 - to * 1.8, r);
  return `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${r} ${r} 0 0 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
}

function RiskGauge({ result }: { result: ScanResult }) {
  const score = Math.min(100, Math.max(0, result.final_score));
  const target = -90 + score * 1.8;
  const [angle, setAngle] = useState(-90);

  useEffect(() => {
    const timer = window.setTimeout(() => setAngle(target), 80);
    return () => window.clearTimeout(timer);
  }, [target]);

  const zones = [
    { from: 0, to: 32.5, color: "#5fb878" },
    { from: 34, to: 65.5, color: "#f5b942" },
    { from: 67, to: 100, color: "#e5534b" },
  ];
  const activeColor = score < 33.3 ? "#3f9b5c" : score < 66.6 ? "#d99a1f" : "#d6423a";

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, width: "100%" }}>
      <svg viewBox="0 0 300 175" style={{ width: "100%", maxWidth: 420 }} role="img" aria-label={`Risk gauge showing ${Math.round(score)} out of 100`}>
        <path d={arcPath(0, 100, 110)} fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth={36} />
        {zones.map((zone) => (
          <path key={zone.color} d={arcPath(zone.from, zone.to, 110)} fill="none" stroke={zone.color} strokeWidth={30} />
        ))}
        <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: "150px 150px", transition: "transform 1.1s cubic-bezier(0.2, 0.8, 0.2, 1)" }}>
          <polygon points="145,150 155,150 150,50" fill="#1f1b24" />
        </g>
        <circle cx="150" cy="150" r="12" fill="#1f1b24" />
        <circle cx="150" cy="150" r="5" fill="#ffffff" />
        <text x="40" y="170" textAnchor="middle" fontSize="12" fill="#8a8590">0</text>
        <text x="260" y="170" textAnchor="middle" fontSize="12" fill="#8a8590">100</text>
      </svg>
      <div style={{ fontSize: 44, fontWeight: 700, lineHeight: 1, color: activeColor }}>
        {Math.round(score)}<span style={{ fontSize: 18, fontWeight: 500, opacity: 0.6 }}>/100</span>
      </div>
      <div style={{ fontWeight: 600, color: activeColor }}>{result.label}</div>
      <div style={{ fontSize: 13, opacity: 0.65 }}>
        ML model {Math.round(result.ml_score)}% · Red flags {Math.round(result.flag_score)}%
      </div>
    </div>
  );
}

function ScoreBars({ result }: { result: ScanResult }) {
  const rows = [
    { label: "ML model score", value: result.ml_score },
    { label: "Red-flag score", value: result.flag_score },
    { label: "Final risk score", value: result.final_score },
  ];
  return (
    <div className="breakdown-bars">
      {rows.map((row) => (
        <div className="break-row" key={row.label}>
          <span>{row.label}</span>
          <div><i style={{ width: `${Math.min(100, Math.max(0, row.value))}%` }} /></div>
          <strong>{Math.round(row.value)}%</strong>
        </div>
      ))}
    </div>
  );
}

function SignalWheel({ riskScore }: { riskScore: number }) {
  return (
    <div className="signal-wheel-wrap">
      <svg className="signal-wheel" viewBox="0 0 360 360" role="img" aria-label={`Segmented risk signal diagram with a ${riskScore} out of 100 risk score`}>
        <circle cx="180" cy="180" r="158" className="wheel-base" />
        {wheelSegments.map((segment) => <polygon key={segment.label} points={segment.points} className={`wheel-segment ${segment.tone}`} />)}
        <circle cx="180" cy="180" r="158" className="wheel-outline" />
        <text x="180" y="155" className="wheel-center-kicker" textAnchor="middle">RISK SCORE</text>
        <text x="180" y="194" className="wheel-center-score" textAnchor="middle">{riskScore}</text>
        <text x="180" y="216" className="wheel-center-note" textAnchor="middle">needs review</text>
        <text x="252" y="112" className="wheel-number" textAnchor="middle">41</text>
        <text x="252" y="112" className="wheel-label" textAnchor="middle">identity</text>
        <text x="252" y="257" className="wheel-number" textAnchor="middle">30</text>
        <text x="252" y="275" className="wheel-label" textAnchor="middle">domain</text>
        <text x="108" y="257" className="wheel-number" textAnchor="middle">17</text>
        <text x="108" y="275" className="wheel-label" textAnchor="middle">request</text>
        <text x="108" y="112" className="wheel-number" textAnchor="middle">12</text>
        <text x="108" y="130" className="wheel-label" textAnchor="middle">salary</text>
      </svg>
      <div className="wheel-caption"><span className="wheel-caption-mark" /> Four signal families mapped from this posting</div>
    </div>
  );
}

function WhyScore({ result }: { result: ScanResult }) {
  const risky = result.top_risky_words ?? [];
  const safe = result.top_safe_words ?? [];
  const evidence = result.evidence ?? [];
  if (!risky.length && !safe.length && !evidence.length) return null;
  const max = Math.max(0.0001, ...risky.map((w) => w.weight), ...safe.map((w) => w.weight));
  const chip = (w: { word: string; weight: number }, tone: "bad" | "good") => (
    <span className={`why-chip ${tone}`} key={`${tone}-${w.word}`} title={`influence ${w.weight}`}>
      {w.word}
      <i style={{ width: `${Math.max(12, (w.weight / max) * 100)}%` }} />
    </span>
  );
  return (
    <div className="why-block">
      <div className="evidence-heading"><span className="micro-label">WHY THIS SCORE?</span><span>explainable AI</span></div>
      {evidence.length > 0 && (
        <div className="why-group">
          <small>Exact wording that triggered a flag</small>
          {evidence.map((e) => (
            <div className="why-quote" key={e.flag}><strong>{e.flag}</strong><span>“{e.match}”</span></div>
          ))}
        </div>
      )}
      {risky.length > 0 && (
        <div className="why-group"><small>Words that pushed the ML score toward fake</small><div className="why-chips">{risky.map((w) => chip(w, "bad"))}</div></div>
      )}
      {safe.length > 0 && (
        <div className="why-group"><small>Words that pushed it toward genuine</small><div className="why-chips">{safe.map((w) => chip(w, "good"))}</div></div>
      )}
    </div>
  );
}

export default function Home() {
  const [fileName, setFileName] = useState("");
  const [pastedText, setPastedText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisRun, setAnalysisRun] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const pasteInputRef = useRef<HTMLTextAreaElement>(null);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileMenuOpen(false);
  };

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setSelectedFile(file);
    setPastedText("");
    toast.success("Posting queued for analysis", {
      description: "Run the scan when you’re ready to inspect the risk signals.",
    });
  };

  const runAnalysis = async () => {
    if (!selectedFile && !pastedText.trim()) {
      toast.error("Add a job posting first", {
        description: "Choose a file or paste the posting text to continue.",
      });
      fileInputRef.current?.click();
      pasteInputRef.current?.focus();
      return;
    }
    setIsAnalyzing(true);
    setAnalysisRun(false);
    try {
      let response: Response;
      if (selectedFile) {
        const formData = new FormData();
        formData.append("file", selectedFile);
        response = await fetch(API_URL, { method: "POST", body: formData });
      } else {
        response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: pastedText }),
        });
      }
      const data = await response.json();
      if (!response.ok || data.error) {
        throw new Error(data.error || "The model server returned an error.");
      }
      setResult({
        ml_score: Number(data.ml_score),
        flag_score: Number(data.flag_score),
        final_score: Number(data.final_score),
        label: String(data.label),
        red_flags: Array.isArray(data.red_flags) ? data.red_flags : [],
        evidence: Array.isArray(data.evidence) ? data.evidence : [],
        top_risky_words: Array.isArray(data.top_risky_words) ? data.top_risky_words : [],
        top_safe_words: Array.isArray(data.top_safe_words) ? data.top_safe_words : [],
      });
      setAnalysisRun(true);
      toast.success("Analysis complete", {
        description: `Result: ${data.label}`,
      });
    } catch (error) {
      toast.error("Could not analyse the posting", {
        description: error instanceof Error ? error.message : "Is the Flask server running on port 5000?",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const postingLabel = fileName || (pastedText.trim() ? "Pasted job posting" : "Marketing Director");

  const handleFeedback = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast.success("Feedback noted", {
      description: email ? `We’ll follow up at ${email}.` : "Thanks for helping us sharpen the signal.",
    });
    setEmail("");
  };

  return (
    <div className="site-shell" style={{ isolation: "isolate" }}>
  <SignalBackground fixed intensity={0.7} />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="site-nav">
        <div className="nav-inner container">
          <button className="brand-lockup" onClick={() => scrollTo("top")} aria-label="Fake Job Detector home">
            <span className="brand-mark">🔍</span>
            <span className="brand-name">Fake Job<span> Detector</span></span>
          </button>
          <nav className={`desktop-nav ${mobileMenuOpen ? "is-open" : ""}`} aria-label="Primary navigation">
            <button onClick={() => scrollTo("how-it-works")}>How it works</button>
            <button onClick={() => scrollTo("verified-jobs")}>Verified jobs</button>
            <button onClick={() => scrollTo("about")}>About the system</button>
          </nav>
          <div className="nav-actions">
            <button className="button button-small button-primary" onClick={() => scrollTo("upload")}>Scan a job <ArrowRight size={15} /></button>
            <button className="mobile-menu-button" onClick={() => setMobileMenuOpen((value) => !value)} aria-label="Toggle menu" aria-expanded={mobileMenuOpen}>
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <div style={{ position: "relative", overflow: "hidden" }}>
          <SignalBackground />
          <section className="hero-section container" style={{ position: "relative", zIndex: 1 }}>
            <div className="hero-copy">
              <div className="eyebrow"><span className="pulse-dot" /> AI-powered job verification <span className="eyebrow-line" /></div>
              <h1>Before you send a <em>resume,</em> check the signal.</h1>
              <p className="hero-lede">A real opportunity leaves a real trail. Fake Job Detector helps you spot the difference before you hand over your time, your details, or your trust.</p>
              <div className="hero-actions">
                <button className="button button-primary button-large" onClick={() => scrollTo("upload")}><ScanSearch size={18} /> Analyze a posting <ArrowRight size={16} /></button>
                <button className="text-action" onClick={() => scrollTo("how-it-works")}><span className="play-icon"><Play size={11} fill="currentColor" /></span> See how it works</button>
              </div>
              <div className="hero-trust"><span className="trust-avatars"><span>JD</span><span>RM</span><span>AK</span></span><span><strong>12,480+</strong> postings screened this month</span></div>
            </div>

            <div className="hero-visual" aria-label="AI job verification dashboard preview">
              <video className="hero-field" src={heroMotionUrl} autoPlay muted loop playsInline />
              <div className="visual-grid" />
              <div className="floating-card floating-card-left glass-panel">
                <span className="mini-label"><TriangleAlert size={12} /> SIGNAL FLAGGED</span>
                <strong>Recruiter identity</strong>
                <span className="card-subline">Inconsistent with domain</span>
                <span className="mini-bar danger-bar"><i /></span>
              </div>
              <div className="floating-card floating-card-right glass-panel">
                <span className="mini-label green-label"><Check size={12} /> VERIFIED</span>
                <strong>Company footprint</strong>
                <span className="card-subline">Matched across 6 sources</span>
                <span className="mini-bar green-bar"><i /></span>
              </div>

              <div className="analysis-console glass-panel">
                <div className="console-topline"><span className="console-title"><Radar size={14} /> ANALYSIS CONSOLE</span><span className="live-pill"><i /> LIVE MONITOR</span></div>
                <div className="console-body">
                  <div className="console-heading"><div><span className="micro-label">CURRENT SCAN / 02491</span><h2>Marketing Director</h2><p>Vanta Horizon · Remote</p></div><span className="console-status"><CheckCircle2 size={14} /> Monitored</span></div>
                  <div className="risk-layout">
                    <div className="risk-dial" style={{ background: "conic-gradient(#ff6b76 0deg 226deg, rgba(255,255,255,.08) 226deg 360deg)" }}><div><strong>63</strong><span>risk score</span></div></div>
                    <div className="signal-list">
                      {signals.map((signal) => <div className="signal-row" key={signal.label}><span className={`signal-icon ${signal.tone}`} /> <span>{signal.label}</span><strong className={signal.tone}>{signal.value}</strong></div>)}
                    </div>
                  </div>
                  <div className="console-footer"><span><Fingerprint size={14} /> 84% confidence</span><span>Updated just now <ChevronRight size={14} /></span></div>
                </div>
              </div>
              <div className="scan-line" />
            </div>
          </section>
        </div>

        <div className="signal-rail container" aria-hidden="true"><span /><i /><span /><i /><span /><i /><span /></div>

        <section className="metrics-band" aria-label="System metrics">
          <div className="container metrics-grid">
            <div className="metric-intro"><span className="micro-label">THE SIGNAL REPORT / AUG 2026</span><p>Built to turn uncertainty into an informed next step.</p></div>
            <div className="metric"><strong>97.4<span>%</span></strong><small>model precision</small></div>
            <div className="metric"><strong>18.2<span>k</span></strong><small>risk patterns mapped</small></div>
            <div className="metric"><strong>0.8<span>s</span></strong><small>average scan time</small></div>
          </div>
        </section>

        <section id="how-it-works" className="how-section section-pad container">
          <div className="section-heading split-heading"><div><div className="eyebrow"><span className="eyebrow-number">01</span> The verification loop</div><h2>A second set of eyes, <em>in seconds.</em></h2></div><p>Our model turns messy, high-stakes job research into a traceable sequence of checks—so the answer is never just a green or red label.</p></div>
          <div className="process-layout">
            <div className="process-steps">
              <div className="process-step active"><span className="step-number">01</span><div><h3>Upload the signal</h3><p>Drop in a posting, PDF, or link. We preserve the original context.</p></div><UploadCloud size={19} /></div>
              <div className="process-step"><span className="step-number">02</span><div><h3>Cross-check the source</h3><p>We compare identity, domain, compensation, and request patterns.</p></div><Network size={19} /></div>
              <div className="process-step"><span className="step-number">03</span><div><h3>Read the evidence</h3><p>Get a confidence score with the specific signals behind it.</p></div><ClipboardCheck size={19} /></div>
            </div>
            <div className="process-art glass-panel">
              <div className="feed">
                {[
                  { t: "Data Entry – Work From Home", c: "quickhire-jobs.xyz", s: "₹45,000 / week", r: "High Risk" },
                  { t: "Software Engineer – Fresher", c: "Zoho Corporation", s: "₹6 LPA", r: "Low Risk" },
                  { t: "Registration Fee Required", c: "gmail.com recruiter", s: "Pay ₹2,000 to join", r: "High Risk" },
                  { t: "Data Analyst Intern", c: "Amara Raja", s: "Stipend ₹15,000", r: "Low Risk" },
                ].map((p, i) => (
                  <div className="feed-row" key={i} style={{ animationDelay: `${i * 0.25}s` }}>
                    <span className={`feed-dot ${p.r === "High Risk" ? "bad" : "good"}`} />
                    <div className="feed-text">
                      <strong>{p.t}</strong>
                      <small>{p.c} · {p.s}</small>
                    </div>
                    <span className={`feed-badge ${p.r === "High Risk" ? "bad" : "good"}`}>{p.r}</span>
                  </div>
                ))}
              </div>
              <span className="art-caption"><span className="pulse-dot" /> LIVE SIGNAL STREAM</span>
              <span className="art-counter">+ 284 <small>signals today</small></span>
            </div>
          </div>
        </section>

        <section id="upload" className="upload-section section-pad">
          <div className="container upload-layout">
            <div className="upload-copy"><div className="eyebrow"><span className="eyebrow-number">02</span> Run a scan</div><h2>Trust the signal, <em>not the salary.</em></h2><p>Start with any posting that feels too good, too vague, or too urgent. Fake Job Detector makes the invisible details visible.</p><div className="upload-proof"><span><LockKeyhole size={15} /> Your files stay private</span><span><Zap size={15} /> Results in under a second</span></div></div>
            <div className="upload-card glass-panel">
              <div className="upload-card-head"><div><span className="micro-label">NEW ANALYSIS</span><h3>Choose a file or paste the posting.</h3></div><div className="upload-badge"><ShieldCheck size={18} /></div></div>
              <button className={`drop-zone ${fileName ? "has-file" : ""}`} onClick={() => fileInputRef.current?.click()} aria-label="Choose a job posting file">
                <span className="drop-icon">{fileName ? <CheckCircle2 size={25} /> : <CloudUpload size={25} />}</span>
                <strong>{fileName || "Choose a file"}</strong>
                <span>{fileName ? "Ready to scan" : "PDF, DOCX, or TXT · up to 10MB"}</span>
              </button>
              <input ref={fileInputRef} type="file" accept=".pdf,.doc,.docx,.txt" onChange={handleFile} hidden />
              <div className="or-divider"><span>or paste text</span></div>
              <label className={`paste-box ${pastedText.trim() ? "has-text" : ""}`}>
                <span className="paste-box-label"><MessageSquareText size={14} /> Job posting text</span>
                <textarea ref={pasteInputRef} value={pastedText} onChange={(event) => { setPastedText(event.target.value); setFileName(""); setSelectedFile(null); }} placeholder="Paste the job description here…" rows={5} aria-label="Paste job posting text" />
                <span className="paste-box-hint">{pastedText.trim() ? `${pastedText.trim().length} characters ready` : "Include the company, role, salary, and contact details."}</span>
              </label>
              <button className="button button-primary scan-button" onClick={runAnalysis} disabled={isAnalyzing}>{isAnalyzing ? <><span className="spinner" /> Reading the signal…</> : <><ScanSearch size={17} /> Run AI analysis <ArrowRight size={16} /></>}</button>
              {isAnalyzing && <div className="analysis-progress"><div className="progress-meta"><span>Extracting verification signals</span><span>68%</span></div><div className="progress-track"><i /></div></div>}
            </div>
          </div>
        </section>

        <section id="results" className="results-section section-pad container">
          <div className="section-heading split-heading"><div><div className="eyebrow"><span className="eyebrow-number">03</span> Fraud detection results</div><h2>Every warning comes with <em>receipts.</em></h2></div><p>Explore a sample report below, or upload your own posting to turn this read-only preview into a live scan.</p></div>
          <div className={`result-console glass-panel ${analysisRun ? "result-ready" : ""}`}>
            {analysisRun && result ? <>
              <div className="result-top"><div><span className="micro-label">MODEL RESULT</span><h3>{postingLabel}</h3><p>Analysis complete · {result.red_flags.length} red flag{result.red_flags.length === 1 ? "" : "s"} found</p></div><div className="result-score"><span>RISK SCORE</span><strong>{Math.round(result.final_score)}<small>/100</small></strong><em><CircleAlert size={13} /> {result.label}</em></div></div>
              <div className="analysis-visual-layout"><RiskGauge result={result} /><div className="evidence-column"><div className="evidence-heading"><span className="micro-label">RED FLAGS</span><span>{result.red_flags.length} found</span></div>{result.red_flags.length === 0 ? <div className="evidence-line"><span className="evidence-marker warning"><CheckCircle2 size={14} /></span><div><strong>No red flags found</strong></div></div> : result.red_flags.map((flag) => <div className="evidence-line" key={flag}><span className="evidence-marker danger"><TriangleAlert size={14} /></span><div><strong>{flag}</strong></div></div>)}<WhyScore result={result} /><div className="model-note"><Sparkles size={16} /><div><strong>Model note</strong><p>Final score combines the ML probability (70%) with red-flag signals (30%). Label: {result.label}.</p></div></div></div></div>
            </> : <div className="analysis-empty-state"><span className="empty-signal-mark"><ScanSearch size={23} /></span><span className="micro-label">WAITING FOR A POSTING</span><h3>Your signal map will appear here.</h3><p>Choose a file or paste the job description above, then run the analysis to reveal the segmented risk breakdown.</p><button className="button button-ghost" onClick={() => scrollTo("upload")}>Add a job posting <ArrowRight size={15} /></button></div>}
          </div>
        </section>

        <section id="verified-jobs" className="verified-section section-pad">
          <div className="container"><div className="verified-heading"><div><div className="eyebrow"><span className="eyebrow-number">04</span> Verified job listings</div><h2>Good jobs leave a <em>trail.</em></h2></div><button className="text-action" onClick={() => toast.info("Directory preview", { description: "The full verified jobs directory is coming to the next workspace release." })}>Explore the directory <ArrowRight size={15} /></button></div>
            <div className="listing-header"><span>Role / company</span><span>Signal score</span><span>Status</span><span /></div>
            <div className="listing-list">{listings.map((listing) => { const Icon = listing.icon; return <button className="listing-row" key={listing.title} onClick={() => toast.info(`${listing.title} report`, { description: "This verified example is ready for a deeper source trace." })}><span className="listing-role"><span className="company-avatar">{listing.company.slice(0, 1)}</span><span><strong>{listing.title}</strong><small>{listing.company} · {listing.meta.split(" · ").slice(1).join(" · ")}</small></span></span><span className="listing-score"><strong>{listing.score}</strong><span className="tiny-track"><i style={{ width: listing.score }} /></span></span><span className="verified-chip"><Icon size={14} /> {listing.tag}</span><ChevronRight size={17} className="listing-arrow" /></button> })}</div>
          </div>
        </section>

        <section id="analytics" className="analytics-section section-pad container">
          <div className="section-heading split-heading"><div><div className="eyebrow"><span className="eyebrow-number">05</span> Statistics & analytics</div><h2>See the patterns <em>before they scale.</em></h2></div><p>A clear signal is a shared language. Track where risk appears, how it changes, and which checks deserve a closer look.</p></div>
          <div className="analytics-layout"><div className="trend-card glass-panel"><div className="card-header"><div><span className="micro-label">RISK PATTERNS / 30 DAYS</span><h3>Threat signals detected</h3></div><span className="trend-value">+18.6% <small>vs prior period</small></span></div><div className="chart-wrap"><div className="chart-y"><span>1k</span><span>750</span><span>500</span><span>250</span><span>0</span></div><svg viewBox="0 0 720 220" role="img" aria-label="Rising line chart of threat signals detected"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#6de7f2" stopOpacity=".28" /><stop offset="100%" stopColor="#6de7f2" stopOpacity="0" /></linearGradient></defs><path className="chart-area" d="M0 188 C42 176 58 170 92 176 S148 148 180 155 S240 120 268 136 S325 108 356 116 S410 83 442 101 S500 76 532 86 S588 51 622 68 S681 30 720 39 L720 220 L0 220 Z" fill="url(#chartFill)" /><path className="chart-line" d="M0 188 C42 176 58 170 92 176 S148 148 180 155 S240 120 268 136 S325 108 356 116 S410 83 442 101 S500 76 532 86 S588 51 622 68 S681 30 720 39" fill="none" stroke="#6de7f2" strokeWidth="3" /><circle cx="622" cy="68" r="5" fill="#08131f" stroke="#6de7f2" strokeWidth="3" /><circle cx="720" cy="39" r="5" fill="#08131f" stroke="#6de7f2" strokeWidth="3" /></svg><div className="chart-x"><span>Jul 26</span><span>Aug 02</span><span>Aug 09</span><span>Aug 16</span><span>Aug 23</span></div></div></div><div className="breakdown-card glass-panel"><div className="card-header"><div><span className="micro-label">SIGNAL BREAKDOWN</span><h3>What gets flagged</h3></div><BarChart3 size={19} /></div><div className="breakdown-bars"><div className="break-row"><span>Identity spoofing</span><div><i style={{ width: "84%" }} /></div><strong>84%</strong></div><div className="break-row"><span>Payment request</span><div><i style={{ width: "67%" }} /></div><strong>67%</strong></div><div className="break-row"><span>Compensation bait</span><div><i style={{ width: "52%" }} /></div><strong>52%</strong></div><div className="break-row"><span>Urgency patterns</span><div><i style={{ width: "41%" }} /></div><strong>41%</strong></div></div><div className="breakdown-foot"><span className="green-dot" /> Illustrative sample · recalibrated weekly <ArrowUpRightIcon /></div></div></div>
        </section>

        <section id="about" className="about-section section-pad">
          <div className="container about-layout"><div className="about-art"><div className="shield-orb"><span className="ring ring-1" /><span className="ring ring-2" /><span className="ring ring-3" /><div className="shield-core"><ShieldCheck size={84} strokeWidth={1.5} /></div></div><span className="orbit-tag tag-one">identity <strong>matched</strong></span><span className="orbit-tag tag-two">intent <strong>scored</strong></span><span className="orbit-tag tag-three">source <strong>mapped</strong></span></div><div className="about-copy"><div className="eyebrow"><span className="eyebrow-number">06</span> About the project</div><h2>Make the <em>invisible</em> obvious.</h2><p>Fake Job Detector is a research-led detection system for the moment between “this looks interesting” and “this feels wrong.” It translates public signals into a calm, legible decision layer for people navigating modern work.</p><p className="secondary-copy">No fear tactics. No black-box verdicts. Just a sharper way to pause, inspect, and choose what deserves your energy.</p><div className="about-list"><span><Check size={15} /> Explainable evidence</span><span><Check size={15} /> Human-readable risk language</span><span><Check size={15} /> Built for the first five minutes</span></div><button className="text-action" onClick={() => toast.info("Research notes", { description: "The methodology overview will be published with the next release." })}>Read the methodology <ArrowRight size={15} /></button></div></div>
        </section>

        <section id="contact" className="contact-section section-pad container"><div className="contact-card"><div className="contact-copy"><div className="eyebrow"><span className="eyebrow-number">07</span> Contact / feedback</div><h2>Help us sharpen <em>the signal.</em></h2><p>Tell us where job-search trust breaks down for you. The best detection system is built with the people using it.</p><div className="contact-channel"><span><Mail size={16} /></span><div><small>Prefer email?</small><strong>hello@divyavishalini0906@gmail.com</strong></div></div></div><form className="feedback-form" onSubmit={handleFeedback}><label>Your email <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" required /></label><label>What should we look at next? <textarea placeholder="A scam pattern, a workflow, or a question…" rows={4} /></label><button className="button button-primary" type="submit">Send feedback <ArrowRight size={16} /></button><small>By sending feedback, you agree to hear back from the Fake Job Detector team.</small></form></div></section>
      </main>

      <footer className="site-footer"><div className="container footer-top"><div className="brand-column"><button className="brand-lockup" onClick={() => scrollTo("top")}><span className="brand-mark">🔍</span><span className="brand-name">Fake Job<span> Detector</span></span></button><p>Clarity for the job search.</p></div><div className="footer-nav"><span className="micro-label">EXPLORE</span><button onClick={() => scrollTo("how-it-works")}>How it works</button><button onClick={() => scrollTo("verified-jobs")}>Verified listings</button><button onClick={() => scrollTo("about")}>About the project</button></div><div className="footer-nav"><span className="micro-label">CONNECT</span><button onClick={() => toast.info("Research notes", { description: "Methodology updates are coming soon." })}>Research notes</button><button onClick={() => scrollTo("contact")}>Feedback</button><button onClick={() => toast.info("Privacy", { description: "Privacy details will be published with the product launch." })}>Privacy</button></div><div className="footer-social"><span className="micro-label">FOLLOW THE SIGNAL</span><div><button aria-label="Twitter" onClick={() => toast.info("Social channel", { description: "Social profiles are not connected in this demo." })}><Twitter size={16} /></button><button aria-label="LinkedIn" onClick={() => toast.info("Social channel", { description: "Social profiles are not connected in this demo." })}><Linkedin size={16} /></button><button aria-label="GitHub" onClick={() => toast.info("Social channel", { description: "Social profiles are not connected in this demo." })}><Github size={16} /></button><button aria-label="Website" onClick={() => toast.info("Fake Job Detector", { description: "You’re already looking at the signal." })}><Globe2 size={16} /></button></div></div></div><div className="container footer-bottom"><span>© 2026 Fake Job Detector Labs</span><span><span className="green-dot" /> System nominal</span><span>Built for better pauses.</span></div></footer>
    </div>
  );
}

function ArrowUpRightIcon() {
  return <ArrowRight size={14} />;
}