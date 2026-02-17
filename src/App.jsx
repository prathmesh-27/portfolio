import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/navbar";
import "./styles/App.css";
import { Socialicons } from "./components/socialicons/index"
import HomePage from "./pages/Homepage";
import Archives from "./pages/Archives";
import Loader from "./components/helper_components/loader";


export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      // <div className={`loader`}>Loading...</div>
      <div className="[--loader-1:theme(colors.teal.400)] [--loader-2:theme(colors.emerald.500)]">
        <Loader size={150} color1="var(--loader-1)" color2="var(--loader-2)" />
      </div>
    );
  }

  return (
    <main>
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/archives" element={<Archives />} />
        </Routes>

        <Socialicons />
      </Router>
    </main>
  );
}
