import React, { useState, useEffect } from "react";
import easyTreeImg   from "../../assets/easyTree.png";
import mediumTreeImg from "../../assets/mediumTree.png";
import hardTreeImg   from "../../assets/hardTree.png";
import { getHealth, HEALTH } from "./TreeHealth";
import { treePosition } from "./treePosition";
import waterDroplet from "../../assets/waterdroplet.webp"
const STYLE = `
@keyframes treePop {
  from { transform: translate(-50%, -50%) scale(0); }
  to   { transform: translate(-50%, -50%) scale(1); }
}
@keyframes tree-wilt {
  0%,100% { transform: translate(-50%, -50%) rotate(0deg); }
  50%      { transform: translate(-50%, -50%) rotate(-6deg); }
}
@keyframes bubble-float {
  0%,100% { transform: translateY(0px); }
  50%      { transform: translateY(-5px); }
}
@keyframes critical-pulse {
  0%,100% { transform: translateY(0px) scale(1);    opacity: 1; }
  50%      { transform: translateY(-3px) scale(0.93); opacity: 0.6; }
}
@keyframes death-shrink {
  0%   { opacity: 1;   transform: translate(-50%, -50%) scaleY(1);    filter: saturate(1); }
  60%  { opacity: 0.6; transform: translate(-50%, -50%) scaleY(0.85); filter: saturate(0); }
  100% { opacity: 0;   transform: translate(-50%, -50%) scaleY(0.5);  filter: saturate(0); }
}
@keyframes ripple {
  0%   { transform: translate(-50%, -50%) scale(0.5); opacity: 1; }
  100% { transform: translate(-50%, -50%) scale(2.5); opacity: 0; }
}
`;


const PixelTree = ({ id, difficulty, top, left, wateredAt, onWater }) => {
  const [health, setHealth] = useState(() => getHealth(wateredAt));
  const [ripple, setRipple] = useState(false);
  const [dead,   setDead]   = useState(false);

  useEffect(() => {
    const tick = () => {
      const h = getHealth(wateredAt);
      setHealth(h);
      if (h === HEALTH.DEAD) setDead(true);
    };
    tick();
    const interval = setInterval(tick, 5_000); // swap to 60_000 in production
    return () => clearInterval(interval);
  }, [wateredAt]);

  const handleWater = (e) => {
    e.stopPropagation();
    if (dead) return;
    setRipple(true);
    setTimeout(() => setRipple(false), 700);
    onWater(id);
    setHealth(HEALTH.HEALTHY);
  };

  const needsWater = health === HEALTH.THIRSTY || health === HEALTH.CRITICAL;
  const isCritical = health === HEALTH.CRITICAL;

  const img = difficulty === "easy"   ? easyTreeImg
            : difficulty === "medium" ? mediumTreeImg
            : hardTreeImg;

  return (
    <>
      <style>{STYLE}</style>
      <div
        onClick={needsWater ? handleWater : undefined}
        title={needsWater ? "Click to water!" : undefined}
        style={{
          position: "absolute",
          ...treePosition(top, left),
          transform: "translate(-50%, -50%)",   // ← your original, untouched
          width: 40,
          height: 50,
          zIndex: 2,
          cursor: needsWater ? "pointer" : "default",
          animation: dead
            ? "death-shrink 1.4s ease forwards"
            : isCritical
              ? "tree-wilt 1s ease infinite"
              : "treePop 0.35s steps(4) forwards",
        }}
      >
        {/* speech bubble */}
        {needsWater && !dead && (
          <div style={{
            position: "absolute",
            top: -20,
            left: "10%",
            padding: "3px 7px",
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 5,
            color: "#fff",
            whiteSpace: "nowrap",
            pointerEvents: "none",
            zIndex: 10,
            animation: isCritical ? "critical-pulse 0.65s ease infinite" : "bubble-float 1.6s ease infinite",
          }}>
<img height={20} src={waterDroplet} alt="water droplet"/>
            {/* bubble tail */}
            <div style={{
              position: "absolute",
              bottom: -7, left: "50%",
              transform: "translateX(-50%)",
              width: 0, height: 0,
              borderLeft: "5px solid transparent",
              borderRight: "5px solid transparent",
            }} />
          </div>
        )}

        {/* water ripple */}
        {ripple && (
          <div style={{
            position: "absolute",
            top: "50%", left: "50%",
            width: 50, height: 50,
            borderRadius: "50%",
            border: "3px solid #29b6f6",
            pointerEvents: "none",
            zIndex: 10,
            animation: "ripple 0.7s ease forwards",
          }} />
        )}

        {/* tree image */}
        <img
          src={img}
          alt="tree"
          className="tree"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            imageRendering: "pixelated",
            filter: dead
              ? "grayscale(1) brightness(0.4)"
              : isCritical
                ? "brightness(0.82) saturate(0.55)"
                : health === HEALTH.THIRSTY
                  ? "none"
                  : "none",
          }}
        />
      </div>
    </>
  );
};

export default PixelTree;