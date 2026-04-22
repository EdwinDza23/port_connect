export default function DashboardController({ onSwitch }) {
  return (
    <>
      <style>{`body, html { margin: 0; padding: 0; overflow: hidden; }`}</style>
      <div
        style={{
          position: "relative",
          width: "100vw",
          height: "100vh",
          overflow: "hidden",
        }}
      >
        {/* Old dashboard screenshot — full viewport, no whitespace */}
        <img
          src="/assets/old-dashboard.png"
          alt="Old Dashboard"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top left",
            display: "block",
          }}
        />

      {/* Overlay button — top-right */}
      <button
        onClick={onSwitch}
        style={{
          position: "absolute",
          top: 16,
          right: 120,
          background: "#3C50E0",
          color: "#ffffff",
          border: "none",
          borderRadius: 6,
          padding: "8px 14px",
          fontSize: 13,
          fontWeight: 600,
          cursor: "pointer",
          zIndex: 10,
          boxShadow: "0 2px 12px rgba(60,80,224,0.45)",
          letterSpacing: "0.01em",
          transition: "background 0.18s, box-shadow 0.18s, transform 0.12s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#2f42c2";
          e.currentTarget.style.boxShadow = "0 4px 18px rgba(60,80,224,0.6)";
          e.currentTarget.style.transform = "translateY(-1px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "#3C50E0";
          e.currentTarget.style.boxShadow = "0 2px 12px rgba(60,80,224,0.45)";
          e.currentTarget.style.transform = "translateY(0)";
        }}
      >
        ✦ Try new Port Connect
      </button>
      </div>
    </>
  );
}
