import { useState, useEffect, useRef } from "react";

// ─── Theme & Design Tokens ───────────────────────────────────────────────────
const T = {
  bg: "#07090C",
  surface: "#0E1117",
  surface2: "#151B24",
  border: "#1E2733",
  accent: "#00E5A0",
  accentDim: "rgba(0,229,160,0.12)",
  blue: "#2563EB",
  blueDim: "rgba(37,99,235,0.12)",
  warn: "#F97316",
  warnDim: "rgba(249,115,22,0.12)",
  danger: "#EF4444",
  dangerDim: "rgba(239,68,68,0.12)",
  text: "#E8EAED",
  muted: "#6B7280",
  subtle: "#374151",
};

const css = (strings, ...vals) => strings.reduce((a, s, i) => a + s + (vals[i] ?? ""), "");

// ─── Global Styles ────────────────────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Outfit:wght@300;400;500;600;700;800&display=swap');
    *{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
    html,body,#root{height:100%;background:${T.bg};color:${T.text};font-family:'Outfit',sans-serif;overflow-x:hidden}
    ::-webkit-scrollbar{width:4px;background:${T.surface}}
    ::-webkit-scrollbar-thumb{background:${T.border};border-radius:2px}
    button{font-family:'Outfit',sans-serif;cursor:pointer;border:none;outline:none}
    input,select,textarea{font-family:'Outfit',sans-serif;outline:none}
    @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.4;transform:scale(0.7)}}
    @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
    @keyframes slideIn{from{opacity:0;transform:translateX(-12px)}to{opacity:1;transform:translateX(0)}}
    @keyframes blink{0%,100%{opacity:1}50%{opacity:0.3}}
    @keyframes scanLine{0%{top:0}100%{top:100%}}
    @keyframes glow{0%,100%{box-shadow:0 0 8px rgba(0,229,160,0.3)}50%{box-shadow:0 0 20px rgba(0,229,160,0.6)}}
    .fade-in{animation:fadeIn 0.3s ease forwards}
    .slide-in{animation:slideIn 0.25s ease forwards}
    .mono{font-family:'DM Mono',monospace}
  `}</style>
);

// ─── Reusable Components ───────────────────────────────────────────────────────
const Badge = ({ children, color = "accent", style = {} }) => {
  const colors = {
    accent: { bg: T.accentDim, text: T.accent, border: "rgba(0,229,160,0.25)" },
    blue: { bg: T.blueDim, text: "#60A5FA", border: "rgba(96,165,250,0.25)" },
    warn: { bg: T.warnDim, text: T.warn, border: "rgba(249,115,22,0.25)" },
    danger: { bg: T.dangerDim, text: T.danger, border: "rgba(239,68,68,0.25)" },
    gray: { bg: "rgba(107,114,128,0.12)", text: T.muted, border: "rgba(107,114,128,0.2)" },
  };
  const c = colors[color] || colors.accent;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: c.bg, color: c.text, border: `0.5px solid ${c.border}`, fontSize: 10, fontWeight: 600, letterSpacing: "0.06em", padding: "2px 8px", borderRadius: 20, fontFamily: "'DM Mono',monospace", ...style }}>
      {children}
    </span>
  );
};

const PulsingDot = ({ color = T.accent, size = 7 }) => (
  <span style={{ width: size, height: size, borderRadius: "50%", background: color, display: "inline-block", animation: "pulse 1.6s infinite", flexShrink: 0 }} />
);

const Card = ({ children, style = {}, onClick }) => (
  <div onClick={onClick} style={{ background: T.surface, border: `0.5px solid ${T.border}`, borderRadius: 14, padding: "1.25rem", transition: "border-color 0.2s, background 0.2s", cursor: onClick ? "pointer" : "default", ...style }}
    onMouseEnter={e => { if (onClick) { e.currentTarget.style.borderColor = T.subtle; e.currentTarget.style.background = T.surface2; }}}
    onMouseLeave={e => { if (onClick) { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.background = T.surface; }}}>
    {children}
  </div>
);

const MetricCard = ({ label, value, sub, color = T.text }) => (
  <div style={{ background: T.surface2, borderRadius: 10, padding: "1rem", textAlign: "center" }}>
    <div style={{ fontSize: 22, fontWeight: 700, color, lineHeight: 1 }}>{value}</div>
    {sub && <div style={{ fontSize: 10, color: T.accent, fontFamily: "'DM Mono',monospace", marginTop: 2 }}>{sub}</div>}
    <div style={{ fontSize: 11, color: T.muted, marginTop: 4, letterSpacing: "0.03em" }}>{label}</div>
  </div>
);

const Btn = ({ children, onClick, variant = "primary", style = {}, size = "md" }) => {
  const sizes = { sm: { fontSize: 12, padding: "7px 14px" }, md: { fontSize: 13, padding: "10px 20px" }, lg: { fontSize: 15, padding: "13px 28px" } };
  const variants = {
    primary: { background: T.accent, color: "#001A0D", border: "none" },
    secondary: { background: "transparent", color: T.text, border: `0.5px solid ${T.border}` },
    danger: { background: T.dangerDim, color: T.danger, border: `0.5px solid rgba(239,68,68,0.3)` },
    ghost: { background: "transparent", color: T.muted, border: "none" },
  };
  const v = variants[variant] || variants.primary;
  const s = sizes[size] || sizes.md;
  return (
    <button onClick={onClick} style={{ ...v, ...s, fontWeight: 600, borderRadius: 9, transition: "all 0.15s", display: "inline-flex", alignItems: "center", gap: 6, ...style }}
      onMouseEnter={e => { e.currentTarget.style.opacity = "0.85"; e.currentTarget.style.transform = "translateY(-1px)"; }}
      onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}>
      {children}
    </button>
  );
};

// ─── Camera Feed Component ─────────────────────────────────────────────────────
const CameraFeed = ({ cam, onClick, selected }) => {
  const statusColors = { live: T.accent, alert: T.danger, offline: T.muted };
  const color = statusColors[cam.status] || T.muted;
  return (
    <div onClick={() => onClick(cam)} style={{ position: "relative", aspectRatio: "16/9", background: T.surface2, borderRadius: 10, overflow: "hidden", border: `1.5px solid ${selected ? color : T.border}`, cursor: "pointer", transition: "border-color 0.2s" }}>
      {/* Simulated video feed background */}
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${T.surface2} 0%, #0a1020 100%)` }}>
        <svg width="100%" height="100%" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice">
          {/* Grid lines */}
          {[40,80,120,160,200,240,280].map(x => <line key={x} x1={x} y1={0} x2={x} y2={180} stroke={T.border} strokeWidth={0.5} />)}
          {[36,72,108,144].map(y => <line key={y} x1={0} y1={y} x2={320} y2={y} stroke={T.border} strokeWidth={0.5} />)}
          {/* Corner brackets */}
          <path d={`M8 22 L8 8 L22 8`} stroke={color} strokeWidth={1.5} fill="none" />
          <path d={`M312 8 L298 8 M312 8 L312 22`} stroke={color} strokeWidth={1.5} fill="none" />
          <path d={`M8 158 L8 172 L22 172`} stroke={color} strokeWidth={1.5} fill="none" />
          <path d={`M312 172 L298 172 M312 172 L312 158`} stroke={color} strokeWidth={1.5} fill="none" />
          {/* Detection boxes */}
          {cam.detections?.map((d, i) => (
            <g key={i}>
              <rect x={d.x} y={d.y} width={d.w} height={d.h} fill="none" stroke={d.type === "threat" ? T.danger : T.accent} strokeWidth={1} rx={2} style={{ animation: "blink 2s infinite" }} />
              <rect x={d.x} y={d.y - 14} width={d.label.length * 6 + 8} height={13} fill={d.type === "threat" ? T.danger : T.accent} rx={2} />
              <text x={d.x + 4} y={d.y - 4} fontSize={8} fill={d.type === "threat" ? "#fff" : "#001A0D"} fontFamily="'DM Mono',monospace">{d.label}</text>
            </g>
          ))}
          {/* Scan line */}
          {cam.status === "live" && <rect x={0} y={0} width={320} height={2} fill={color} opacity={0.4} style={{ animation: "scanLine 3s linear infinite" }} />}
        </svg>
      </div>
      {/* Overlay info */}
      <div style={{ position: "absolute", top: 8, left: 8 }}>
        <span style={{ background: cam.status === "alert" ? T.dangerDim : T.accentDim, color, fontSize: 9, fontFamily: "'DM Mono',monospace", padding: "2px 7px", borderRadius: 4, border: `0.5px solid ${color}40`, display: "flex", alignItems: "center", gap: 4 }}>
          <PulsingDot color={color} size={5} /> {cam.name}
        </span>
      </div>
      <div style={{ position: "absolute", top: 8, right: 8, fontSize: 9, fontFamily: "'DM Mono',monospace", color: "rgba(255,255,255,0.4)" }}>{cam.time}</div>
      <div style={{ position: "absolute", bottom: 8, left: 8, display: "flex", gap: 4, alignItems: "center" }}>
        <span style={{ fontSize: 9, fontFamily: "'DM Mono',monospace", color, textTransform: "uppercase" }}>{cam.status}</span>
      </div>
      {cam.status === "alert" && (
        <div style={{ position: "absolute", inset: 0, border: `2px solid ${T.danger}`, borderRadius: 10, animation: "glow 1.5s infinite", pointerEvents: "none" }} />
      )}
    </div>
  );
};

