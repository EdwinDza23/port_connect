// ─── DARK THEME — True Black + Blue Tiers ──────────────────────────────────
const DARK = {
  // ─── Foundation (True Black Surfaces) ─────────────────────────────────────
  bg0: "#050608",                          // True near-black app background
  bg1: "#0C0F15",                          // Cards, panels
  bg2: "#141820",                          // Elevated sections, topbar
  bg3: "#1C2130",                          // Interactive elements, inputs
  bg4: "#252B3C",                          // Highest elevation
  bgGlass: "rgba(12, 15, 21, 0.95)",       // Glass overlay

  // ─── Borders (Black Tints) ─────────────────────────────────────────────────
  b1: "rgba(255,255,255,0.07)",            // Subtle divider
  b2: "rgba(255,255,255,0.11)",            // Panel outlines
  b3: "rgba(255,255,255,0.18)",            // Prominent borders
  bAccent: "rgba(136, 182, 221, 0.22)",    // Light-blue accent border

  // ─── Typography ────────────────────────────────────────────────────────────
  t1: "#EEF1F6",                           // Headings, key data
  t2: "#C8D0DC",                           // Supporting text
  t3: "#7E8EA3",                           // Labels, metadata
  t4: "#4A5468",                           // Disabled / muted
  iconGray: "#8FA3C8",                     // Input field icons (visible in dark mode)

  // ─── PRIMARY — Mid Blue (changed to match #3985C6) ───────────────────────────────────
  primary:      "#3985C6",
  primaryHov:   "#2E6A9E",
  primaryGlow:  "rgba(57, 133, 198, 0.28)",
  primaryMid:   "rgba(57, 133, 198, 0.15)",
  primarySoft:  "rgba(57, 133, 198, 0.07)",
  primaryLight: "rgba(57, 133, 198, 0.10)",

  // ─── SECONDARY — Mid Blue (brand accent) ──────────────────────────────────
  accent:      "#3985C6",
  accentHov:   "#2E6A9E",
  accentGlow:  "rgba(57, 133, 198, 0.28)",
  accentMid:   "rgba(57, 133, 198, 0.15)",
  accentSoft:  "rgba(57, 133, 198, 0.07)",
  accentLight: "rgba(57, 133, 198, 0.10)",

  // ─── TERTIARY — Light Blue (highlights, table headers) ────────────────────
  tertiary:     "#88B6DD",
  tertiaryHov:  "#6EA2CF",
  tertiaryGlow: "rgba(136, 182, 221, 0.22)",
  tertiaryMid:  "rgba(136, 182, 221, 0.12)",
  tertiarySoft: "rgba(136, 182, 221, 0.06)",

  // ─── Semantic / Status ─────────────────────────────────────────────────────
  green:  "#22C55E",  greenBg:  "rgba(34, 197, 94, 0.12)",
  amber:  "#F59E0B",  amberBg:  "rgba(245, 158, 11, 0.12)",
  red:    "#EF4444",  redBg:    "rgba(239, 68, 68, 0.12)",
  blue:   "#3985C6",  blueBg:   "rgba(57, 133, 198, 0.12)",
  purple: "#A78BFA",  purpleBg: "rgba(167, 139, 250, 0.12)",
  teal:   "#2DD4BF",  tealBg:   "rgba(45, 212, 191, 0.12)",

  // ─── Sidebar ───────────────────────────────────────────────────────────────
  sbBg:         "#020408",
  sbActive:     "#0C0F15",
  sbHover:      "#07090F",
  sbIndicator:  "#3985C6",
  sbText:       "#63748A",
  sbTextActive: "#EEF1F6",

  // ─── Topbar ────────────────────────────────────────────────────────────────
  topbarBg:          "#08090E",
  topbarText:        "#EEF1F6",
  topbarIcon:        "#88B6DD",
  topbarIconHoverBg: "rgba(255,255,255,0.07)",
  topbarBorder:      "rgba(255,255,255,0.07)",

  // ─── Table ─────────────────────────────────────────────────────────────────
  tableHeaderBg:   "#526D85",
  tableHeaderText: "#FFFFFF",
  tableRowBg:      "rgba(255,255,255,0.02)",
  tableRowHover:   "rgba(255,255,255,0.05)",
  tableBorder:     "rgba(255,255,255,0.07)",

  // ─── Buttons ───────────────────────────────────────────────────────────────
  btnSecondaryBg:   "rgba(57, 133, 198, 0.15)",
  btnSecondaryText: "#88B6DD",
  btnGhostText:     "#88B6DD",

  // ─── Effects & Radius ──────────────────────────────────────────────────────
  shadow:     "0 8px 32px rgba(0,0,0,0.75), 0 2px 8px rgba(0,0,0,0.55)",
  shadowSm:   "0 2px 12px rgba(0,0,0,0.45)",
  shadowBlue: "0 4px 24px rgba(57,133,198,0.18)",
  glass: "blur(14px) saturate(180%)",
  radius4: 4, radius6: 6, radius12: 12,
};

