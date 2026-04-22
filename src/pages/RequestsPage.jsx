import { useState, useEffect, useRef } from "react";
import { useTheme } from "../constants/ThemeContext";
import { REQUESTS } from "../data/mockData";
import { Card, Btn, Page, PageHeader } from "../components/ui/primitives";
import { StatusBadge } from "../components/ui/StatusBadge";
import { Table, Th, Td, TR, FilterBar, SearchBox, DropFilter } from "../components/ui/Table";
import ColumnManager from "../components/ui/ColumnManager";
import { useColumnVisibility } from "../hooks/useColumnVisibility";
import Ic from "../components/ui/Ic";

const COLUMNS = [
  { key: "vessel", label: "VESSEL NAME", fixed: true },
  { key: "on", label: "O.N.", defaultVisible: true },
  { key: "surveyType", label: "SURVEY TYPE", defaultVisible: true },
  { key: "location", label: "COUNTRY - PORT", defaultVisible: true },
  { key: "region", label: "REGION", defaultVisible: true },
  { key: "type", label: "VESSEL TYPE", defaultVisible: true },
  { key: "preferred", label: "PREFERRED DATE OF ATTENDANCE", defaultVisible: true },
  { key: "status", label: "STATUS", defaultVisible: true },
  { key: "inspector", label: "INSPECTOR/AUDITOR NAME", defaultVisible: true },
  { key: "action", label: "ACTION", fixed: true },
];

const RECENT_DAYS = 10;

function isRecentComment(lastCommentAt) {
  if (!lastCommentAt) return false;
  const diffMs = Date.now() - new Date(lastCommentAt).getTime();
  return diffMs >= 0 && diffMs <= RECENT_DAYS * 24 * 60 * 60 * 1000;
}

function getDaysAgo(lastCommentAt) {
  if (!lastCommentAt) return null;
  return Math.floor((Date.now() - new Date(lastCommentAt).getTime()) / (24 * 60 * 60 * 1000));
}

function CommentIcon({ req, C }) {
  const count = req.commentCount || 0;
  const recent = isRecentComment(req.lastCommentAt);
  const hasComments = count > 0;
  const daysAgo = getDaysAgo(req.lastCommentAt);

  const tooltip = hasComments
    ? `${count} comment${count !== 1 ? "s" : ""} \u2022 Last updated ${daysAgo === 0 ? "today" : `${daysAgo} day${daysAgo !== 1 ? "s" : ""} ago`}`
    : "No comments";

  return (
    <div title={tooltip} style={{ position: "relative", display: "inline-flex", cursor: "pointer" }}>
      <Ic n="comment" s={15} c={hasComments ? C.blue : "#8FA3C8"} />
      {recent && (
        <span style={{
          position: "absolute", top: -2, right: -2,
          width: 7, height: 7, borderRadius: "50%",
          background: C.green, border: `1.5px solid ${C.bg1}`
        }} />
      )}
    </div>
  );
}