// ─── Sidebar Nav ──────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { id: "dashboard", icon: "⊞", label: "Dashboard" },
  { id: "cameras", icon: "◉", label: "Cameras" },
  { id: "alerts", icon: "◬", label: "Alerts", badge: 3 },
  { id: "detection", icon: "◈", label: "AI Detection" },
  { id: "customers", icon: "◎", label: "Customers" },
  { id: "plans", icon: "◇", label: "Plans" },
  { id: "settings", icon: "◌", label: "Settings" },
];

const Sidebar = ({ active, setActive, collapsed, setCollapsed }) => (
  <div style={{ width: collapsed ? 56 : 220, background: T.surface, borderRight: `0.5px solid ${T.border}`, display: "flex", flexDirection: "column", transition: "width 0.25s ease", flexShrink: 0, position: "relative", zIndex: 10 }}>
    {/* Logo */}
    <div style={{ padding: collapsed ? "20px 12px" : "20px 16px", borderBottom: `0.5px solid ${T.border}`, display: "flex", alignItems: "center", gap: 10, overflow: "hidden" }}>
      <div style={{ width: 32, height: 32, borderRadius: 9, background: T.accentDim, border: `1px solid ${T.accent}30`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <circle cx="9" cy="9" r="4" stroke={T.accent} strokeWidth="1.5" />
          <circle cx="9" cy="9" r="7.5" stroke={T.accent} strokeWidth="0.75" strokeDasharray="3 2" />
          <line x1="9" y1="1" x2="9" y2="3" stroke={T.accent} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="17" y1="9" x2="15" y2="9" stroke={T.accent} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
      {!collapsed && (
        <div style={{ overflow: "hidden" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: T.text, whiteSpace: "nowrap", letterSpacing: "-0.01em" }}>Brother's SSA</div>
          <div style={{ fontSize: 9, color: T.accent, fontFamily: "'DM Mono',monospace", letterSpacing: "0.06em" }}>SMART SURVEILLANCE AI</div>
        </div>
      )}
    </div>
    {/* Nav items */}
    <nav style={{ flex: 1, padding: "12px 8px" }}>
      {NAV_ITEMS.map(item => (
        <div key={item.id} onClick={() => setActive(item.id)}
          style={{ display: "flex", alignItems: "center", gap: 10, padding: collapsed ? "10px 12px" : "10px 12px", borderRadius: 9, marginBottom: 2, cursor: "pointer", background: active === item.id ? T.accentDim : "transparent", color: active === item.id ? T.accent : T.muted, transition: "all 0.15s", position: "relative", overflow: "hidden" }}
          onMouseEnter={e => { if (active !== item.id) e.currentTarget.style.background = T.surface2; }}
          onMouseLeave={e => { if (active !== item.id) e.currentTarget.style.background = "transparent"; }}>
          {active === item.id && <div style={{ position: "absolute", left: 0, top: "20%", bottom: "20%", width: 3, background: T.accent, borderRadius: "0 3px 3px 0" }} />}
          <span style={{ fontSize: 16, flexShrink: 0 }}>{item.icon}</span>
          {!collapsed && <span style={{ fontSize: 13, fontWeight: active === item.id ? 600 : 400, whiteSpace: "nowrap", flex: 1 }}>{item.label}</span>}
          {!collapsed && item.badge && <span style={{ background: T.danger, color: "#fff", fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: 10 }}>{item.badge}</span>}
        </div>
      ))}
    </nav>
    {/* Collapse toggle */}
    <div style={{ padding: "12px 8px", borderTop: `0.5px solid ${T.border}` }}>
      <div onClick={() => setCollapsed(!collapsed)} style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "8px", borderRadius: 9, cursor: "pointer", color: T.muted }}
        onMouseEnter={e => e.currentTarget.style.background = T.surface2}
        onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
        <span style={{ fontSize: 14, transform: collapsed ? "rotate(180deg)" : "none", transition: "transform 0.25s" }}>◁</span>
        {!collapsed && <span style={{ fontSize: 12, marginLeft: 8 }}>Collapse</span>}
      </div>
    </div>
  </div>
);

