export const VESSELS = [
  { id:1, on:"70704", name:"ELISA 1", imo:"9876543", type:"Container Ship", gt:36000, class:"Lloyd's Register", docIssuer:"Marshall Islands", regDate:"30-Dec-2009", company:"Grand Quadra Group Inc.", status:"Active", flag:"Marshall Islands", built:"2012", compliance:82, inspections:12, issues:3, lastInsp:"05-Aug-2024" },
  { id:2, on:"72467", name:"GENCO TIBERIUS", imo:"9876544", type:"Bulk Carrier", gt:92000, class:"DNV GL", docIssuer:"Marshall Islands", regDate:"20-May-2025", company:"Perry Maritime Law Group, P.A.", status:"Active", flag:"Marshall Islands", built:"2015", compliance:78, inspections:8, issues:5, lastInsp:"15-Aug-2024" },
  { id:3, on:"72503", name:"LMZ TITAN", imo:"9876545", type:"Tankers", gt:189000, class:"ABS", docIssuer:"Liberia", regDate:"21-Aug-2025", company:"Camper & NicholsonS USA Inc.", status:"Active", flag:"Liberia", built:"2018", compliance:65, inspections:6, issues:8, lastInsp:"27-Aug-2024" },
  { id:4, on:"71709", name:"RALPH COFFMAN", imo:"9876546", type:"Container Ship", gt:13000, class:"BV", docIssuer:"Bahamas", regDate:"17-Feb-2022", company:"2MUCH Inc", status:"Active", flag:"Bahamas", built:"2010", compliance:55, inspections:15, issues:12, lastInsp:"12-Sep-2024" },
  { id:5, on:"72473", name:"PACIFIC TOPAZ", imo:"9876547", type:"Bulk Carrier", gt:14000, class:"NK", docIssuer:"Panama", regDate:"23-May-2025", company:"Fairport Global", status:"Active", flag:"Panama", built:"2020", compliance:91, inspections:4, issues:1, lastInsp:"03-Feb-2025" },
  { id:6, on:"71931", name:"GLORIUSHIP", imo:"9876548", type:"LPG Carrier", gt:22000, class:"KR", docIssuer:"South Korea", regDate:"14-Apr-2023", company:"Perry Maritime Law Group, P.A.", status:"Active", flag:"South Korea", built:"2017", compliance:88, inspections:7, issues:2, lastInsp:"22-Mar-2025" },
  { id:7, on:"71931-2", name:"ARACENA CARRIER", imo:"9876549", type:"Bulk Carrier", gt:22000, class:"LR", docIssuer:"Panama", regDate:"14-Apr-2023", company:"Perry & Neblett, PA", status:"Active", flag:"Panama", built:"2016", compliance:75, inspections:9, issues:4, lastInsp:"14-May-2025" },
  { id:8, on:"70698", name:"ASIAN ISLAND", imo:"9876550", type:"Container Ship", gt:50000, class:"NK", docIssuer:"Japan", regDate:"24-Nov-2009", company:"Perry & Neblett, PA", status:"Active", flag:"Japan", built:"2008", compliance:85, inspections:14, issues:2, lastInsp:"01-Jun-2025" }
];

export const INSPECTIONS = [
  { id:1, vessel:"ELISA 1",         type:"Annual",          port:"Rotterdam",  country:"Netherlands", date:"05-Aug-2024", inspector:"James Hartley", status:"Closed", deficiencies:3,  findings:1 },
  { id:2, vessel:"GENCO TIBERIUS",  type:"Semi-Annual",     port:"Singapore",  country:"Singapore",   date:"15-Aug-2024", inspector:"Maria Santos",  status:"Closed", deficiencies:1,  findings:0 },
  { id:3, vessel:"LMZ TITAN",       type:"Annual",          port:"Hamburg",    country:"Germany",     date:"27-Aug-2024", inspector:"James Hartley", status:"Closed", deficiencies:5,  findings:2 },
  { id:4, vessel:"RALPH COFFMAN",   type:"Semi-Annual",     port:"Le Havre",   country:"France",      date:"12-Sep-2024", inspector:"Ana Kovács",    status:"Open",   deficiencies:7,  findings:3 },
  { id:5, vessel:"PACIFIC TOPAZ",   type:"MLC-Interim",     port:"Piraeus",    country:"Greece",      date:"03-Feb-2025", inspector:"Carlos Ruiz",   status:"Open",   deficiencies:11, findings:4 },
  { id:6, vessel:"GLORIUSHIP",      type:"ISM-Intermediate",port:"Antwerp",    country:"Belgium",     date:"22-Mar-2025", inspector:"James Hartley", status:"Closed", deficiencies:0,  findings:0 },
  { id:7, vessel:"ARACENA CARRIER", type:"Annual",          port:"Busan",      country:"South Korea", date:"14-May-2025", inspector:"Yuki Tanaka",   status:"Closed", deficiencies:2,  findings:1 },
  { id:8, vessel:"ASIAN ISLAND",    type:"Semi-Annual",     port:"Felixstowe", country:"UK",          date:"01-Jun-2025", inspector:"Maria Santos",  status:"Closed", deficiencies:1,  findings:0 },
];

