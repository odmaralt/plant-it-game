import React, { useState, useEffect, useCallback } from "react";
import TriviaModal from "../TriviaModal/TriviaModal";
import WelcomeModal from "../WelcomeModal/WelcomeModal";
import questions from "../../data.json";
import "./HomePage.css";
import MilestonePopup from "../MilestonePopup/MilestonePopup";
import PixelTree from "./PixelTree";
import easyTreeImg from "../../assets/easyTree.png";
import mediumTreeImg from "../../assets/mediumTree.png";
import hardTreeImg from "../../assets/hardTree.png";
import ProgressBar from "./ProgressBar";
import PlantingOverlay from "./PlantingOverlay";
import GrassBackground from "./GrassBackground";
import StreakPopup from "./StreakPopup";
import StatsModal from "../StatsModal/StatsModal";
import fireImg from "../../assets/fire.webp";
import { getHealth, HEALTH, pruneDead } from "./TreeHealth";

const STORAGE_KEY = "trees_progress";

const STREAK_MILESTONES = new Set([3, 5, 10, 15, 20, 25, 30]);
const isStreakMilestone = (n) =>
  STREAK_MILESTONES.has(n) || (n >= 20 && n % 5 === 0);

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const saveProgress = (data) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      ...data,
      savedAt: Date.now(),
    })
  );
};

const loadProgress = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

// Adds newly dead trees, skipping any already recorded
const addDeadTrees = (existing, newlyDead) => {
  const byId = new Map(existing.map((t) => [t.id, t]));
  newlyDead.forEach((t) => byId.set(t.id, t));
  return [...byId.values()];
};