function AddCommentModal({ req, onClose, onSubmit, C }) {
  const [text, setText] = useState("");
  const textareaRef = useRef(null);

  useEffect(() => {
    textareaRef.current?.focus();
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleSubmit = () => {
    if (!text.trim()) return;
    onSubmit(req.id, text.trim());
    onClose();
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "rgba(0,0,0,0.45)", display: "flex",
        alignItems: "center", justifyContent: "center",
        backdropFilter: "blur(2px)",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: C.bg1, border: `1px solid ${C.b2}`,
          borderRadius: C.radius12, padding: "28px 28px 24px",
          width: 460, boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
          animation: "fadeUp 0.2s ease",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "flex-end", marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.t1 }}>Add Comment</div>
            <div style={{ fontSize: 12, color: C.t3, marginTop: 3 }}>
              {req.vessel} &nbsp;·&nbsp; {req.surveyType}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{ background: "transparent", border: "none", cursor: "pointer", padding: 4, borderRadius: C.radius6, color: C.t3 }}
          >
            <Ic n="x" s={16} />
          </button>
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Write your comment here..."
          rows={5}
          style={{
            width: "100%", resize: "vertical", padding: "10px 12px",
            background: C.bg2, border: `1px solid ${text.trim() ? C.blue : C.b2}`,
            borderRadius: C.radius6, color: C.t1, fontSize: 13, outline: "none",
            transition: "border 0.2s", boxSizing: "border-box", fontFamily: "inherit",
          }}
          onFocus={e => e.target.style.borderColor = C.blue}
          onBlur={e => e.target.style.borderColor = text.trim() ? C.blue : C.b2}
        />
        <div style={{ fontSize: 11, color: C.t4, textAlign: "right", marginTop: 4 }}>
          {text.length} characters
        </div>

        {/* Footer */}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 20 }}>
          <button
            onClick={onClose}
            style={{
              padding: "8px 20px", borderRadius: C.radius6, fontSize: 13, fontWeight: 600,
              background: "transparent", border: `1px solid ${C.b2}`, color: C.t2, cursor: "pointer",
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!text.trim()}
            style={{
              padding: "8px 22px", borderRadius: C.radius6, fontSize: 13, fontWeight: 700,
              background: text.trim() ? C.blue : C.bg3,
              border: "none", color: text.trim() ? "#fff" : C.t4,
              cursor: text.trim() ? "pointer" : "not-allowed",
              transition: "all 0.15s",
            }}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

function Cell({ colKey, req, C, onAddComment }) {
  switch (colKey) {
    case "vessel": return <Td style={{ fontWeight: 500, color: C.t1, fontSize: 12 }}>{req.vessel}</Td>;
    case "on": return <Td style={{ color: C.t2, fontSize: 12 }}>{req.on}</Td>;
    case "surveyType": return <Td style={{ fontSize: 12 }}>{req.surveyType}</Td>;
    case "location": return <Td style={{ fontSize: 12, maxWidth: 120, whiteSpace: "normal" }}>{req.location}</Td>;
    case "region": return <Td style={{ fontSize: 12 }}>{req.region}</Td>;
    case "type": return <Td style={{ fontSize: 12, maxWidth: 100, whiteSpace: "normal" }}>{req.type}</Td>;
    case "preferred": return <Td style={{ fontSize: 12 }}>{req.preferred}</Td>;
    case "status": return <Td><StatusBadge status={req.status} /></Td>;
    case "inspector": return <Td style={{ fontSize: 12, color: req.inspector === "-" ? C.t4 : C.t1 }}>{req.inspector}</Td>;
    case "action": return (
      <Td>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <button
            title="Add comment"
            onClick={(e) => { e.stopPropagation(); onAddComment(req); }}
            style={{ background: "transparent", border: `1px solid ${C.b2}`, borderRadius: C.radius6, padding: "4px 8px", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: C.t2, transition: "all 0.15s" }}
          >
            <Ic n="commentAdd" s={13} c={C.t2} />
          </button>
          <CommentIcon req={req} C={C} />
        </div>
      </Td>
    );
    default: return null;
  }
}

export default function RequestsPage({ go, setTbActions }) {
  const { C } = useTheme();
  const [fil, setFil] = useState("All");
  const [srch, setSrch] = useState("");
  const [cat, setCat] = useState("Vessel");
  const [commentModal, setCommentModal] = useState(null); // holds the req object

  useEffect(() => {
    setTbActions(
      <>
        <Btn 
          variant="outline"
          style={{
            borderColor: C.red,
            color: C.red,
            borderWidth: "1.5px",
            backgroundColor: `${C.red}08`,
          }}
        >
          Declined / Cancelled
        </Btn>
        <Btn onClick={() => go("schedule")}>Schedule History</Btn>
      </>
    );
  }, [setTbActions, go, C]);

  const { visibility, order, setVisibility, setOrder, visibleColumns } =
    useColumnVisibility("requests_columns", COLUMNS);

  const counts = {
    All:                    REQUESTS.length,
    "Pending Approval":     REQUESTS.filter(r => r.status === "Pending Approval").length,
    "Pending Cost Approval":REQUESTS.filter(r => r.status === "Pending Cost Approval").length,
    "Approved":             REQUESTS.filter(r => r.status === "Approved").length,
  };

  const list = REQUESTS.filter(r =>
    (fil === "All" || r.status === fil) &&
    r.vessel.toLowerCase().includes(srch.toLowerCase())
  );

  const handleCommentSubmit = (reqId, text) => {
    // In a real app this would call an API; for now just log
    console.log(`Comment on request ${reqId}:`, text);
  };

  return (
    <Page>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap", justifyContent: "flex-end", position: "relative", zIndex: 100 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <DropFilter label="Survey Type" options={["All", "Initial", "Annual", "Renewal"]} value={fil} onChange={setFil} C={C} />
             <DropFilter label="Status" options={["All", "Pending Approval", "Approved"]} value={cat} onChange={setCat} C={C} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginRight: "auto", order: -1 }}>
            <ColumnManager columns={COLUMNS} visibility={visibility} order={order} onChange={setVisibility} onReorder={setOrder} />
            <div style={{ flex: 1, maxWidth: 480 }}>
              <SearchBox value={srch} onChange={setSrch} category={cat} onCategoryChange={setCat} placeholder="Search vessels..." />
            </div>
          </div>
        </div>
        <div style={{ position: "relative", zIndex: 1, overflowX: "auto", overflowY: "auto", maxHeight: "calc(100vh - 140px)", border: `1px solid ${C.b2}`, borderRadius: C.radius8, background: C.bg1 }}>
          <Table>
            <thead>
              <tr>
                {visibleColumns.map(col => (
                  <Th key={col.key}>{col.label}</Th>
                ))}
              </tr>
            </thead>
            <tbody>
              {list.map((r, i) => (
                <TR key={r.id} even={i % 2 === 1}>
                  {visibleColumns.map(col => (
                    <Cell key={col.key} colKey={col.key} req={r} C={C} onAddComment={setCommentModal} />
                  ))}
                </TR>
              ))}
            </tbody>
          </Table>
        </div>
      </div>

      {commentModal && (
        <AddCommentModal
          req={commentModal}
          onClose={() => setCommentModal(null)}
          onSubmit={handleCommentSubmit}
          C={C}
        />
      )}
    </Page>
  );
}
