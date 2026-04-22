import { useTheme } from "../../constants/ThemeContext";
import Ic from "./Ic";

const getStatusStyles = (C) => ({
  "Active":                  [C.green,  C.greenBg],
  "Valid":                   [C.green,  C.greenBg],
  "Completed":               [C.green,  C.greenBg],
  "Closed":                  [C.green,  C.greenBg],
  "Approved":                [C.blue,   C.blueBg],
  "Plan Accepted":           [C.blue,   C.blueBg],
  "Upcoming":                [C.blue,   C.blueBg],
  "Due Soon":                [C.amber,  C.amberBg],
  "EXP 90":                  [C.amber,  C.amberBg],
  "Pending Approval":        [C.amber,  C.amberBg],
  "Pending Cost Approval":   [C.amber,  C.amberBg],
  "Open":                    [C.red,    C.redBg],
  "Overdue":                 [C.red,    C.redBg],
  "Expired":                 [C.red,    C.redBg],
  "Draft":                   [C.t3,     C.bg3],
  "Compliance Restored":     [C.teal,   C.tealBg],
  "Downgraded":              [C.teal,   C.tealBg],
  "MNC":                     [C.amber,  C.amberBg],
  "NC":                      [C.red,    C.redBg],
  "SD":                      [C.teal,   C.tealBg],
});

export function Badge({ s, small }) {
  const { C } = useTheme();
  const MAP = getStatusStyles(C);
  const [col, bg] = MAP[s] || [C.t2, C.bg3];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: small ? "2px 9px" : "3.5px 10px",
      borderRadius: C.radius12, fontSize: small ? 10.5 : 11.5, fontWeight: 600,
      color: col,
      background: bg,
      border: `1.5px solid ${col}55`,
      boxShadow: `0 0 0 0px ${col}00, inset 0 1px 0 ${col}18`,
      whiteSpace: "nowrap",
      transition: "all 0.15s",
    }}>
      <span style={{
        width: 5, height: 5, borderRadius: "50%",
        background: col,
        flexShrink: 0,
        boxShadow: `0 0 5px ${col}, 0 0 10px ${col}88`,
      }} />
      {s}
    </span>
  );
}

export function CompBar({ v, showLabel = true }) {
  const { C, isDark } = useTheme();
  const c = v >= 85 ? C.green : v >= 65 ? C.amber : C.red;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ flex: 1, background: C.bg3, borderRadius: C.radius4, height: 5 }}>
        <div style={{ width: `${v}%`, background: `linear-gradient(90deg, ${c}99, ${c})`, borderRadius: C.radius4, height: 5 }} />
      </div>
      {showLabel && <span style={{ fontSize: 11, fontWeight: 700, color: c, minWidth: 30 }}>{v}%</span>}
    </div>
  );
}

export function Card({ children, style = {}, className = "" }) {
  const { C, isDark } = useTheme();
  return (
    <div className={className} style={{
      background: C.bg1,
      border: `1px solid ${C.b1}`,
      borderRadius: C.radius12, padding: "20px 24px",
      boxShadow: isDark ? C.shadowSm : C.shadowSm,
      transition: "box-shadow 0.2s ease",
      ...style,
    }}>
      {children}
    </div>
  );
}

export function SectionHead({ title, sub, action }) {
  const { C } = useTheme();
  return (
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20 }}>
      <div>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: C.t1, margin: 0 }}>{title}</h2>
        {/* Removed subtext as per user request */}
      </div>
      {action}
    </div>
  );
}

export function KpiCard({ label, value, sub, color, icon, trend, className = "" }) {
  const { C, isDark } = useTheme();
  
  // Select appropriate stroke color: darker variants in light mode for better visibility
  const getStrokeColor = () => {
    if (isDark) return color;
    
    // Light mode: use darker variants for better contrast
    if (color === C.tertiary) return C.tertiaryHov;
    if (color === C.accent) return C.accentHov;
    if (color === C.primary) return C.primaryHov;
    // For other colors (red, green, amber, purple), they're already dark in light mode
    return color;
  };
  
  const strokeColor = getStrokeColor();
  
  return (
    <div className={className} style={{
      background: C.bg1,
      border: `1px solid ${C.b1}`,
      borderRadius: C.radius12,
      padding: "16px 18px 16px 18px",
      position: "relative",
      overflow: "hidden",
      boxShadow: isDark ? C.shadowSm : C.shadowSm,
      borderLeft: `3px solid ${strokeColor}`,
    }}>
      {/* Subtle glow in top-right corner */}
      <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, borderRadius: "50%", background: `${color}08`, pointerEvents: "none" }} />
      <p style={{ fontSize: 11, fontWeight: 600, color: C.t3, textTransform: "uppercase", letterSpacing: 0.8, margin: "0 0 6px" }}>{label}</p>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <p style={{ fontSize: 28, fontWeight: 800, color: C.t1, margin: 0, lineHeight: 1 }}>{value}</p>
        {icon && (
          <div style={{ width: 34, height: 34, borderRadius: C.radius6, background: `${color}14`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Ic n={icon} s={16} c={color} />
          </div>
        )}
      </div>
      {sub && <p style={{ fontSize: 11, color: C.t3, margin: "5px 0 0" }}>{sub}</p>}
    </div>
  );
}