// ─── Dashboard Page ────────────────────────────────────────────────────────────
const cameras = [
  { id: 1, name: "CAM-01 / ENTRANCE", status: "alert", time: "14:32:07", location: "Main Gate", detections: [{ x: 90, y: 40, w: 55, h: 100, label: "PERSON", type: "normal" }, { x: 200, y: 60, w: 40, h: 70, label: "UNKNOWN", type: "threat" }] },
  { id: 2, name: "CAM-02 / PARKING", status: "live", time: "14:32:07", location: "Basement", detections: [{ x: 60, y: 60, w: 90, h: 60, label: "VEHICLE", type: "normal" }] },
  { id: 3, name: "CAM-03 / LOBBY", status: "live", time: "14:32:07", location: "Ground Floor", detections: [] },
  { id: 4, name: "CAM-04 / ROOF", status: "offline", time: "14:28:41", location: "Terrace", detections: [] },
];

const alerts = [
  { id: 1, type: "threat", icon: "◬", title: "Unknown person at entrance", cam: "CAM-01", time: "Just now", severity: "high" },
  { id: 2, type: "motion", icon: "◉", title: "Motion in restricted zone", cam: "CAM-02", time: "3m ago", severity: "medium" },
  { id: 3, type: "info", icon: "◇", title: "Authorized vehicle logged", cam: "CAM-02", time: "12m ago", severity: "low" },
  { id: 4, type: "system", icon: "◌", title: "CAM-04 offline — check connection", cam: "CAM-04", time: "32m ago", severity: "medium" },
  { id: 5, type: "info", icon: "◎", title: "New subscriber: Raj Sharma", cam: "—", time: "1h ago", severity: "low" },
];

