import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdClose, IoMdArrowRoundBack } from "react-icons/io";
import Mylogo from "../helper_components/myLogo";
import { Button } from "../ui/Primitives";
import { info } from "../../data/info";

export default function Navbar({ mode, toggleMode }) {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const sections = [
    { id: "about", label: "About", num: "01" },
    { id: "skills", label: "What I Do", num: "02" },
    { id: "projects", label: "My Work", num: "03" },
    { id: "contact", label: "Contact", num: "04" },
  ];

  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setShowNavbar(currentScrollY < lastScrollY || currentScrollY < 80);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const titles = {
      home: `${info.name} — Portfolio`,
      about: `01 About | ${info.name}`,
      skills: `02 What I Do | ${info.name}`,
      projects: `03 My Work | ${info.name}`,
      contact: `04 Contact | ${info.name}`,
    };
    document.title = titles[activeSection] || `${info.name} — Portfolio`;
  }, [activeSection]);

  return (
    <motion.nav
      initial={{ y: 0 }}
      animate={{ y: showNavbar ? 0 : -110 }}
      transition={{ duration: 0.2 }}
      aria-label="Primary navigation"
      className="fixed left-0 top-0 z-50 w-full border-b-[2.5px] border-border bg-page"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-10">
        {/* Brand Stamp */}
        <RouterLink
          to="/"
          className="group flex min-h-[44px] items-center gap-3"
          onClick={() => setIsMenuOpen(false)}
        >
          <div className="flex h-10 w-10 items-center justify-center border-[2.5px] border-border bg-surface p-1 transition-colors group-hover:bg-primary group-hover:text-white">
            <Mylogo className="h-full w-full text-text transition-colors group-hover:text-white" />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-sm uppercase tracking-wide text-text">
              {info.shortName}
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-widest text-text-muted sm:block">
              {info.issueTag}
            </span>
          </div>
        </RouterLink>

        {/* Desktop Links */}
        <div className="hidden items-center gap-5 md:flex">
          {isHomePage ? (
            sections.map((sec) => (
              <Link
                key={sec.id}
                to={sec.id}
                smooth={true}
                spy={true}
                duration={300}
                offset={-80}
                onSetActive={() => setActiveSection(sec.id)}
                className={`group cursor-pointer py-2 font-mono text-xs font-bold uppercase tracking-wider transition hover:text-primary ${
                  activeSection === sec.id ? "text-primary" : "text-text"
                }`}
              >
                <span className="mr-1 text-primary">{sec.num}.</span>
                {sec.label}
                <span
                  className={`mt-0.5 block h-[2px] bg-primary transition-all duration-150 ${
                    activeSection === sec.id ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))
          ) : (
            <RouterLink
              to="/"
              className="flex min-h-[44px] items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-text transition hover:text-primary"
            >
              <IoMdArrowRoundBack size={16} />
              Back to Home
            </RouterLink>
          )}

          {isHomePage && (
            <RouterLink
              to="/archives"
              className="py-2 font-mono text-xs font-bold uppercase tracking-wider text-text-muted transition hover:text-primary"
            >
              Archive
            </RouterLink>
          )}

          {/* Theme Switch (Paper / Ink) */}
          <button
            type="button"
            onClick={toggleMode}
            aria-label={`Switch to ${mode === "ink" ? "Paper" : "Ink"} theme`}
            className="flex min-h-[44px] items-center gap-2 border-[2px] border-border bg-surface px-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-text transition hover:border-primary hover:text-primary"
          >
            <span
              aria-hidden="true"
              className={`h-2.5 w-2.5 rounded-full border border-border ${
                mode === "ink" ? "bg-primary" : "bg-text"
              }`}
            />
            {mode === "ink" ? "Paper" : "Ink"}
          </button>

          <Button
            variant="accent"
            href={info.resume}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2"
          >
            Resume ↗
          </Button>
        </div>

        {/* Mobile Controls (>=44px touch targets) */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleMode}
            aria-label={`Switch to ${mode === "ink" ? "Paper" : "Ink"} theme`}
            className="min-h-[44px] border-[2px] border-border bg-surface px-3 font-mono text-[11px] font-bold uppercase text-text"
          >
            {mode === "ink" ? "Paper" : "Ink"}
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center border-[2.5px] border-border bg-surface text-text"
          >
            {isMenuOpen ? <IoMdClose size={22} /> : <GiHamburgerMenu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="border-t-[2.5px] border-border bg-surface px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {isHomePage ? (
              sections.map((sec) => (
                <Link
                  key={sec.id}
                  to={sec.id}
                  smooth={true}
                  duration={250}
                  offset={-80}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex min-h-[44px] cursor-pointer items-center border-b border-border-subtle font-mono text-sm font-bold uppercase tracking-wider text-text"
                >
                  <span className="mr-2 text-primary">{sec.num}.</span>
                  {sec.label}
                </Link>
              ))
            ) : (
              <RouterLink
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className="flex min-h-[44px] items-center gap-2 border-b border-border-subtle font-mono text-sm font-bold uppercase text-text"
              >
                <IoMdArrowRoundBack /> Back to Home
              </RouterLink>
            )}

            {isHomePage && (
              <RouterLink
                to="/archives"
                onClick={() => setIsMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-border-subtle font-mono text-sm font-bold uppercase tracking-wider text-text"
              >
                05. Full Archive
              </RouterLink>
            )}

            <Button
              variant="accent"
              href={info.resume}
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="mt-3 w-full"
            >
              View Resume ↗
            </Button>
          </div>
        </div>
      )}
    </motion.nav>
  );
}