// ─── LIGHT THEME — Soft White + Same Blue Tiers ────────────────────────────
const LIGHT = {
  // ─── Foundation ────────────────────────────────────────────────────────────
  bg0: "#F1F4F8",
  bg1: "#FFFFFF",
  bg2: "#EAEEf4",
  bg3: "#E2E7F0",
  bg4: "#D6DDEA",
  bgGlass: "rgba(255, 255, 255, 0.95)",

  // ─── Borders ───────────────────────────────────────────────────────────────
  b1: "#E0E6EF",
  b2: "#D0D8E8",
  b3: "#B8C4D6",
  bAccent: "rgba(57, 133, 198, 0.18)",

  // ─── Typography ────────────────────────────────────────────────────────────
  t1: "#0A0C12",
  t2: "#222840",
  t3: "#506080",
  t4: "#A8B4C8",
  iconGray: "#64748B",                     // Input field icons (visible in light mode)

  // ─── PRIMARY — Mid Blue (changed to match #3985C6) ───────────────────────────────────
  primary:      "#3985C6",
  primaryHov:   "#2E6A9E",
  primaryGlow:  "rgba(57, 133, 198, 0.18)",
  primaryMid:   "rgba(57, 133, 198, 0.10)",
  primarySoft:  "rgba(57, 133, 198, 0.06)",
  primaryLight: "#D5E7F6",

  // ─── SECONDARY — Mid Blue ──────────────────────────────────────────────────
  accent:      "#3985C6",
  accentHov:   "#2E6A9E",
  accentGlow:  "rgba(57, 133, 198, 0.18)",
  accentMid:   "rgba(57, 133, 198, 0.10)",
  accentSoft:  "rgba(57, 133, 198, 0.05)",
  accentLight: "#D5E7F6",

  // ─── TERTIARY — Light Blue ─────────────────────────────────────────────────
  tertiary:     "#88B6DD",
  tertiaryHov:  "#6EA2CF",
  tertiaryGlow: "rgba(136, 182, 221, 0.18)",
  tertiaryMid:  "rgba(136, 182, 221, 0.10)",
  tertiarySoft: "rgba(136, 182, 221, 0.05)",

  // ─── Semantic / Status ─────────────────────────────────────────────────────
  green:  "#16A34A",  greenBg:  "rgba(22, 163, 74, 0.10)",
  amber:  "#D97706",  amberBg:  "rgba(217, 119, 6, 0.10)",
  red:    "#DC2626",  redBg:    "rgba(220, 38, 38, 0.10)",
  blue:   "#3985C6",  blueBg:   "rgba(57, 133, 198, 0.10)",
  purple: "#7C3AED",  purpleBg: "rgba(124, 58, 237, 0.10)",
  teal:   "#0D9488",  tealBg:   "rgba(13, 148, 136, 0.10)",

  // ─── Sidebar — Light gray/blue base in light mode ──────────────────────────
  sbBg:         "#F4F7FB",
  sbActive:     "#DFE8F2",
  sbHover:      "#EBF0F6",
  sbIndicator:  "transparent",
  sbText:       "#2D3748",
  sbTextActive: "#0A0C13",

  // ─── Topbar — remains dark ──────────────────────────────────────────────────
  topbarBg:          "#141924",
  topbarText:        "#EEF1F6",
  topbarIcon:        "#88B6DD",
  topbarIconHoverBg: "rgba(255,255,255,0.08)",
  topbarBorder:      "rgba(255,255,255,0.04)",

  // ─── Table ─────────────────────────────────────────────────────────────────
  tableHeaderBg:        "#88B6DD",
  tableHeaderText:      "#05070B",
  tableRowBg:           "#FFFFFF",
  tableRowAltBg:        "#F7FAFD",
  tableRowHover:        "#EBF3FA",
  tableBorder:          "#E0E6EF",
  tableContainerBg:     "#FFFFFF",
  tableContainerBorder: "#E0E6EF",
  tableContainerRadius: 12,

  // ─── Buttons ───────────────────────────────────────────────────────────────
  btnSecondaryBg:   "#D5E7F6",
  btnSecondaryText: "#1E3A6B",
  btnGhostText:     "#3985C6",

  // ─── Effects & Radius ──────────────────────────────────────────────────────
  shadow:     "0 4px 20px rgba(10,20,40,0.10), 0 1px 4px rgba(10,20,40,0.06)",
  shadowSm:   "0 1px 6px rgba(10,20,40,0.07)",
  shadowBlue: "0 4px 20px rgba(30,58,107,0.14)",
  sbShadow:   "3px 0 14px rgba(0,0,0,0.22)",
  glass: "blur(14px) saturate(180%)",
  radius4: 4, radius6: 6, radius12: 12,
};