const DashboardPage = () => {
  const [selectedCam, setSelectedCam] = useState(null);
  const [time, setTime] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t); }, []);

  return (
    <div style={{ padding: "1.5rem", animation: "fadeIn 0.3s ease" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
        <div>
          <div style={{ fontSize: 11, color: T.muted, fontFamily: "'DM Mono',monospace", letterSpacing: "0.08em", marginBottom: 4 }}>LIVE OPERATIONS CENTER</div>
          <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>Security Dashboard</h1>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 18, fontWeight: 700, fontFamily: "'DM Mono',monospace", color: T.accent }}>{time.toLocaleTimeString("en-IN")}</div>
            <div style={{ fontSize: 10, color: T.muted }}>{time.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}</div>
          </div>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: T.accentDim, border: `1px solid ${T.accent}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
            <PulsingDot color={T.accent} size={10} />
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: "1.5rem" }}>
        <MetricCard label="Cameras online" value="3/4" color={T.accent} />
        <MetricCard label="Active alerts" value="2" sub="HIGH PRIORITY" color={T.danger} />
        <MetricCard label="AI detections today" value="47" color={T.text} />
        <MetricCard label="System uptime" value="99.7%" color={T.accent} />
      </div>

      {/* Camera grid + Alerts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "1rem" }}>
        {/* Camera grid */}
        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>Live feeds</div>
            <Badge color="accent"><PulsingDot color={T.accent} size={5} /> LIVE</Badge>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {cameras.map(cam => <CameraFeed key={cam.id} cam={cam} onClick={setSelectedCam} selected={selectedCam?.id === cam.id} />)}
          </div>
          {selectedCam && (
            <Card style={{ marginTop: 10 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{selectedCam.name}</span>
                <button onClick={() => setSelectedCam(null)} style={{ background: "none", color: T.muted, fontSize: 14 }}>✕</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
                <div style={{ fontSize: 12, color: T.muted }}>Location<div style={{ color: T.text, fontWeight: 500, marginTop: 2 }}>{selectedCam.location}</div></div>
                <div style={{ fontSize: 12, color: T.muted }}>Status<div style={{ marginTop: 2 }}><Badge color={selectedCam.status === "alert" ? "danger" : selectedCam.status === "offline" ? "gray" : "accent"}>{selectedCam.status.toUpperCase()}</Badge></div></div>
                <div style={{ fontSize: 12, color: T.muted }}>Detections<div style={{ color: T.text, fontWeight: 500, marginTop: 2 }}>{selectedCam.detections?.length || 0} objects</div></div>
              </div>
            </Card>
          )}
        </div>
        {/* Alert panel */}
        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>Recent alerts</div>
            <Badge color="danger">3 new</Badge>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {alerts.map(alert => (
              <Card key={alert.id} style={{ padding: "0.875rem" }}>
                <div style={{ display: "flex", gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: alert.severity === "high" ? T.dangerDim : alert.severity === "medium" ? T.warnDim : T.accentDim, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0, color: alert.severity === "high" ? T.danger : alert.severity === "medium" ? T.warn : T.accent }}>
                    {alert.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 2, lineHeight: 1.4 }}>{alert.title}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ fontSize: 10, color: T.muted, fontFamily: "'DM Mono',monospace" }}>{alert.cam}</span>
                      <span style={{ fontSize: 10, color: T.subtle }}>·</span>
                      <span style={{ fontSize: 10, color: T.muted }}>{alert.time}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Cameras Page ─────────────────────────────────────────────────────────────
const CamerasPage = () => {
  const [view, setView] = useState("grid");
  return (
    <div style={{ padding: "1.5rem", animation: "fadeIn 0.3s ease" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
        <div>
          <div style={{ fontSize: 11, color: T.muted, fontFamily: "'DM Mono',monospace", letterSpacing: "0.08em", marginBottom: 4 }}>CAMERA MANAGEMENT</div>
          <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>All Cameras</h1>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Btn variant="secondary" size="sm" onClick={() => setView(view === "grid" ? "list" : "grid")}>{view === "grid" ? "⊟ List" : "⊞ Grid"}</Btn>
          <Btn size="sm">+ Add Camera</Btn>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: view === "grid" ? "repeat(auto-fill,minmax(280px,1fr))" : "1fr", gap: 12 }}>
        {cameras.map(cam => (
          <Card key={cam.id} style={{ padding: view === "grid" ? "0" : "1rem" }}>
            {view === "grid" ? (
              <>
                <CameraFeed cam={cam} onClick={() => {}} />
                <div style={{ padding: "0.75rem 1rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{cam.name}</span>
                    <Badge color={cam.status === "alert" ? "danger" : cam.status === "offline" ? "gray" : "accent"}>{cam.status}</Badge>
                  </div>
                  <div style={{ fontSize: 12, color: T.muted, marginTop: 4 }}>{cam.location}</div>
                </div>
              </>
            ) : (
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 48, height: 48, borderRadius: 10, background: T.surface2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>◉</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{cam.name}</div>
                  <div style={{ fontSize: 12, color: T.muted }}>{cam.location} · Last seen {cam.time}</div>
                </div>
                <Badge color={cam.status === "alert" ? "danger" : cam.status === "offline" ? "gray" : "accent"}>{cam.status}</Badge>
                <Btn variant="secondary" size="sm">View</Btn>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};

// ─── Alerts Page ──────────────────────────────────────────────────────────────
const AlertsPage = () => {
  const [filter, setFilter] = useState("all");
  const filters = ["all", "high", "medium", "low"];
  const filtered = filter === "all" ? alerts : alerts.filter(a => a.severity === filter);
  return (
    <div style={{ padding: "1.5rem", animation: "fadeIn 0.3s ease" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <div style={{ fontSize: 11, color: T.muted, fontFamily: "'DM Mono',monospace", letterSpacing: "0.08em", marginBottom: 4 }}>ALERT CENTER</div>
        <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>Security Alerts</h1>
      </div>
      <div style={{ display: "flex", gap: 6, marginBottom: "1.5rem" }}>
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 500, border: `0.5px solid ${filter === f ? T.accent : T.border}`, background: filter === f ? T.accentDim : "transparent", color: filter === f ? T.accent : T.muted, cursor: "pointer", textTransform: "capitalize", transition: "all 0.15s" }}>
            {f}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {filtered.map(alert => (
          <Card key={alert.id} style={{ padding: "1rem 1.25rem" }}>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: alert.severity === "high" ? T.dangerDim : alert.severity === "medium" ? T.warnDim : T.accentDim, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0, color: alert.severity === "high" ? T.danger : alert.severity === "medium" ? T.warn : T.accent }}>
                {alert.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 14, fontWeight: 600 }}>{alert.title}</span>
                  <Badge color={alert.severity === "high" ? "danger" : alert.severity === "medium" ? "warn" : "accent"}>{alert.severity.toUpperCase()}</Badge>
                </div>
                <div style={{ fontSize: 12, color: T.muted }}>Camera: {alert.cam} &nbsp;·&nbsp; {alert.time}</div>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <Btn variant="secondary" size="sm">View clip</Btn>
                <Btn variant="ghost" size="sm">Dismiss</Btn>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ─── AI Detection Page ────────────────────────────────────────────────────────
const detectionData = [
  { label: "Person detection", accuracy: 98.2, count: 312, icon: "◎" },
  { label: "Vehicle detection", accuracy: 96.7, count: 89, icon: "◇" },
  { label: "Face recognition", accuracy: 94.1, count: 41, icon: "◈" },
  { label: "Intrusion detection", accuracy: 99.1, count: 7, icon: "◬" },
  { label: "Object classification", accuracy: 91.3, count: 156, icon: "⊞" },
  { label: "License plate reading", accuracy: 88.5, count: 23, icon: "◉" },
];

const DetectionPage = () => (
  <div style={{ padding: "1.5rem", animation: "fadeIn 0.3s ease" }}>
    <div style={{ marginBottom: "1.5rem" }}>
      <div style={{ fontSize: 11, color: T.muted, fontFamily: "'DM Mono',monospace", letterSpacing: "0.08em", marginBottom: 4 }}>COMPUTER VISION ENGINE</div>
      <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>AI Detection</h1>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: "1.5rem" }}>
      <MetricCard label="Model version" value="v8.2" color={T.blue} />
      <MetricCard label="Avg latency" value="41ms" color={T.accent} />
      <MetricCard label="Today's detections" value="628" color={T.text} />
      <MetricCard label="Overall accuracy" value="96.3%" color={T.accent} />
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 10 }}>
      {detectionData.map((d, i) => (
        <Card key={i}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <div style={{ width: 38, height: 38, borderRadius: 9, background: T.accentDim, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, color: T.accent }}>{d.icon}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{d.label}</div>
              <div style={{ fontSize: 11, color: T.muted }}>{d.count} today</div>
            </div>
          </div>
          <div style={{ marginBottom: 4, display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 11, color: T.muted }}>Accuracy</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: d.accuracy > 95 ? T.accent : d.accuracy > 90 ? T.warn : T.danger, fontFamily: "'DM Mono',monospace" }}>{d.accuracy}%</span>
          </div>
          <div style={{ height: 4, background: T.surface2, borderRadius: 4, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${d.accuracy}%`, background: d.accuracy > 95 ? T.accent : d.accuracy > 90 ? T.warn : T.danger, borderRadius: 4, transition: "width 0.6s ease" }} />
          </div>
        </Card>
      ))}
    </div>
  </div>
);

