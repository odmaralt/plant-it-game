import React, { useEffect, useState } from "react";
import fireImg from "../../assets/fire.webp"

const STYLE = `
@keyframes streak-drop {
  0%   { transform: translateX(-50%) translateY(-60px); opacity: 0; }
  60%  { transform: translateX(-50%) translateY(8px);  opacity: 1; }
  80%  { transform: translateX(-50%) translateY(-4px); }
  100% { transform: translateX(-50%) translateY(0px);  opacity: 1; }
}
@keyframes streak-leave {
  0%   { transform: translateX(-50%) translateY(0);    opacity: 1; }
  100% { transform: translateX(-50%) translateY(-50px); opacity: 0; }
}
@keyframes streak-flame {
  0%,100% { transform: scaleY(1)   scaleX(1); }
  33%      { transform: scaleY(1.15) scaleX(0.92); }
  66%      { transform: scaleY(0.9)  scaleX(1.06); }
}
@keyframes streak-shine {
  0%   { opacity: 0.15; }
  50%  { opacity: 0.45; }
  100% { opacity: 0.15; }
}
@keyframes streak-star {
  0%,100% { transform: scale(1) rotate(0deg);   opacity: 1; }
  50%      { transform: scale(1.3) rotate(20deg); opacity: 0.7; }
}
`;

const FONT = "'Press Start 2P', monospace";
const HUD_BG = "#ebcb5b";
const HUD_BORDER = "#dbbe56";
const HUD_TEXT = "#2a2d00";

// Label + colour per milestone tier
const getTier = (streak) => {
  if (streak >= 20) return { label: "LEGENDARY", fire: "#ff2200", glow: "#ff6600", stars: 5 };
  if (streak >= 15) return { label: "ON FIRE", fire: "#ff5500", glow: "#ffaa00", stars: 4 };
  if (streak >= 10) return { label: "BLAZING", fire: "#ff8800", glow: "#ffd000", stars: 3 };
  if (streak >= 5) return { label: "SIZZLING", fire: "#ffbb00", glow: "#ffe566", stars: 2 };
  return { label: "STREAK", fire: "#ffd700", glow: "#fff09a", stars: 1 };
};

const Star = ({ delay }) => (
  <span style={{
    display: "inline-block",
    fontSize: 10,
    animation: `streak-star 0.8s ease ${delay}s infinite`,
    color: "#ffd700",
  }}>★</span>
);

const StreakPopup = ({ streak, onDone }) => {
  const [leaving, setLeaving] = useState(false);
  const tier = getTier(streak);

  // auto-dismiss after 2.2s
  useEffect(() => {
    const t1 = setTimeout(() => setLeaving(true), 2200);
    const t2 = setTimeout(() => onDone(), 2700);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  return (
    <>
      <style>{STYLE}</style>
      <div style={{
        position: "fixed",
        top: 72,        
        left: "50%",
        zIndex: 500,
        pointerEvents: "none",
        animation: leaving
          ? "streak-leave 0.45s ease forwards"
          : "streak-drop 0.45s cubic-bezier(.22,1,.36,1) forwards",

        background: HUD_BG,
        border: `4px solid ${HUD_BORDER}`,
        boxShadow: `4px 4px 0 ${HUD_BORDER}, 0 0 18px ${tier.glow}88`,
        padding: "12px 22px 10px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        minWidth: 200,
      }}>
        <div style={{
          fontSize: 26,
          animation: "streak-flame 0.6s ease infinite",
          lineHeight: 1,
          filter: `drop-shadow(0 0 6px ${tier.fire})`,
        }}>
          <img height={40} alt="fireImg" src={fireImg}/>
        </div>

        {/* streak count */}
        <div style={{
          fontFamily: FONT, fontSize: 18, color: tier.fire,
          textShadow: `2px 2px 0 ${HUD_TEXT}, 0 0 12px ${tier.glow}`,
          letterSpacing: 1,
          lineHeight: 1,
        }}>
          {streak}x
        </div>

        <div style={{
          fontFamily: FONT, fontSize: 10, color: HUD_TEXT,
          letterSpacing: 2, opacity: 0.85,
        }}>
          {tier.label}
        </div>

        {/* stars */}
        <div style={{ display: "flex", gap: 3, marginTop: 2 }}>
          {Array.from({ length: tier.stars }).map((_, i) => (
            <Star key={i} delay={i * 0.12} />
          ))}
        </div>

        {/* animated shine bar */}
        <div style={{
          marginTop: 4,
          width: "100%", height: 3,
          background: `linear-gradient(90deg, transparent, ${tier.glow}, transparent)`,
          animation: "streak-shine 1s ease infinite",
        }} />
      </div>
    </>
  );
};

export default StreakPopup;