const HomePage = () => {
  // LOAD ONLY ONCE
  const [saved] = useState(() => loadProgress());

  const [showWelcome, setShowWelcome] = useState(true);
  const [showTrivia, setShowTrivia] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [pendingTree, setPendingTree] = useState(null);
  const [milestone, setMilestone] = useState(null);
  const [streakPopup, setStreakPopup] = useState(null);

  const [correctAnswers, setCorrectAnswers] = useState(
    saved?.correctAnswers ?? []
  );

  const [streak, setStreak] = useState(saved?.streak ?? 0);

  const [bestStreak, setBestStreak] = useState(
    saved?.bestStreak ?? 0
  );

  // PRUNE DEAD TREES ON LOAD
  const [trees, setTrees] = useState(() =>
    pruneDead(saved?.trees ?? [])
  );

  const [deadTrees, setDeadTrees] = useState(() => {
    const all = saved?.trees ?? [];
    const diedWhileAway = all.filter(
      (t) => getHealth(t.wateredAt) === HEALTH.DEAD
    );
    return addDeadTrees(saved?.deadTrees ?? [], diedWhileAway);
  });

  const [deck, setDeck] = useState(() => shuffle(questions));
  const [currentIndex, setCurrentIndex] = useState(0);

  // CENTRALIZED SAVE
  useEffect(() => {
    saveProgress({
      correctAnswers,
      trees,
      streak,
      bestStreak,
      deadTrees,
    });
  }, [correctAnswers, trees, streak, bestStreak, deadTrees]);

  // PRUNE DEAD TREES
  useEffect(() => {
    const interval = setInterval(() => {
      setTrees((prev) => {
        const pruned = pruneDead(prev);

        // newly dead
        const newlyDead = prev.filter(
          (t) =>
            getHealth(t.wateredAt) === HEALTH.DEAD &&
            !deadTrees.some((d) => d.id === t.id)
        );

        if (newlyDead.length > 0) {
          setDeadTrees((d) => addDeadTrees(d, newlyDead));
        }

        return pruned;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [deadTrees]);

  const advanceQuestion = () => {
    const next = currentIndex + 1;

    if (next >= deck.length) {
      setDeck(shuffle(questions));
      setCurrentIndex(0);
    } else {
      setCurrentIndex(next);
    }
  };

  const handleTriviaClose = (wasCorrect) => {
    setShowTrivia(false);

    if (wasCorrect) {
      const newStreak = streak + 1;
      const newBest = Math.max(bestStreak, newStreak);

      setStreak(newStreak);
      setBestStreak(newBest);

      if (isStreakMilestone(newStreak)) {
        setStreakPopup(newStreak);
      }

      const q = deck[currentIndex];

      setPendingTree({
        difficulty: q.difficulty,
        answer: q.answer,
      });
    } else {
      setStreak(0);
      advanceQuestion();
    }
  };

  const handlePlant = (top, left) => {
    const newAnswers = [...correctAnswers, pendingTree.answer];

    const newTrees = [
      ...trees,
      {
        id: Date.now(),
        difficulty: pendingTree.difficulty,
        top,
        left,
        wateredAt: Date.now(),
      },
    ];

    setCorrectAnswers(newAnswers);
    setTrees(newTrees);

    setPendingTree(null);

    advanceQuestion();

    if (newTrees.length % 10 === 0) {
      setMilestone(newTrees.length);
    }
  };

  const handleWater = useCallback((treeId) => {
    setTrees((prev) =>
      prev.map((t) =>
        t.id === treeId
          ? { ...t, wateredAt: Date.now() }
          : t
      )
    );
  }, []);

  const HUD_BG = "#ebcb5b";
  const HUD_BORDER = "#dbbe56";
  const HUD_TEXT = "#2a2d00";

  return (
    <>
      <GrassBackground />

      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 999,
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.04) 3px, rgba(0,0,0,0.04) 4px)",
        }}
      />

      <div
        style={{
          width: "100vw",
          height: "100vh",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* TOP HUD */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 10,
            background: HUD_BG,
            borderBottom: `5px solid ${HUD_BORDER}`,
            padding: "10px 20px",
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: 12,
              color: HUD_TEXT,
              letterSpacing: 2,
              fontFamily: "'Press Start 2P', monospace",
              textShadow: "1px 1px 0 rgba(255,255,255,0.3)",
            }}
          >
            PLANT IT
          </span>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            {streak > 2 && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: 10,
                  color: streak >= 5 ? "#ff5500" : HUD_TEXT,
                  textShadow:
                    streak >= 10
                      ? "0 0 8px #ff6600"
                      : "none",
                }}
              >
                <img
                  id="fireImg"
                  height={25}
                  alt="fire"
                  src={fireImg}
                />
                {streak}x Streak!
              </div>
            )}
          </div>

          <ProgressBar count={trees.length} />
        </div>

        {trees.map((t) => (
          <PixelTree
            key={t.id}
            {...t}
            onWater={handleWater}
          />
        ))}

        {streakPopup !== null && (
          <StreakPopup
            streak={streakPopup}
            onDone={() => setStreakPopup(null)}
          />
        )}

        {/* BOTTOM HUD */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 10,
            background: HUD_BG,
            borderTop: `5px solid ${HUD_BORDER}`,
            padding: "10px 20px",
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 28,
              alignItems: "center",
            }}
          >
            {[
              { label: "EASY", img: easyTreeImg },
              { label: "MEDIUM", img: mediumTreeImg },
              { label: "HARD", img: hardTreeImg },
            ].map(({ label, img }) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 2,
                }}
              >
                <img
                  src={img}
                  alt={`${label} tree`}
                  style={{
                    width: 18,
                    height: 24,
                    objectFit: "contain",
                    imageRendering: "pixelated",
                  }}
                />

                <span
                  style={{
                    fontSize: 10,
                    color: HUD_TEXT,
                    fontFamily:
                      "'Press Start 2P', monospace",
                    letterSpacing: 1,
                  }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
            }}
          >
            <button
              id="pixel-btn"
              onClick={() => setShowStats(true)}
              style={{
                fontSize: 12,
                padding: "10px 24px",
              }}
            >
              STATS
            </button>

            <button
              id="pixel-btn"
              onClick={() => setShowTrivia(true)}
              disabled={!!pendingTree}
              style={{
                fontSize: 12,
                padding: "10px 24px",
                opacity: pendingTree ? 0.4 : 1,
                cursor: pendingTree
                  ? "not-allowed"
                  : "pointer",
              }}
            >
              PLANT
            </button>
          </div>
        </div>

        {showWelcome && (
          <WelcomeModal
            onClose={() => setShowWelcome(false)}
          />
        )}

        {showTrivia && (
          <TriviaModal
            question={deck[currentIndex]}
            onClose={handleTriviaClose}
          />
        )}

        {showStats && (
          <StatsModal
            trees={trees}
            deadTrees={deadTrees}
            correctAnswers={correctAnswers}
            streak={streak}
            bestStreak={bestStreak}
            onClose={() => setShowStats(false)}
          />
        )}

        {pendingTree && !milestone && (
          <PlantingOverlay
            difficulty={pendingTree.difficulty}
            onPlant={handlePlant}
          />
        )}

        {milestone && (
          <MilestonePopup
            count={milestone}
            onClose={() => setMilestone(null)}
          />
        )}
      </div>
    </>
  );
};

export default HomePage;