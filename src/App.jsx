import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/navbar";
import "./styles/App.css";
import { Socialicons } from "./components/socialicons/index";
import HomePage from "./pages/Homepage";
import Archives from "./pages/Archives";
import Loader from "./components/helper_components/loader";
import PortfolioChatbot from "./components/chatbot/PortfolioChatbot";
import { applyThemeTokens } from "./config/theme.config";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState(() => {
    try {
      return localStorage.getItem("pv-portfolio-mode") || "paper";
    } catch {
      return "paper";
    }
  });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 550);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    applyThemeTokens(mode);
    try {
      localStorage.setItem("pv-portfolio-mode", mode);
    } catch {
      // ignore storage errors
    }
  }, [mode]);

  const toggleMode = () =>
    setMode((prev) => (prev === "paper" ? "ink" : "paper"));

  if (loading) {
    return <Loader size={96} />;
  }

  return (
    <main className="app min-h-screen bg-page text-text pb-20 xl:pb-0">
      <Router>
        <Navbar mode={mode} toggleMode={toggleMode} />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/archives" element={<Archives />} />
        </Routes>

        <Socialicons />
        <PortfolioChatbot />
      </Router>
    </main>
  );
}
