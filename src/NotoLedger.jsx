import { useState, useEffect } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  AreaChart, Area, PieChart, Pie, Cell, RadialBarChart, RadialBar, Legend,
  CartesianGrid
} from "recharts";
import {
  Map, ClipboardList, ShieldCheck, DollarSign, LayoutDashboard,
  Users, AlertTriangle, FileText, TrendingUp, ChevronRight,
  Bell, Search, Settings, LogOut, Building2, Package,
  CheckCircle2, XCircle, Clock, Star, Filter, Download,
  MoreHorizontal, Activity, Layers, Target, Zap, Eye
} from "lucide-react";

// ─── Design Tokens ───────────────────────────────────────────────────────────
const T = {
  bg: "#0b0f14",
  surface: "#111620",
  card: "#161c27",
  cardHov: "#1c2435",
  border: "rgba(56,189,248,0.08)",
  borderMd: "rgba(56,189,248,0.18)",
  gold: "#d4a843",
  goldSft: "rgba(212,168,67,0.12)",
  teal: "#0ea5e9",
  tealSft: "rgba(14,165,233,0.12)",
  green: "#22c55e",
  greenSft: "rgba(34,197,94,0.12)",
  red: "#ef4444",
  redSft: "rgba(239,68,68,0.12)",
  amber: "#f59e0b",
  amberSft: "rgba(245,158,11,0.12)",
  purple: "#a855f7",
  purpleSft: "rgba(168,85,247,0.12)",
  text: "#e2e8f0",
  muted: "#64748b",
  faint: "#1e2b3a",
};

// ─── Mock Data ────────────────────────────────────────────────────────────────
const enterprisesByDistrict = [
  { district: "eThekwini", total: 412, formal: 89, informal: 323 },
  { district: "uMgungundlovu", total: 187, formal: 42, informal: 145 },
  { district: "iLembe", total: 134, formal: 28, informal: 106 },
  { district: "Ugu", total: 98, formal: 15, informal: 83 },
  { district: "Zululand", total: 76, formal: 9, informal: 67 },
  { district: "uThukela", total: 61, formal: 11, informal: 50 },
];

const bankabilityTrend = [
  { month: "Aug", ready: 12, pending: 34, unready: 54 },
  { month: "Sep", ready: 18, pending: 38, unready: 44 },
  { month: "Oct", ready: 24, pending: 41, unready: 35 },
  { month: "Nov", ready: 31, pending: 44, unready: 25 },
  { month: "Dec", ready: 38, pending: 40, unready: 22 },
  { month: "Jan", ready: 47, pending: 37, unready: 16 },
];

const compliancePie = [
  { name: "Fully Compliant", value: 142, color: T.green },
  { name: "Partial Compliance", value: 389, color: T.amber },
  { name: "Non-Compliant", value: 437, color: T.red },
];

const recentEnterprises = [
  { name: "Mthembu's Tavern", district: "eThekwini", score: 82, status: "Bankable", type: "Tavern", risk: "Low" },
  { name: "Zulu Brew Micro", district: "uMgungundlovu", score: 61, status: "Pending", type: "Micro-brewery", risk: "Medium" },
  { name: "Nkosi Bottle Store", district: "iLembe", score: 44, status: "Flagged", type: "Bottle Store", risk: "High" },
  { name: "Dube's Shebeen", district: "eThekwini", score: 29, status: "Flagged", type: "Tavern", risk: "High" },
  { name: "Khuluma Bar & Grill", district: "Ugu", score: 74, status: "Bankable", type: "Bar/Restaurant", risk: "Low" },
  { name: "Sithole Trading", district: "Zululand", score: 55, status: "Pending", type: "Bottle Store", risk: "Medium" },
];

const scoreRadial = [
  { name: "Compliance", value: 68, fill: T.teal },
  { name: "Financial", value: 54, fill: T.gold },
  { name: "Operational", value: 71, fill: T.green },
  { name: "Bankability", value: 47, fill: T.purple },
];