export const DEFICIENCIES = [
  { id:1, on:"70704", vessel:"ELISA 1", inspType:"ANNUAL", category:"DECK & HULL", description:"THE HULL IS HEAVILY FOULED", issued:"05-Aug-2024", due:"-", status:"OPEN", rectDate:"-", rectDoc:false, doc:true },
  { id:2, on:"70704", vessel:"ELISA 1", inspType:"ANNUAL", category:"CREW ACCOMMODATIONS", description:"GYM ROOM NOT PROPERLY LIGHTED", issued:"05-Aug-2024", due:"-", status:"OPEN", rectDate:"-", rectDoc:false, doc:true },
  { id:3, on:"70704", vessel:"ELISA 1", inspType:"ANNUAL", category:"FIRE PROTECTION", description:"DEFECTIVE DOOR IN GALLEY TO BE RECTIFIED", issued:"05-Aug-2024", due:"-", status:"OPEN", rectDate:"15-Sep-2024", rectDoc:true, doc:true },
  { id:4, on:"72467", vessel:"GENCO TIBERIUS", inspType:"ANNUAL", category:"LIFEBOATS AND RESCUE BOATS", description:"Found that the forward and aft master links connected to the release hooks of both lifeboats are significantly worn and have become thinner.", issued:"15-Aug-2024", due:"-", status:"OPEN", rectDate:"-", rectDoc:false, doc:true },
  { id:5, on:"72503", vessel:"LMZ TITAN", inspType:"ANNUAL", category:"MACHINERY", description:"M/E no2 cylinder PCO outlet sensor was not working", issued:"27-Aug-2024", due:"-", status:"OPEN", rectDate:"10-Oct-2024", rectDoc:true, doc:true },
  { id:6, on:"71709", vessel:"RALPH COFFMAN", inspType:"ANNUAL", category:"FIREFIGHTING EQUIPMENT", description:"Butterfly valve (handle, stem and body) of foam monitor at forward helideck was found severely corroded and in need of maintenance/replacement.", issued:"12-Sep-2024", due:"-", status:"OPEN", rectDate:"-", rectDoc:false, doc:true },
  { id:7, on:"71709", vessel:"RALPH COFFMAN", inspType:"ANNUAL", category:"LIFESAVING", description:"Some lifebuoys need to be reestenciled", issued:"12-Sep-2024", due:"-", status:"OPEN", rectDate:"20-Oct-2024", rectDoc:true, doc:true }
];

