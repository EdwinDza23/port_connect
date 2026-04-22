
import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════
   GLOBAL STYLES
═══════════════════════════════════════════════════════ */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Outfit', sans-serif; background: #060E1F; color: #E2E8F0; }
  ::-webkit-scrollbar { width: 4px; height: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(100,120,180,0.25); border-radius: 4px; }
  input, select, textarea { font-family: 'Outfit', sans-serif; }
  button { font-family: 'Outfit', sans-serif; }
  @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
  @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:.4;} }
  @keyframes shimmer { 0%{background-position:-200% 0;} 100%{background-position:200% 0;} }
  @keyframes spin { from{transform:rotate(0deg);} to{transform:rotate(360deg);} }
  .fade-up { animation: fadeUp 0.35s ease both; }
  .fade-up-1 { animation: fadeUp 0.35s 0.05s ease both; }
  .fade-up-2 { animation: fadeUp 0.35s 0.10s ease both; }
  .fade-up-3 { animation: fadeUp 0.35s 0.15s ease both; }
  .fade-up-4 { animation: fadeUp 0.35s 0.20s ease both; }
  .fade-up-5 { animation: fadeUp 0.35s 0.25s ease both; }
`;

/* ═══════════════════════════════════════════════════════
   DESIGN TOKENS
═══════════════════════════════════════════════════════ */
const C = {
  // Backgrounds
  bg0: "#060E1F",           // deepest bg
  bg1: "#0C1830",           // sidebar
  bg2: "#0F1F3A",           // cards
  bg3: "#142345",           // elevated cards
  bg4: "#1A2A52",           // hover states
  bgGlass: "rgba(15,31,58,0.7)",

  // Borders
  b1: "rgba(100,140,220,0.08)",
  b2: "rgba(100,140,220,0.14)",
  b3: "rgba(100,140,220,0.22)",
  bAccent: "rgba(82,130,255,0.35)",

  // Text
  t1: "#F0F4FF",            // primary
  t2: "#8FA3C8",            // secondary
  t3: "#4A6080",            // muted
  t4: "#2A3A55",            // ghost

  // Accent
  accent: "#3B6EFF",
  accentHov: "#2D5FEE",
  accentGlow: "rgba(59,110,255,0.2)",
  accentMid: "rgba(59,110,255,0.12)",
  accentSoft: "rgba(59,110,255,0.07)",

  // Semantic
  green: "#22D3A4",   greenBg: "rgba(34,211,164,0.1)",   greenT: "#22D3A4",
  amber: "#F5A623",   amberBg: "rgba(245,166,35,0.1)",   amberT: "#F5A623",
  red:   "#FF4D6A",   redBg:   "rgba(255,77,106,0.1)",   redT:   "#FF4D6A",
  blue:  "#4DB8FF",   blueBg:  "rgba(77,184,255,0.1)",   blueT:  "#4DB8FF",
  purple:"#A78BFA",   purpleBg:"rgba(167,139,250,0.1)",  purpleT:"#A78BFA",
  teal:  "#2DD4BF",   tealBg:  "rgba(45,212,191,0.1)",   tealT:  "#2DD4BF",
};

/* ═══════════════════════════════════════════════════════
   MOCK DATA
═══════════════════════════════════════════════════════ */
const VESSELS = [
  { id:1, name:"ELISA 1",          on:"9065", imo:"9123456", type:"Bulk Carrier",  flag:"Marshall Islands", status:"Active",   company:"Norbulk Shipping UK",       lastInsp:"05-Aug-2024", compliance:87, issues:3,  inspections:12, gt:45200, built:2018, class:"Bureau Veritas" },
  { id:2, name:"GENCO TIBERIUS",   on:"9961", imo:"9234567", type:"Oil Tanker",    flag:"Marshall Islands", status:"Active",   company:"Columbia Shipmanagement",   lastInsp:"15-Aug-2024", compliance:92, issues:1,  inspections:8,  gt:81400, built:2016, class:"Lloyd's Register" },
  { id:3, name:"LMZ TITAN",        on:"4090", imo:"9345678", type:"Bulk Carrier",  flag:"Marshall Islands", status:"Active",   company:"Fleet Management Ltd",      lastInsp:"27-Aug-2024", compliance:78, issues:5,  inspections:15, gt:52100, built:2014, class:"DNV GL" },
  { id:4, name:"RALPH COFFMAN",    on:"3637", imo:"9456789", type:"Cargo Ship",    flag:"Marshall Islands", status:"Due Soon", company:"Seanergy Shipmanagement",   lastInsp:"12-Sep-2024", compliance:65, issues:7,  inspections:20, gt:29800, built:2011, class:"ABS" },
  { id:5, name:"PACIFIC TOPAZ",    on:"9205", imo:"9567890", type:"Oil Tanker",    flag:"Marshall Islands", status:"Overdue",  company:"Anglo-Eastern Tanker",      lastInsp:"03-Feb-2025", compliance:55, issues:11, inspections:18, gt:98700, built:2009, class:"Class NK" },
  { id:6, name:"GLORIUSHIP",       on:"6629", imo:"9678901", type:"Bulk Carrier",  flag:"Marshall Islands", status:"Active",   company:"VG Shipmanagement",         lastInsp:"22-Mar-2025", compliance:95, issues:0,  inspections:9,  gt:38600, built:2020, class:"Bureau Veritas" },
  { id:7, name:"ARACENA CARRIER",  on:"9577", imo:"9789012", type:"Cargo Ship",    flag:"Marshall Islands", status:"Active",   company:"Fair Field Shipping",       lastInsp:"14-May-2025", compliance:88, issues:2,  inspections:11, gt:22400, built:2019, class:"DNV GL" },
  { id:8, name:"ASIAN ISLAND",     on:"9221", imo:"9890123", type:"Cargo Ship",    flag:"Marshall Islands", status:"Active",   company:"Fair Field Shipping Co.",   lastInsp:"01-Jun-2025", compliance:91, issues:1,  inspections:7,  gt:18900, built:2021, class:"Lloyd's Register" },
  { id:9, name:"MAREM",            on:"9904", imo:"9901234", type:"Bulk Carrier",  flag:"Marshall Islands", status:"Due Soon", company:"VG Shipmanagement S.A.",    lastInsp:"14-May-2025", compliance:72, issues:4,  inspections:14, gt:61200, built:2013, class:"ABS" },
  { id:10,name:"PACIFIC DORODCHI", on:"6921", imo:"9012345", type:"Oil Tanker",    flag:"Marshall Islands", status:"Active",   company:"Fleet Management Limited",  lastInsp:"04-Aug-2024", compliance:83, issues:2,  inspections:10, gt:74300, built:2017, class:"Class NK" },
];

const INSPECTIONS = [
  { id:1, vessel:"ELISA 1",         type:"Annual",         port:"Rotterdam",    country:"Netherlands", date:"05-Aug-2024", inspector:"James Hartley",   status:"Closed",   deficiencies:3, findings:1 },
  { id:2, vessel:"GENCO TIBERIUS",  type:"Semi-Annual",    port:"Singapore",    country:"Singapore",   date:"15-Aug-2024", inspector:"Maria Santos",    status:"Closed",   deficiencies:1, findings:0 },
  { id:3, vessel:"LMZ TITAN",       type:"Annual",         port:"Hamburg",      country:"Germany",     date:"27-Aug-2024", inspector:"James Hartley",   status:"Closed",   deficiencies:5, findings:2 },
  { id:4, vessel:"RALPH COFFMAN",   type:"Semi-Annual",    port:"Le Havre",     country:"France",      date:"12-Sep-2024", inspector:"Ana Kovács",      status:"Open",     deficiencies:7, findings:3 },
  { id:5, vessel:"PACIFIC TOPAZ",   type:"MLC-Interim",    port:"Piraeus",      country:"Greece",      date:"03-Feb-2025", inspector:"Carlos Ruiz",     status:"Open",     deficiencies:11,findings:4 },
  { id:6, vessel:"GLORIUSHIP",      type:"ISM-Intermediate",port:"Antwerp",     country:"Belgium",     date:"22-Mar-2025", inspector:"James Hartley",   status:"Closed",   deficiencies:0, findings:0 },
  { id:7, vessel:"ARACENA CARRIER", type:"Annual",         port:"Busan",        country:"South Korea", date:"14-May-2025", inspector:"Yuki Tanaka",     status:"Closed",   deficiencies:2, findings:1 },
  { id:8, vessel:"ASIAN ISLAND",    type:"Semi-Annual",    port:"Felixstowe",   country:"UK",          date:"01-Jun-2025", inspector:"Maria Santos",    status:"Closed",   deficiencies:1, findings:0 },
];

const DEFICIENCIES = [
  { id:1, on:"9065", vessel:"ELISA 1",        inspType:"Annual",      category:"Deck & Hull",         description:"Hull heavily fouled below waterline",           issued:"05-Aug-2024", due:"-",          status:"Open",   doc:true  },
  { id:2, on:"9065", vessel:"ELISA 1",        inspType:"Annual",      category:"Crew Accommodations", description:"Gym room not properly lighted",                  issued:"05-Aug-2024", due:"-",          status:"Open",   doc:false },
  { id:3, on:"9065", vessel:"ELISA 1",        inspType:"Annual",      category:"Fire Protection",     description:"Defective door in galley to be rectified",       issued:"05-Aug-2024", due:"30-Oct-2024",status:"Open",   doc:true  },
  { id:4, on:"9961", vessel:"GENCO TIBERIUS", inspType:"Annual",      category:"Lifesaving",          description:"Forward/aft master links worn on both lifeboats", issued:"15-Aug-2024", due:"-",          status:"Open",   doc:false },
  { id:5, on:"4090", vessel:"LMZ TITAN",      inspType:"Annual",      category:"Machinery",           description:"M/E no2 cylinder PCO outlet sensor not working",  issued:"27-Aug-2024", due:"-",          status:"Open",   doc:false },
  { id:6, on:"3637", vessel:"RALPH COFFMAN",  inspType:"Semi-Annual", category:"Firefighting Equip.", description:"Foam monitor butterfly valve severely corroded",   issued:"12-Sep-2024", due:"-",          status:"Open",   doc:true  },
  { id:7, on:"9205", vessel:"PACIFIC TOPAZ",  inspType:"MLC-Interim", category:"Lifesaving",          description:"Lifebuoys need repainting and restenciling",      issued:"03-Feb-2025", due:"30-Apr-2025",status:"Open",   doc:false },
  { id:8, on:"9065", vessel:"ELISA 1",        inspType:"Semi-Annual", category:"ISM",                 description:"Safety management docs incomplete",               issued:"10-Feb-2024", due:"10-Apr-2024",status:"Closed", doc:true  },
];

const FINDINGS = [
  { id:1, on:"9246", vessel:"AIFANOURIOS",   type:"ISM-Initial",   cat:"MNC", element:"8.2",  status:"Plan Accepted",        due:"06-Feb-2023 - VERIFY/CLOSE" },
  { id:2, on:"9246", vessel:"AIFANOURIOS",   type:"ISM-Initial",   cat:"NC",  element:"45.67",status:"Plan Accepted",        due:"INTERMEDIATE AUDIT" },
  { id:3, on:"3357", vessel:"AL MAFYAR",     type:"ISM-Initial",   cat:"MNC", element:"1.4.5",status:"Downgraded",           due:"02-Mar-2023 - PLAN ACCEPTED" },
  { id:4, on:"4411", vessel:"ARUNA CIHAN",   type:"ISM-Interim",   cat:"NC",  element:"1.4.5",status:"Open",                 due:"28-Jan-2023 - PLAN ACCEPTED" },
  { id:5, on:"8897", vessel:"ASIAN GRACIAS", type:"ISM-Initial",   cat:"MNC", element:"1.4.5",status:"Downgraded",           due:"15-Dec-2022 - PLAN ACCEPTED" },
  { id:6, on:"8897", vessel:"ASIAN GRACIAS", type:"ISPS-Initial",  cat:"MF",  element:"12.30",status:"Downgraded (Comp.Rest)",due:"15-Dec-2022 - PLAN ACCEPTED" },
];

const CERTIFICATES = [
  { id:1, vessel:"ELISA 1",       on:"9065", type:"Safety Construction",    issueDate:"12-Jan-2022", expiryDate:"12-Jan-2027", status:"Valid",    location:"Rotterdam" },
  { id:2, vessel:"ELISA 1",       on:"9065", type:"Safety Equipment",       issueDate:"12-Jan-2022", expiryDate:"12-Jan-2027", status:"Valid",    location:"Rotterdam" },
  { id:3, vessel:"GENCO TIBERIUS",on:"9961", type:"International Tonnage",  issueDate:"04-Mar-2016", expiryDate:"-",           status:"Valid",    location:"Majuro" },
  { id:4, vessel:"LMZ TITAN",     on:"4090", type:"Load Line Certificate",  issueDate:"15-May-2023", expiryDate:"15-May-2028", status:"Valid",    location:"Hamburg" },
  { id:5, vessel:"RALPH COFFMAN", on:"3637", type:"MARPOL IOPP",            issueDate:"08-Nov-2021", expiryDate:"08-Nov-2026", status:"Due Soon", location:"Piraeus" },
  { id:6, vessel:"PACIFIC TOPAZ", on:"9205", type:"CLC Certificate",        issueDate:"01-Feb-2020", expiryDate:"01-Feb-2025", status:"Expired",  location:"Athens" },
  { id:7, vessel:"GLORIUSHIP",    on:"6629", type:"ISM DOC",                issueDate:"22-Sep-2022", expiryDate:"22-Sep-2027", status:"Valid",    location:"Antwerp" },
  { id:8, vessel:"ARACENA CARRIER",on:"9577",type:"ISPS Certificate",       issueDate:"03-Jul-2023", expiryDate:"03-Jul-2028", status:"Valid",    location:"Busan" },
];

const REQUESTS = [
  { id:1, vessel:"TOMINI ALIZE",    on:"6477", surveyType:"Special - QCB",  country:"Antigua",    port:"St. John's",       preferred:"10-Oct-2025", status:"Pending Approval", type:"Bulk Carrier",   inspector:"Rishi Mehrotra"     },
  { id:2, vessel:"ALPHA TREASURE",  on:"9506", surveyType:"Initial",        country:"Albania",    port:"Durazzo",          preferred:"26-Sep-2025", status:"Pending Approval", type:"Bulk Carrier",   inspector:"Abelardo Peredo"    },
  { id:3, vessel:"AALTO",           on:"70869",surveyType:"Follow-Up",      country:"Albania",    port:"Albania",          preferred:"26-Dec-2024", status:"Pending Approval", type:"Yacht Motor",    inspector:"-"                  },
  { id:4, vessel:"HOSANGER",        on:"9774", surveyType:"Semi-Annual",    country:"Albania",    port:"All Albania Ports",preferred:"26-Nov-2024", status:"Approved",         type:"General Cargo",  inspector:"-"                  },
  { id:5, vessel:"PACIFIC TOPAZ",   on:"9205", surveyType:"MLC Intermediate",country:"Netherlands",port:"Rotterdam",      preferred:"15-Jan-2025", status:"Completed",        type:"Oil Tanker",     inspector:"Maria Santos"       },
  { id:6, vessel:"GLORIUSHIP",      on:"6629", surveyType:"ISM Intermediate",country:"Singapore", port:"Singapore",        preferred:"05-Mar-2025", status:"Draft",            type:"Bulk Carrier",   inspector:"-"                  },
  { id:7, vessel:"ELISA 1",         on:"9065", surveyType:"Annual",         country:"Netherlands",port:"Rotterdam",        preferred:"20-Aug-2025", status:"Approved",         type:"Bulk Carrier",   inspector:"James Hartley"      },
  { id:8, vessel:"MAREM",           on:"9904", surveyType:"ISM Intermediate",country:"Singapore", port:"Singapore",        preferred:"14-Nov-2025", status:"Pending Approval", type:"Bulk Carrier",   inspector:"-"                  },
];

const SCHEDULES = [
  { id:1, vessel:"ARACENA CARRIER",  on:"9577", type:"ISM-Intermediate",  nextDue:"26-May-2003", extended:"-",  company:"Norbulk Shipping UK Ltd.",    window:"26-May-2003 / 26-May-2004", schedStatus:"Overdue" },
  { id:2, vessel:"PACIFIC DORODCHI", on:"6921", type:"ISM-Intermediate",  nextDue:"04-Aug-2024", extended:"-",  company:"Fleet Management Limited",    window:"04-Feb-2024 / 04-Feb-2025", schedStatus:"Overdue" },
  { id:3, vessel:"PACIFIC TOPAZ",    on:"9205", type:"MLC-Intermediate",  nextDue:"03-Feb-2025", extended:"-",  company:"Columbia Shipmanagement GmbH",window:"03-Aug-2024 / 03-Aug-2025", schedStatus:"Due Soon" },
  { id:4, vessel:"GLORIUSHIP",       on:"6629", type:"ISM-Intermediate",  nextDue:"22-Mar-2025", extended:"-",  company:"Seanergy Shipmanagement Corp",window:"22-Sep-2024 / 22-Sep-2025", schedStatus:"Due Soon" },
  { id:5, vessel:"MAREM",            on:"9904", type:"ISM-Intermediate",  nextDue:"14-May-2025", extended:"-",  company:"VG Shipmanagement S.A.",      window:"14-Nov-2024 / 14-Nov-2025", schedStatus:"Upcoming" },
  { id:6, vessel:"ASIAN ISLAND",     on:"9221", type:"ISM-Intermediate",  nextDue:"14-May-2025", extended:"-",  company:"Fair Field Shipping Co., Ltd.",window:"14-Nov-2024 / 14-Nov-2025", schedStatus:"Upcoming" },
];

const STATUTORY_DOCS = [
  { id:1, on:"6204", vessel:"ADVANTAGE AWARD",   type:"IHM - Initial",      reviewDate:"-",          approvalDate:"01-Dec-2022", location:"Bangalore",              soc:"-" },
  { id:2, on:"6197", vessel:"ADVANTAGE SPICE",   type:"DMLC II - Initial",  reviewDate:"-",          approvalDate:"-",           location:"Aarhus, Denmark",         soc:"-" },
  { id:3, on:"7006", vessel:"AGGELIKI B",         type:"DMLC II - Initial",  reviewDate:"-",          approvalDate:"-",           location:"Ajman, UAE",              soc:"-" },
  { id:4, on:"7006", vessel:"AGGELIKI B",         type:"DMLC II - Amendment",reviewDate:"-",          approvalDate:"-",           location:"Algeciras, Spain",        soc:"-" },
  { id:5, on:"7006", vessel:"AGGELIKI B",         type:"SOPEP - Amendment",  reviewDate:"-",          approvalDate:"07-Dec-2023", location:"Aarhus, Denmark",         soc:"-" },
  { id:6, on:"7948", vessel:"AGIA VALENTINA",     type:"IHM - Initial",      reviewDate:"-",          approvalDate:"02-Nov-2022", location:"Bangalore",               soc:"2" },
  { id:7, on:"9048", vessel:"AGIOS NIKOLAOS",     type:"IHM - Initial",      reviewDate:"-",          approvalDate:"01-Nov-2022", location:"Bangalore",               soc:"2" },
  { id:8, on:"10231",vessel:"AGISILAOS",          type:"DMLC II - Initial",  reviewDate:"-",          approvalDate:"-",           location:"Piraeus, Greece",         soc:"-" },
];

const BI_DATA = {
  monthlyInspections: [42,38,51,47,63,58,71,66,75,82,79,88],
  defByCategory: [
    { cat:"Deck & Hull", count:142 },
    { cat:"Machinery", count:98 },
    { cat:"Fire Protection", count:87 },
    { cat:"Lifesaving", count:76 },
    { cat:"Crew Accomm.", count:54 },
    { cat:"Firefighting", count:43 },
  ],
  complianceByFleet: [
    { company:"Norbulk Shipping", score:87 },
    { company:"Columbia Ship.", score:92 },
    { company:"Fleet Management", score:78 },
    { company:"Seanergy Ship.", score:65 },
    { company:"Anglo-Eastern", score:55 },
    { company:"VG Shipmanagement", score:95 },
  ],
};

const COMPANIES = [
  { imo:"-",       name:"1000917947 ONTARIO LTD",    docIssue:"-",          docExpiry:"-",          vessels:2,  status:"Active" },
  { imo:"-",       name:"214 MARSHALL ISLANDS CORP.", docIssue:"-",          docExpiry:"-",          vessels:1,  status:"Active" },
  { imo:"-",       name:"21 YACHTING LIMITED",        docIssue:"-",          docExpiry:"-",          vessels:1,  status:"Active" },
  { imo:"1191255", name:"ABC MARITIME AG",            docIssue:"20-Aug-2024",docExpiry:"11-Oct-2029",vessels:2,  status:"Active" },
  { imo:"0733712", name:"A.B. MARITIME INC.",         docIssue:"04-Mar-2024",docExpiry:"08-Dec-2027",vessels:5,  status:"Active" },
  { imo:"-",       name:"ACME SHIPPING LLC",          docIssue:"-",          docExpiry:"-",          vessels:3,  status:"Expired" },
  { imo:"0822341", name:"ADANIS OCEAN CORP.",         docIssue:"10-Jan-2023",docExpiry:"10-Jan-2028",vessels:8,  status:"Active" },
  { imo:"-",       name:"ADVANCED MARITIME INC.",     docIssue:"-",          docExpiry:"-",          vessels:1,  status:"EXP 90" },
  { imo:"0912233", name:"AEGEAN SHIPPING SA",         docIssue:"05-Jun-2022",docExpiry:"05-Jun-2027",vessels:12, status:"Active" },
];

/* ═══════════════════════════════════════════════════════
   SHARED COMPONENTS
═══════════════════════════════════════════════════════ */

// Icon library
function Ic({ n, s = 16, c = C.t2 }) {
  const d = {
    dashboard: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10",
    vessel:    "M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2c1.3 0 1.9.5 2.5 1 M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4a11.6 11.6 0 0 0 1.62 6 M20 13c0-7-8-12-8-12S4 6 4 13",
    fleet:     "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",
    requests:  "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8",
    schedule:  "M8 2v4 M16 2v4 M3 10h18 M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6z M9 16l2 2 4-4",
    analytics: "M18 20V10 M12 20V4 M6 20v-6",
    deficiency:"M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z M12 9v4 M12 17h.01",
    findings:  "M11 20A7 7 0 1 1 11 6a7 7 0 0 1 0 14z M21 21l-4.35-4.35",
    cert:      "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
    statutory: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20 M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z",
    company:   "M3 21h18 M3 10h18 M3 7l9-4 9 4 M4 10v11 M20 10v11 M8 10v5 M12 10v5 M16 10v5",
    maintenance:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
    bell:      "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 0 1-3.46 0",
    search:    "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M21 21l-4.35-4.35",
    chevR:     "M9 18l6-6-6-6",
    chevD:     "M6 9l6 6 6-6",
    plus:      "M12 5v14 M5 12h14",
    download:  "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M7 10l5 5 5-5 M12 15V3",
    check:     "M20 6L9 17l-5-5",
    eye:       "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    edit:      "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7 M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z",
    filter:    "M22 3H2l8 9.46V19l4 2v-8.54L22 3z",
    back:      "M19 12H5 M12 19l-7-7 7-7",
    settings:  "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M12 8v4 M12 16h.01",
    flag:      "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z M4 22v-7",
    globe:     "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M2 12h20 M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z",
    ship2:     "M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2c1.3 0 1.9.5 2.5 1 M19 11V7H5v4 M12 7V3 M7 11v5 M17 11v5 M12 11v5",
    trending:  "M23 6l-9.5 9.5-5-5L1 18 M17 6h6v6",
    clock:     "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M12 6v6l4 2",
    user:      "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
    x:         "M18 6L6 18 M6 6l12 12",
  };
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d={d[n] || ""} />
    </svg>
  );
}

// Status badge
function Badge({ s, small }) {
  const map = {
    "Active":           [C.green,   C.greenBg],
    "Valid":            [C.green,   C.greenBg],
    "Completed":        [C.green,   C.greenBg],
    "Closed":           [C.green,   C.greenBg],
    "Plan Accepted":    [C.blue,    C.blueBg],
    "Approved":         [C.blue,    C.blueBg],
    "Upcoming":         [C.blue,    C.blueBg],
    "Due Soon":         [C.amber,   C.amberBg],
    "EXP 90":           [C.amber,   C.amberBg],
    "Pending Approval": [C.amber,   C.amberBg],
    "Downgraded":       [C.amber,   C.amberBg],
    "Open":             [C.red,     C.redBg],
    "Overdue":          [C.red,     C.redBg],
    "Expired":          [C.red,     C.redBg],
    "EXP 180":          [C.red,     C.redBg],
    "Draft":            [C.t2,      "rgba(143,163,200,0.1)"],
    "Downgraded (Comp.Rest)": [C.purple, C.purpleBg],
    "Compliance Restored":    [C.teal,   C.tealBg],
    "MNC":              [C.amber,   C.amberBg],
    "NC":               [C.red,     C.redBg],
    "MF":               [C.purple,  C.purpleBg],
    "Failure":          [C.red,     C.redBg],
    "SD":               [C.teal,    C.tealBg],
  };
  const [col, bg] = map[s] || [C.t2, "rgba(143,163,200,0.1)"];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: small ? "2px 8px" : "3px 10px",
      borderRadius: C.radius12, fontSize: small ? 10.5 : 11.5, fontWeight: 600,
      color: col, background: bg, border: `1px solid ${col}22`, whiteSpace: "nowrap",
    }}>
      <span style={{ width: 5, height: 5, borderRadius: "50%", background: col, flexShrink: 0 }} />
      {s}
    </span>
  );
}

// Compliance bar
function CompBar({ v, showLabel = true }) {
  const c = v >= 85 ? C.green : v >= 65 ? C.amber : C.red;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ flex: 1, background: "rgba(255,255,255,0.05)", borderRadius: C.radius4, height: 5 }}>
        <div style={{ width: `${v}%`, background: `linear-gradient(90deg, ${c}99, ${c})`, borderRadius: C.radius4, height: 5 }} />
      </div>
      {showLabel && <span style={{ fontSize: 11, fontWeight: 700, color: c, minWidth: 30 }}>{v}%</span>}
    </div>
  );
}

// Glass card
function Card({ children, style = {}, className = "" }) {
  return (
    <div className={className} style={{
      background: C.bg2, border: `1px solid ${C.b2}`,
      borderRadius: C.radius12, padding: "20px 22px", ...style
    }}>
      {children}
    </div>
  );
}

// Section heading
function SectionHead({ title, sub, action }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20 }}>
      <div>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: C.t1, fontFamily: "Syne, sans-serif", margin: 0 }}>{title}</h2>
        {sub && <p style={{ fontSize: 12.5, color: C.t3, margin: "3px 0 0" }}>{sub}</p>}
      </div>
      {action}
    </div>
  );
}

// KPI card
function KpiCard({ label, value, sub, color, icon, trend, className = "" }) {
  return (
    <Card className={className} style={{ position: "relative", overflow: "hidden", padding: "18px 20px" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: "100%", background: color, borderRadius: "12px 0 0 12px" }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <p style={{ fontSize: 11.5, fontWeight: 600, color: C.t3, textTransform: "uppercase", letterSpacing: 0.7, margin: "0 0 8px" }}>{label}</p>
          <p style={{ fontSize: 26, fontWeight: 800, color: C.t1, fontFamily: "Syne, sans-serif", margin: 0, lineHeight: 1 }}>{value}</p>
          {sub && <p style={{ fontSize: 11.5, color: C.t3, margin: "5px 0 0" }}>{sub}</p>}
          {trend && (
            <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 6 }}>
              <span style={{ fontSize: 11, color: trend > 0 ? C.green : C.red, fontWeight: 600 }}>
                {trend > 0 ? "▲" : "▼"} {Math.abs(trend)}%
              </span>
              <span style={{ fontSize: 11, color: C.t3 }}>vs last month</span>
            </div>
          )}
        </div>
        {icon && (
          <div style={{ width: 38, height: 38, borderRadius: C.radius12, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Ic n={icon} s={18} c={color} />
          </div>
        )}
      </div>
    </Card>
  );
}

// Primary button
function Btn({ children, onClick, variant = "primary", icon, size = "md", disabled }) {
  const base = {
    display: "inline-flex", alignItems: "center", gap: 7, cursor: disabled ? "not-allowed" : "pointer",
    borderRadius: C.radius12, fontFamily: "Outfit, sans-serif", fontWeight: 600, opacity: disabled ? 0.4 : 1,
    transition: "all 0.15s", border: "none", whiteSpace: "nowrap",
    fontSize: size === "sm" ? 12 : 13.5,
    padding: size === "sm" ? "6px 14px" : "9px 18px",
  };
  const styles = {
    primary: { background: C.accent, color: "#fff", boxShadow: `0 0 20px ${C.accentGlow}` },
    outline: { background: "transparent", color: C.t2, border: `1px solid ${C.b3}` },
    ghost:   { background: "transparent", color: C.t3, border: "none" },
    danger:  { background: C.redBg, color: C.red, border: `1px solid ${C.red}33` },
    success: { background: C.greenBg, color: C.green, border: `1px solid ${C.green}33` },
  };
  return (
    <button onClick={onClick} disabled={disabled} style={{ ...base, ...styles[variant] }}>
      {icon && <Ic n={icon} s={14} c={variant === "primary" ? "#fff" : styles[variant].color} />}
      {children}
    </button>
  );
}

// Input field
function Input({ label, required, placeholder, value, onChange, type = "text", options, icon }) {
  const commonStyle = {
    width: "100%", padding: "9px 12px", background: C.bg3, border: `1px solid ${C.b2}`,
    borderRadius: C.radius12, fontSize: 13, color: C.t1, outline: "none", fontFamily: "Outfit, sans-serif",
    boxSizing: "border-box",
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && (
        <label style={{ fontSize: 11, fontWeight: 700, color: C.t3, textTransform: "uppercase", letterSpacing: 0.6 }}>
          {label} {required && <span style={{ color: C.red }}>*</span>}
        </label>
      )}
      {options ? (
        <select value={value || ""} onChange={e => onChange(e.target.value)} style={{ ...commonStyle }}>
          <option value="">{placeholder}</option>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input type={type} value={value || ""} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={commonStyle} />
      )}
    </div>
  );
}

// Table components
function Th({ children }) {
  return (
    <th style={{ padding: "10px 14px", fontSize: 10.5, fontWeight: 700, color: C.t3, textAlign: "left", letterSpacing: 0.8, textTransform: "uppercase", borderBottom: `1px solid ${C.b2}`, background: C.bg3, whiteSpace: "nowrap" }}>
      {children}
    </th>
  );
}
function Td({ children, style = {} }) {
  return <td style={{ padding: "12px 14px", fontSize: 13, color: C.t2, borderBottom: `1px solid ${C.b1}`, verticalAlign: "middle", ...style }}>{children}</td>;
}
function TR({ children, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <tr onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: hov ? C.bg3 : "transparent", cursor: onClick ? "pointer" : "default", transition: "background 0.12s" }}>
      {children}
    </tr>
  );
}

// Filter chips
function FilterBar({ options, active, onChange, counts }) {
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {options.map(o => (
        <button key={o} onClick={() => onChange(o)} style={{
          padding: "5px 14px", borderRadius: C.radius12, fontSize: 12.5, fontWeight: active === o ? 700 : 400,
          cursor: "pointer", border: active === o ? `1.5px solid ${C.accent}` : `1px solid ${C.b2}`,
          background: active === o ? C.accentMid : "transparent",
          color: active === o ? C.blue : C.t3, display: "flex", alignItems: "center", gap: 6,
        }}>
          {o}
          {counts && counts[o] !== undefined && (
            <span style={{ background: active === o ? C.accent : C.bg4, color: active === o ? "#fff" : C.t3, fontSize: 10.5, fontWeight: 700, padding: "1px 6px", borderRadius: C.radius6 }}>
              {counts[o]}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

// Search input
function SearchBox({ value, onChange, placeholder = "Search..." }) {
  return (
    <div style={{ position: "relative", minWidth: 240 }}>
      <Ic n="search" s={14} c={C.t3} />
      <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{
          width: "100%", padding: "8px 12px 8px 36px", background: C.bg3, border: `1px solid ${C.b2}`,
          borderRadius: C.radius12, fontSize: 13, color: C.t1, outline: "none", fontFamily: "Outfit, sans-serif",
          position: "relative",
        }} />
      <div style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
        <Ic n="search" s={14} c={C.t3} />
      </div>
    </div>
  );
}

// Page wrapper
function Page({ children }) {
  return <div style={{ padding: "28px 32px", flex: 1, overflowY: "auto" }}>{children}</div>;
}

// Page header
function PageHeader({ title, subtitle, actions }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: C.t1, fontFamily: "Syne, sans-serif", margin: "0 0 4px" }}>{title}</h1>
        {subtitle && <p style={{ fontSize: 13, color: C.t3, margin: 0 }}>{subtitle}</p>}
      </div>
      {actions && <div style={{ display: "flex", gap: 10, alignItems: "center" }}>{actions}</div>}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   SIDEBAR
═══════════════════════════════════════════════════════ */
const NAV = [
  { key: "dashboard",  label: "Dashboard",      icon: "dashboard",   group: "main" },
  { key: "vessels",    label: "Fleet",           icon: "vessel",      group: "fleet" },
  { key: "company",    label: "Companies",       icon: "company",     group: "fleet" },
  { key: "requests",   label: "Requests",        icon: "requests",    group: "ops" },
  { key: "schedule",   label: "Schedule",        icon: "schedule",    group: "ops" },
  { key: "deficiency", label: "Deficiencies",    icon: "deficiency",  group: "compliance" },
  { key: "findings",   label: "Findings",        icon: "findings",    group: "compliance" },
  { key: "certificates",label:"Certificates",    icon: "cert",        group: "compliance" },
  { key: "statutory",  label: "Statutory Docs",  icon: "statutory",   group: "compliance" },
  { key: "analytics",  label: "BI Analytics",    icon: "analytics",   group: "analytics" },
  { key: "maintenance",label: "Maintenance",     icon: "maintenance", group: "analytics" },
];
const GROUPS = [
  { key: "main",       label: "Overview"    },
  { key: "fleet",      label: "Fleet"       },
  { key: "ops",        label: "Operations"  },
  { key: "compliance", label: "Compliance"  },
  { key: "analytics",  label: "Analytics"   },
];

function Sidebar({ pg, go }) {
  const alerts = { deficiency: 840, findings: 121, requests: 3 };
  return (
    <div style={{
      width: 228, background: C.bg1, borderRight: `1px solid ${C.b1}`,
      display: "flex", flexDirection: "column", flexShrink: 0, overflowY: "auto",
    }}>
      {/* Logo */}
      <div style={{ padding: "22px 20px 18px", borderBottom: `1px solid ${C.b1}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
          <div style={{
            width: 34, height: 34, background: `linear-gradient(135deg, ${C.accent}, #2244CC)`,
            borderRadius: C.radius12, display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: `0 4px 14px ${C.accentGlow}`,
          }}>
            <Ic n="ship2" s={17} c="#fff" />
          </div>
          <div>
            <div style={{ color: C.t1, fontSize: 12.5, fontWeight: 800, letterSpacing: 0.5, fontFamily: "Syne, sans-serif" }}>INTERNATIONAL</div>
            <div style={{ color: C.t3, fontSize: 10, fontWeight: 600, letterSpacing: 0.5, marginTop: 1 }}>REGISTRIES</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <div style={{ flex: 1, padding: "12px 10px" }}>
        {GROUPS.map(g => (
          <div key={g.key} style={{ marginBottom: 6 }}>
            <div style={{ padding: "6px 10px 4px", fontSize: 9.5, fontWeight: 700, color: C.t4, letterSpacing: 1.2, textTransform: "uppercase" }}>
              {g.label}
            </div>
            {NAV.filter(i => i.group === g.key).map(item => {
              const active = pg === item.key || (pg === "vesselDetail" && item.key === "vessels");
              const badge = alerts[item.key];
              return (
                <div key={item.key} onClick={() => go(item.key)} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "8px 10px", margin: "1px 0", borderRadius: C.radius6, cursor: "pointer",
                  background: active ? C.accentMid : "transparent",
                  border: active ? `1px solid ${C.bAccent}` : "1px solid transparent",
                  transition: "all 0.12s",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                    <Ic n={item.icon} s={15} c={active ? C.blue : C.t3} />
                    <span style={{ fontSize: 13, fontWeight: active ? 600 : 400, color: active ? C.t1 : C.t2 }}>
                      {item.label}
                    </span>
                  </div>
                  {badge && (
                    <span style={{ background: C.redBg, color: C.red, fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: C.radius6, border: `1px solid ${C.red}33` }}>
                      {badge}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Bottom */}
      <div style={{ padding: "12px 18px 16px", borderTop: `1px solid ${C.b1}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 30, height: 30, borderRadius: C.radius6, background: C.bg4, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Ic n="user" s={14} c={C.t2} />
          </div>
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: C.t1 }}>IRI User</div>
            <div style={{ fontSize: 10.5, color: C.t3 }}>Administrator</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   TOPBAR
═══════════════════════════════════════════════════════ */
function Topbar({ pg, back }) {
  const labels = {
    dashboard: "Dashboard", vessels: "Fleet Overview", vesselDetail: "Vessel Details",
    company: "Company List", requests: "Requests", schedule: "Schedule Inspection",
    deficiency: "Deficiency Details", findings: "Finding Details",
    certificates: "Certificates", statutory: "RMI Statutory Documents",
    analytics: "BI Analytics", maintenance: "Maintenance",
  };
  return (
    <div style={{
      height: 58, background: C.bg1, borderBottom: `1px solid ${C.b1}`,
      display: "flex", alignItems: "center", padding: "0 28px", gap: 14, flexShrink: 0,
    }}>
      {pg === "vesselDetail" && (
        <button onClick={back} style={{ background: "none", border: "none", cursor: "pointer", color: C.t3, display: "flex", alignItems: "center", gap: 5, fontSize: 13, fontFamily: "Outfit, sans-serif" }}>
          <Ic n="back" s={15} c={C.t3} /> Back
        </button>
      )}
      <span style={{ fontSize: 15, fontWeight: 700, color: C.t1, fontFamily: "Syne, sans-serif" }}>{labels[pg] || pg}</span>
      <div style={{ flex: 1 }} />
      {/* Last refresh */}
      <span style={{ fontSize: 11.5, color: C.t4, display: "flex", alignItems: "center", gap: 5 }}>
        <Ic n="clock" s={12} c={C.t4} /> Last Refresh: 09-Apr-2026 13:30 GMT
      </span>
      {/* Notif */}
      <div style={{ width: 34, height: 34, borderRadius: C.radius6, background: C.bg3, border: `1px solid ${C.b2}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative" }}>
        <Ic n="bell" s={16} c={C.t2} />
        <span style={{ position: "absolute", top: 6, right: 6, width: 7, height: 7, borderRadius: "50%", background: C.red, border: `2px solid ${C.bg1}` }} />
      </div>
      {/* Avatar */}
      <div style={{ width: 34, height: 34, borderRadius: C.radius6, background: `linear-gradient(135deg, ${C.accent}, #2244CC)`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
        <span style={{ color: "#fff", fontSize: 11.5, fontWeight: 800, fontFamily: "Syne, sans-serif" }}>IRI</span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   DASHBOARD PAGE
═══════════════════════════════════════════════════════ */
function DashboardPage({ go }) {
  const kpis = [
    { label: "Flag State Inspections", value: "864", sub: "within 90 days", color: C.accent, icon: "schedule", trend: 8 },
    { label: "Open Deficiencies",      value: "840", sub: "pending resolution", color: C.red,    icon: "deficiency", trend: -3 },
    { label: "Open Invoices",          value: "2,205",sub: "pending review",  color: C.amber,  icon: "requests", trend: 12 },
    { label: "Upcoming Audits",        value: "132",  sub: "due this quarter", color: C.blue,   icon: "schedule", trend: 5 },
    { label: "Open Findings",          value: "121",  sub: "require action",   color: C.purple, icon: "findings", trend: -2 },
  ];

  const recentActivity = [
    { vessel: "ELISA 1",        action: "3 new deficiencies raised",    time: "2h ago",      type: "red",    icon: "deficiency" },
    { vessel: "GENCO TIBERIUS", action: "Annual inspection completed",  time: "5h ago",      type: "green",  icon: "check" },
    { vessel: "LMZ TITAN",      action: "Inspection request submitted", time: "Yesterday",   type: "blue",   icon: "requests" },
    { vessel: "RALPH COFFMAN",  action: "Certificate due in 30 days",   time: "Yesterday",   type: "amber",  icon: "cert" },
    { vessel: "PACIFIC TOPAZ",  action: "Audit overdue — action needed",time: "2 days ago",  type: "red",    icon: "deficiency" },
    { vessel: "GLORIUSHIP",     action: "Schedule booking confirmed",   time: "3 days ago",  type: "green",  icon: "check" },
  ];

  const quickActions = [
    { label: "Schedule Schedule Inspection", icon: "schedule", page: "schedule", color: C.accent },
    { label: "Schedule ISM/MLC Audit",     icon: "cert",     page: "schedule", color: C.blue   },
    { label: "Review Deficiencies",        icon: "deficiency",page: "deficiency",color: C.red  },
    { label: "View Fleet Overview",        icon: "vessel",   page: "vessels",  color: C.teal   },
  ];

  return (
    <Page>
      <PageHeader title="Dashboard" subtitle="Welcome back — here's what needs your attention" />

      {/* KPI Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 14, marginBottom: 24 }}>
        {kpis.map((k, i) => <KpiCard key={k.label} className={`fade-up-${i+1}`} {...k} />)}
      </div>

      {/* Main grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 18, marginBottom: 18 }}>
        {/* Fleet summary */}
        <Card className="fade-up-2">
          <SectionHead title="Fleet Status" sub="Live compliance overview" action={<Btn variant="outline" size="sm" icon="vessel" onClick={() => go("vessels")}>View All</Btn>} />
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr>{["Vessel","Type","Compliance","Issues","Status"].map(h => <Th key={h}>{h}</Th>)}</tr></thead>
            <tbody>
              {VESSELS.slice(0, 6).map(v => (
                <TR key={v.id} onClick={() => go("vessels")}>
                  <Td style={{ fontWeight: 700, color: C.t1 }}>{v.name}</Td>
                  <Td>{v.type}</Td>
                  <Td style={{ minWidth: 110 }}><CompBar v={v.compliance} /></Td>
                  <Td><span style={{ fontWeight: 700, color: v.issues > 5 ? C.red : v.issues > 0 ? C.amber : C.green }}>{v.issues}</span></Td>
                  <Td><Badge s={v.status} /></Td>
                </TR>
              ))}
            </tbody>
          </table>
        </Card>

        {/* Quick Actions + Activity */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Card className="fade-up-3">
            <SectionHead title="Quick Actions" />
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {quickActions.map(q => (
                <button key={q.label} onClick={() => go(q.page)} style={{
                  display: "flex", alignItems: "center", gap: 12, padding: "11px 14px",
                  background: C.bg3, border: `1px solid ${C.b2}`, borderRadius: C.radius12, cursor: "pointer",
                  textAlign: "left", transition: "all 0.12s",
                }}>
                  <div style={{ width: 32, height: 32, borderRadius: C.radius6, background: `${q.color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Ic n={q.icon} s={15} c={q.color} />
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 500, color: C.t1 }}>{q.label}</span>
                  <Ic n="chevR" s={14} c={C.t4} style={{ marginLeft: "auto" }} />
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Activity + Analytics row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <Card className="fade-up-3">
          <SectionHead title="Recent Activity" sub="Latest events across fleet" />
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {recentActivity.map((a, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < recentActivity.length - 1 ? `1px solid ${C.b1}` : "none" }}>
                <div style={{ width: 32, height: 32, borderRadius: C.radius6, background: C[a.type + "Bg"], display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Ic n={a.icon} s={14} c={C[a.type]} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: C.t1 }}>{a.vessel} </span>
                  <span style={{ fontSize: 12.5, color: C.t2 }}>{a.action}</span>
                </div>
                <span style={{ fontSize: 11, color: C.t4, flexShrink: 0 }}>{a.time}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Mini BI */}
        <Card className="fade-up-4">
          <SectionHead title="Inspection Trend" sub="Monthly inspections (this year)" action={<Btn variant="outline" size="sm" icon="analytics" onClick={() => go("analytics")}>Full Report</Btn>} />
          <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 100, padding: "8px 0" }}>
            {BI_DATA.monthlyInspections.map((v, i) => {
              const max = Math.max(...BI_DATA.monthlyInspections);
              const h = (v / max) * 80;
              const months = ["J","F","M","A","M","J","J","A","S","O","N","D"];
              const isLast = i === BI_DATA.monthlyInspections.length - 1;
              return (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                  <div style={{ width: "100%", borderRadius: "4px 4px 0 0", height: `${h}px`, background: isLast ? C.accent : C.bg4, transition: "height 0.3s" }} />
                  <span style={{ fontSize: 9.5, color: C.t4 }}>{months[i]}</span>
                </div>
              );
            })}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 14, paddingTop: 14, borderTop: `1px solid ${C.b1}` }}>
            {[{ l: "Total YTD", v: "741" }, { l: "Avg/Month", v: "61.8" }, { l: "Peak Month", v: "Dec" }].map(s => (
              <div key={s.l} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 16, fontWeight: 800, color: C.t1, fontFamily: "Syne, sans-serif" }}>{s.v}</div>
                <div style={{ fontSize: 10.5, color: C.t3, marginTop: 2 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Page>
  );
}

/* ═══════════════════════════════════════════════════════
   FLEET / VESSELS LIST
═══════════════════════════════════════════════════════ */
function VesselsPage({ onSelect }) {
  const [srch, setSrch] = useState("");
  const [fil, setFil] = useState("All");
  const filters = ["All", "Active", "Due Soon", "Overdue"];
  const counts = { All: VESSELS.length, Active: VESSELS.filter(v=>v.status==="Active").length, "Due Soon": VESSELS.filter(v=>v.status==="Due Soon").length, Overdue: VESSELS.filter(v=>v.status==="Overdue").length };
  const list = VESSELS.filter(v => {
    const ms = v.name.toLowerCase().includes(srch.toLowerCase()) || v.company.toLowerCase().includes(srch.toLowerCase());
    return ms && (fil === "All" || v.status === fil);
  });

  return (
    <Page>
      <PageHeader title="Fleet Overview" subtitle={`${VESSELS.length} registered vessels`}
        actions={<Btn icon="plus" onClick={() => {}}>Register Vessel</Btn>} />

      {/* Summary KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 22 }}>
        {[
          { label: "Total Vessels", value: "10",  color: C.accent, icon: "vessel" },
          { label: "Active",        value: "7",   color: C.green,  icon: "check" },
          { label: "Due for Insp.", value: "2",   color: C.amber,  icon: "clock" },
          { label: "Overdue",       value: "1",   color: C.red,    icon: "deficiency" },
        ].map(k => <KpiCard key={k.label} {...k} />)}
      </div>

      <Card>
        <div style={{ display: "flex", gap: 14, marginBottom: 18, alignItems: "center", flexWrap: "wrap" }}>
          <SearchBox value={srch} onChange={setSrch} placeholder="Search vessels, companies..." />
          <FilterBar options={filters} active={fil} onChange={setFil} counts={counts} />
          <div style={{ marginLeft: "auto" }}>
            <Btn variant="outline" icon="filter" size="sm">Columns</Btn>
          </div>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>{["ON","Vessel Name","Type","Flag","GT","Class Society","Company","Compliance","Issues","Last Insp.","Status",""].map(h => <Th key={h}>{h}</Th>)}</tr>
            </thead>
            <tbody>
              {list.map(v => (
                <TR key={v.id} onClick={() => onSelect(v)}>
                  <Td style={{ color: C.t3, fontSize: 11.5 }}>{v.on}</Td>
                  <Td style={{ fontWeight: 700, color: C.t1 }}>{v.name}</Td>
                  <Td>{v.type}</Td>
                  <Td style={{ fontSize: 12 }}>{v.flag}</Td>
                  <Td style={{ fontSize: 12 }}>{v.gt.toLocaleString()}</Td>
                  <Td style={{ fontSize: 12 }}>{v.class}</Td>
                  <Td style={{ fontSize: 12, maxWidth: 160 }}>{v.company}</Td>
                  <Td style={{ minWidth: 120 }}><CompBar v={v.compliance} /></Td>
                  <Td><span style={{ fontWeight: 700, fontSize: 13.5, color: v.issues > 5 ? C.red : v.issues > 0 ? C.amber : C.green }}>{v.issues}</span></Td>
                  <Td style={{ fontSize: 12, color: C.t3 }}>{v.lastInsp}</Td>
                  <Td><Badge s={v.status} /></Td>
                  <Td><Ic n="chevR" s={15} c={C.t3} /></Td>
                </TR>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </Page>
  );
}

/* ═══════════════════════════════════════════════════════
   VESSEL DETAIL
═══════════════════════════════════════════════════════ */
function VesselDetailPage({ vessel, go }) {
  const [tab, setTab] = useState("overview");
  const tabs = [
    { key: "overview",     label: "Overview"    },
    { key: "inspections",  label: "Inspections" },
    { key: "issues",       label: "Issues"      },
    { key: "certificates", label: "Certificates"},
    { key: "documents",    label: "Documents"   },
  ];
  const vInsp = INSPECTIONS.filter(i => i.vessel === vessel.name);
  const vDef  = DEFICIENCIES.filter(d => d.on === vessel.on);
  const vCert = CERTIFICATES.filter(c => c.on === vessel.on);

  return (
    <Page>
      {/* Header Card */}
      <Card style={{ marginBottom: 18, padding: "22px 26px" }} className="fade-up">
        <div style={{ display: "flex", alignItems: "flex-start", gap: 18 }}>
          <div style={{
            width: 54, height: 54, borderRadius: C.radius12,
            background: `linear-gradient(135deg, ${C.accent}33, ${C.accent}11)`,
            border: `1px solid ${C.bAccent}`,
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}>
            <Ic n="ship2" s={26} c={C.accent} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
              <h1 style={{ fontSize: 22, fontWeight: 800, color: C.t1, fontFamily: "Syne, sans-serif", margin: 0 }}>{vessel.name}</h1>
              <Badge s={vessel.status} />
            </div>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              {[["ON", vessel.on],["IMO", vessel.imo],["Type", vessel.type],["Flag", vessel.flag],["GT", vessel.gt.toLocaleString()],["Built", vessel.built],["Class", vessel.class]].map(([k, val]) => (
                <div key={k}>
                  <span style={{ fontSize: 11.5, color: C.t3, fontWeight: 600 }}>{k}: </span>
                  <span style={{ fontSize: 12.5, color: C.t1, fontWeight: 500 }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Btn variant="outline" icon="schedule" onClick={() => go("schedule")}>Schedule Inspection</Btn>
            <Btn icon="edit" onClick={() => {}}>Edit Details</Btn>
          </div>
        </div>
      </Card>

      {/* KPI Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 20 }} className="fade-up-1">
        <KpiCard label="Total Inspections" value={vessel.inspections} color={C.accent} icon="schedule" />
        <KpiCard label="Open Issues"       value={vessel.issues}      color={vessel.issues > 5 ? C.red : vessel.issues > 0 ? C.amber : C.green} icon="deficiency" />
        <KpiCard label="Last Inspection"   value={vessel.lastInsp}    color={C.blue}   icon="clock" />
        <KpiCard label="Compliance Score"  value={`${vessel.compliance}%`} color={vessel.compliance >= 85 ? C.green : vessel.compliance >= 65 ? C.amber : C.red} icon="trending" />
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 2, borderBottom: `1px solid ${C.b2}`, marginBottom: 20 }} className="fade-up-2">
        {tabs.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            padding: "10px 20px", fontSize: 13.5, fontWeight: tab === t.key ? 700 : 400,
            color: tab === t.key ? C.blue : C.t3,
            borderBottom: tab === t.key ? `2px solid ${C.accent}` : "2px solid transparent",
            cursor: "pointer", background: "none", border: "none",
            borderBottom: tab === t.key ? `2px solid ${C.accent}` : "2px solid transparent",
          }}>{t.label}</button>
        ))}
      </div>

      {/* Tab: Overview */}
      {tab === "overview" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="fade-up">
          <Card>
            <SectionHead title="Issue Breakdown" />
            {[{ l: "Open Deficiencies", n: vDef.filter(d=>d.status==="Open").length, c: C.red }, { l: "Open Findings", n: 1, c: C.amber }, { l: "Resolved (30 days)", n: 2, c: C.green }].map(it => (
              <div key={it.l} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 0", borderBottom: `1px solid ${C.b1}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: it.c }} />
                  <span style={{ fontSize: 13, color: C.t2 }}>{it.l}</span>
                </div>
                <span style={{ fontSize: 17, fontWeight: 800, color: it.c, fontFamily: "Syne, sans-serif" }}>{it.n}</span>
              </div>
            ))}
          </Card>
          <Card>
            <SectionHead title="Recent Inspections" />
            {(vInsp.length ? vInsp : INSPECTIONS.slice(0, 3)).map(i => (
              <div key={i.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "11px 0", borderBottom: `1px solid ${C.b1}` }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.t1 }}>{i.type}</div>
                  <div style={{ fontSize: 11.5, color: C.t3, marginTop: 2 }}>{i.date} · {i.port}</div>
                </div>
                <Badge s={i.status} small />
              </div>
            ))}
          </Card>
          <Card style={{ gridColumn: "span 2" }}>
            <SectionHead title="Compliance Trend" sub="Last 6 audits" />
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 90 }}>
              {[72, 68, 75, 80, 78, vessel.compliance].map((val, i) => {
                const c = val >= 85 ? C.green : val >= 65 ? C.amber : C.red;
                return (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                    <div style={{ width: "100%", borderRadius: "6px 6px 0 0", height: `${val * 0.72}px`, background: i === 5 ? C.accent : C.bg4 }} />
                    <span style={{ fontSize: 9.5, color: C.t4 }}>{val}%</span>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      )}

      {/* Tab: Inspections */}
      {tab === "inspections" && (
        <Card className="fade-up">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr>{["Type","Date","Port","Country","Inspector","Deficiencies","Findings","Status"].map(h => <Th key={h}>{h}</Th>)}</tr></thead>
            <tbody>
              {(vInsp.length ? vInsp : INSPECTIONS.slice(0,3)).map(i => (
                <TR key={i.id}>
                  <Td style={{ fontWeight: 600, color: C.t1 }}>{i.type}</Td>
                  <Td>{i.date}</Td><Td>{i.port}</Td><Td>{i.country}</Td><Td>{i.inspector}</Td>
                  <Td><span style={{ fontWeight: 700, color: i.deficiencies > 3 ? C.red : i.deficiencies > 0 ? C.amber : C.green }}>{i.deficiencies}</span></Td>
                  <Td><span style={{ fontWeight: 700, color: i.findings > 0 ? C.amber : C.green }}>{i.findings}</span></Td>
                  <Td><Badge s={i.status} small /></Td>
                </TR>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {/* Tab: Issues */}
      {tab === "issues" && (
        <Card className="fade-up">
          <SectionHead title="All Issues" sub="Deficiencies + Findings merged" />
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr>{["Source","Category","Description","Issued","Due","Status","Doc"].map(h => <Th key={h}>{h}</Th>)}</tr></thead>
            <tbody>
              {(vDef.length ? vDef : DEFICIENCIES.slice(0,4)).map(d => (
                <TR key={d.id}>
                  <Td><Badge s={d.source || "Deficiency"} small /></Td>
                  <Td style={{ fontWeight: 600, color: C.t1 }}>{d.category}</Td>
                  <Td style={{ maxWidth: 280, fontSize: 12.5 }}>{d.description}</Td>
                  <Td style={{ color: C.t3, fontSize: 12 }}>{d.issued}</Td>
                  <Td style={{ color: C.t3, fontSize: 12 }}>{d.due}</Td>
                  <Td><Badge s={d.status} small /></Td>
                  <Td>{d.doc && <Btn variant="outline" size="sm" icon="download">View</Btn>}</Td>
                </TR>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {/* Tab: Certificates */}
      {tab === "certificates" && (
        <Card className="fade-up">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr>{["Certificate Type","Issue Date","Expiry Date","Location","Status",""].map(h => <Th key={h}>{h}</Th>)}</tr></thead>
            <tbody>
              {(vCert.length ? vCert : CERTIFICATES.slice(0,4)).map(c => (
                <TR key={c.id}>
                  <Td style={{ fontWeight: 600, color: C.t1 }}>{c.type}</Td>
                  <Td>{c.issueDate}</Td><Td>{c.expiryDate}</Td><Td>{c.location}</Td>
                  <Td><Badge s={c.status} small /></Td>
                  <Td><Btn variant="outline" size="sm" icon="download">Download</Btn></Td>
                </TR>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {/* Tab: Documents */}
      {tab === "documents" && (
        <Card className="fade-up">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr>{["Document Type","Review Date","Approval Date","Location","SOC",""].map(h => <Th key={h}>{h}</Th>)}</tr></thead>
            <tbody>
              {STATUTORY_DOCS.slice(0,5).map(d => (
                <TR key={d.id}>
                  <Td style={{ fontWeight: 600, color: C.t1 }}>{d.type}</Td>
                  <Td style={{ color: C.t3 }}>{d.reviewDate}</Td>
                  <Td style={{ color: C.t3 }}>{d.approvalDate}</Td>
                  <Td>{d.location}</Td><Td>{d.soc}</Td>
                  <Td><Btn variant="outline" size="sm" icon="download">Download</Btn></Td>
                </TR>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </Page>
  );
}

/* ═══════════════════════════════════════════════════════
   COMPANY LIST
═══════════════════════════════════════════════════════ */
function CompanyPage() {
  const [srch, setSrch] = useState("");
  const [fil, setFil] = useState("All");
  const filters = ["All", "EXP 180 Days", "EXP 90 Days", "Expired"];

  return (
    <Page>
      <PageHeader title="Company List" subtitle={`${COMPANIES.length} available companies`}
        actions={<Btn icon="plus">Add Company</Btn>} />
      <Card>
        <div style={{ display: "flex", gap: 12, marginBottom: 18, flexWrap: "wrap", alignItems: "center" }}>
          <FilterBar options={["All","EXP 180 Days","EXP 90 Days","Expired"]} active={fil} onChange={setFil} />
          <SearchBox value={srch} onChange={setSrch} placeholder="Search companies..." />
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr>{["IMO No.","DOC Company Name","DOC Issue","DOC Expiry","Vessel Count","DOC Status","More Info"].map(h => <Th key={h}>{h}</Th>)}</tr></thead>
          <tbody>
            {COMPANIES.filter(c => c.name.toLowerCase().includes(srch.toLowerCase())).map((c, i) => (
              <TR key={i}>
                <Td style={{ color: C.t3, fontSize: 12 }}>{c.imo}</Td>
                <Td style={{ fontWeight: 600, color: C.t1 }}>{c.name}</Td>
                <Td style={{ color: C.t3, fontSize: 12 }}>{c.docIssue}</Td>
                <Td style={{ color: C.t3, fontSize: 12 }}>{c.docExpiry}</Td>
                <Td><span style={{ fontWeight: 700, color: C.blue }}>{c.vessels}</span></Td>
                <Td><Badge s={c.status} small /></Td>
                <Td><Btn variant="ghost" size="sm" icon="chevR">View</Btn></Td>
              </TR>
            ))}
          </tbody>
        </table>
      </Card>
    </Page>
  );
}

/* ═══════════════════════════════════════════════════════
   DEFICIENCY DETAILS
═══════════════════════════════════════════════════════ */
function DeficiencyPage() {
  const [srch, setSrch] = useState("");
  const [fil, setFil] = useState("All");
  const counts = { All: DEFICIENCIES.length, Open: DEFICIENCIES.filter(d=>d.status==="Open").length, Closed: DEFICIENCIES.filter(d=>d.status==="Closed").length };

  return (
    <Page>
      <PageHeader title="Deficiency Details" subtitle="Open and closed deficiencies across the fleet"
        actions={<><Btn variant="outline" icon="download" size="sm">Export</Btn></>} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 22 }}>
        <KpiCard label="Total Deficiencies" value={DEFICIENCIES.length} color={C.accent} icon="deficiency" />
        <KpiCard label="Open" value={counts.Open} color={C.red} icon="deficiency" trend={3} />
        <KpiCard label="Closed" value={counts.Closed} color={C.green} icon="check" />
      </div>
      <Card>
        <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
          <FilterBar options={["All","Open","Closed"]} active={fil} onChange={setFil} counts={counts} />
          <SearchBox value={srch} onChange={setSrch} placeholder="Search vessel, category..." />
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr>{["ON","Vessel","Insp. Type","Category","Description","Date Issued","Rect. Date","Status","Document"].map(h => <Th key={h}>{h}</Th>)}</tr></thead>
            <tbody>
              {DEFICIENCIES.filter(d =>
                (fil === "All" || d.status === fil) &&
                (d.vessel.toLowerCase().includes(srch.toLowerCase()) || d.category.toLowerCase().includes(srch.toLowerCase()))
              ).map(d => (
                <TR key={d.id}>
                  <Td style={{ color: C.t3, fontSize: 11.5 }}>{d.on}</Td>
                  <Td style={{ fontWeight: 600, color: C.t1 }}>{d.vessel}</Td>
                  <Td style={{ fontSize: 12 }}>{d.inspType}</Td>
                  <Td><span style={{ fontSize: 12, fontWeight: 600, color: C.t2 }}>{d.category}</span></Td>
                  <Td style={{ maxWidth: 260, fontSize: 12.5 }}>{d.description}</Td>
                  <Td style={{ color: C.t3, fontSize: 12 }}>{d.issued}</Td>
                  <Td style={{ color: C.t3, fontSize: 12 }}>{d.due}</Td>
                  <Td><Badge s={d.status} small /></Td>
                  <Td>{d.doc ? <Btn variant="outline" size="sm" icon="eye">View</Btn> : <span style={{ color: C.t4, fontSize: 12 }}>—</span>}</Td>
                </TR>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </Page>
  );
}

/* ═══════════════════════════════════════════════════════
   FINDINGS PAGE
═══════════════════════════════════════════════════════ */
function FindingsPage() {
  const [srch, setSrch] = useState("");
  const [fil, setFil] = useState("All");
  const catFilters = ["All","DEF","FAI","MF","MNC","NC","SD"];

  return (
    <Page>
      <PageHeader title="Finding Details" subtitle="ISM / ISPS audit findings across the fleet"
        actions={<Btn variant="outline" icon="download" size="sm">Export</Btn>} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 22 }}>
        {[
          { label: "Total Findings", value: FINDINGS.length, color: C.accent },
          { label: "Open", value: FINDINGS.filter(f=>f.status==="Open").length, color: C.red },
          { label: "Plan Accepted", value: FINDINGS.filter(f=>f.status==="Plan Accepted").length, color: C.blue },
          { label: "Downgraded", value: FINDINGS.filter(f=>f.status.includes("Downgraded")).length, color: C.amber },
        ].map(k => <KpiCard key={k.label} {...k} />)}
      </div>
      <Card>
        <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
          <FilterBar options={catFilters} active={fil} onChange={setFil} />
          <SearchBox value={srch} onChange={setSrch} placeholder="Search vessel..." />
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr>{["ON","Vessel","Type · Sub-Type","Category","Element Code","Finding Status","Due Date — Next Action","CAR Plan Doc"].map(h => <Th key={h}>{h}</Th>)}</tr></thead>
            <tbody>
              {FINDINGS.filter(f =>
                (fil === "All" || f.cat === fil) &&
                f.vessel.toLowerCase().includes(srch.toLowerCase())
              ).map(f => (
                <TR key={f.id}>
                  <Td style={{ color: C.t3, fontSize: 11.5 }}>{f.on}</Td>
                  <Td style={{ fontWeight: 600, color: C.t1 }}>{f.vessel}</Td>
                  <Td style={{ fontSize: 12 }}>{f.type}</Td>
                  <Td><Badge s={f.cat} small /></Td>
                  <Td style={{ fontWeight: 600, color: C.blue }}>{f.element}</Td>
                  <Td><Badge s={f.status} small /></Td>
                  <Td style={{ fontSize: 12, color: C.t3, maxWidth: 200 }}>{f.due}</Td>
                  <Td><Btn variant="outline" size="sm" icon="eye">View</Btn></Td>
                </TR>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </Page>
  );
}

/* ═══════════════════════════════════════════════════════
   CERTIFICATES PAGE
═══════════════════════════════════════════════════════ */
function CertificatesPage() {
  const [srch, setSrch] = useState("");
  const [fil, setFil] = useState("All");
  const counts = { All: CERTIFICATES.length, Valid: CERTIFICATES.filter(c=>c.status==="Valid").length, "Due Soon": CERTIFICATES.filter(c=>c.status==="Due Soon").length, Expired: CERTIFICATES.filter(c=>c.status==="Expired").length };

  return (
    <Page>
      <PageHeader title="Certificates" subtitle="Fleet-wide certificate status and validity" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 22 }}>
        <KpiCard label="Total Certificates" value={CERTIFICATES.length} color={C.accent} icon="cert" />
        <KpiCard label="Valid" value={counts.Valid} color={C.green} icon="check" />
        <KpiCard label="Due Soon" value={counts["Due Soon"]} color={C.amber} icon="clock" />
        <KpiCard label="Expired" value={counts.Expired} color={C.red} icon="deficiency" />
      </div>
      <Card>
        <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
          <FilterBar options={["All","Valid","Due Soon","Expired"]} active={fil} onChange={setFil} counts={counts} />
          <SearchBox value={srch} onChange={setSrch} placeholder="Search vessel, cert type..." />
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr>{["ON","Vessel","Certificate Type","Issue Date","Expiry Date","Location","Status",""].map(h => <Th key={h}>{h}</Th>)}</tr></thead>
          <tbody>
            {CERTIFICATES.filter(c =>
              (fil === "All" || c.status === fil) &&
              (c.vessel.toLowerCase().includes(srch.toLowerCase()) || c.type.toLowerCase().includes(srch.toLowerCase()))
            ).map(c => (
              <TR key={c.id}>
                <Td style={{ color: C.t3, fontSize: 11.5 }}>{c.on}</Td>
                <Td style={{ fontWeight: 600, color: C.t1 }}>{c.vessel}</Td>
                <Td style={{ fontWeight: 500 }}>{c.type}</Td>
                <Td style={{ color: C.t3, fontSize: 12 }}>{c.issueDate}</Td>
                <Td style={{ color: c.status === "Expired" ? C.red : c.status === "Due Soon" ? C.amber : C.t3, fontSize: 12, fontWeight: c.status !== "Valid" ? 600 : 400 }}>{c.expiryDate}</Td>
                <Td style={{ fontSize: 12 }}>{c.location}</Td>
                <Td><Badge s={c.status} small /></Td>
                <Td><Btn variant="outline" size="sm" icon="download">Download</Btn></Td>
              </TR>
            ))}
          </tbody>
        </table>
      </Card>
    </Page>
  );
}

/* ═══════════════════════════════════════════════════════
   RMI STATUTORY DOCUMENTS
═══════════════════════════════════════════════════════ */
function StatutoryPage() {
  const [srch, setSrch] = useState("");

  return (
    <Page>
      <PageHeader title="RMI Statutory Documents" subtitle="Official statutory documents for registered vessels"
        actions={<Btn variant="outline" icon="download" size="sm">Export All</Btn>} />
      <Card>
        <div style={{ display: "flex", gap: 12, marginBottom: 16, alignItems: "center" }}>
          <SearchBox value={srch} onChange={setSrch} placeholder="Search..." />
          <div style={{ marginLeft: "auto" }}>
            <Btn variant="outline" icon="filter" size="sm">Filter</Btn>
          </div>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr>{["ON","Vessel Name","Type - Sub Type","Review Date","Approval Date","Location","SOC/Exemption","Download"].map(h => <Th key={h}>{h}</Th>)}</tr></thead>
            <tbody>
              {STATUTORY_DOCS.filter(d => d.vessel.toLowerCase().includes(srch.toLowerCase()) || d.type.toLowerCase().includes(srch.toLowerCase())).map(d => (
                <TR key={d.id}>
                  <Td style={{ color: C.t3, fontSize: 11.5 }}>{d.on}</Td>
                  <Td style={{ fontWeight: 600, color: C.t1 }}>{d.vessel}</Td>
                  <Td style={{ fontWeight: 500 }}>{d.type}</Td>
                  <Td style={{ color: C.t3, fontSize: 12 }}>{d.reviewDate}</Td>
                  <Td style={{ color: C.t3, fontSize: 12 }}>{d.approvalDate}</Td>
                  <Td style={{ fontSize: 12 }}>{d.location}</Td>
                  <Td style={{ color: C.t3 }}>{d.soc}</Td>
                  <Td><Btn variant="outline" size="sm" icon="download">Download</Btn></Td>
                </TR>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </Page>
  );
}

/* ═══════════════════════════════════════════════════════
   REQUESTS LIST
═══════════════════════════════════════════════════════ */
function RequestsPage({ go }) {
  const [fil, setFil] = useState("All");
  const [srch, setSrch] = useState("");
  const counts = { All: REQUESTS.length, Draft: REQUESTS.filter(r=>r.status==="Draft").length, "Pending Approval": REQUESTS.filter(r=>r.status==="Pending Approval").length, Approved: REQUESTS.filter(r=>r.status==="Approved").length, Completed: REQUESTS.filter(r=>r.status==="Completed").length };
  const list = REQUESTS.filter(r => (fil === "All" || r.status === fil) && r.vessel.toLowerCase().includes(srch.toLowerCase()));

  return (
    <Page>
      <PageHeader title="List of Requests" subtitle={`${REQUESTS.length} total requests`}
        actions={<><Btn variant="outline" size="sm">Declined/Cancelled</Btn><Btn icon="plus" onClick={() => go("schedule")}>New Request</Btn></>} />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 22 }}>
        {[
          { label: "Draft",            value: counts.Draft,             color: C.t2    },
          { label: "Pending Approval", value: counts["Pending Approval"],color: C.amber },
          { label: "Approved",         value: counts.Approved,          color: C.blue  },
          { label: "Completed",        value: counts.Completed,         color: C.green },
        ].map(k => <KpiCard key={k.label} {...k} style={{ cursor: "pointer" }} onClick={() => setFil(k.label)} />)}
      </div>

      <Card>
        <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
          <FilterBar options={["All","Draft","Pending Approval","Approved","Completed"]} active={fil} onChange={setFil} counts={counts} />
          <SearchBox value={srch} onChange={setSrch} placeholder="Search vessels..." />
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr>{["Vessel","ON","Survey Type","Country · Port","Preferred Date","Type","Inspector","Status","Action"].map(h => <Th key={h}>{h}</Th>)}</tr></thead>
            <tbody>
              {list.map(r => (
                <TR key={r.id}>
                  <Td style={{ fontWeight: 700, color: C.t1 }}>{r.vessel}</Td>
                  <Td style={{ color: C.t3, fontSize: 11.5 }}>{r.on}</Td>
                  <Td>{r.surveyType}</Td>
                  <Td style={{ fontSize: 12 }}>{r.country} · {r.port}</Td>
                  <Td style={{ fontSize: 12.5 }}>{r.preferred}</Td>
                  <Td style={{ fontSize: 12 }}>{r.type}</Td>
                  <Td style={{ fontSize: 12, color: r.inspector === "-" ? C.t4 : C.t2 }}>{r.inspector}</Td>
                  <Td><Badge s={r.status} small /></Td>
                  <Td><Btn variant="outline" size="sm" icon="eye">View</Btn></Td>
                </TR>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </Page>
  );
}

/* ═══════════════════════════════════════════════════════
   SCHEDULE PAGE (Multi-Step)
═══════════════════════════════════════════════════════ */
function SchedulePage() {
  const [step, setStep] = useState(0);
  const [itype, setItype] = useState("safety");
  const [form, setForm] = useState({});
  const sf = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const steps = ["Vessel", "Inspection Type", "Schedule & Location", "Contact Info", "Review"];

  const stepContent = [
    // Step 0
    <div key="0" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
      <Input label="Vessel Name" required placeholder="Search vessel..." value={form.vname} onChange={v => sf("vname", v)} options={VESSELS.map(v => v.name)} />
      <Input label="Vessel IMO No." required placeholder="Auto-filled from selection" value={form.vimo} onChange={v => sf("vimo", v)} />
      <Input label="Official No." required placeholder="Auto-filled from selection" value={form.von} onChange={v => sf("von", v)} />
    </div>,

    // Step 1
    <div key="1" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div>
        <p style={{ fontSize: 11, fontWeight: 700, color: C.t3, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 10 }}>Inspection Category <span style={{ color: C.red }}>*</span></p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[{ k: "safety", l: "Safety Inspection", ic: "schedule", d: "Flag State annual, semi-annual, and special inspections" }, { k: "audit", l: "Audit / MLC Inspection", ic: "cert", d: "ISM, ISPS, and MLC compliance audits" }].map(opt => (
            <button key={opt.k} onClick={() => setItype(opt.k)} style={{
              padding: "16px 18px", borderRadius: C.radius12, border: itype === opt.k ? `1.5px solid ${C.accent}` : `1px solid ${C.b2}`,
              background: itype === opt.k ? C.accentMid : C.bg3,
              cursor: "pointer", textAlign: "left", transition: "all 0.15s",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                <Ic n={opt.ic} s={17} c={itype === opt.k ? C.blue : C.t3} />
                <span style={{ fontSize: 14, fontWeight: 700, color: itype === opt.k ? C.t1 : C.t2 }}>{opt.l}</span>
              </div>
              <p style={{ fontSize: 12, color: C.t3, margin: 0 }}>{opt.d}</p>
            </button>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
        <Input label={itype === "audit" ? "Audit/MLC Type" : "Inspection Type"} required placeholder="Select type..."
          value={form.itype} onChange={v => sf("itype", v)}
          options={itype === "audit" ? ["ISM - Initial","ISM - Intermediate","MLC - Initial","MLC - Intermediate","ISPS - Initial"] : ["Annual","Semi-Annual","Special","Follow-up"]} />
        <Input label="Country" required placeholder="Select country..." value={form.country} onChange={v => sf("country", v)}
          options={["Netherlands","Singapore","United States","Albania","Antigua and Barbuda","Greece","Germany"]} />
        <Input label="Port" required placeholder="Select port..." value={form.port} onChange={v => sf("port", v)}
          options={["Rotterdam","Singapore","New York","Durazzo","St. John's","Piraeus","Hamburg"]} />
      </div>
    </div>,

    // Step 2
    <div key="2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
      <Input label="Est. Date of Arrival"         required type="date" value={form.eta}      onChange={v => sf("eta",v)} />
      <Input label="Preferred Date of Attendance" required type="date" value={form.pref}     onChange={v => sf("pref",v)} />
      <Input label="Est. Date of Departure"                type="date" value={form.etd}      onChange={v => sf("etd",v)} />
      <Input label="Est. Date of Berthing"                 type="date" value={form.etb}      onChange={v => sf("etb",v)} />
      <Input label="Berth / Terminal / Anchorage" placeholder="Select berth..." value={form.berth} onChange={v => sf("berth",v)} options={["Berth 1","Terminal A","Terminal B","Anchorage Point","Outer Anchorage"]} />
      <Input label="Comments" placeholder="Optional remarks..." value={form.comments} onChange={v => sf("comments",v)} />
    </div>,

    // Step 3
    <div key="3" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <p style={{ fontSize: 12.5, fontWeight: 600, color: C.t2, marginBottom: 14, paddingBottom: 10, borderBottom: `1px solid ${C.b1}` }}>Port Agent</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
          <Input label="Port Agent Name"  required placeholder="Full name" value={form.an} onChange={v => sf("an",v)} />
          <Input label="Port Agent Phone" required placeholder="+1 (555) 000-0000" type="tel" value={form.ap} onChange={v => sf("ap",v)} />
          <Input label="Port Agent Email" required placeholder="agent@port.com" type="email" value={form.ae} onChange={v => sf("ae",v)} />
        </div>
      </div>
      {itype === "audit" && (
        <div>
          <p style={{ fontSize: 12.5, fontWeight: 600, color: C.t2, marginBottom: 14, paddingBottom: 10, borderBottom: `1px solid ${C.b1}` }}>Billing Contact</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
            <Input label="Billing Name"  required placeholder="Full name" value={form.bn} onChange={v => sf("bn",v)} />
            <Input label="Billing Phone" required placeholder="+1 (555) 000-0000" type="tel" value={form.bp} onChange={v => sf("bp",v)} />
            <Input label="Billing Email" required placeholder="billing@company.com" type="email" value={form.be} onChange={v => sf("be",v)} />
          </div>
        </div>
      )}
    </div>,

    // Step 4 — Review
    <div key="4">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {[
          { title: "Vessel Details", fields: [["Vessel Name", form.vname || "—"], ["IMO No.", form.vimo || "—"], ["Official No.", form.von || "—"]] },
          { title: "Inspection Details", fields: [["Type", (itype === "audit" ? "Audit/MLC" : "Safety Inspection")], ["Sub-Type", form.itype || "—"], ["Country · Port", `${form.country || "—"} · ${form.port || "—"}`]] },
          { title: "Schedule", fields: [["Arrival", form.eta || "—"], ["Preferred Date", form.pref || "—"], ["Departure", form.etd || "—"]] },
          { title: "Contact", fields: [["Agent Name", form.an || "—"], ["Agent Phone", form.ap || "—"], ["Agent Email", form.ae || "—"]] },
        ].map(sec => (
          <Card key={sec.title} style={{ background: C.bg3 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: C.t3, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 12 }}>{sec.title}</p>
            {sec.fields.map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: `1px solid ${C.b1}` }}>
                <span style={{ fontSize: 12.5, color: C.t3 }}>{k}</span>
                <span style={{ fontSize: 12.5, color: C.t1, fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </Card>
        ))}
      </div>
    </div>,
  ];

  return (
    <Page>
      <PageHeader title="Schedule Inspection" subtitle="Submit a new inspection or audit request" />

      {/* Stepper */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: 30 }}>
        {steps.map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : "none" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: i <= step ? "pointer" : "default" }} onClick={() => i <= step && setStep(i)}>
              <div style={{
                width: 36, height: 36, borderRadius: C.radius12,
                background: i < step ? C.green : i === step ? C.accent : C.bg4,
                border: i === step ? `2px solid ${C.accent}66` : "2px solid transparent",
                boxShadow: i === step ? `0 0 16px ${C.accentGlow}` : "none",
                display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s",
              }}>
                {i < step ? <Ic n="check" s={15} c="#fff" /> : <span style={{ color: i === step ? "#fff" : C.t4, fontSize: 13, fontWeight: 700 }}>{i + 1}</span>}
              </div>
              <span style={{ fontSize: 11.5, fontWeight: i === step ? 700 : 400, color: i === step ? C.blue : i < step ? C.green : C.t4, whiteSpace: "nowrap" }}>{s}</span>
            </div>
            {i < steps.length - 1 && <div style={{ flex: 1, height: 1.5, background: i < step ? C.green : C.b2, margin: "0 8px", marginBottom: 20, transition: "all 0.2s" }} />}
          </div>
        ))}
      </div>

      <Card style={{ marginBottom: 20 }}>
        <div style={{ borderBottom: `1px solid ${C.b1}`, paddingBottom: 16, marginBottom: 22 }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: C.t1, margin: 0 }}>Step {step + 1} of {steps.length}: <span style={{ color: C.blue }}>{steps[step]}</span></p>
        </div>
        {stepContent[step]}
      </Card>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Btn variant="outline" icon="chevL" disabled={step === 0} onClick={() => setStep(s => Math.max(0, s - 1))}>Back</Btn>
        <div style={{ display: "flex", gap: 10 }}>
          <Btn variant="ghost" onClick={() => setForm({})}>Clear</Btn>
          {step < steps.length - 1
            ? <Btn onClick={() => setStep(s => Math.min(steps.length - 1, s + 1))}>Continue →</Btn>
            : <Btn variant="success" icon="check" onClick={() => {}}>Submit Request</Btn>}
        </div>
      </div>
    </Page>
  );
}

/* ═══════════════════════════════════════════════════════
   BI ANALYTICS
═══════════════════════════════════════════════════════ */
function AnalyticsPage() {
  const maxDef = Math.max(...BI_DATA.defByCategory.map(d => d.count));
  const maxComp = Math.max(...BI_DATA.complianceByFleet.map(d => d.score));

  return (
    <Page>
      <PageHeader title="BI Analytics" subtitle="Fleet-wide performance analytics and insights" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 22 }}>
        {[
          { label: "Fleet Compliance", value: "81%",   color: C.green,  icon: "trending", trend: 3  },
          { label: "Avg Open Issues",  value: "3.6",   color: C.amber,  icon: "deficiency", trend: -8 },
          { label: "Inspections YTD",  value: "741",   color: C.accent, icon: "schedule", trend: 12 },
          { label: "Closed Rate",      value: "92%",   color: C.teal,   icon: "check", trend: 5  },
        ].map(k => <KpiCard key={k.label} {...k} />)}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }}>
        {/* Monthly trend */}
        <Card>
          <SectionHead title="Monthly Inspections" sub="Jan – Dec current year" />
          <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 120 }}>
            {BI_DATA.monthlyInspections.map((v, i) => {
              const max = Math.max(...BI_DATA.monthlyInspections);
              const h = (v / max) * 100;
              const m = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i];
              return (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                  <span style={{ fontSize: 9.5, color: C.t3 }}>{v}</span>
                  <div style={{ width: "100%", borderRadius: "4px 4px 0 0", height: `${h}px`, background: `linear-gradient(180deg, ${C.accent}, ${C.accent}88)` }} />
                  <span style={{ fontSize: 9, color: C.t4 }}>{m}</span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Deficiency by category */}
        <Card>
          <SectionHead title="Deficiencies by Category" sub="Top 6 categories" />
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {BI_DATA.defByCategory.map(d => (
              <div key={d.cat}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 12.5, color: C.t2 }}>{d.cat}</span>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: C.t1 }}>{d.count}</span>
                </div>
                <div style={{ background: C.bg4, borderRadius: C.radius4, height: 5 }}>
                  <div style={{ width: `${(d.count / maxDef) * 100}%`, background: `linear-gradient(90deg, ${C.accent}, ${C.blue})`, borderRadius: C.radius4, height: 5 }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        {/* Compliance by company */}
        <Card>
          <SectionHead title="Compliance by Company" sub="Average compliance score" />
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {BI_DATA.complianceByFleet.map(d => {
              const c = d.score >= 85 ? C.green : d.score >= 65 ? C.amber : C.red;
              return (
                <div key={d.company}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 12.5, color: C.t2 }}>{d.company}</span>
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: c }}>{d.score}%</span>
                  </div>
                  <div style={{ background: C.bg4, borderRadius: C.radius4, height: 6 }}>
                    <div style={{ width: `${d.score}%`, background: c, borderRadius: C.radius4, height: 6 }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Summary stats */}
        <Card>
          <SectionHead title="Fleet Health Summary" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              { label: "Total Vessels",       value: "10",    color: C.accent },
              { label: "Active Vessels",       value: "7",     color: C.green  },
              { label: "Total Inspections",    value: "741",   color: C.blue   },
              { label: "Open Deficiencies",    value: "840",   color: C.red    },
              { label: "Open Findings",        value: "121",   color: C.amber  },
              { label: "Certificates Valid",   value: "6/8",   color: C.teal   },
              { label: "Requests Pending",     value: "3",     color: C.purple },
              { label: "Avg Compliance",       value: "81%",   color: C.green  },
            ].map(s => (
              <div key={s.label} style={{ background: C.bg3, borderRadius: C.radius12, padding: "12px 14px", border: `1px solid ${C.b1}` }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: s.color, fontFamily: "Syne, sans-serif" }}>{s.value}</div>
                <div style={{ fontSize: 11, color: C.t3, marginTop: 3 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Page>
  );
}

/* ═══════════════════════════════════════════════════════
   SCHEDULE LIST (Audit History)
═══════════════════════════════════════════════════════ */
function ScheduleListPage({ go }) {
  const [fil, setFil] = useState("All");

  return (
    <Page>
      <PageHeader title="Upcoming Audit Details" subtitle="ISM and MLC audit schedule across the fleet"
        actions={<><Btn variant="outline" size="sm">Audit History</Btn><Btn icon="plus" onClick={() => go("schedule")}>Book Audit</Btn></>} />
      <Card>
        <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
          <FilterBar options={["All","Overdue","Due Soon","Upcoming"]} active={fil} onChange={setFil} />
          <div style={{ marginLeft: "auto" }}>
            <SearchBox value="" onChange={() => {}} placeholder="Search vessel..." />
          </div>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr>{["ON","Vessel Name","SOLAS Category","Type - Sub Type","Next Audit Due","Extended Due","DOC Company","Window Range","Status","Action"].map(h => <Th key={h}>{h}</Th>)}</tr></thead>
            <tbody>
              {SCHEDULES.filter(s => fil === "All" || s.schedStatus === fil).map(s => (
                <TR key={s.id}>
                  <Td style={{ color: C.t3, fontSize: 11.5 }}>{s.on}</Td>
                  <Td style={{ fontWeight: 700, color: C.t1 }}>{s.vessel}</Td>
                  <Td style={{ fontSize: 12 }}>Bulk carrier</Td>
                  <Td style={{ fontSize: 12 }}>{s.type}</Td>
                  <Td style={{ color: s.schedStatus === "Overdue" ? C.red : C.t2 }}>{s.nextDue}</Td>
                  <Td style={{ color: C.t3 }}>{s.extended}</Td>
                  <Td style={{ fontSize: 12, maxWidth: 180 }}>{s.company}</Td>
                  <Td style={{ fontSize: 12, color: s.schedStatus === "Overdue" ? C.red : s.schedStatus === "Due Soon" ? C.amber : C.t3 }}>{s.window}</Td>
                  <Td><Badge s={s.schedStatus} small /></Td>
                  <Td>
                    <div style={{ display: "flex", gap: 8 }}>
                      <Btn variant="primary" size="sm" onClick={() => go("schedule")}>Book</Btn>
                      <Btn variant="ghost" size="sm" icon="eye"></Btn>
                    </div>
                  </Td>
                </TR>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </Page>
  );
}

/* ═══════════════════════════════════════════════════════
   MAINTENANCE
═══════════════════════════════════════════════════════ */
function MaintenancePage() {
  const tasks = [
    { id:1, vessel:"ELISA 1",       task:"Replace main engine fuel injectors",   priority:"High",   status:"Pending",     due:"15-Apr-2026", assignee:"J. Hartley"  },
    { id:2, vessel:"LMZ TITAN",     task:"Calibrate cargo hold sensors",          priority:"Medium", status:"In Progress", due:"20-Apr-2026", assignee:"M. Santos"   },
    { id:3, vessel:"RALPH COFFMAN", task:"Service emergency fire pump",           priority:"High",   status:"Pending",     due:"12-Apr-2026", assignee:"A. Kovács"   },
    { id:4, vessel:"PACIFIC TOPAZ", task:"Overhaul lifeboat davit winches",       priority:"High",   status:"Overdue",     due:"01-Apr-2026", assignee:"C. Ruiz"     },
    { id:5, vessel:"GENCO TIBERIUS",task:"Annual hull inspection coating",        priority:"Low",    status:"Scheduled",   due:"30-May-2026", assignee:"Y. Tanaka"   },
    { id:6, vessel:"GLORIUSHIP",    task:"Check and recertify rescue boats",      priority:"Medium", status:"Completed",   due:"05-Mar-2026", assignee:"J. Hartley"  },
    { id:7, vessel:"ARACENA CARRIER",task:"Navigation system software update",   priority:"Low",    status:"Scheduled",   due:"22-May-2026", assignee:"M. Santos"   },
    { id:8, vessel:"MAREM",         task:"Replace corroded bilge pump gaskets",   priority:"Medium", status:"In Progress", due:"18-Apr-2026", assignee:"A. Kovács"   },
  ];

  const counts = { All: tasks.length, Pending: tasks.filter(t=>t.status==="Pending").length, "In Progress": tasks.filter(t=>t.status==="In Progress").length, Overdue: tasks.filter(t=>t.status==="Overdue").length, Completed: tasks.filter(t=>t.status==="Completed").length };
  const [fil, setFil] = useState("All");

  const priColor = { High: C.red, Medium: C.amber, Low: C.green };

  return (
    <Page>
      <PageHeader title="Maintenance Tasks" subtitle="Scheduled and open maintenance across the fleet"
        actions={<Btn icon="plus">Add Task</Btn>} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 22 }}>
        {[
          { label: "Total Tasks",   value: tasks.length,    color: C.accent },
          { label: "Pending",       value: counts.Pending,  color: C.amber  },
          { label: "In Progress",   value: counts["In Progress"], color: C.blue },
          { label: "Overdue",       value: counts.Overdue,  color: C.red    },
        ].map(k => <KpiCard key={k.label} {...k} />)}
      </div>
      <Card>
        <div style={{ marginBottom: 16 }}>
          <FilterBar options={["All","Pending","In Progress","Overdue","Completed","Scheduled"]} active={fil} onChange={setFil} counts={counts} />
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr>{["Vessel","Task Description","Priority","Assignee","Due Date","Status","Action"].map(h => <Th key={h}>{h}</Th>)}</tr></thead>
          <tbody>
            {tasks.filter(t => fil === "All" || t.status === fil).map(t => (
              <TR key={t.id}>
                <Td style={{ fontWeight: 600, color: C.t1 }}>{t.vessel}</Td>
                <Td style={{ maxWidth: 260, fontSize: 13 }}>{t.task}</Td>
                <Td><span style={{ fontSize: 12, fontWeight: 700, color: priColor[t.priority] }}>{t.priority}</span></Td>
                <Td style={{ fontSize: 12 }}>{t.assignee}</Td>
                <Td style={{ fontSize: 12, color: t.status === "Overdue" ? C.red : C.t2 }}>{t.due}</Td>
                <Td><Badge s={t.status} small /></Td>
                <Td><Btn variant="outline" size="sm" icon="edit">Update</Btn></Td>
              </TR>
            ))}
          </tbody>
        </table>
      </Card>
    </Page>
  );
}

/* ═══════════════════════════════════════════════════════
   APP ROOT
═══════════════════════════════════════════════════════ */
export default function App() {
  const [pg, setPg] = useState("dashboard");
  const [selV, setSelV] = useState(null);

  const go = (key) => {
    if (key !== "vesselDetail") setSelV(null);
    setPg(key);
    window.scrollTo?.(0, 0);
  };

  const selectVessel = (v) => { setSelV(v); setPg("vesselDetail"); };
  const backFromVessel = () => { setPg("vessels"); setSelV(null); };

  const renderPage = () => {
    switch (pg) {
      case "dashboard":   return <DashboardPage go={go} />;
      case "vessels":     return <VesselsPage onSelect={selectVessel} />;
      case "vesselDetail":return selV ? <VesselDetailPage vessel={selV} go={go} /> : <VesselsPage onSelect={selectVessel} />;
      case "company":     return <CompanyPage />;
      case "requests":    return <RequestsPage go={go} />;
      case "schedule":    return <SchedulePage />;
      case "deficiency":  return <DeficiencyPage />;
      case "findings":    return <FindingsPage />;
      case "certificates":return <CertificatesPage />;
      case "statutory":   return <StatutoryPage />;
      case "analytics":   return <AnalyticsPage />;
      case "maintenance": return <MaintenancePage />;
      default:            return <DashboardPage go={go} />;
    }
  };

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
        <Sidebar pg={pg} go={go} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <Topbar pg={pg} back={backFromVessel} />
          <div style={{ flex: 1, overflowY: "auto", background: C.bg0 }}>
            {renderPage()}
          </div>
        </div>
      </div>
    </>
  );
}