// ─── Customers Page ────────────────────────────────────────────────────────────
const customers = [
  { id: 1, name: "Raj Sharma", phone: "+91 98765 43210", plan: "Business", cameras: 8, status: "trial", trialEnd: "15 May 2026", location: "Borivali West" },
  { id: 2, name: "Priya Mehta", phone: "+91 87654 32109", plan: "Home", cameras: 4, status: "paid", trialEnd: "—", location: "Malad East" },
  { id: 3, name: "Suresh Patil", phone: "+91 76543 21098", plan: "Enterprise", cameras: 24, status: "paid", trialEnd: "—", location: "Andheri West" },
  { id: 4, name: "Anita Desai", phone: "+91 65432 10987", plan: "Home", cameras: 2, status: "trial", trialEnd: "22 May 2026", location: "Kandivali East" },
  { id: 5, name: "Mohammed Khan", phone: "+91 54321 09876", plan: "Business", cameras: 12, status: "paid", trialEnd: "—", location: "Goregaon East" },
];

const CustomersPage = () => {
  const [search, setSearch] = useState("");
  const filtered = customers.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.location.toLowerCase().includes(search.toLowerCase()));
  return (
    <div style={{ padding: "1.5rem", animation: "fadeIn 0.3s ease" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
        <div>
          <div style={{ fontSize: 11, color: T.muted, fontFamily: "'DM Mono',monospace", letterSpacing: "0.08em", marginBottom: 4 }}>CUSTOMER MANAGEMENT</div>
          <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>Customers</h1>
        </div>
        <Btn size="sm">+ Add Customer</Btn>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: "1.5rem" }}>
        <MetricCard label="Total customers" value={customers.length} color={T.text} />
        <MetricCard label="On free trial" value={customers.filter(c => c.status === "trial").length} sub="CONVERTING SOON" color={T.warn} />
        <MetricCard label="Paying subscribers" value={customers.filter(c => c.status === "paid").length} color={T.accent} />
      </div>
      <Card style={{ padding: 0 }}>
        <div style={{ padding: "1rem 1.25rem", borderBottom: `0.5px solid ${T.border}` }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search customers..." style={{ background: T.surface2, border: `0.5px solid ${T.border}`, borderRadius: 8, padding: "8px 12px", fontSize: 13, color: T.text, width: "100%", maxWidth: 280 }} />
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `0.5px solid ${T.border}` }}>
              {["Customer", "Plan", "Cameras", "Location", "Status", "Action"].map(h => (
                <th key={h} style={{ padding: "10px 16px", fontSize: 11, fontWeight: 600, color: T.muted, textAlign: "left", letterSpacing: "0.04em" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id} style={{ borderBottom: `0.5px solid ${T.border}` }}
                onMouseEnter={e => e.currentTarget.style.background = T.surface2}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                <td style={{ padding: "12px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: T.accentDim, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: T.accent, flexShrink: 0 }}>{c.name.charAt(0)}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{c.name}</div>
                      <div style={{ fontSize: 11, color: T.muted }}>{c.phone}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "12px 16px" }}><Badge color={c.plan === "Enterprise" ? "blue" : c.plan === "Business" ? "accent" : "gray"}>{c.plan}</Badge></td>
                <td style={{ padding: "12px 16px", fontSize: 13, fontFamily: "'DM Mono',monospace" }}>{c.cameras}</td>
                <td style={{ padding: "12px 16px", fontSize: 12, color: T.muted }}>{c.location}</td>
                <td style={{ padding: "12px 16px" }}><Badge color={c.status === "paid" ? "accent" : "warn"}>{c.status === "paid" ? "Paying" : `Trial · ends ${c.trialEnd}`}</Badge></td>
                <td style={{ padding: "12px 16px" }}><Btn variant="secondary" size="sm">Manage</Btn></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

// ─── Plans Page ───────────────────────────────────────────────────────────────
const plans = [
  { name: "Home", price: 999, cameras: 4, features: ["Motion detection", "7-day cloud storage", "Mobile app alerts", "WhatsApp notifications", "2 months FREE trial"], color: "gray", popular: false },
  { name: "Business", price: 2499, cameras: 16, features: ["AI person & vehicle detection", "Face recognition", "30-day cloud storage", "Multi-user access", "NL video search", "Priority support", "2 months FREE trial"], color: "accent", popular: true },
  { name: "Enterprise", price: 5999, cameras: 999, features: ["Unlimited cameras", "Custom AI model training", "90-day storage + on-prem", "API access & integrations", "Dedicated support + SLA", "Annual discount available", "2 months FREE trial"], color: "blue", popular: false },
];

const PlansPage = () => (
  <div style={{ padding: "1.5rem", animation: "fadeIn 0.3s ease" }}>
    <div style={{ marginBottom: "1.5rem", textAlign: "center" }}>
      <Badge color="accent" style={{ marginBottom: 12 }}>SUBSCRIPTION PLANS</Badge>
      <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 8 }}>Simple, transparent pricing</h1>
      <p style={{ fontSize: 14, color: T.muted, maxWidth: 400, margin: "0 auto" }}>All plans start with a 2-month free trial. No credit card charged until day 61.</p>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 12, maxWidth: 900, margin: "0 auto" }}>
      {plans.map(plan => (
        <div key={plan.name} style={{ background: T.surface, border: plan.popular ? `1.5px solid ${T.accent}` : `0.5px solid ${T.border}`, borderRadius: 16, padding: "1.5rem", position: "relative", transition: "transform 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
          onMouseLeave={e => e.currentTarget.style.transform = "none"}>
          {plan.popular && <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: T.accent, color: "#001A0D", fontSize: 10, fontWeight: 700, padding: "3px 12px", borderRadius: 20, whiteSpace: "nowrap" }}>MOST POPULAR</div>}
          <div style={{ fontSize: 11, color: T.muted, letterSpacing: "0.08em", marginBottom: 8 }}>{plan.name.toUpperCase()}</div>
          <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 2 }}>₹{plan.price.toLocaleString()}<span style={{ fontSize: 14, fontWeight: 400, color: T.muted }}>/mo</span></div>
          <div style={{ fontSize: 12, color: T.muted, marginBottom: "1.25rem" }}>Up to {plan.cameras === 999 ? "unlimited" : plan.cameras} cameras</div>
          <div style={{ marginBottom: "1.5rem" }}>
            {plan.features.map((f, i) => (
              <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", padding: "5px 0", fontSize: 13 }}>
                <span style={{ color: T.accent, flexShrink: 0, marginTop: 1 }}>✓</span>
                <span style={{ color: f.includes("FREE") ? T.accent : T.text, fontWeight: f.includes("FREE") ? 600 : 400 }}>{f}</span>
              </div>
            ))}
          </div>
          <Btn variant={plan.popular ? "primary" : "secondary"} style={{ width: "100%", justifyContent: "center" }}>
            Start free trial
          </Btn>
        </div>
      ))}
    </div>
  </div>
);

