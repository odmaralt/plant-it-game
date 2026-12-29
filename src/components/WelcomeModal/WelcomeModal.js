import React from "react";
import "./WelcomeModal.css"
import easyTreeImg from "../../assets/easyTree.png"
import mediumTreeImg from "../../assets/mediumTree.png"
import hardTreeImg from "../../assets/hardTree.png"

const SPRITES = [hardTreeImg, easyTreeImg, mediumTreeImg];
const ROWS = 10;
const COLUMNS = 10;

// Faded, staggered rows of the game's own plants
const PlantPattern = () => (
    <div aria-hidden="true" style={{
        position: "absolute", inset: 0, zIndex: 0,
        overflow: "hidden", pointerEvents: "none", opacity: 0.18,
    }}>
        {Array.from({ length: ROWS }, (_, row) => (
            <div key={row} style={{
                display: "flex", gap: 30,
                marginTop: 16,
                marginLeft: row % 2 ? -14 : 14,
            }}>
                {Array.from({ length: COLUMNS }, (_, col) => (
                    <img
                        key={col}
                        src={SPRITES[(row + col) % SPRITES.length]}
                        alt=""
                        style={{ width: 26, height: 32, objectFit: "contain", flexShrink: 0 }}
                    />
                ))}
            </div>
        ))}
    </div>
);

const WelcomeModal = ({ onClose }) => (
    <div style={s.overlay}>
        <div style={{ ...s.pixelBox, animation: "modalIn 0.25s steps(5) forwards", maxWidth: 480 }}>
            <div style={s.titleBar}><span>PLANT IT<span style={{ fontSize: "18px", paddingLeft: "4px" }}>𖧧</span></span></div>
            <div style={{ position: "relative", padding: "20px", display: "flex", flexDirection: "column", gap: 14 }}>

                <PlantPattern />

                {/* text content above the pattern */}
                <p style={{ position: "relative", zIndex: 1, fontSize: 12, color: "#2a2d00", lineHeight: 2.2 }}>HOW TO PLAY:</p>
                {[
                    "► PRESS PLANT & ANSWER A QUESTION",
                    "► GET IT RIGHT, EARN A PLANT!",
                    "► WATER YOUR PLANT WHEN YOU SEE A DROPLET.",
                    "► NURTURE AND GROW YOUR VERY OWN FOREST!",
                ].map((line, i) => (
                    <p key={i} style={{ position: "relative", zIndex: 1, fontSize: 10, color: "#2a2d00", lineHeight: 1.9 }}>{line}</p>
                ))}
                <div style={{ position: "relative", zIndex: 1, display: "flex", justifyContent: "flex-end", marginTop: 6 }}>
                    <button id="pixel-btn" onClick={onClose} style={{ fontSize: 12 }}>START &gt;</button>
                </div>
            </div>
        </div>
    </div>
);

const s = {
    overlay: {
        position: "fixed", inset: 0,
        background: "rgba(10, 12, 0, 0.78)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 200,
    },
    pixelBox: {
        background: "#ebcb5b",
        border: "4px solid #b39e4f",
        boxShadow: "6px 6px 0 #111300, inset 0 1px 0 rgba(220,230,40,0.08)",
        width: "90%",
        maxHeight: "94vh",
        overflowY: "auto",
        borderRadius: "10px"
    },
    titleBar: {
        background: "#e8cf74",
        borderBottom: "3px solid #b39e4f",
        color: "#2a2d00",
        padding: "10px 12px",
        fontSize: 12,
        letterSpacing: 1,
        textAlign: "center",
        fontFamily: "'Press Start 2P', monospace",
    },
};
export default WelcomeModal;