export const FINDINGS = [
  { id:1, on:"9246", vessel:"AIFANCURIOS", type:"ISM - INITIAL", cat:"MNC", element:"8.2", status:"PLAN ACCEPTED", due:"06-Feb-2023 - VERIFY / CLOSE" },
  { id:2, on:"9246", vessel:"AIFANCURIOS", type:"ISM - INITIAL", cat:"NC", element:"45.67", status:"PLAN ACCEPTED", due:"INTERMEDIATE AUDIT - VERIFY / CLOSE" },
  { id:3, on:"3357", vessel:"AL MAFYAR", type:"ISM - INITIAL", cat:"MNC", element:"1.4.5", status:"DOWNGRADED", due:"02-Mar-2023 - PLAN ACCEPTED" },
  { id:4, on:"4411", vessel:"ARUNA CIHAN", type:"ISM - INTERIM", cat:"NC", element:"1.4.5", status:"OPEN", due:"28-Jan-2023 - PLAN ACCEPTED" },
  { id:5, on:"8897", vessel:"ASIAN GRACIAS", type:"ISM - INITIAL", cat:"MNC", element:"1.4.5", status:"DOWNGRADED", due:"15-Dec-2022 - PLAN ACCEPTED" },
  { id:6, on:"8897", vessel:"ASIAN GRACIAS", type:"ISPS - INITIAL", cat:"MF", element:"12.30", status:"DOWNGRADED (COMPLIANCE RESTORED)", due:"15-Dec-2022 - PLAN ACCEPTED" },
  { id:7, on:"8897", vessel:"ASIAN GRACIAS", type:"ISPS - INITIAL", cat:"FAILURE", element:"A 5.7", status:"COMPLIANCE RESTORED", due:"15-Dec-2022 - PLAN ACCEPTED" },
  { id:8, on:"8897", vessel:"ASIAN GRACIAS", type:"ISM - INITIAL", cat:"NC", element:"4.1", status:"PLAN ACCEPTED", due:"INTERMEDIATE AUDIT - VERIFY / CLOSE" },
  { id:9, on:"9221", vessel:"ASIAN ISLAND", type:"ISM - INITIAL", cat:"MNC", element:"1.4.5", status:"PLAN ACCEPTED", due:"12-Feb-2023 - VERIFY / CLOSE" }
];

export const CERTIFICATES = [
  { id:1, vessel:"ELISA 1",        on:"70704", type:"Safety Construction",   issueDate:"12-Jan-2022", expiryDate:"12-Jan-2027", status:"Valid",    location:"Rotterdam" },
  { id:2, vessel:"ELISA 1",        on:"70704", type:"Safety Equipment",      issueDate:"12-Jan-2022", expiryDate:"12-Jan-2027", status:"Valid",    location:"Rotterdam" },
  { id:3, vessel:"GENCO TIBERIUS", on:"72467", type:"International Tonnage", issueDate:"04-Mar-2016", expiryDate:"-",           status:"Valid",    location:"Majuro"    },
  { id:4, vessel:"LMZ TITAN",      on:"72503", type:"Load Line Certificate", issueDate:"15-May-2023", expiryDate:"15-May-2028", status:"Valid",    location:"Hamburg"   },
  { id:5, vessel:"RALPH COFFMAN",  on:"71709", type:"MARPOL IOPP",           issueDate:"08-Nov-2021", expiryDate:"08-Nov-2026", status:"Due Soon", location:"Piraeus"   },
  { id:6, vessel:"PACIFIC TOPAZ",  on:"72473", type:"CLC Certificate",       issueDate:"01-Feb-2020", expiryDate:"01-Feb-2025", status:"Expired",  location:"Athens"    },
  { id:7, vessel:"GLORIUSHIP",     on:"71931", type:"ISM DOC",               issueDate:"22-Sep-2022", expiryDate:"22-Sep-2027", status:"Valid",    location:"Antwerp"   },
  { id:8, vessel:"ARACENA CARRIER",on:"71931-2", type:"ISPS Certificate",    issueDate:"03-Jul-2023", expiryDate:"03-Jul-2028", status:"Valid",    location:"Busan"     },
];

