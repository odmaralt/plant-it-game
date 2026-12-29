import React from "react";
const STYLE = `
@keyframes stats-in {
  0%   { transform: translate(-50%,-50%) scale(0.85); opacity: 0; }
  70%  { transform: translate(-50%,-50%) scale(1.02); opacity: 1; }
  100% { transform: translate(-50%,-50%) scale(1);    opacity: 1; }
}
@keyframes bar-grow {
  from { width: 0%; }
  to   { width: var(--w); }
}
@keyframes num-pop {
  0%   { transform: scale(0.5); opacity: 0; }
  70%  { transform: scale(1.1); }
  100% { transform: scale(1);   opacity: 1; }
}
`;

const FONT = "'Press Start 2P', monospace";
const HUD_BG = "#ebcb5b";
const HUD_BDR = "#dbbe56";
const HUD_TEXT = "#2a2d00";

const DIFF_COLOR = {
  easy: { bar: "#4caf50", dark: "#2e7d32" },
  medium: { bar: "#ff9800", dark: "#e65100" },
  hard: { bar: "#e53935", dark: "#b71c1c" },
};

// ── small reusable stat card ─────────────────────────────────────────
const StatCard = ({ label, value, sub, delay = 0 }) => (
  <div style={{
    background: "#fff8d6",
    border: `3px solid ${HUD_BDR}`,
    boxShadow: `3px 3px 0 ${HUD_BDR}`,
    padding: "10px 14px",
    display: "flex", flexDirection: "column", gap: 6, alignItems: "center",
    flex: "1 1 0", minWidth: 110,
  }}>
    <div style={{
      fontFamily: FONT, fontSize: 16, color: HUD_TEXT,
      animation: `num-pop 0.4s ease ${delay}s both`,
    }}>{value}</div>
    <div style={{ fontFamily: FONT, fontSize: 10, color: HUD_TEXT, opacity: 0.65, letterSpacing: 1, textAlign: "center" }}>{label}</div>
    {sub && <div style={{ fontFamily: FONT, fontSize: 10, color: HUD_TEXT, opacity: 0.4 }}>{sub}</div>}
  </div>
);

// ── difficulty bar row ───────────────────────────────────────────────
const DiffBar = ({ label, count, total, colors, delay }) => {
  const pct = total === 0 ? 0 : Math.round((count / total) * 100);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: FONT, fontSize: 10, color: HUD_TEXT, letterSpacing: 1 }}>{label}</span>
        <span style={{ fontFamily: FONT, fontSize: 10, color: HUD_TEXT, opacity: 0.7 }}>{count} ({pct}%)</span>
      </div>
      <div style={{
        height: 10, background: "#fff8d6",
        border: `2px solid ${HUD_BDR}`,
        overflow: "hidden",
      }}>
        <div style={{
          height: "100%",
          background: colors.bar,
          "--w": `${pct}%`,
          animation: `bar-grow 0.6s ease ${delay}s both`,
          boxShadow: `inset 0 -2px 0 ${colors.dark}`,
        }} />
      </div>
    </div>
  );
};

