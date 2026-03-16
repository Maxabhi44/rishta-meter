import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Assessment from "./pages/Assessment";
import Results from "./pages/Results";
import About from "./pages/About";

function App() {
  const [lang, setLang] = useState(localStorage.getItem("rm_lang") || "en");

  const handleSetLang = (l) => {
    setLang(l);
    localStorage.setItem("rm_lang", l);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Home lang={lang} setLang={handleSetLang} />}
        />
        <Route
          path="/assess"
          element={<Assessment lang={lang} setLang={handleSetLang} />}
        />
        <Route
          path="/results/:id"
          element={<Results lang={lang} setLang={handleSetLang} />}
        />
        <Route
          path="/about"
          element={<About lang={lang} setLang={handleSetLang} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