export const getTheme = (isDark) => isDark ? DARK : LIGHT;

// Default export — always dark
export const C = DARK;

export const DISABLED_SIDEBAR_KEYS = [];

export const GLOBAL_CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Product Sans', 'Google Sans', sans-serif; }
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(136,182,221,0.3); border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: rgba(136,182,221,0.5); }
  input, select, textarea, button { font-family: 'Product Sans', 'Google Sans', sans-serif; }
  select { color-scheme: dark; }
  option { background-color: #1a1f2e; color: #e5e7eb; }
  option:checked { background: linear-gradient(#4B7DBE 0%, #4B7DBE 100%); color: #fff; }
  @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
  @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:.4;} }
  @keyframes shimmer { 0%{background-position:-200% 0;} 100%{background-position:200% 0;} }
  @keyframes spin { from{transform:rotate(0deg);} to{transform:rotate(360deg);} }
  .fade-up   { animation: fadeUp 0.35s ease both; }
  .fade-up-1 { animation: fadeUp 0.35s 0.05s ease both; }
  .fade-up-2 { animation: fadeUp 0.35s 0.10s ease both; }
  .fade-up-3 { animation: fadeUp 0.35s 0.15s ease both; }
  .fade-up-4 { animation: fadeUp 0.35s 0.20s ease both; }
  .fade-up-5 { animation: fadeUp 0.35s 0.25s ease both; }
  .main-content-scroll { scroll-behavior: smooth; }
`;

// Hierarchical sidebar nav — parents with optional children[] act as accordion groups
export const SIDEBAR_ITEMS = [
  { key: "dashboard",       label: "Dashboard",            icon: "dashboard" },
  { key: "company",         label: "Company List",          icon: "company"   },
  {
    key: "fleet", label: "Fleet Overview", icon: "vessel", expandable: true,
    children: [
      { key: "vesselDetail",  label: "Vessel Details",          icon: "vessel"    },
      { key: "inspection",    label: "Inspection",               icon: "inspect"   },
      { key: "deficiency",    label: "Deficiency Details",       icon: "deficiency"},
      { key: "audit",         label: "Audit",                    icon: "audit"     },
      { key: "findings",      label: "Findings",                 icon: "findings"  },
      { key: "certificates",  label: "Certificates",             icon: "cert"      },
      { key: "statutory",     label: "RMI Statutory Documents",  icon: "statutory" },
    ],
  },
  {
    key: "submitRequest", label: "Submit Request", icon: "submitReq", expandable: true,
    children: [
      { key: "submitInspection", label: "Inspection",       icon: "inspect"  },
      { key: "requests",         label: "List of Requests", icon: "requests" },
    ],
  },
  { key: "schedule",    label: "Schedules",    icon: "schedule"   },
  { key: "analytics",  label: "BI Analytics", icon: "analytics"  },
  {
    key: "maintenance", label: "Maintenance", icon: "maintenance", expandable: true,
    children: [
      { key: "internalUsers", label: "Users", icon: "userPlus" },
      { key: "roles",         label: "Roles & Access",  icon: "shield"   },
      { key: "clientAdmins",  label: "Client Admins",   icon: "company"  },
      { key: "blockedIps",    label: "Blocked IPs",     icon: "alert"    },
    ],
  },
];

// Kept for any legacy references
export const NAV = SIDEBAR_ITEMS;
export const NAV_GROUPS = [];

export const PAGE_LABELS = {
  dashboard:        "Dashboard",
  vesselDetail:     "Vessel Details",
  fleet:            "Fleet Overview",
  company:          "Company List",
  inspection:       "Inspection",
  deficiency:       "Deficiency Details",
  audit:            "Audit",
  findings:         "Finding Details",
  certificates:     "Certificates",
  statutory:        "RMI Statutory Documents",
  submitRequest:    "Submit Request",
  submitInspection: "Inspection",
  requests:         "List of Requests",
  schedule:         "Schedules",
  analytics:        "BI Analytics",
  maintenance:      "System Control",
  internalUsers:    "Users",
  roles:            "Roles & Access",
  clientAdmins:     "Client Admins",
  blockedIps:       "Blocked IPs",
  vessels:          "Fleet Overview",
};
