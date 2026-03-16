import { useNavigate } from "react-router-dom";
import { categories } from "../data/questions";
import { T } from "../data/translations";

function Home({ lang, setLang }) {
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
              background: "rgba(123,28,46,0.08)",
              borderRadius: "16px",
              fontSize: "13px",
              color: "#7B1C2E",
              fontWeight: 500,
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
              background: "transparent",
              borderRadius: "16px",
              fontSize: "13px",
              color: "#9A7A6A",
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
        style={{
          maxWidth: "680px",
          margin: "0 auto",
          padding: "60px 24px 40px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: "80px",
            height: "80px",
            margin: "0 auto 24px",
            border: "2px solid #B8922A",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "36px",
            background: "#F5E6C0",
          }}
        >
          🪷
        </div>

        <h1
          style={{
            fontFamily:
              lang === "hi"
                ? "'Noto Sans Devanagari', sans-serif"
                : "'Playfair Display', serif",
            fontSize: "clamp(32px, 6vw, 52px)",
            color: "#7B1C2E",
            lineHeight: 1.15,
            marginBottom: "8px",
          }}
        >
          {t.heroTitle}
        </h1>

        <p
          style={{
            fontSize: "16px",
            color: "#B8922A",
            fontWeight: 500,
            marginBottom: "16px",
          }}
        >
          {t.heroSub}
        </p>

        <div
          style={{
            color: "#B8922A",
            fontSize: "18px",
            letterSpacing: "8px",
            margin: "8px 0 24px",
          }}
        >
          ✦ ✦ ✦
        </div>

        <p
          style={{
            fontSize: "16px",
            color: "#6B4A3A",
            lineHeight: 1.7,
            marginBottom: "32px",
          }}
        >
          {t.heroDesc}
        </p>

        <button
          onClick={() => navigate("/assess")}
          style={{
            background: "#7B1C2E",
            color: "white",
            padding: "16px 40px",
            borderRadius: "50px",
            fontSize: "16px",
            fontWeight: 500,
            border: "none",
            cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
            boxShadow: "0 4px 20px rgba(123,28,46,0.25)",
          }}
        >
          {t.ctaBtn}
        </button>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "12px",
            margin: "28px auto",
          }}
        >
          {[t.trust1, t.trust2, t.trust3, t.trust4].map((item, i) => (
            <div
              key={i}
              style={{
                background: "#F5EFE3",
                border: "1px solid rgba(124,28,46,0.15)",
                borderRadius: "20px",
                padding: "7px 16px",
                fontSize: "13px",
                color: "#6B4A3A",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  background: "#B8922A",
                  borderRadius: "50%",
                  display: "inline-block",
                }}
              ></span>
              {item}
            </div>
          ))}
        </div>
      </div>

      <p
        style={{
          textAlign: "center",
          fontSize: "11px",
          letterSpacing: "2px",
          textTransform: "uppercase",
          color: "#B8922A",
          fontWeight: 500,
          margin: "32px 0 16px",
        }}
      >
        {t.catLabel}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
          gap: "10px",
          padding: "0 24px 60px",
          maxWidth: "800px",
          margin: "0 auto",
        }}
      >
        {categories.map((cat, i) => (
          <div
            key={i}
            style={{
              background: "#F5EFE3",
              border: "1px solid rgba(124,28,46,0.15)",
              borderRadius: "12px",
              padding: "14px 16px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "13px",
              color: "#6B4A3A",
            }}
          >
            <span style={{ fontSize: "18px" }}>{cat.icon}</span>
            <span
              style={{
                fontFamily:
                  lang === "hi"
                    ? "'Noto Sans Devanagari', sans-serif"
                    : "inherit",
              }}
            >
              {lang === "hi" ? cat.hi : cat.en}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
