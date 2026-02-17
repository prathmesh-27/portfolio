import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from 'react-scroll';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { theme } from "../../data/theme";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdClose, IoMdArrowRoundBack } from "react-icons/io";
import Mylogo from "../helper_components/myLogo";
import { info } from "../../data/info.js"

export default function Navbar() {
    const location = useLocation();
    const isHomePage = location.pathname === "/";
    const sections = ["Home", "About", "Skills", "Projects", "Contact"];

    const [showNavbar, setShowNavbar] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            // show navbar when scrolling up
            setShowNavbar(currentScrollY < lastScrollY || currentScrollY < 80);
            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    const toggleMenu = () => setIsMenuOpen((prev) => !prev);

    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const titles = {
            home: "Home | Portfolio",
            about: "About | Portfolio",
            skills: "Skills | Portfolio",
            projects: "Projects | Portfolio",
            contact: "Contact | Portfolio",
        };

        document.title = titles[activeSection] || "Portfolio";
    }, [activeSection]);

    return (
        <motion.nav
            initial={{ y: 0 }}
            animate={{ y: showNavbar ? 0 : -120 }}
            transition={{ duration: 0.25 }}
            className="fixed left-0 top-0 z-50 w-full"
        >
            <div className="mx-auto w-full max-w-6xl px-4">
                <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-4 py-3 shadow-lg backdrop-blur-md md:px-6">

                    <RouterLink
                        to="/"
                        className="flex items-center gap-2"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        <div className="w-[35px] h-[35px]">
                            <Mylogo className="text-emerald-300" />
                        </div>
                        <span className="hidden text-sm font-semibold text-white md:block">
                            Prathmesh
                        </span>
                    </RouterLink>

                    <div className="hidden items-center gap-6 md:flex">
                        {isHomePage ? (
                            sections.map((section, index) => (
                                <Link
                                    key={section}
                                    to={section.toLowerCase()}
                                    smooth={true}
                                    spy={true}
                                    duration={250}
                                    offset={-80}
                                    onSetActive={() => setActiveSection(section.toLowerCase())}
                                    className="group cursor-pointer text-sm font-medium text-gray-300 transition hover:text-white"
                                >
                                    <span className="mr-1 font-mono text-xs text-teal-300/80">
                                        0{index + 1}.
                                    </span>
                                    {section}
                                    <span className="mt-1 block h-[2px] w-0 bg-gradient-to-r from-teal-400 to-sky-500 transition-all duration-300 group-hover:w-full" />
                                </Link>
                            ))
                        ) : (
                            <RouterLink
                                to="/"
                                className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white"
                            >
                                <IoMdArrowRoundBack />
                                Back to Home
                            </RouterLink>
                        )}

                        <a
                            href={info.resume}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:opacity-90 active:scale-[0.98]"
                        >
                            Resume
                        </a>
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        onClick={toggleMenu}
                        className="flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2 text-white transition hover:bg-white/10 md:hidden"
                    >
                        {isMenuOpen ? <IoMdClose size={22} /> : <GiHamburgerMenu size={22} />}
                    </button>
                </div>

                {/* Mobile Dropdown Menu */}
                {isMenuOpen && (
                    <div className="mt-3 rounded-2xl border border-white/10 bg-black/40 p-4 shadow-lg backdrop-blur-md md:hidden">
                        <div className="flex flex-col gap-3">
                            {isHomePage ? (
                                sections.map((section, index) => (
                                    <Link
                                        key={section}
                                        to={section.toLowerCase()}
                                        smooth={true}
                                        duration={250}
                                        offset={-90}
                                        className="cursor-pointer rounded-xl px-3 py-2 text-sm font-medium text-gray-200 transition hover:bg-white/5"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        <span className="mr-2 font-mono text-xs text-teal-300/80">
                                            0{index + 1}.
                                        </span>
                                        {section}
                                    </Link>
                                ))
                            ) : (
                                <RouterLink
                                    to="/"
                                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-gray-200 transition hover:bg-white/5"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <IoMdArrowRoundBack />
                                    Back to Home
                                </RouterLink>
                            )}

                            <a
                                href={info.resume}
                                target="_blank"
                                rel="noreferrer"
                                className={theme.buttons.primary + " px-5 py-2.5"}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Resume
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </motion.nav>
    );
}