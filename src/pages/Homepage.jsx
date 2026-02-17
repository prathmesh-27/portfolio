// pages/HomePage.jsx
import React from "react";
import Home from "../components/sections/Home";
import About from "../components/sections/About";
import Projects from "../components/sections/Project";
import Skills from "../components/sections/Skills";
import Contact from "../components/sections/Contact";

const HomePage = () => {
    return (
        <>
            <Home />
            <About />
            <Skills />
            <Projects />
            <Contact />
        </>
    )
};

export default HomePage;