export const REQUESTS = [
  { id:1, vessel:"TOMINI ALIZE",   on:"6477",  surveyType:"SPECIAL - QCB",       location:"Antigua and Barbuda - ST. JOHN'S",  region:"II B - Non-US",  type:"BULK CARRIER",          preferred:"10-Oct-2025", status:"Pending Approval",      inspector:"Rishi Mehrotra",        commentCount:3, lastCommentAt:new Date(Date.now() - 2  * 24 * 60 * 60 * 1000).toISOString() },
  { id:2, vessel:"ALPHA TREASURE", on:"9506",  surveyType:"INITIAL",              location:"Albania - DURAZZO",                 region:"II B - PIRAEUS", type:"BULK CARRIER",          preferred:"26-Sep-2025", status:"Approved",              inspector:"Abelardo Jorge Peredo", commentCount:5, lastCommentAt:new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString() },
  { id:3, vessel:"AALTO",          on:"70869", surveyType:"FOLLOW-UP INSPECTION", location:"Albania - Albania",                 region:"II B - PIRAEUS", type:"COMMERCIAL YACHT MOTOR", preferred:"26-Dec-2024", status:"Pending Cost Approval", inspector:"-",                     commentCount:0, lastCommentAt:null },
  { id:4, vessel:"HOSANGER",       on:"9774",  surveyType:"SEMI-ANNUAL",          location:"Albania - All Other Albania Ports", region:"II B - PIRAEUS", type:"GENERAL CARGO",         preferred:"26-Nov-2024", status:"Pending Approval",      inspector:"-",                     commentCount:2, lastCommentAt:new Date(Date.now() - 5  * 24 * 60 * 60 * 1000).toISOString() },
  { id:5, vessel:"OCEANIC STAR",   on:"1122",  surveyType:"ANNUAL",               location:"Netherlands - ROTTERDAM",           region:"EUROPE",         type:"CONTAINER SHIP",        preferred:"15-Jan-2025", status:"Approved",              inspector:"James Hartley",         commentCount:1, lastCommentAt:new Date(Date.now() - 1  * 24 * 60 * 60 * 1000).toISOString() },
  { id:6, vessel:"SEA EXPLORER",   on:"3344",  surveyType:"INTERMEDIATE",         location:"Singapore - SINGAPORE",             region:"ASIA",           type:"TANKER",                preferred:"05-Feb-2025", status:"Pending Cost Approval", inspector:"-",                     commentCount:0, lastCommentAt:null },
  { id:7, vessel:"NORDIC VOYAGER", on:"5566",  surveyType:"SPECIAL - ISM",        location:"Germany - HAMBURG",                 region:"EUROPE",         type:"BULK CARRIER",          preferred:"20-Mar-2025", status:"Pending Approval",      inspector:"Maria Santos",          commentCount:4, lastCommentAt:new Date(Date.now() - 4  * 24 * 60 * 60 * 1000).toISOString() },
  { id:8, vessel:"PACIFIC PEARL",  on:"7788",  surveyType:"RENEWAL",              location:"USA - HOUSTON",                     region:"AMERICAS",       type:"LNG CARRIER",           preferred:"10-Apr-2025", status:"Approved",              inspector:"David Chen",            commentCount:2, lastCommentAt:new Date(Date.now() - 8  * 24 * 60 * 60 * 1000).toISOString() },
  { id:9, vessel:"GLOBAL CARRIER", on:"9900",  surveyType:"INITIAL - MLC",        location:"UAE - DUBAI",                       region:"MIDDLE EAST",    type:"GENERAL CARGO",         preferred:"25-May-2025", status:"Pending Approval",      inspector:"-",                     commentCount:0, lastCommentAt:null }
];

export const SCHEDULES = [
  { id:1, vessel:"ARACENA CARRIER",  on:"9577", type:"ISM-Intermediate", nextDue:"26-May-2003", extended:"-", company:"Norbulk Shipping UK Ltd.",     window:"26-May-2003 / 26-May-2004", schedStatus:"Overdue"  },
  { id:2, vessel:"PACIFIC DORODCHI", on:"6921", type:"ISM-Intermediate", nextDue:"04-Aug-2024", extended:"-", company:"Fleet Management Limited",     window:"04-Feb-2024 / 04-Feb-2025", schedStatus:"Overdue"  },
  { id:3, vessel:"PACIFIC TOPAZ",    on:"9205", type:"MLC-Intermediate", nextDue:"03-Feb-2025", extended:"-", company:"Columbia Shipmanagement GmbH", window:"03-Aug-2024 / 03-Aug-2025", schedStatus:"Due Soon" },
  { id:4, vessel:"GLORIUSHIP",       on:"6629", type:"ISM-Intermediate", nextDue:"22-Mar-2025", extended:"-", company:"Seanergy Shipmanagement Corp", window:"22-Sep-2024 / 22-Sep-2025", schedStatus:"Due Soon" },
  { id:5, vessel:"MAREM",            on:"9904", type:"ISM-Intermediate", nextDue:"14-May-2025", extended:"-", company:"VG Shipmanagement S.A.",       window:"14-Nov-2024 / 14-Nov-2025", schedStatus:"Upcoming" },
  { id:6, vessel:"ASIAN ISLAND",     on:"9221", type:"ISM-Intermediate", nextDue:"14-May-2025", extended:"-", company:"Fair Field Shipping Co., Ltd.",window:"14-Nov-2024 / 14-Nov-2025", schedStatus:"Upcoming" },
];