// ─── Settings Page ────────────────────────────────────────────────────────────
const SettingsPage = () => {
  const [alerts_email, setAlertsEmail] = useState(true);
  const [alerts_whatsapp, setAlertsWhatsapp] = useState(true);
  const [ai_detection, setAiDetection] = useState(true);
  const [night_mode, setNightMode] = useState(false);

  const Toggle = ({ value, onChange }) => (
    <div onClick={() => onChange(!value)} style={{ width: 40, height: 22, borderRadius: 11, background: value ? T.accent : T.surface2, border: `1px solid ${value ? T.accent : T.border}`, cursor: "pointer", position: "relative", transition: "all 0.2s" }}>
      <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#fff", position: "absolute", top: 2, left: value ? 20 : 2, transition: "left 0.2s" }} />
    </div>
  );

  return (
    <div style={{ padding: "1.5rem", animation: "fadeIn 0.3s ease", maxWidth: 640 }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <div style={{ fontSize: 11, color: T.muted, fontFamily: "'DM Mono',monospace", letterSpacing: "0.08em", marginBottom: 4 }}>CONFIGURATION</div>
        <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>Settings</h1>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <Card>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, color: T.muted, letterSpacing: "0.04em" }}>COMPANY INFO</div>
          {[["Company name", "Brother's Smart Surveillance AI"], ["UDYAM No.", "UDYAM-MH-18-0532295"], ["PAN", "ABGFB6386D"], ["Email", "brothers.smartsurveillance.ai@gmail.com"], ["Phone", "7208974398"]].map(([label, value]) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `0.5px solid ${T.border}` }}>
              <span style={{ fontSize: 13, color: T.muted }}>{label}</span>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{value}</span>
            </div>
          ))}
        </Card>
        <Card>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, color: T.muted, letterSpacing: "0.04em" }}>NOTIFICATIONS</div>
          {[["Email alerts", alerts_email, setAlertsEmail], ["WhatsApp alerts", alerts_whatsapp, setAlertsWhatsapp]].map(([label, value, setter]) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `0.5px solid ${T.border}` }}>
              <span style={{ fontSize: 13 }}>{label}</span>
              <Toggle value={value} onChange={setter} />
            </div>
          ))}
        </Card>
        <Card>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, color: T.muted, letterSpacing: "0.04em" }}>AI FEATURES</div>
          {[["AI object detection", ai_detection, setAiDetection], ["Night vision mode", night_mode, setNightMode]].map(([label, value, setter]) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `0.5px solid ${T.border}` }}>
              <span style={{ fontSize: 13 }}>{label}</span>
              <Toggle value={value} onChange={setter} />
            </div>
          ))}
        </Card>
        <Btn style={{ alignSelf: "flex-start" }}>Save changes</Btn>
      </div>
    </div>
  );
};

