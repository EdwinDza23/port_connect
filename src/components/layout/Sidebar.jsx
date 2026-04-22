import { useState, useEffect } from "react";
import { useTheme } from "../../constants/ThemeContext";
import { SIDEBAR_ITEMS, DISABLED_SIDEBAR_KEYS } from "../../constants/tokens";
import Ic from "../ui/Ic";

function findParentKey(pg) {
  for (const item of SIDEBAR_ITEMS) {
    if (item.children?.some(c => c.key === pg)) return item.key;
  }
  return null;
}

const ALERTS = { deficiency: 840, findings: 121, requests: 3 };

export default function Sidebar({ pg, go, collapsed }) {
  const { C, isDark } = useTheme();
  const parentKey = findParentKey(pg);

  const [open, setOpen] = useState(() => {
    const k = findParentKey(pg);
    return k ? { [k]: true } : {};
  });

  const [hoveredKey, setHoveredKey] = useState(null);
  const [popupData, setPopupData] = useState(null);
  const [popupPos, setPopupPos] = useState({ top: 0 });

  useEffect(() => {
    if (parentKey && !collapsed) setOpen(o => ({ ...o, [parentKey]: true }));
  }, [parentKey, collapsed]);

  const toggle = (key) => { if (!collapsed) setOpen(o => ({ ...o, [key]: !o[key] })); };
  const isChildActive = (item) => item.children?.some(c => c.key === pg);
  const isDisabled = (key) => DISABLED_SIDEBAR_KEYS.includes(key);
  const handleGo = (key) => { if (!isDisabled(key)) go(key); };

  const handleMouseEnter = (e, item) => {
    if (!collapsed || !item.expandable) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setHoveredKey(item.key);
    setPopupData(item);
    setPopupPos({ top: rect.top });
  };

  const sidebarWidth = collapsed ? 72 : 250;

  return (
    <div style={{
      width: sidebarWidth,
      height: "100vh",
      background: C.sbBg,
      boxShadow: `1px 0 0 ${C.b1}, 0 0 24px rgba(0,0,0,0.4)`,
      display: "flex", flexDirection: "column", flexShrink: 0,
      overflow: "hidden",
      transition: "width 0.35s cubic-bezier(0.4,0,0.2,1)",
      position: "sticky", top: 0,
      zIndex: 100,
    }}>

      {/* Logo */}
      <div style={{
        padding: collapsed ? "20px 17px" : "24px 22px 20px",
        borderBottom: `1px solid ${isDark ? C.b1 : C.b2}`,
        display: "flex", justifyContent: "center",
        position: "sticky", top: 0, zIndex: 10, background: C.sbBg,
      }}>
        <div style={{ position: "relative", width: collapsed ? 38 : "100%", maxWidth: collapsed ? 38 : 165, height: collapsed ? 24 : "auto", overflow: "hidden", transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)" }}>
          <img
            src="https://i.ibb.co/spfrcn7g/rmi-navigator-logo-white-1.png"
            alt="IRI Logo"
            style={{ 
              width: collapsed ? 200 : "100%", 
              height: "auto", 
              display: "block", 
              filter: isDark ? "drop-shadow(0 2px 6px rgba(0,0,0,0.5))" : "invert(1) hue-rotate(180deg) brightness(1.1) contrast(1.1) drop-shadow(0 1px 2px rgba(0,0,0,0.1))", 
              objectFit: collapsed ? "cover" : "contain", 
              objectPosition: "left top", 
              transition: "width 0.35s ease" 
            }}
          />
        </div>
      </div>

      {/* Nav */}
      <div style={{ flex: 1, overflowY: "auto", overflowX: "hidden", padding: collapsed ? "12px 0" : "18px 12px", scrollbarWidth: "thin", scrollbarColor: `${C.b2} transparent` }}>
        {SIDEBAR_ITEMS.map(item => {
          if (!item.expandable) {
            const active = pg === item.key;
            return <FlatItem key={item.key} item={item} active={active} badge={ALERTS[item.key]} C={C} isDark={isDark} collapsed={collapsed} onClick={() => handleGo(item.key)} disabled={isDisabled(item.key)} />;
          }

          const isOpen = !!open[item.key] && !collapsed;
          const hasActiveChild = isChildActive(item);

          return (
            <div key={item.key} style={{ marginBottom: 4, position: "relative" }}
              onMouseEnter={(e) => handleMouseEnter(e, item)}
              onMouseLeave={() => setHoveredKey(null)}
            >
              {/* Parent row */}
              <div
                onClick={() => toggle(item.key)}
                style={{
                  display: "flex", alignItems: "center",
                  justifyContent: collapsed ? "center" : "space-between",
                  padding: collapsed ? "10px 0" : "9px 12px",
                  margin: "1px 0", borderRadius: 8, cursor: "pointer",
                  background: hasActiveChild ? (isDark ? C.sbActive : "transparent") : "transparent",
                  transition: "all 0.15s",
                  borderLeft: hasActiveChild && !collapsed && isDark ? `2px solid ${C.sbIndicator}` : "2px solid transparent",
                  paddingLeft: hasActiveChild && !collapsed && isDark ? 10 : 12,
                }}
                onMouseEnter={e => { if (!hasActiveChild) e.currentTarget.style.background = isDark ? C.sbHover : C.sbHover; }}
                onMouseLeave={e => { if (!hasActiveChild) e.currentTarget.style.background = "transparent"; }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Ic n={item.icon} s={16} c={hasActiveChild ? C.accent : C.sbText} />
                  {!collapsed && (
                    <span style={{
                      fontSize: 13, fontWeight: hasActiveChild ? 700 : 500,
                      color: hasActiveChild ? C.sbTextActive : C.sbText,
                    }}>
                      {item.label}
                    </span>
                  )}
                </div>
                {!collapsed && (
                  <div style={{ transition: "transform 0.25s", transform: isOpen ? "rotate(90deg)" : "rotate(0deg)" }}>
                    <Ic n="chevR" s={12} c={C.sbText} />
                  </div>
                )}
              </div>

              {/* Children — text only, no icons */}
              {!collapsed && (
                <div style={{
                  overflow: "hidden",
                  maxHeight: isOpen ? `${(item.children?.length || 0) * 38}px` : "0px",
                  transition: "max-height 0.28s cubic-bezier(0.4,0,0.2,1)",
                }}>
                  <div style={{ margin: "2px 0 4px 14px", paddingLeft: 16, borderLeft: `1.5px solid ${isDark ? 'rgba(136,182,221,0.18)' : C.b2}` }}>
                    {item.children?.map(child => (
                      <ChildItem
                        key={child.key}
                        child={child}
                        active={pg === child.key}
                        C={C}
                        isDark={isDark}
                        go={handleGo}
                        badge={ALERTS[child.key]}
                        disabled={isDisabled(child.key)}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* User footer */}
      <div style={{
        padding: collapsed ? "12px 8px" : "12px 12px",
        borderTop: `1px solid ${isDark ? C.b1 : C.b2}`,
        position: "sticky", bottom: 0, zIndex: 10, background: C.sbBg,
        display: "flex", flexDirection: "column", gap: 8,
      }}>
        {/* Profile Section */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: collapsed ? "12px 8px" : "12px", borderRadius: 10, background: isDark ? "rgba(136,182,221,0.1)" : "rgba(59,130,246,0.08)", border: `1px solid ${isDark ? "rgba(136,182,221,0.2)" : "rgba(59,130,246,0.15)"}`, cursor: "pointer", transition: "all 0.2s" }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: isDark ? "rgba(136,182,221,0.2)" : C.sbHover, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Ic n="user" s={15} c={isDark ? C.tertiary : C.accent} />
          </div>
          {!collapsed && (
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.sbTextActive }}>IRI</div>
              <div style={{ fontSize: 11, color: isDark ? C.tertiary : C.sbText }}>Manager</div>
            </div>
          )}
        </div>
        
        {/* Logout Button */}
        {!collapsed && (
          <button onClick={() => {}} style={{
            width: "100%", padding: "8px 12px", borderRadius: 8, 
            background: "none", border: `1px solid ${C.red}33`,
            color: C.red, fontSize: 13, fontWeight: 500,
            cursor: "pointer", transition: "all 0.2s",
            display: "flex", alignItems: "center", justifyContent: "center",
            textAlign: "center",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = isDark ? `rgba(239,68,68,0.1)` : `rgba(239,68,68,0.08)`; }}
          onMouseLeave={e => { e.currentTarget.style.background = "none"; }}
          >
            Logout
          </button>
        )}
      </div>

      {/* Collapsed popup */}
      {collapsed && hoveredKey && popupData && (
        <div
          onMouseEnter={() => setHoveredKey(popupData.key)}
          onMouseLeave={() => setHoveredKey(null)}
          style={{
            position: "fixed", left: 68, top: popupPos.top,
            width: 210, background: C.sbBg,
            border: `1px solid ${C.b2}`,
            borderRadius: 12, padding: "10px 8px",
            boxShadow: isDark ? `0 10px 40px rgba(0,0,0,0.6)` : `0 10px 40px rgba(0,0,0,0.1)`,
            zIndex: 9999999,
          }}
        >
          <div style={{ fontSize: 10.5, fontWeight: 700, color: C.t4, padding: "0 10px 8px", textTransform: "uppercase", letterSpacing: 1 }}>
            {popupData.label}
          </div>
          {popupData.children?.map(child => {
            const active = pg === child.key;
            return (
              <div key={child.key}
                onClick={() => { handleGo(child.key); setHoveredKey(null); }}
                style={{
                  padding: "9px 12px", borderRadius: 8, cursor: "pointer",
                  background: active ? (isDark ? `rgba(136,182,221,0.15)` : C.sbActive) : "transparent",
                  transition: "all 0.15s",
                }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = isDark ? "rgba(255,255,255,0.05)" : C.sbHover; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}
              >
                <span style={{ fontSize: 13, color: active ? (isDark ? C.tertiary : C.accent) : C.sbText, fontWeight: active ? 600 : 400 }}>
                  {child.label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* Parent-level flat nav item (no children) */
function FlatItem({ item, active, badge, C, isDark, onClick, collapsed, disabled }) {
  return (
    <div
      onClick={() => { if (!disabled) onClick(); }}
      title={collapsed ? item.label : ""}
      style={{
        display: "flex", alignItems: "center",
        justifyContent: collapsed ? "center" : "space-between",
        padding: collapsed ? "10px 0" : "9px 12px",
        margin: "1px 0", borderRadius: 8, cursor: "pointer",
        background: active ? (isDark ? `rgba(136,182,221,0.14)` : C.sbActive) : "transparent",
        transition: "all 0.15s", position: "relative",
        borderLeft: active && !collapsed && isDark ? `2px solid ${C.sbIndicator}` : "2px solid transparent",
        paddingLeft: active && !collapsed && isDark ? 10 : 12,
      }}
      onMouseEnter={e => { if (!active) e.currentTarget.style.background = isDark ? "rgba(255,255,255,0.05)" : C.sbHover; }}
      onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Ic n={item.icon} s={16} c={active ? (isDark ? C.tertiary : C.accent) : C.sbText} />
        {!collapsed && (
          <span style={{ fontSize: 13, fontWeight: active ? 700 : 500, color: active ? C.sbTextActive : C.sbText }}>
            {item.label}
          </span>
        )}
      </div>
      {badge && !collapsed && (
        <span style={{ background: C.redBg, color: C.red, fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 99, border: `1px solid ${C.red}33` }}>
          {badge}
        </span>
      )}
      {badge && collapsed && (
        <div style={{ position: "absolute", top: 9, right: 16, width: 7, height: 7, borderRadius: "50%", background: C.red, border: `2px solid ${C.sbBg}` }} />
      )}
    </div>
  );
}

/* Child item — text only, no icon */
function ChildItem({ child, active, C, isDark, go, badge, disabled }) {
  return (
    <div
      onClick={() => { if (!disabled) go(child.key); }}
      style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "7px 10px", margin: "1px 0",
        borderRadius: "0 8px 8px 0", cursor: "pointer",
        background: active ? (isDark ? `rgba(136,182,221,0.14)` : C.sbActive) : "transparent",
        transition: "all 0.13s",
      }}
      onMouseEnter={e => { if (!active) e.currentTarget.style.background = isDark ? "rgba(255,255,255,0.04)" : C.sbHover; }}
      onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}
    >
      <span style={{
        fontSize: 12.5,
        fontWeight: active ? 700 : 500,
        color: active ? (isDark ? C.tertiary : C.accent) : C.sbText,
        paddingLeft: 2,
      }}>
        {child.label}
      </span>
      {badge && (
        <span style={{ background: C.redBg, color: C.red, fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: 99, border: `1px solid ${C.red}33` }}>
          {badge}
        </span>
      )}
    </div>
  );
}
