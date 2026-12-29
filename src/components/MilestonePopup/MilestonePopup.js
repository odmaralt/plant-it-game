import React from "react";
import plantGif from "../../assets/plantdancing.gif";

const FONT = "'Press Start 2P', monospace";

const MilestonePopup = ({ count, onClose }) => (
  <div
    style={{
      position: "fixed", inset: 0, zIndex: 300,
      background: "rgba(10,12,0,0.78)",
      display: "flex", alignItems: "center", justifyContent: "center",
    }}
  >
    <div
      role="dialog"
      aria-label="Milestone reached"
      style={{
        width: "90%", maxWidth: 420,
        background: "#ebcb5b",
        border: "4px solid #b39e4f",
        borderRadius: 10,
        boxShadow: "6px 6px 0 #111300",
        padding: "24px 20px",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 18,
        fontFamily: FONT, color: "#2a2d00", textAlign: "center",
        animation: "modalIn 0.25s steps(5) forwards",
      }}
    >
      <p style={{ fontSize: 14, lineHeight: 1.6 }}>MILESTONE!</p>
      <img src={plantGif} alt="" height={80} />
      <p style={{ fontSize: 28 }}>{count}</p>
      <p style={{ fontSize: 11, lineHeight: 1.9 }}>TREES IN YOUR FOREST</p>
      <button id="pixel-btn" onClick={onClose} style={{ fontSize: 12 }}>
        KEEP GROWING &gt;
      </button>
    </div>
  </div>
);

export default MilestonePopup;
