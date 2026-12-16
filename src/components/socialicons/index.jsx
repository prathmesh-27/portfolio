import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaYoutube,
  FaKaggle,
  FaHackerrank,
  FaCodepen,
  FaFacebookF,
  FaPinterest,
  FaTwitch,
} from "react-icons/fa";
import { socialprofils } from "../../data/info";

const socials = [
  { key: "github", label: "GitHub", icon: FaGithub },
  { key: "linkedin", label: "LinkedIn", icon: FaLinkedin },
  { key: "pinterest", label: "Pinterest Sketches", icon: FaPinterest },
  { key: "kaggle", label: "Kaggle", icon: FaKaggle },
  { key: "twitter", label: "Twitter", icon: FaTwitter },
  { key: "codepen", label: "CodePen", icon: FaCodepen },
  { key: "youtube", label: "YouTube", icon: FaYoutube },
  { key: "hackerrank", label: "HackerRank", icon: FaHackerrank },
  { key: "twitch", label: "Twitch", icon: FaTwitch },
  { key: "facebook", label: "Facebook", icon: FaFacebookF },
];

export const Socialicons = () => {
  const active = socials.filter((s) => socialprofils?.[s.key]);

  if (!active.length) return null;

  return (
    <>
      {/* DESKTOP: Vertical editorial rail */}
      <aside
        aria-label="Social profiles"
        className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 xl:block"
      >
        <div className="border-[2.5px] border-border bg-surface p-1 shadow-editorial-sm">
          <ul className="flex flex-col gap-1">
            {active.map(({ key, label, icon: Icon }) => (
              <li key={key}>
                <a
                  href={socialprofils[key]}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-10 w-10 items-center justify-center text-text transition-colors hover:bg-primary hover:text-white"
                >
                  <Icon size={17} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* MOBILE: Full-bleed bottom bar with 44px touch targets */}
      <nav
        aria-label="Social links"
        className="fixed bottom-0 left-0 z-40 w-full border-t-[2.5px] border-border bg-surface xl:hidden"
      >
        <ul className="mx-auto flex max-w-md items-center justify-around px-2 py-1">
          {active.slice(0, 6).map(({ key, label, icon: Icon }) => (
            <li key={key}>
              <a
                href={socialprofils[key]}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center text-text transition-colors hover:bg-primary hover:text-white"
              >
                <Icon size={18} />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};
