/**
 * Centralized Theme Configuration (Single Source of Truth)
 * --------------------------------------------------------
 * Edit `palette.primary` (0–900) or `themes.paper` / `themes.ink` here
 * to re-theme the entire portfolio — including buttons, borders, focus rings,
 * status alerts, and the interactive ProjectWatch dial.
 */

export const themeConfig = {
  primaryHueName: "vermilion",

  palette: {
    // Configurable primary brand hue scale (0 = lightest tint, 900 = darkest shade)
    vermilion: {
      0: "#FDF3F2",
      100: "#FAE0DD",
      200: "#F4BDB7",
      300: "#EB9288",
      400: "#DB6558",
      500: "#BE4032",
      600: "#A63528",
      700: "#922F2A",
      800: "#722420",
      900: "#4D1714",
    },

    // Neutral gray scale (0 = lightest paper, 900 = deepest ink)
    gray: {
      0: "#F3F2EE",
      100: "#E8E6E0",
      200: "#D6D3CB",
      300: "#BDBAB0",
      400: "#99968E",
      500: "#73716B",
      600: "#54534F",
      700: "#3C3C3D",
      800: "#1D1D1F",
      900: "#0A0A0A",
    },

    white: "#FFFFFF",
    black: "#000000",

    // Semantic response colors: strictly 3 shades each (300 soft, 500 standard, 700 strong)
    red: {
      300: "#FDE2E1",
      500: "#C9362C",
      700: "#8C1D18",
    },
    yellow: {
      300: "#FEF3C7",
      500: "#D99116",
      700: "#8A5404",
    },
    green: {
      300: "#DCFCE7",
      500: "#1E874B",
      700: "#14532D",
    },
  },

  motion: {
    instant: "80ms",
    fast: "150ms",
    standard: "220ms",
    emphasized: "300ms",
    easeStandard: "cubic-bezier(0.2, 0, 0, 1)",
    easeEnter: "cubic-bezier(0, 0, 0.2, 1)",
    easeExit: "cubic-bezier(0.4, 0, 1, 1)",
  },

  // Semantic theme aliases mapped exclusively to palette tokens
  themes: {
    paper: {
      primary: "vermilion.500",
      primaryHover: "vermilion.700",
      primaryActive: "vermilion.800",
      primarySoft: "vermilion.100",
      page: "gray.0",
      surface: "white",
      surfaceMuted: "gray.100",
      text: "gray.900",
      textMuted: "gray.700",
      border: "gray.900",
      borderSubtle: "gray.300",
      focus: "vermilion.600",
      successSoft: "green.300",
      success: "green.500",
      successStrong: "green.700",
      warningSoft: "yellow.300",
      warning: "yellow.500",
      warningStrong: "yellow.700",
      errorSoft: "red.300",
      error: "red.500",
      errorStrong: "red.700",
      grainOpacity: "0.05",
    },
    ink: {
      primary: "vermilion.400",
      primaryHover: "vermilion.500",
      primaryActive: "vermilion.600",
      primarySoft: "vermilion.900",
      page: "gray.900",
      surface: "gray.800",
      surfaceMuted: "gray.700",
      text: "gray.0",
      textMuted: "gray.300",
      border: "gray.0",
      borderSubtle: "gray.600",
      focus: "vermilion.300",
      successSoft: "green.700",
      success: "green.500",
      successStrong: "green.300",
      warningSoft: "yellow.700",
      warning: "yellow.500",
      warningStrong: "yellow.300",
      errorSoft: "red.700",
      error: "red.500",
      errorStrong: "red.300",
      grainOpacity: "0.07",
    },
  },
};

function resolveToken(path) {
  if (!path || typeof path !== "string") return "";
  if (path.startsWith("#") || path.startsWith("0.")) return path;
  const parts = path.split(".");
  let current = themeConfig.palette;
  for (const part of parts) {
    current = current?.[part];
  }
  return typeof current === "string" ? current : "";
}

/**
 * Applies all palette, semantic, and motion CSS variables to :root.
 * Call once on boot and whenever switching between "paper" and "ink".
 */
export function applyThemeTokens(mode = "paper") {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const activeMode = themeConfig.themes[mode] ? mode : "paper";
  const semantic = themeConfig.themes[activeMode];
  const { palette, motion, primaryHueName } = themeConfig;

  root.setAttribute("data-theme", activeMode);

  // 1. Base primary hue scale (--vermilion-0 .. --vermilion-900)
  const primaryScale = palette[primaryHueName] || {};
  Object.entries(primaryScale).forEach(([step, hex]) => {
    root.style.setProperty(`--${primaryHueName}-${step}`, hex);
  });

  // 2. Neutral gray scale (--gray-0 .. --gray-900) + white/black
  Object.entries(palette.gray).forEach(([step, hex]) => {
    root.style.setProperty(`--gray-${step}`, hex);
  });
  root.style.setProperty("--white", palette.white);
  root.style.setProperty("--black", palette.black);

  // 3. Semantic response scales (red, yellow, green: 300/500/700)
  ["red", "yellow", "green"].forEach((family) => {
    Object.entries(palette[family]).forEach(([step, hex]) => {
      root.style.setProperty(`--${family}-${step}`, hex);
    });
  });

  // 4. Semantic aliases
  const vars = {
    "--color-primary": resolveToken(semantic.primary),
    "--color-primary-hover": resolveToken(semantic.primaryHover),
    "--color-primary-active": resolveToken(semantic.primaryActive),
    "--color-primary-soft": resolveToken(semantic.primarySoft),
    "--color-page": resolveToken(semantic.page),
    "--color-surface": resolveToken(semantic.surface),
    "--color-surface-muted": resolveToken(semantic.surfaceMuted),
    "--color-text": resolveToken(semantic.text),
    "--color-text-muted": resolveToken(semantic.textMuted),
    "--color-border": resolveToken(semantic.border),
    "--color-border-subtle": resolveToken(semantic.borderSubtle),
    "--color-focus": resolveToken(semantic.focus),
    "--color-success-soft": resolveToken(semantic.successSoft),
    "--color-success": resolveToken(semantic.success),
    "--color-success-strong": resolveToken(semantic.successStrong),
    "--color-warning-soft": resolveToken(semantic.warningSoft),
    "--color-warning": resolveToken(semantic.warning),
    "--color-warning-strong": resolveToken(semantic.warningStrong),
    "--color-error-soft": resolveToken(semantic.errorSoft),
    "--color-error": resolveToken(semantic.error),
    "--color-error-strong": resolveToken(semantic.errorStrong),
    "--grain-opacity": semantic.grainOpacity,

    // Legacy compatibility aliases so existing components seamlessly stay synced
    "--bg-paper": resolveToken(semantic.page),
    "--bg-surface": resolveToken(semantic.surface),
    "--ink-primary": resolveToken(semantic.text),
    "--ink-secondary": resolveToken(semantic.textMuted),
    "--border-ink": resolveToken(semantic.border),
    "--vermilion": resolveToken(semantic.primary),
    "--crimson": resolveToken(semantic.primaryHover),

    // Motion tokens
    "--motion-instant": motion.instant,
    "--motion-fast": motion.fast,
    "--motion-standard": motion.standard,
    "--motion-emphasized": motion.emphasized,
    "--ease-standard": motion.easeStandard,
    "--ease-enter": motion.easeEnter,
    "--ease-exit": motion.easeExit,
  };

  Object.entries(vars).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
}