const kpis = [
  { label: "Enterprises Mapped", value: "968", sub: "+47 this week", icon: Map, color: T.teal, glow: T.tealSft },
  { label: "Bankability Candidates", value: "214", sub: "22% of mapped", icon: TrendingUp, color: T.gold, glow: T.goldSft },
  { label: "Compliance Gaps", value: "826", sub: "Require action", icon: AlertTriangle, color: T.red, glow: T.redSft },
  { label: "Formalisation Ready", value: "147", sub: "Docs pending", icon: CheckCircle2, color: T.green, glow: T.greenSft },
  { label: "Employment Footprint", value: "3,841", sub: "Jobs captured", icon: Users, color: T.purple, glow: T.purpleSft },
  { label: "Avg Bankability Score", value: "52/100", sub: "Sector average", icon: Star, color: T.amber, glow: T.amberSft },
];

const navItems = [
  { icon: LayoutDashboard, label: "Executive Dashboard", id: "dashboard" },
  { icon: Map, label: "GIS Map View", id: "map" },
  { icon: Building2, label: "Enterprise Registry", id: "registry" },
  { icon: ShieldCheck, label: "Compliance Module", id: "compliance" },
  { icon: DollarSign, label: "Financial Readiness", id: "financial" },
  { icon: Package, label: "Product & Risk", id: "product" },
  { icon: ClipboardList, label: "Field Assessments", id: "field" },
  { icon: FileText, label: "Reports & Export", id: "reports" },
  { icon: Users, label: "Field Teams", id: "teams" },
  { icon: Settings, label: "Settings", id: "settings" },
];

// ─── Reusable Components ──────────────────────────────────────────────────────
const Card = ({ children, style = {}, className = "" }) => (
  <div style={{
    background: T.card,
    border: `1px solid ${T.border}`,
    borderRadius: 16,
    padding: "20px 22px",
    ...style,
  }}>
    {children}
  </div>
);

const SectionTitle = ({ children, sub }) => (
  <div style={{ marginBottom: 18 }}>
    <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: T.text, letterSpacing: 0.2 }}>{children}</h3>
    {sub && <p style={{ margin: "3px 0 0", fontSize: 12, color: T.muted }}>{sub}</p>}
  </div>
);

const StatusBadge = ({ status }) => {
  const map = {
    Bankable: { bg: T.greenSft, color: T.green, icon: "●" },
    Pending: { bg: T.amberSft, color: T.amber, icon: "◐" },
    Flagged: { bg: T.redSft, color: T.red, icon: "▲" },
  };
  const s = map[status] || map.Pending;
  return (
    <span style={{
      background: s.bg, color: s.color,
      padding: "3px 10px", borderRadius: 20,
      fontSize: 11, fontWeight: 700,
      display: "inline-flex", alignItems: "center", gap: 4,
    }}>
      <span style={{ fontSize: 8 }}>{s.icon}</span> {status}
    </span>
  );
};

const RiskBadge = ({ risk }) => {
  const map = { Low: T.green, Medium: T.amber, High: T.red };
  return (
    <span style={{
      color: map[risk] || T.muted,
      fontSize: 12, fontWeight: 600,
    }}>{risk}</span>
  );
};

const ScoreBar = ({ value }) => {
  const color = value >= 70 ? T.green : value >= 50 ? T.amber : T.red;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{
        width: 70, height: 6, background: T.faint, borderRadius: 99, overflow: "hidden",
      }}>
        <div style={{ width: `${value}%`, height: "100%", background: color, borderRadius: 99, transition: "width 1s ease" }} />
      </div>
      <span style={{ fontSize: 12, fontWeight: 700, color }}>{value}</span>
    </div>
  );
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: T.surface, border: `1px solid ${T.borderMd}`,
      borderRadius: 10, padding: "10px 16px", fontSize: 12, color: T.text,
    }}>
      <p style={{ color: T.muted, marginBottom: 6, fontWeight: 600 }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color || p.fill, margin: "2px 0" }}>
          {p.name}: <strong>{p.value}</strong>
        </p>
      ))}
    </div>
  );
};

