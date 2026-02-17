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
import { theme } from "../../data/theme";

const socials = [
  { key: "github", label: "GitHub", icon: FaGithub },
  { key: "linkedin", label: "LinkedIn", icon: FaLinkedin },
  { key: "twitter", label: "Twitter", icon: FaTwitter },
  { key: "youtube", label: "YouTube", icon: FaYoutube },
  { key: "kaggle", label: "Kaggle", icon: FaKaggle },
  { key: "hackerrank", label: "HackerRank", icon: FaHackerrank },
  { key: "codepen", label: "CodePen", icon: FaCodepen },
  { key: "twitch", label: "Twitch", icon: FaTwitch },
  { key: "facebook", label: "Facebook", icon: FaFacebookF },
  { key: "pinterest", label: "Pinterest", icon: FaPinterest },
];

export const Socialicons = () => {
  const active = socials.filter((s) => socialprofils?.[s.key]);

  if (!active.length) return null;

  return (
    <>
      {/* DESKTOP: Left side vertical */}
      <div className="hidden lg:block fixed left-6 top-1/2 -translate-y-1/2 z-50">
        <div className="relative rounded-2xl border border-white/10 bg-black/30 shadow-xl backdrop-blur-md p-3">
          {/* glow */}
          <div className={theme.glow.primary} />

          <ul className="relative flex flex-col gap-3">
            {active.map(({ key, label, icon: Icon }) => (
              <li key={key}>
                <a
                  href={socialprofils[key]}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className={"flex items-center justify-center rounded-xl p-2 text-gray-200 transition hover:bg-white/10 " + theme.glow.hover}
                >
                  <Icon size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* MOBILE: Bottom floating */}
      <div className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/40 shadow-xl backdrop-blur-md px-4 py-3">
          {/* glow */}
          <div className="pointer-events-none absolute -inset-10 bg-gradient-to-r from-teal-500/20 to-emerald-500/20 blur-3xl opacity-70" />

          <ul className="relative flex items-center justify-between gap-2">
            {active.slice(0, 5).map(({ key, label, icon: Icon }) => (
              <li key={key} className="flex-1">
                <a
                  href={socialprofils[key]}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex items-center justify-center rounded-xl py-2 text-gray-200 transition hover:bg-white/10 hover:text-teal-300"
                >
                  <Icon size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};
