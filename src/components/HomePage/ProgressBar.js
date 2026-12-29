const getGoal = (count) => Math.floor(count / 10) * 10 + 10;

const ProgressBar = ({ count }) => {
    const goal = getGoal(count);
    const prevGoal = goal - 10;
    const progress = count - prevGoal;

    const segments = Array.from({ length: 10 }, (_, i) => i < progress);

    return (
        <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 4,
        }}>
            <span style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: 10,
                color: "#2a2d00",
                letterSpacing: 1,
                textShadow: "1px 1px 0 rgba(255,255,255,0.3)",
            }}>
                {count} / {goal} Trees Planted
            </span>

            {/* segmented bar */}
            <div style={{
                display: "flex",
                gap: 0,
                padding: "3px",
                background: "#c9a83a",
                boxShadow: "1px 1px 0 #2a2d00",
            }}>
                {segments.map((filled, i) => (
                    <div
                        key={i}
                        style={{
                            width: 15,
                            height: 10,
                            background: filled ? "#4a7c3f" : "#2a2d00",
                            boxShadow: filled ? "inset 0 1px 0 #6dc940" : "none",
                            imageRendering: "pixelated",
                        }}
                    />
                ))}
            </div>
        </div>
    );
};
export default ProgressBar;