// ─── Dashboard Main View ──────────────────────────────────────────────────────
function DashboardView({ animIn }) {
  const fade = (delay = 0) => ({
    opacity: animIn ? 1 : 0,
    transform: animIn ? "translateY(0)" : "translateY(20px)",
    transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>

      {/* KPI Strip */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 14, ...fade(0.05) }}>
        {kpis.map((k, i) => {
          const Icon = k.icon;
          return (
            <Card key={i} style={{ padding: "16px 18px", position: "relative", overflow: "hidden" }}>
              <div style={{
                position: "absolute", top: -14, right: -14,
                width: 70, height: 70, borderRadius: "50%",
                background: k.glow,
              }} />
              <div style={{
                width: 34, height: 34, borderRadius: 10,
                background: k.glow, display: "flex",
                alignItems: "center", justifyContent: "center",
                marginBottom: 12,
              }}>
                <Icon size={16} color={k.color} />
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, color: T.text, lineHeight: 1 }}>{k.value}</div>
              <div style={{ fontSize: 11, color: k.color, marginTop: 4, fontWeight: 600 }}>{k.label}</div>
              <div style={{ fontSize: 10, color: T.muted, marginTop: 2 }}>{k.sub}</div>
            </Card>
          );
        })}
      </div>

      {/* Row 2: District Bar + Bankability Trend */}
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16, ...fade(0.1) }}>
        <Card>
          <SectionTitle sub="Formal vs informal split by district">Enterprise Distribution by District</SectionTitle>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={enterprisesByDistrict} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke={T.faint} vertical={false} />
              <XAxis dataKey="district" tick={{ fill: T.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: T.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="formal" name="Formal" fill={T.teal} radius={[4, 4, 0, 0]} />
              <Bar dataKey="informal" name="Informal" fill={T.gold} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", gap: 18, marginTop: 10 }}>
            {[{ label: "Formal", color: T.teal }, { label: "Informal", color: T.gold }].map(l => (
              <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: T.muted }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, background: l.color }} />
                {l.label}
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle sub="Monthly bankability pipeline progression">Bankability Pipeline Trend</SectionTitle>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={bankabilityTrend}>
              <defs>
                <linearGradient id="gReady" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={T.green} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={T.green} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gPending" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={T.amber} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={T.amber} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={T.faint} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: T.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: T.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area dataKey="ready" name="Finance-Ready" stroke={T.green} fill="url(#gReady)" strokeWidth={2} />
              <Area dataKey="pending" name="Pending Docs" stroke={T.amber} fill="url(#gPending)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Row 3: Compliance Pie + Score Radials + Recent Enterprises */}
      <div style={{ display: "grid", gridTemplateColumns: "0.7fr 0.8fr 1.5fr", gap: 16, ...fade(0.15) }}>

        {/* Compliance Breakdown */}
        <Card>
          <SectionTitle sub="Across all mapped enterprises">Compliance Status</SectionTitle>
          <ResponsiveContainer width="100%" height={170}>
            <PieChart>
              <Pie data={compliancePie} cx="50%" cy="50%" innerRadius={50} outerRadius={75}
                dataKey="value" paddingAngle={3}>
                {compliancePie.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
            {compliancePie.map((c, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: T.muted }}>
                  <div style={{ width: 9, height: 9, borderRadius: 2, background: c.color }} />
                  {c.name}
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: c.color }}>{c.value}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Sector Score Averages */}
        <Card>
          <SectionTitle sub="Sector-wide average scores">Sector Score Averages</SectionTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 8 }}>
            {scoreRadial.map((s, i) => (
              <div key={i}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 12 }}>
                  <span style={{ color: T.muted }}>{s.name}</span>
                  <span style={{ color: s.fill, fontWeight: 700 }}>{s.value}%</span>
                </div>
                <div style={{ height: 7, background: T.faint, borderRadius: 99, overflow: "hidden" }}>
                  <div style={{
                    width: `${s.value}%`, height: "100%",
                    background: `linear-gradient(90deg, ${s.fill}88, ${s.fill})`,
                    borderRadius: 99,
                    transition: "width 1.2s ease",
                  }} />
                </div>
              </div>
            ))}
          </div>
          <div style={{
            marginTop: 20, padding: "12px 14px",
            background: T.goldSft, borderRadius: 10,
            border: `1px solid ${T.gold}22`,
          }}>
            <div style={{ fontSize: 11, color: T.muted, marginBottom: 2 }}>Composite Bankability Index</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: T.gold }}>52 <span style={{ fontSize: 14, fontWeight: 400, color: T.muted }}>/100</span></div>
            <div style={{ fontSize: 11, color: T.amber, marginTop: 2 }}>▲ +6 pts since August 2024</div>
          </div>
        </Card>

        {/* Recent Enterprise Assessments */}
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
            <SectionTitle sub="Latest field submissions">Recent Enterprise Assessments</SectionTitle>
            <button style={{
              display: "flex", alignItems: "center", gap: 5,
              background: T.tealSft, border: `1px solid ${T.teal}33`,
              color: T.teal, borderRadius: 8, padding: "6px 12px",
              fontSize: 12, fontWeight: 600, cursor: "pointer",
            }}>
              <Eye size={13} /> View All
            </button>
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["Enterprise", "District", "Type", "Score", "Status", "Risk"].map(h => (
                  <th key={h} style={{
                    textAlign: "left", fontSize: 11, color: T.muted,
                    fontWeight: 600, padding: "0 8px 10px 0",
                    borderBottom: `1px solid ${T.border}`, letterSpacing: 0.5,
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentEnterprises.map((e, i) => (
                <tr key={i} style={{
                  borderBottom: i < recentEnterprises.length - 1 ? `1px solid ${T.border}` : "none",
                  transition: "background 0.15s",
                }}>
                  <td style={{ padding: "11px 8px 11px 0", fontSize: 13, fontWeight: 600, color: T.text }}>{e.name}</td>
                  <td style={{ padding: "11px 8px 11px 0", fontSize: 12, color: T.muted }}>{e.district}</td>
                  <td style={{ padding: "11px 8px 11px 0", fontSize: 12, color: T.muted }}>{e.type}</td>
                  <td style={{ padding: "11px 8px 11px 0" }}><ScoreBar value={e.score} /></td>
                  <td style={{ padding: "11px 8px 11px 0" }}><StatusBadge status={e.status} /></td>
                  <td style={{ padding: "11px 0 11px 0" }}><RiskBadge risk={e.risk} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

      {/* Row 4: Activity Feed + Quick Actions */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, ...fade(0.2) }}>

        {/* Field Activity */}
        <Card>
          <SectionTitle sub="Last 24 hours">Field Activity Log</SectionTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { time: "14:32", agent: "T. Mthembu", action: "Submitted assessment", entity: "Zulu Brew Micro", color: T.green },
              { time: "13:18", agent: "N. Dlamini", action: "GPS capture failed", entity: "Nkosi Bottle Store", color: T.red },
              { time: "12:55", agent: "S. Khumalo", action: "Photo evidence added", entity: "Dube's Shebeen", color: T.teal },
              { time: "11:40", agent: "L. Nkosi", action: "Record approved", entity: "Khuluma Bar", color: T.gold },
              { time: "10:12", agent: "Z. Mokoena", action: "Flagged for review", entity: "Sithole Trading", color: T.amber },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: item.color, marginTop: 5, flexShrink: 0,
                  boxShadow: `0 0 6px ${item.color}`,
                }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, color: T.text }}>
                    <span style={{ color: T.teal, fontWeight: 600 }}>{item.agent}</span>
                    {" — "}{item.action}
                  </div>
                  <div style={{ fontSize: 11, color: T.muted }}>{item.entity} · {item.time}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Intervention Pipeline */}
        <Card>
          <SectionTitle sub="Formalisation journey stages">Intervention Pipeline</SectionTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { stage: "Mapped & Profiled", count: 968, color: T.teal, pct: 100 },
              { stage: "Assessment Complete", count: 712, color: T.purple, pct: 74 },
              { stage: "Docs Pending", count: 389, color: T.amber, pct: 40 },
              { stage: "Compliance-Ready", count: 214, color: T.green, pct: 22 },
              { stage: "Financing-Ready", count: 87, color: T.gold, pct: 9 },
            ].map((s, i) => (
              <div key={i}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5, fontSize: 12 }}>
                  <span style={{ color: T.muted }}>{s.stage}</span>
                  <span style={{ color: s.color, fontWeight: 700 }}>{s.count}</span>
                </div>
                <div style={{ height: 6, background: T.faint, borderRadius: 99, overflow: "hidden" }}>
                  <div style={{
                    width: `${s.pct}%`, height: "100%",
                    background: s.color, borderRadius: 99,
                    transition: "width 1s ease",
                  }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card>
          <SectionTitle sub="Common operations">Quick Actions</SectionTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { label: "Export District Report", icon: Download, color: T.teal },
              { label: "Review Flagged Enterprises", icon: AlertTriangle, color: T.red },
              { label: "Sync Offline Field Data", icon: Activity, color: T.green },
              { label: "Generate Bankability Report", icon: TrendingUp, color: T.gold },
              { label: "View ABSA Pipeline Summary", icon: Target, color: T.purple },
              { label: "Assign Field Agents", icon: Users, color: T.amber },
            ].map((a, i) => {
              const Icon = a.icon;
              return (
                <button key={i} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "11px 14px",
                  background: T.surface,
                  border: `1px solid ${T.border}`,
                  borderRadius: 10, cursor: "pointer",
                  transition: "all 0.18s",
                  color: T.text,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: 8,
                      background: a.color + "18",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <Icon size={14} color={a.color} />
                    </div>
                    {a.label}
                  </div>
                  <ChevronRight size={14} color={T.muted} />
                </button>
              );
            })}
          </div>
        </Card>
      </div>

    </div>
  );
}

