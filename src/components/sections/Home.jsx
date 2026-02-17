import { Element, Link } from "react-scroll";
import { heroInfo, info } from "../../data/info";
import { theme } from "../../data/theme";
import HomeParticles from "../helper_components/particles";

const Home = () => {

  const sectionWrap =
    "relative min-h-screen scroll-mt-24 pt-24 mb-24 flex items-center mx-2 sm:mx-6 md:mx-10";

  const container = "mx-auto w-full max-w-6xl px-4";

  const leftCol = "w-full md:w-2/3 px-4 py-3 md:px-10 md:py-20 flex flex-col justify-center text-left space-y-4";

  const ctaBase = "px-6 py-3 inline-flex items-center justify-center";

  return (
    <Element name="home" id="home" className={`${sectionWrap}`}>
      <HomeParticles />
      <div className={container}>
        <div className="flex flex-col md:flex-row items-stretch">
          {/* LEFT: Content */}
          <header className={leftCol}>
            {/* Greeting */}
            <p className={`text-sm font-semibold md:text-base ${theme.text.primary}`}>
              {heroInfo.greeting}
            </p>

            {/* Name */}

            <h1 className="text-3xl font-bold text-white md:text-5xl tracking-tight">
              {info.name}
            </h1>

            {/* Tagline */}
            <h2 className="text-md font-semibold text-gray-300 md:text-xl">
              {heroInfo.title}
            </h2>

            {/* One-line bio */}
            <p className="text-sm text-gray-300 md:text-base">
              {heroInfo.bio?.[0] || "Building cool projects and learning every day."}
            </p>

            {/* CTAs */}
            <nav className="mt-8 flex flex-wrap gap-4" aria-label="Primary actions">
              <Link
                to="contact"
                smooth={true}
                duration={500}
                offset={-80}
                className={`${theme.buttons.primary} ${ctaBase}`}
                role="button"
                tabIndex={0}
                aria-label="Scroll to contact section"
              >
                {heroInfo.contactText}
              </Link>

              <Link
                to="projects"
                smooth={true}
                duration={600}
                offset={-80}
                className={`${theme.buttons.outline} ${ctaBase}`}
                role="button"
                tabIndex={0}
                aria-label="Scroll to projects section"
              >
                View Projects
              </Link>
            </nav>
          </header>

          {/* RIGHT: Status Card */}
          <aside className="hidden md:flex md:w-1/3 justify-center items-center">
            <div className="relative mx-auto w-full max-w-sm">
              {/* glow behind */}
              <div className={`absolute -inset-6 rounded-full ${theme.glow.radial}`} />

              {/* card */}
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/20 shadow-2xl flex flex-col items-center justify-center min-h-[300px] md:min-h-[350px] p-6 text-center">
                <h3 className="text-white text-lg md:text-xl font-semibold mb-2">
                  Currently Working On
                </h3>

                <p className="text-gray-200 text-sm md:text-base mb-4">
                  {heroInfo.currentWork || "Building something awesome..."}
                </p>

                <div className="w-full rounded-xl border border-white/20 bg-black/30 p-4 backdrop-blur-md">
                  <span className="text-emerald-400 text-sm font-medium">
                    Live Status
                  </span>
                  <p className="text-gray-100 mt-1 text-xs md:text-sm">
                    {heroInfo.currentStatus || "Exploring new ideas..."}
                  </p>
                </div>
              </div>

              {/* availability */}
              <div className="absolute -bottom-5 left-1/2 w-[90%] -translate-x-1/2 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-center text-sm text-gray-200 backdrop-blur-md">
                {heroInfo.availability ||
                  "Available for internships, full time role & freelance"}
              </div>
            </div>
          </aside>
        </div>

        {/* Scroll Hint */}
        <div className="flex flex-col items-center space-y-2 my-16 md:my-20">
          <div className="w-7 h-12 border-2 border-gray-400 rounded-full flex justify-center items-start p-1">
            <div className="w-1 h-1 bg-emerald-500 rounded-full animate-bounce-down" />
          </div>

          <span className="text-gray-400 text-xs uppercase tracking-widest mt-4">
            Scroll Down
          </span>
        </div>
      </div>
    </Element>
  );
};

export default Home;

