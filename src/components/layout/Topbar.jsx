import { useTheme } from "../../constants/ThemeContext";
import { PAGE_LABELS } from "../../constants/tokens";
import Ic from "../ui/Ic";

function ThemeToggle({ isDark, toggle, C }) {
  return (
    <button
      onClick={toggle}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      style={{
        width: 34, height: 34, borderRadius: C.radius12,
        background: "rgba(255,255,255,0.06)", 
        border: `1px solid rgba(255,255,255,0.12)`,
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer", transition: "all 0.2s", flexShrink: 0,
      }}
      onMouseEnter={e => { e.currentTarget.style.background = C.topbarIconHoverBg; }}
      onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
    >
      {isDark ? (
        /* Sun icon */
        <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={C.amber} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
      ) : (
        /* Moon icon */
        <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={C.topbarIcon} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  );
}

export default function Topbar({ pg, back, isDark, toggleTheme, toggleSidebar, collapsed, titleOverride, actions, kpis }) {
  const { C } = useTheme();
  return (
    <div style={{
      background: C.topbarBg,
      borderBottom: `1px solid ${C.topbarBorder}`,
      display: "flex", flexDirection: "column",
      flexShrink: 0,
      zIndex: 100,
      boxShadow: C.shadowSm,
    }}>
      <div style={{
        height: 64, display: "flex", alignItems: "center", padding: "0 24px", gap: 16,
      }}>
      <button 
        onClick={toggleSidebar}
        style={{
          width: 36, height: 36, borderRadius: C.radius12, 
          background: "rgba(255,255,255,0.06)", 
          border: `1px solid rgba(255,255,255,0.12)`,
          display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
          transition: "all 0.2s ease",
        }}
        onMouseEnter={e => { e.currentTarget.style.background = C.topbarIconHoverBg; }}
        onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
      >
        <Ic n={collapsed ? "menu" : "indent"} s={16} c={C.topbarIcon} />
      </button>

      <span style={{ 
        fontSize: 18, 
        fontWeight: 700, 
        color: C.topbarText,
        letterSpacing: -0.2,
      }}>
        {titleOverride || PAGE_LABELS[pg] || pg}
      </span>
      <div style={{ flex: 1 }} />
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>

        {/* Actions at the left end */}
        {actions && <div style={{ display: "flex", alignItems: "center", gap: 10, paddingRight: 10, borderRight: `1px solid ${C.topbarBorder}`, animation: "fadeIn 0.2s ease" }}>{actions}</div>}

        <ThemeToggle isDark={isDark} toggle={toggleTheme} C={C} />
        <div style={{
          width: 36, height: 36, borderRadius: C.radius12, 
          background: "rgba(255,255,255,0.06)", 
          border: `1px solid rgba(255,255,255,0.12)`,
          display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative",
          transition: "all 0.2s ease",
        }}
          onMouseEnter={e => { e.currentTarget.style.background = C.topbarIconHoverBg; }}
          onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
        >
          <Ic n="bell" s={16} c={C.topbarIcon} />
          <span style={{ position: "absolute", top: 8, right: 8, width: 8, height: 8, borderRadius: "50%", background: C.red, border: `2px solid ${C.topbarBg}` }} />
        </div>
      </div>
      </div>
    </div>
  );
}
