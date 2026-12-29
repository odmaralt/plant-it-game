import React, { useState, useMemo } from "react";

const DIFFICULTY_STYLE = {
  easy: { bg: "#4a9c2a", dark: "#2d6b10", light: "#6dc940", label: "EASY", textColor: "#0f2008" },
  medium: { bg: "#c8820a", dark: "#7a4e00", light: "#f0a830", label: "MEDIUM", textColor: "#1a0e00" },
  hard: { bg: "#b02020", dark: "#6a0808", light: "#e04040", label: "HARD", textColor: "#fff0f0" },
};

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const TriviaModal = ({ question, onClose }) => {
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);

  const shuffledOptions = useMemo(() => shuffle(question.options), [question]);

  const isCorrect = selected === question.answer;
  const diff = DIFFICULTY_STYLE[question.difficulty] || DIFFICULTY_STYLE.easy;

  const handleSelect = (option) => {
    if (answered) return;
    setSelected(option);
    setAnswered(true);
  };

  const handleClose = () => {
    setSelected(null);
    setAnswered(false);
    onClose(isCorrect);
  };

  const letters = ["A", "B", "C", "D"];

  return (
    <div style={s.overlay}>
      <div style={{ ...s.pixelBox, animation: "modalIn 0.2s steps(4) forwards" }}>

        {/* title bar */}
        <div style={{
          background: "#e8cf74",
          borderBottom: "3px solid #b39e4f",
          borderTopLeftRadius: "10px",
          borderTopRightRadius: "10px",
          padding: "10px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          <span style={{ fontSize: 12, color: "#2a2d00", fontFamily: "'Press Start 2P', monospace", letterSpacing: 1 }}>
            QUESTION
          </span>
          <span style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 10,
            color: diff.textColor,
            background: diff.bg,
            padding: "4px 8px",
            boxShadow: `2px 2px 0 ${diff.dark}`,
            letterSpacing: 1,
          }}>
            {diff.label}
          </span>
        </div>

        <div style={{ padding: "18px 20px", display: "flex", flexDirection: "column", gap: 16 }}>

          {/* question text */}
          <div style={{
            background: "#f5e8a0",
            border: "3px solid #b39e4f",
            boxShadow: "3px 3px 0 #111300, inset 0 0 0 2px #e8cf74",
            padding: "14px",
            borderRadius: 4,
          }}>
            <p style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: 12,
              color: "#2a2d00",
              lineHeight: 2.4,
            }}>
              {question.question}
            </p>
          </div>

          {/* options */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {shuffledOptions.map((option, i) => {
              let bg = "#d4b84a";
              let color = "#2a2d00";
              let shadow = "3px 3px 0 #111300";

              if (answered) {
                if (option === question.answer) {
                  bg = "#6b9e57"; color = "#e8f5e2"; shadow = "3px 3px 0 #111300";
                } else if (option === selected) {
                  bg = "#b55757"; color = "#f5e2e2"; shadow = "3px 3px 0 #111300";
                } else {
                  bg = "#c8b870"; color = "#7a6a20"; shadow = "none";
                }
              }

              return (
                <button
                  key={option}
                  onClick={() => handleSelect(option)}
                  disabled={answered}
                  style={{
                    fontFamily: "'Press Start 2P', monospace",
                    fontSize: 10,
                    color,
                    background: answered ? bg : "#ebcb5b",
                    border: `2px solid #b39e4f`,
                    boxShadow: shadow,
                    padding: "10px 12px",
                    textAlign: "left",
                    cursor: answered ? "default" : "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    lineHeight: 1.9,
                    borderRadius: 4,
                    transition: "background 0.08s",
                  }}
                  onMouseEnter={(e) => { if (!answered) e.currentTarget.style.background = "#ffe790"; }}
                  onMouseLeave={(e) => { if (!answered) e.currentTarget.style.background = "#ebcb5b"; }}
                >
                  <span style={{
                    minWidth: 22, height: 22,
                    background: answered
                      ? (option === question.answer ? "#4a8f3f" : option === selected ? "#8f3f3f" : "#b39e4f")
                      : "#b39e4f",
                    color: answered ? color : "#2a2d00",
                    boxShadow: answered ? "none" : "2px 2px 0 #111300",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 10, flexShrink: 0,
                    fontFamily: "'Press Start 2P', monospace",
                    borderRadius: 2,
                  }}>
                    {letters[i]}
                  </span>
                  {option}
                </button>
              );
            })}
          </div>

          {/* feedback */}
          {answered && (
            <div style={{
              background: isCorrect ? "#6b9e57" : "#b55757",
              border: `3px solid ${isCorrect ? "#9fcf70" : "#e88080"}`,
              boxShadow: "3px 3px 0 #111300",
              padding: "12px 14px",
              display: "flex", flexDirection: "column", gap: 10,
              borderRadius: 4,
            }}>
              <p style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 12, color: isCorrect ? "#c8f0b8" : "#f0b8b8", lineHeight: 2 }}>
                {isCorrect ? "CORRECT!" : "WRONG!"}
              </p>
              {!isCorrect && (
                <p style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 10, color: "#e8cf74", lineHeight: 1.8 }}>
                  ANS: {question.answer}
                </p>
              )}
              <p style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 10, color: "#d4c87a", lineHeight: 2.2 }}>
                {question.explanation}
              </p>
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 4 }}>
                <button
                  onClick={handleClose}
                  style={{
                    fontFamily: "'Press Start 2P', monospace",
                    fontSize: 12,
                    color: "#2a2d00",
                    background: "#e8cf74",
                    border: "2px solid #b39e4f",
                    padding: "10px 16px",
                    cursor: "pointer",
                    boxShadow: "0 4px 0 #b39e4f, 4px 0 0 #b39e4f, 4px 4px 0 #b39e4f",
                    letterSpacing: 1,
                    borderRadius: 7,
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#ffe790"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "#e8cf74"; }}
                  onMouseDown={(e) => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translate(4px,4px)"; }}
                  onMouseUp={(e) => { e.currentTarget.style.boxShadow = "0 4px 0 #b39e4f, 4px 0 0 #b39e4f, 4px 4px 0 #b39e4f"; e.currentTarget.style.transform = "none"; }}
                >
                  CONTINUE &gt;
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const s = {
  overlay: {
    position: "fixed", inset: 0,
    background: "rgba(10,12,0,0.78)",
    display: "flex", alignItems: "center", justifyContent: "center",
    zIndex: 200,
  },
  pixelBox: {
    background: "#ebcb5b",
    border: "4px solid #b39e4f",
    borderRadius: "10px",
    boxShadow: "6px 6px 0 #111300, inset 0 1px 0 rgba(220,230,40,0.08)",
    width: "90%",
    maxWidth: 600,
    maxHeight: "94vh",
    overflowY: "auto",
  },
};

export default TriviaModal;