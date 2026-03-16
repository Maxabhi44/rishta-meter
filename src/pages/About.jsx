import { useNavigate } from "react-router-dom";
import { T } from "../data/translations";

function About({ lang, setLang }) {
  const navigate = useNavigate();
  const t = T[lang];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#FBF7F0",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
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
        <nav style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={() => navigate("/")}
            style={{
              padding: "6px 14px",
              border: "none",
              background: "transparent",
              borderRadius: "16px",
              fontSize: "13px",
              color: "#9A7A6A",
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            {t.nav_home}
          </button>
          <button
            onClick={() => navigate("/about")}
            style={{
              padding: "6px 14px",
              border: "none",
              background: "rgba(123,28,46,0.08)",
              borderRadius: "16px",
              fontSize: "13px",
              color: "#7B1C2E",
              fontWeight: 500,
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            {t.nav_about}
          </button>
        </nav>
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
        style={{ maxWidth: "640px", margin: "0 auto", padding: "48px 24px" }}
      >
        <h2
          style={{
            fontFamily:
              lang === "hi"
                ? "'Noto Sans Devanagari', sans-serif"
                : "'Playfair Display', serif",
            fontSize: "32px",
            color: "#7B1C2E",
            marginBottom: "16px",
          }}
        >
          {t.aboutTitle}
        </h2>

        <div
          style={{
            color: "#B8922A",
            fontSize: "18px",
            letterSpacing: "8px",
            margin: "0 0 28px",
          }}
        >
          ✦ ✦ ✦
        </div>

        {[t.aboutP1, t.aboutP2, t.aboutP3].map((para, i) => (
          <p
            key={i}
            style={{
              fontSize: "15px",
              color: "#6B4A3A",
              lineHeight: 1.75,
              marginBottom: "20px",
              fontFamily:
                lang === "hi"
                  ? "'Noto Sans Devanagari', sans-serif"
                  : "inherit",
            }}
          >
            {para}
          </p>
        ))}

        <div
          style={{
            background: "#F5E6C0",
            border: "1px solid rgba(184,146,42,0.3)",
            borderRadius: "12px",
            padding: "16px 20px",
            fontSize: "14px",
            color: "#854F0B",
            marginTop: "24px",
            lineHeight: 1.6,
            fontFamily:
              lang === "hi" ? "'Noto Sans Devanagari', sans-serif" : "inherit",
          }}
        >
          {t.aboutDisc}
        </div>

        <button
          onClick={() => navigate("/assess")}
          style={{
            marginTop: "32px",
            background: "#7B1C2E",
            color: "white",
            padding: "14px 36px",
            borderRadius: "50px",
            fontSize: "15px",
            fontWeight: 500,
            border: "none",
            cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
            boxShadow: "0 4px 20px rgba(123,28,46,0.25)",
          }}
        >
          {t.ctaBtn}
        </button>
      </div>
    </div>
  );
}

export default About;