export function Btn({ children, onClick, variant = "primary", icon, size = "md", disabled, style = {} }) {
  const { C } = useTheme();
  const base = {
    display: "inline-flex", alignItems: "center", gap: 7,
    cursor: disabled ? "not-allowed" : "pointer",
    borderRadius: C.radius12, fontWeight: 600,
    opacity: disabled ? 0.4 : 1, transition: "all 0.15s", border: "none",
    whiteSpace: "nowrap",
    fontSize: size === "sm" ? 12 : 13.5,
    padding: size === "sm" ? "6px 14px" : "9px 18px",
  };
  const variants = {
    primary:   { background: C.primary,  color: "#fff",  boxShadow: `0 4px 18px ${C.primaryGlow}`, border: "1px solid transparent" },
    secondary: { background: C.btnSecondaryBg, color: C.btnSecondaryText, border: `1px solid ${C.accent}33` },
    outline:   { background: "transparent", color: C.t1, border: `1px solid ${C.b3}` },
    ghost:     { background: "transparent", color: C.btnGhostText, border: "none" },
    danger:    { background: C.redBg,   color: C.red,   border: `1px solid ${C.red}33` },
    success:   { background: C.greenBg, color: C.green, border: `1px solid ${C.green}33` },
    glass:     { background: "rgba(255,255,255,0.06)", color: "#FFFFFF", border: `1px solid rgba(255,255,255,0.12)` },
  };
  const s = variants[variant];
  return (
    <button onClick={onClick} disabled={disabled} style={{ ...base, ...s, ...style }}>
      {icon && <Ic n={icon} s={14} c={variant === "primary" ? "#fff" : s.color} />}
      {children}
    </button>
  );
}

export function Input({ label, required, placeholder, value, onChange, type = "text", options }) {
  const { C, isDark } = useTheme();
  const fieldStyle = {
    width: "100%", padding: "10px 14px", backgroundColor: C.bg1, border: `1px solid ${C.b2}`,
    borderRadius: C.radius6, fontSize: 13, color: C.t1, outline: "none",
    boxSizing: "border-box", transition: "border 0.2s",
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && (
        <label style={{ fontSize: 12.5, fontWeight: 600, color: C.t1 }}>
          {label} {required && <span style={{ color: C.red, marginLeft: 2 }}>*</span>}
        </label>
      )}
      <div style={{ position: "relative" }}>
        {options ? (
          <>
            <select value={value || ""} onChange={e => onChange(e.target.value)} style={{ ...fieldStyle, appearance: "none", paddingRight: 36 }}>
              <option value="">{placeholder}</option>
              {options.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
            <div style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
              <Ic n="chevronDown" s={14} c={C.iconGray} />
            </div>
          </>
        ) : (
          <input type={type} value={value || ""} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={fieldStyle} />
        )}
      </div>
    </div>
  );
}

export function Page({ children }) {
  const { C } = useTheme();
  return <div style={{ padding: "8px 20px 12px 20px", flex: 1, overflow: "hidden", display: "flex", flexDirection: "column", background: C.bg0 }}>{children}</div>;
}

export function PageHeader({ title, subtitle, actions }) {
  const { C } = useTheme();
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 16 }}>
      <div>
        {title && <h1 style={{ fontSize: 22, fontWeight: 700, color: C.t1, margin: 0 }}>{title}</h1>}
        {subtitle && <p style={{ fontSize: 13, color: C.t3, margin: "4px 0 0" }}>{subtitle}</p>}
      </div>
      {actions && <div style={{ display: "flex", gap: 10, alignItems: "center" }}>{actions}</div>}
    </div>
  );
}