// ─── App Shell ────────────────────────────────────────────────────────────────
export default function NotoLedger() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [animIn, setAnimIn] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimIn(true), 80);
  }, []);

  const fade = (delay = 0) => ({
    opacity: animIn ? 1 : 0,
    transform: animIn ? "translateX(0)" : "translateX(-16px)",
    transition: `opacity 0.5s ease ${delay}s, transform 0.5s ease ${delay}s`,
  });

  return (
    <div style={{
      display: "flex", minHeight: "100vh",
      background: T.bg, color: T.text,
      fontFamily: "'Sora', 'DM Sans', 'Segoe UI', sans-serif",
      fontSize: 14, lineHeight: 1.5,
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800;900&display=swap" rel="stylesheet" />

      {/* ── Sidebar ── */}
      <aside style={{
        width: 234, minHeight: "100vh",
        background: T.surface,
        borderRight: `1px solid ${T.border}`,
        display: "flex", flexDirection: "column",
        padding: "0",
        position: "sticky", top: 0, height: "100vh", overflowY: "auto",
        ...fade(0),
      }}>
        {/* Brand */}
        <div style={{
          padding: "24px 22px 22px",
          borderBottom: `1px solid ${T.border}`,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 4 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 12,
              background: `linear-gradient(135deg, ${T.gold}, #b8860b)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: `0 4px 16px ${T.gold}40`,
            }}>
              <Layers size={19} color="#0b0f14" />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 17, letterSpacing: -0.3, color: T.text }}>NotoLedger</div>
              <div style={{ fontSize: 10, color: T.gold, fontWeight: 600, letterSpacing: 1 }}>ENTERPRISE INTELLIGENCE</div>
            </div>
          </div>
          <div style={{
            marginTop: 12, padding: "8px 12px",
            background: T.goldSft, borderRadius: 8,
            border: `1px solid ${T.gold}22`,
            fontSize: 11, color: T.muted,
          }}>
            <span style={{ color: T.gold, fontWeight: 700 }}>YamiMine</span> × <span style={{ color: T.teal, fontWeight: 700 }}>ABSA</span> · KwaZulu-Natal
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "14px 12px" }}>
          <div style={{ fontSize: 10, color: T.muted, padding: "0 8px 8px", fontWeight: 700, letterSpacing: 1.2 }}>
            NAVIGATION
          </div>
          {navItems.map((item, i) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={i}
                onClick={() => setActiveNav(item.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 10,
                  width: "100%", padding: "10px 12px",
                  borderRadius: 10, border: "none", cursor: "pointer",
                  background: isActive ? `${T.gold}14` : "transparent",
                  color: isActive ? T.gold : T.muted,
                  fontWeight: isActive ? 700 : 400,
                  fontSize: 13, marginBottom: 2,
                  transition: "all 0.18s",
                  textAlign: "left",
                  borderLeft: isActive ? `3px solid ${T.gold}` : "3px solid transparent",
                  fontFamily: "inherit",
                }}
              >
                <Icon size={15} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* System status */}
        <div style={{ padding: "14px 16px", borderTop: `1px solid ${T.border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: T.green, boxShadow: `0 0 6px ${T.green}` }} />
            <span style={{ fontSize: 11, color: T.muted }}>System Online · Last sync 2m ago</span>
          </div>
          <div style={{ fontSize: 11, color: T.muted }}>968 records · 3 agents active</div>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>

        {/* Top Bar */}
        <header style={{
          padding: "16px 28px",
          borderBottom: `1px solid ${T.border}`,
          background: T.surface,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          position: "sticky", top: 0, zIndex: 10,
        }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: T.text }}>Executive Dashboard</h1>
            <p style={{ margin: 0, fontSize: 12, color: T.muted }}>KwaZulu-Natal · Alcohol Economy Intelligence · March 2026</p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* Search */}
            <div style={{
              display: "flex", alignItems: "center", gap: 8,
              background: T.card, border: `1px solid ${T.border}`,
              borderRadius: 10, padding: "8px 14px",
              width: 220,
            }}>
              <Search size={14} color={T.muted} />
              <input placeholder="Search enterprises…" style={{
                background: "none", border: "none", outline: "none",
                color: T.text, fontSize: 13, fontFamily: "inherit", width: "100%",
              }} />
            </div>

            {/* Filter */}
            <button style={{
              display: "flex", alignItems: "center", gap: 6,
              background: T.card, border: `1px solid ${T.border}`,
              color: T.muted, borderRadius: 10, padding: "8px 14px",
              fontSize: 13, cursor: "pointer",
            }}>
              <Filter size={14} /> Filter
            </button>

            {/* Export */}
            <button style={{
              display: "flex", alignItems: "center", gap: 6,
              background: T.goldSft, border: `1px solid ${T.gold}33`,
              color: T.gold, borderRadius: 10, padding: "8px 14px",
              fontSize: 13, fontWeight: 600, cursor: "pointer",
            }}>
              <Download size={14} /> Export
            </button>

            {/* Bell */}
            <div style={{
              position: "relative", width: 38, height: 38,
              background: T.card, border: `1px solid ${T.border}`,
              borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer",
            }}>
              <Bell size={16} color={T.muted} />
              <div style={{
                position: "absolute", top: 7, right: 7,
                width: 8, height: 8, borderRadius: "50%",
                background: T.red, border: `2px solid ${T.surface}`,
              }} />
            </div>

            {/* Avatar */}
            <div style={{
              width: 38, height: 38, borderRadius: 10,
              background: `linear-gradient(135deg, ${T.teal}, #0369a1)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 800, fontSize: 14, color: "#fff", cursor: "pointer",
            }}>
              YM
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div style={{ flex: 1, padding: "24px 28px", overflowY: "auto" }}>
          <DashboardView animIn={animIn} />
        </div>
      </main>
    </div>
  );
}