export const STATUTORY_DOCS = [
  { id:1, on:"6204",  vessel:"ADVANTAGE AWARD",  type:"IHM - Initial",       reviewDate:"-", approvalDate:"01-Dec-2022", location:"Bangalore",          soc:"-" },
  { id:2, on:"6197",  vessel:"ADVANTAGE SPICE",  type:"DMLC II - Initial",   reviewDate:"-", approvalDate:"-",           location:"Aarhus, Denmark",    soc:"-" },
  { id:3, on:"7006",  vessel:"AGGELIKI B",        type:"DMLC II - Initial",   reviewDate:"-", approvalDate:"-",           location:"Ajman, UAE",         soc:"-" },
  { id:4, on:"7006",  vessel:"AGGELIKI B",        type:"DMLC II - Amendment", reviewDate:"-", approvalDate:"-",           location:"Algeciras, Spain",   soc:"-" },
  { id:5, on:"7006",  vessel:"AGGELIKI B",        type:"SOPEP - Amendment",   reviewDate:"-", approvalDate:"07-Dec-2023", location:"Aarhus, Denmark",    soc:"-" },
  { id:6, on:"7948",  vessel:"AGIA VALENTINA",    type:"IHM - Initial",       reviewDate:"-", approvalDate:"02-Nov-2022", location:"Bangalore",          soc:"2" },
  { id:7, on:"9048",  vessel:"AGIOS NIKOLAOS",    type:"IHM - Initial",       reviewDate:"-", approvalDate:"01-Nov-2022", location:"Bangalore",          soc:"2" },
  { id:8, on:"10231", vessel:"AGISILAOS",         type:"DMLC II - Initial",   reviewDate:"-", approvalDate:"-",           location:"Piraeus, Greece",    soc:"-" },
];

export const COMPANIES = [
  { imo:"-",       name:"1000917947 ONTARIO LTD",    docIssue:"-",           docExpiry:"-",           vessels:2,  status:"Active"  },
  { imo:"-",       name:"214 MARSHALL ISLANDS CORP.", docIssue:"-",          docExpiry:"-",           vessels:1,  status:"Active"  },
  { imo:"-",       name:"21 YACHTING LIMITED",        docIssue:"-",          docExpiry:"-",           vessels:1,  status:"Active"  },
  { imo:"1191255", name:"ABC MARITIME AG",            docIssue:"20-Aug-2024", docExpiry:"11-Oct-2029", vessels:2,  status:"Active"  },
  { imo:"0733712", name:"A.B. MARITIME INC.",         docIssue:"04-Mar-2024", docExpiry:"08-Dec-2027", vessels:5,  status:"Active"  },
  { imo:"-",       name:"ACME SHIPPING LLC",          docIssue:"-",           docExpiry:"-",           vessels:3,  status:"Expired" },
  { imo:"0822341", name:"ADANIS OCEAN CORP.",         docIssue:"10-Jan-2023", docExpiry:"10-Jan-2028", vessels:8,  status:"Active"  },
  { imo:"-",       name:"ADVANCED MARITIME INC.",     docIssue:"-",           docExpiry:"-",           vessels:1,  status:"EXP 90"  },
  { imo:"0912233", name:"AEGEAN SHIPPING SA",         docIssue:"05-Jun-2022", docExpiry:"05-Jun-2027", vessels:12, status:"Active"  },
];

export const BI_DATA = {
  monthlyInspections: [42, 38, 51, 47, 63, 58, 71, 66, 75, 82, 79, 88],
  drillDownInspections: {
    year: {
      data: [580, 642, 685, 712, 754],
      labels: ["2022", "2023", "2024", "2025", "YTD 2026"],
      trend: "+12.4%",
      total: "754"
    },
    month: {
      data: [42, 38, 51, 47, 63, 58, 71, 66, 75, 82, 79, 88],
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      trend: "+8.2%",
      total: "88"
    },
    week: {
      data: [12, 15, 11, 18, 14, 16, 19, 17, 21, 18, 22, 19],
      labels: ["W7", "W8", "W9", "W10", "W11", "W12", "W13", "W14", "W15", "W16", "W17", "W18"],
      trend: "+5.1%",
      total: "19"
    }
  },
  defByCategory: [
    { cat: "Deck & Hull",    count: 142 },
    { cat: "Machinery",      count: 98  },
    { cat: "Fire Protection",count: 87  },
    { cat: "Lifesaving",     count: 76  },
    { cat: "Crew Accomm.",   count: 54  },
    { cat: "Firefighting",   count: 43  },
  ],
  complianceByFleet: [
    { company: "Norbulk Shipping",   score: 87 },
    { company: "Columbia Ship.",     score: 92 },
    { company: "Fleet Management",   score: 78 },
    { company: "Seanergy Ship.",     score: 65 },
    { company: "Anglo-Eastern",      score: 55 },
    { company: "VG Shipmanagement",  score: 95 },
  ],
};

