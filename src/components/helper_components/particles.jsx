import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import { useCallback } from "react";

export default function HomeParticles() {
    const particlesInit = useCallback(async (engine) => {
        await loadSlim(engine);
    }, []);

    return (
        <Particles
            id="heroParticles"
            init={particlesInit}
            options={{
                fullScreen: { enable: false }, // IMPORTANT
                background: { color: "transparent" },

                particles: {
                    number: { value: 25, density: { enable: true, area: 800 } },
                    color: { value: "#ffffff" },
                    links: {
                        enable: true,
                        color: "#ffffff",
                        opacity: 0.2,
                        distance: 140,
                    },
                    move: { enable: true, speed: 1 },
                    opacity: { value: 0.4 },
                    size: { value: { min: 1, max: 4 } },
                },

                interactivity: {
                    events: {
                        onHover: { enable: true, mode: "grab" },
                        onClick: { enable: true, mode: "push" },
                    },
                    modes: {
                        grab: { distance: 160, links: { opacity: 0.3 } },
                        push: { quantity: 4 },
                    },
                },

                detectRetina: true,
            }}
            style={{
                position: "absolute",
                inset: 0,
                zIndex: 1,
            }}
        />
    );
}
