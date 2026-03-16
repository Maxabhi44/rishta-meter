import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { insights, getPersonality } from "../data/scoring";
import { T } from "../data/translations";

function Results({ lang, setLang }) {
  const navigate = useNavigate();
  const t = T[lang];
  const [scores, setScores] = useState(null);
  const [personality, setPersonality] = useState(null);
  const [displayScore, setDisplayScore] = useState(0);
  const [barsVisible, setBarsVisible] = useState(false);

  useEffect(() => {
    const s = localStorage.getItem("rm_scores");
    const p = localStorage.getItem("rm_personality");
    if (s && p) {
      const parsedScores = JSON.parse(s);
      const parsedPersonality = JSON.parse(p);
      setScores(parsedScores);
      setPersonality(parsedPersonality);

      // Animate score count up
      let n = 0;
      const target = parsedScores.overall;
      const interval = setInterval(() => {
        n = Math.min(n + 2, target);
        setDisplayScore(n);
        if (n >= target) clearInterval(interval);
      }, 30);

      // Animate bars after delay
      setTimeout(() => setBarsVisible(true), 400);

      return () => clearInterval(interval);
    }
  }, []);

  if (!scores || !personality) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#FBF7F0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <p style={{ color: "#6B4A3A", marginBottom: "16px" }}>
            Koi result nahi mila.
          </p>
          <button
            onClick={() => navigate("/assess")}
            style={{
              background: "#7B1C2E",
              color: "white",
              padding: "12px 28px",
              borderRadius: "50px",
              border: "none",
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "14px",
            }}
          >
            Assessment Shuru Karo
          </button>
        </div>
      </div>
    );
  }

  const dims = [
    {
      en: "Emotional Stability",
      hi: "भावनात्मक स्थिरता",
      key: "emotionalStable",
      color: "#7B1C2E",
    },
    {
      en: "Supportiveness",
      hi: "सहयोगिता",
      key: "supportive",
      color: "#B8922A",
    },
    {
      en: "Family Compatibility",
      hi: "पारिवारिक अनुकूलता",
      key: "familyOriented",
      color: "#A82840",
    },
    {
      en: "Growth Mindset",
      hi: "विकास मानसिकता",
      key: "growthMinded",
      color: "#6B4A3A",
    },
    {
      en: "Cooperative Spirit",
      hi: "सहकारी भावना",
      key: "cooperative",
      color: "#9A7A6A",
    },
    {
      en: "Stability Potential",
      hi: "स्थिरता क्षमता",
      key: "stability",
      color: "#C4657A",
    },
  ];

  const conflictRisk =
    scores.conflictRisk > 60
      ? t.risk_high
      : scores.conflictRisk > 35
        ? t.risk_medium
        : t.risk_low;

  const maturityLevel =
    scores.emotionalStable > 65
      ? t.maturity_mature
      : scores.emotionalStable > 40
        ? t.maturity_developing
        : t.maturity_early;

  const insightList = insights[personality.key];
  const insightArr = lang === "hi" ? insightList.hi : insightList.en;

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    alert(t.shareCopied);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#FBF7F0",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* HEADER */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "rgba(251,247,240,0.92)",
          borderBottom: "1px solid rgba(124,28,46,0.15)",
          padding: "12px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "22px",
            color: "#7B1C2E",
          }}
        >
          Rishta<span style={{ color: "#B8922A" }}>Meter</span>
        </div>
        <div
          style={{
            display: "flex",
            gap: "2px",
            background: "#F5EFE3",
            border: "1px solid rgba(124,28,46,0.15)",
            borderRadius: "20px",
            padding: "3px",
          }}
        >
          {["en", "hi"].map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              style={{
                padding: "5px 14px",
                border: "none",
                cursor: "pointer",
                borderRadius: "16px",
                fontSize: "13px",
                fontWeight: 500,
                background: lang === l ? "#7B1C2E" : "transparent",
                color: lang === l ? "white" : "#9A7A6A",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {l === "en" ? "EN" : "हि"}
            </button>
          ))}
        </div>
      </header>

      <div
        style={{ maxWidth: "680px", margin: "0 auto", padding: "32px 24px" }}
      >
        {/* SCORE HERO */}
        <div
          style={{
            background: "white",
            border: "1px solid rgba(124,28,46,0.15)",
            borderRadius: "24px",
            padding: "40px 32px",
            textAlign: "center",
            marginBottom: "20px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "4px",
              background: "linear-gradient(90deg, #7B1C2E, #B8922A, #C4657A)",
            }}
          />

          <div
            style={{
              fontFamily:
                lang === "hi"
                  ? "'Noto Sans Devanagari', sans-serif"
                  : "'Playfair Display', serif",
              fontSize: "28px",
              color: "#7B1C2E",
              marginBottom: "6px",
            }}
          >
            {lang === "hi" ? personality.hi : personality.en}
          </div>

          <div
            style={{
              fontFamily:
                lang === "hi"
                  ? "'Playfair Display', serif"
                  : "'Noto Sans Devanagari', sans-serif",
              fontSize: "16px",
              color: "#B8922A",
              marginBottom: "24px",
            }}
          >
            {lang === "hi" ? personality.en : personality.hi}
          </div>

          <div
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "72px",
              color: "#7B1C2E",
              lineHeight: 1,
              marginBottom: "4px",
            }}
          >
            {displayScore}
          </div>
          <div
            style={{ fontSize: "13px", color: "#9A7A6A", letterSpacing: "1px" }}
          >
            {t.scoreLabel}
          </div>
        </div>

        {/* DIMENSION BARS */}
        <div
          style={{
            background: "white",
            border: "1px solid rgba(124,28,46,0.15)",
            borderRadius: "20px",
            padding: "28px",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "18px",
              color: "#2C1810",
              marginBottom: "20px",
            }}
          >
            {t.dimTitle}
          </div>
          {dims.map((d, i) => (
            <div key={i} style={{ marginBottom: "16px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "13px",
                  color: "#6B4A3A",
                  marginBottom: "6px",
                }}
              >
                <span
                  style={{
                    fontFamily:
                      lang === "hi"
                        ? "'Noto Sans Devanagari', sans-serif"
                        : "inherit",
                  }}
                >
                  {lang === "hi" ? d.hi : d.en}
                </span>
                <span style={{ fontWeight: 500, color: "#7B1C2E" }}>
                  {scores[d.key] || 0}
                </span>
              </div>
              <div
                style={{
                  height: "8px",
                  background: "#F5EFE3",
                  borderRadius: "8px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: barsVisible ? `${scores[d.key] || 0}%` : "0%",
                    background: d.color,
                    borderRadius: "8px",
                    transition: `width 1.5s ease ${i * 0.1}s`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* METRIC CARDS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "12px",
            marginBottom: "20px",
          }}
        >
          {[
            { label: t.metric_maturity, val: maturityLevel, sub: "" },
            { label: t.metric_conflict, val: conflictRisk, sub: "" },
            { label: t.metric_stability, val: scores.stability, sub: "/100" },
            { label: t.metric_growth, val: scores.growthMinded, sub: "/100" },
          ].map((m, i) => (
            <div
              key={i}
              style={{
                background: "#F5EFE3",
                border: "1px solid rgba(124,28,46,0.15)",
                borderRadius: "16px",
                padding: "20px",
              }}
            >
              <div
                style={{
                  fontSize: "11px",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  color: "#9A7A6A",
                  marginBottom: "8px",
                  fontFamily:
                    lang === "hi"
                      ? "'Noto Sans Devanagari', sans-serif"
                      : "inherit",
                }}
              >
                {m.label}
              </div>
              <div
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "26px",
                  color: "#7B1C2E",
                }}
              >
                {m.val}
                <span style={{ fontSize: "14px", color: "#9A7A6A" }}>
                  {m.sub}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* INSIGHTS */}
        <div
          style={{
            background: "white",
            border: "1px solid rgba(124,28,46,0.15)",
            borderRadius: "20px",
            padding: "28px",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "18px",
              color: "#2C1810",
              marginBottom: "20px",
            }}
          >
            {t.insightsTitle}
          </div>
          {insightArr.map((para, i) => (
            <p
              key={i}
              style={{
                fontSize: "15px",
                color: "#6B4A3A",
                lineHeight: 1.75,
                marginBottom: "14px",
                paddingLeft: "16px",
                borderLeft: "2px solid #B8922A",
                fontFamily:
                  lang === "hi"
                    ? "'Noto Sans Devanagari', sans-serif"
                    : "inherit",
              }}
            >
              {para}
            </p>
          ))}
        </div>

        {/* ACTION BUTTONS */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <button
            onClick={handleShare}
            style={{
              padding: "13px 28px",
              borderRadius: "50px",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "14px",
              fontWeight: 500,
              cursor: "pointer",
              background: "#7B1C2E",
              color: "white",
              border: "1.5px solid #7B1C2E",
            }}
          >
            {t.shareBtn}
          </button>
          <button
            onClick={() => {
              localStorage.removeItem("rm_answers");
              navigate("/assess");
            }}
            style={{
              padding: "13px 28px",
              borderRadius: "50px",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "14px",
              fontWeight: 500,
              cursor: "pointer",
              background: "white",
              color: "#7B1C2E",
              border: "1.5px solid rgba(124,28,46,0.3)",
            }}
          >
            {t.retakeBtn}
          </button>
          <button
            onClick={() => navigate("/")}
            style={{
              padding: "13px 28px",
              borderRadius: "50px",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "14px",
              fontWeight: 500,
              cursor: "pointer",
              background: "white",
              color: "#6B4A3A",
              border: "1.5px solid rgba(124,28,46,0.15)",
            }}
          >
            {t.homeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Results;