const StatsModal = ({ trees = [], deadTrees = [], correctAnswers = [], streak = 0, bestStreak = 0, onClose }) => {
  const total = trees.length;
  const lost = deadTrees.length;
  const easy = (trees.filter(t => t.difficulty === "easy").length + deadTrees.filter(t => t.difficulty === "easy").length);
  const medium = (trees.filter(t => t.difficulty === "medium").length + deadTrees.filter(t => t.difficulty === "medium").length);
  const hard = (trees.filter(t => t.difficulty === "hard").length + deadTrees.filter(t => t.difficulty === "hard").length);



  return (
    <>
      <style>{STYLE}</style>

      <div
        onClick={onClose}
        style={{
          position: "fixed", inset: 0, zIndex: 300,
          background: "rgba(0,0,0,0.75)",
        }}
      >
        {/* card — stop propagation so clicking inside doesn't close */}
        <div
          onClick={e => e.stopPropagation()}
          style={{
            position: "absolute", top: "50%", left: "50%",
            animation: "stats-in 0.3s cubic-bezier(.22,1,.36,1) forwards",
            width: "min(94vw, 480px)",
            background: HUD_BG,
            border: `5px solid ${HUD_BDR}`,
            boxShadow: `6px 6px 0 ${HUD_BDR}, 0 0 0 2px ${HUD_TEXT}`,
            padding: "24px 22px 20px",
            display: "flex", flexDirection: "column", gap: 16,
            maxHeight: "85vh", overflowY: "auto",
          }}
        >

          {/* ── header ── */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontFamily: FONT, fontSize: 12, color: HUD_TEXT, letterSpacing: 2 }}>
                FOREST STATS
              </span>
            </div>
            <button
              onClick={onClose}
              style={{
                background: "none", border: "none", cursor: "pointer",
                fontFamily: FONT, fontSize: 12, color: HUD_TEXT, opacity: 0.5,
                padding: "2px 6px",
              }}
            >×</button>
          </div>

          <div style={{ height: 3, background: HUD_BDR }} />

          {/* ── top stat cards ── */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <StatCard label="TREES PLANTED" value={total} delay={0.05} />
            <StatCard label="BEST STREAK" value={bestStreak} sub="IN A ROW" delay={0.12} />
            <StatCard label="TREES LOST" value={lost} delay={0.18} />
          </div>

          {/* ── streak row ── */}
          <div style={{
            background: "#fff8d6",
            border: `3px solid ${HUD_BDR}`,
            boxShadow: `3px 3px 0 ${HUD_BDR}`,
            padding: "10px 14px",
            display: "flex", alignItems: "center", justifyContent: "space-between",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontFamily: FONT, fontSize: 10, color: HUD_TEXT, letterSpacing: 1 }}>CURRENT STREAK</span>
            </div>
            <span style={{
              fontFamily: FONT, fontSize: 14, color: streak > 0 ? "#ff6600" : HUD_TEXT,
              textShadow: streak > 0 ? "1px 1px 0 #2a2d00" : "none",
            }}>{streak}x</span>
          </div>

          {/* ── difficulty breakdown ── */}
          <div style={{
            background: "#fff8d6",
            border: `3px solid ${HUD_BDR}`,
            boxShadow: `3px 3px 0 ${HUD_BDR}`,
            padding: "12px 14px",
            display: "flex", flexDirection: "column", gap: 10,
          }}>
            <span style={{ fontFamily: FONT, fontSize: 10, color: HUD_TEXT, letterSpacing: 1.5, opacity: 0.7 }}>
              BREAKDOWN
            </span>
            <DiffBar label="EASY" count={easy} total={total + lost} colors={DIFF_COLOR.easy} delay={0.1} />
            <DiffBar label="MEDIUM" count={medium} total={total + lost} colors={DIFF_COLOR.medium} delay={0.2} />
            <DiffBar label="HARD" count={hard} total={total + lost} colors={DIFF_COLOR.hard} delay={0.3} />
          </div>

          {/* ── next milestone ── */}
          {total > 0 && (() => {
            const next = Math.ceil(total / 10) * 10;
            const pct = Math.round((total / next) * 100);
            return (
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: FONT, fontSize: 10, color: HUD_TEXT, opacity: 0.7 }}>NEXT MILESTONE</span>
                  <span style={{ fontFamily: FONT, fontSize: 10, color: HUD_TEXT, opacity: 0.7 }}>{total}/{next} 🌳</span>
                </div>
                <div style={{ height: 10, background: "#fff8d6", border: `2px solid ${HUD_BDR}`, overflow: "hidden" }}>
                  <div style={{
                    height: "100%", background: "#4caf50",
                    "--w": `${pct}%`,
                    animation: "bar-grow 0.7s ease 0.2s both",
                    boxShadow: "inset 0 -2px 0 #2e7d32",
                  }} />
                </div>
              </div>
            );
          })()}

          {/* ── close button ── */}
          <button
            id="pixel-btn"
            onClick={onClose}
            style={{ fontSize: 12, padding: "10px 0", width: "100%", marginTop: 4 }}
          >
            BACK TO FOREST
          </button>

        </div>
      </div>
    </>
  );
};

export default StatsModal;