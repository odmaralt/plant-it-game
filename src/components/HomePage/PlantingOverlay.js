import React, { useState } from "react";
import easyTreeImg from "../../assets/easyTree.png";
import mediumTreeImg from "../../assets/mediumTree.png";
import hardTreeImg from "../../assets/hardTree.png";
import { treePosition } from "./treePosition";

const PlantingOverlay = ({ difficulty, onPlant }) => {
    const [hoverPos, setHoverPos] = useState(null);

    const handleMouseMove = (e) => {
        setHoverPos({
            x: (e.clientX / window.innerWidth) * 100,
            y: (e.clientY / window.innerHeight) * 100,
        });
    };

    const handleClick = (e) => {
        const left = (e.clientX / window.innerWidth) * 100;
        const top = (e.clientY / window.innerHeight) * 100;
        const clampedTop = Math.min(Math.max(top, 5), 90);
        const clampedLeft = Math.min(Math.max(left, 5), 90);
        onPlant(clampedTop, clampedLeft);
    };

    const treeImg = difficulty === "easy" ? easyTreeImg
        : difficulty === "medium" ? mediumTreeImg
        : hardTreeImg;

    return (
        <div
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setHoverPos(null)}
            onClick={handleClick}
            style={{ position: "fixed", inset: 0, zIndex: 100, cursor: "none" }}
        >
            <div style={{
                position: "absolute",
                top: "50%", left: "50%",
                transform: "translate(-50%, -50%)",
                background: "rgba(42,45,0,0.82)",
                color: "#ebcb5b",
                fontSize: 12,
                fontFamily: "'Press Start 2P', monospace",
                letterSpacing: 2,
                padding: "10px 22px",
                border: "3px solid #ebcb5b",
                pointerEvents: "none",
                whiteSpace: "nowrap",
            }}>
                ✦ CLICK TO PLANT ✦
            </div>

            {hoverPos && (
                <img
                    src={treeImg}
                    alt="ghost tree"
                    style={{
                        position: "fixed",
                        ...treePosition(hoverPos.y, hoverPos.x),
                        transform: "translate(-50%, -50%)",
                        width: 40, height: 50,
                        objectFit: "contain",
                        imageRendering: "pixelated",
                        opacity: 0.65,
                        pointerEvents: "none",
                        filter: "drop-shadow(0 0 6px #ebcb5b)",
                    }}
                />
            )}
        </div>
    );
};

export default PlantingOverlay;