export const SCHEDULED_INSPECTIONS = [
  // March 5, 2026
  { id:101, date:"2026-03-05", time:"09:00", vessel:"PACIFIC TOPAZ", type:"Annual", location:"Singapore", status:"Pending", inspector:"Carlos Ruiz", port:"Singapore", country:"Singapore" },
  { id:102, date:"2026-03-05", time:"14:30", vessel:"GLORIUSHIP", type:"Semi-Annual", location:"Rotterdam", status:"Approved", inspector:"James Hartley", port:"Rotterdam", country:"Netherlands" },
  
  // March 10, 2026
  { id:103, date:"2026-03-10", time:"10:00", vessel:"ELISA 1", type:"Annual", location:"Hamburg", status:"Pending", inspector:"Maria Santos", port:"Hamburg", country:"Germany" },
  
  // March 15, 2026
  { id:104, date:"2026-03-15", time:"08:30", vessel:"RALPH COFFMAN", type:"ISM-Intermediate", location:"Antwerp", status:"Approved", inspector:"Ana Kovács", port:"Antwerp", country:"Belgium" },
  { id:105, date:"2026-03-15", time:"13:00", vessel:"LMZ TITAN", type:"MLC-Interim", location:"Piraeus", status:"Pending", inspector:"Yuki Tanaka", port:"Piraeus", country:"Greece" },
  
  // March 20, 2026
  { id:106, date:"2026-03-20", time:"11:00", vessel:"GENCO TIBERIUS", type:"Annual", location:"Le Havre", status:"Approved", inspector:"James Hartley", port:"Le Havre", country:"France" },
  
  // March 25, 2026 (shown in screenshot - RADIANT SEA / Alger)
  { id:107, date:"2026-03-25", time:"09:30", vessel:"RADIANT SEA", type:"Annual", location:"Algiers", status:"Pending", inspector:"Carlos Ruiz", port:"Algiers", country:"Algeria" },
  
  // March 28, 2026
  { id:108, date:"2026-03-28", time:"10:00", vessel:"ARACENA CARRIER", type:"Semi-Annual", location:"Busan", status:"Approved", inspector:"Maria Santos", port:"Busan", country:"South Korea" },
  { id:109, date:"2026-03-28", time:"15:00", vessel:"ASIAN ISLAND", type:"Annual", location:"Felixstowe", status:"Pending", inspector:"David Chen", port:"Felixstowe", country:"UK" },
];

export const MAINTENANCE_TASKS = [
  { id:1, vessel:"ELISA 1",        task:"Replace main engine fuel injectors",  priority:"High",   status:"Pending",     due:"15-Apr-2026", assignee:"J. Hartley" },
  { id:2, vessel:"LMZ TITAN",      task:"Calibrate cargo hold sensors",         priority:"Medium", status:"In Progress", due:"20-Apr-2026", assignee:"M. Santos"  },
  { id:3, vessel:"RALPH COFFMAN",  task:"Service emergency fire pump",          priority:"High",   status:"Pending",     due:"12-Apr-2026", assignee:"A. Kovács"  },
  { id:4, vessel:"PACIFIC TOPAZ",  task:"Overhaul lifeboat davit winches",      priority:"High",   status:"Overdue",     due:"01-Apr-2026", assignee:"C. Ruiz"    },
  { id:5, vessel:"GENCO TIBERIUS", task:"Annual hull inspection coating",        priority:"Low",    status:"Scheduled",   due:"30-May-2026", assignee:"Y. Tanaka"  },
  { id:6, vessel:"GLORIUSHIP",     task:"Check and recertify rescue boats",      priority:"Medium", status:"Completed",   due:"05-Mar-2026", assignee:"J. Hartley" },
  { id:7, vessel:"ARACENA CARRIER",task:"Navigation system software update",    priority:"Low",    status:"Scheduled",   due:"22-May-2026", assignee:"M. Santos"  },
  { id:8, vessel:"MAREM",          task:"Replace corroded bilge pump gaskets",   priority:"Medium", status:"In Progress", due:"18-Apr-2026", assignee:"A. Kovács"  },
];