// ─── Customer Signup / Landing ────────────────────────────────────────────────
const LandingPage = ({ onLogin }) => {
  const [mode, setMode] = useState("home"); // home | signup | login
  const [form, setForm] = useState({ name: "", phone: "", email: "", plan: "Business" });

  if (mode === "signup") return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
      <Card style={{ width: "100%", maxWidth: 420 }}>
        <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          <div style={{ fontSize: 11, color: T.accent, fontFamily: "'DM Mono',monospace", letterSpacing: "0.08em", marginBottom: 8 }}>2 MONTHS FREE · NO CREDIT CARD</div>
          <h2 style={{ fontSize: 22, fontWeight: 700 }}>Start your free trial</h2>
        </div>
        {[["Full name", "name", "Raj Sharma"], ["Phone / WhatsApp", "phone", "+91 98765 43210"], ["Email address", "email", "raj@example.com"]].map(([label, key, placeholder]) => (
          <div key={key} style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 12, color: T.muted, display: "block", marginBottom: 4 }}>{label}</label>
            <input value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} placeholder={placeholder} style={{ width: "100%", background: T.surface2, border: `0.5px solid ${T.border}`, borderRadius: 9, padding: "10px 14px", fontSize: 14, color: T.text }} />
          </div>
        ))}
        <div style={{ marginBottom: "1.5rem" }}>
          <label style={{ fontSize: 12, color: T.muted, display: "block", marginBottom: 4 }}>Select plan</label>
          <select value={form.plan} onChange={e => setForm({ ...form, plan: e.target.value })} style={{ width: "100%", background: T.surface2, border: `0.5px solid ${T.border}`, borderRadius: 9, padding: "10px 14px", fontSize: 14, color: T.text }}>
            <option>Home — ₹999/mo after trial</option>
            <option>Business — ₹2,499/mo after trial</option>
            <option>Enterprise — ₹5,999/mo after trial</option>
          </select>
        </div>
        <Btn style={{ width: "100%", justifyContent: "center" }} onClick={onLogin}>Start 2-month free trial →</Btn>
        <div style={{ textAlign: "center", marginTop: 12, fontSize: 12, color: T.muted }}>Already have an account? <span onClick={() => setMode("login")} style={{ color: T.accent, cursor: "pointer" }}>Login</span></div>
      </Card>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh" }}>
      {/* Navbar */}
      <nav style={{ display: "flex", alignItems: "center", padding: "1rem 2rem", borderBottom: `0.5px solid ${T.border}`, background: T.surface }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1 }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: T.accentDim, border: `1px solid ${T.accent}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="4" stroke={T.accent} strokeWidth="1.5" /><circle cx="9" cy="9" r="7.5" stroke={T.accent} strokeWidth="0.75" strokeDasharray="3 2" /></svg>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: "-0.01em" }}>Brother's Smart Surveillance AI</div>
            <div style={{ fontSize: 9, color: T.accent, fontFamily: "'DM Mono',monospace" }}>MUMBAI · MSME REGISTERED</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <Btn variant="secondary" size="sm" onClick={onLogin}>Admin Login</Btn>
          <Btn size="sm" onClick={() => setMode("signup")}>Free Trial →</Btn>
        </div>
      </nav>
      {/* Hero */}
      <div style={{ textAlign: "center", padding: "5rem 2rem 4rem", maxWidth: 700, margin: "0 auto" }}>
        <Badge color="accent" style={{ marginBottom: "1.5rem" }}><PulsingDot color={T.accent} size={5} /> LIVE — MUMBAI SUBURBS · MAHARASHTRA</Badge>
        <h1 style={{ fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em", marginBottom: "1.25rem" }}>
          AI Security that<br /><span style={{ color: T.accent }}>never sleeps.</span>
        </h1>
        <p style={{ fontSize: 16, color: T.muted, lineHeight: 1.8, marginBottom: "2rem" }}>
          Professional CCTV installation with real-time AI detection — face recognition, intruder alerts, vehicle tracking. Trusted by homes & businesses across Mumbai.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Btn size="lg" onClick={() => setMode("signup")}>Start 2 months FREE →</Btn>
          <Btn variant="secondary" size="lg" onClick={onLogin}>View demo dashboard</Btn>
        </div>
        <div style={{ marginTop: "1.5rem", fontSize: 12, color: T.muted }}>No credit card required · Cancel anytime · Mumbai-based support</div>
      </div>
      {/* Features */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 12, padding: "0 2rem 4rem", maxWidth: 1000, margin: "0 auto" }}>
        {[["◉", "Live AI detection", "YOLOv8 AI detects people, vehicles & threats in real time"], ["◈", "Face recognition", "Know who enters your property — always"], ["◬", "Instant WhatsApp alerts", "Get notified the second something happens"], ["◇", "Auto installation", "Our team installs & configures — done in 2 hours"]].map(([icon, title, desc]) => (
          <Card key={title} style={{ textAlign: "center", padding: "1.5rem 1rem" }}>
            <div style={{ fontSize: 28, marginBottom: 10, color: T.accent }}>{icon}</div>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>{title}</div>
            <div style={{ fontSize: 12, color: T.muted, lineHeight: 1.6 }}>{desc}</div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ─── Main App Shell ───────────────────────────────────────────────────────────
export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  const pages = {
    dashboard: <DashboardPage />,
    cameras: <CamerasPage />,
    alerts: <AlertsPage />,
    detection: <DetectionPage />,
    customers: <CustomersPage />,
    plans: <PlansPage />,
    settings: <SettingsPage />,
  };

  if (!loggedIn) return (
    <>
      <GlobalStyle />
      <LandingPage onLogin={() => setLoggedIn(true)} />
    </>
  );

  return (
    <>
      <GlobalStyle />
      <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
        <Sidebar active={activePage} setActive={setActivePage} collapsed={collapsed} setCollapsed={setCollapsed} />
        <div style={{ flex: 1, overflow: "auto", background: T.bg }}>
          {/* Top bar */}
          <div style={{ position: "sticky", top: 0, zIndex: 5, background: T.bg, borderBottom: `0.5px solid ${T.border}`, padding: "0.75rem 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontSize: 12, color: T.muted, fontFamily: "'DM Mono',monospace" }}>
              BSSA / {activePage.toUpperCase()}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Badge color="accent"><PulsingDot color={T.accent} size={5} /> 3 LIVE</Badge>
              <Badge color="danger">2 ALERTS</Badge>
              <div onClick={() => setLoggedIn(false)} style={{ width: 30, height: 30, borderRadius: "50%", background: T.accentDim, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, color: T.accent, cursor: "pointer", fontWeight: 700 }}>B</div>
            </div>
          </div>
          {/* Page content */}
          <div key={activePage}>
            {pages[activePage]}
          </div>
        </div>
      </div>
    </>
  );
}
