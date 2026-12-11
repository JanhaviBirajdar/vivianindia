export interface HslColor {
  hue: number;
  saturation: number;
  lightness: number;
  glow?: number;
}

export interface ThemeConfig {
  name: string;
  primary: HslColor;
  secondary: HslColor;
  accent: HslColor;
  bg1: HslColor;
  bg2: HslColor;
  bg3: HslColor;
  background: {
    dark: HslColor;
    medium: HslColor;
    light: HslColor;
  };
  foreground: {
    primary: HslColor;
    secondary: HslColor;
    muted: HslColor;
  };
  border: {
    default: HslColor;
    light: HslColor;
  };
  fonts: {
    primary: string;
    heading: string;
    mono: string;
  };
}

export const colorThemes: Record<string, ThemeConfig> = {
  dark: {
    name: "Dark Theme",
    primary: { hue: 0, saturation: 78, lightness: 56, glow: 70 },
    secondary: { hue: 0, saturation: 0, lightness: 98 },
    accent: { hue: 0, saturation: 0, lightness: 98 },
    bg1: { hue: 0, saturation: 0, lightness: 6 },
    bg2: { hue: 0, saturation: 0, lightness: 16 },
    bg3: { hue: 0, saturation: 0, lightness: 28 },
    background: {
      dark: { hue: 0, saturation: 0, lightness: 6 },
      medium: { hue: 0, saturation: 0, lightness: 16 },
      light: { hue: 0, saturation: 0, lightness: 28 },
    },
    foreground: {
      primary: { hue: 0, saturation: 0, lightness: 98 },
      secondary: { hue: 0, saturation: 0, lightness: 75 },
      muted: { hue: 0, saturation: 0, lightness: 50 },
    },
    border: {
      default: { hue: 0, saturation: 0, lightness: 20 },
      light: { hue: 0, saturation: 0, lightness: 30 },
    },
    fonts: {
      primary: "Inter, system-ui, sans-serif",
      heading: "Inter, system-ui, sans-serif",
      mono: "JetBrains Mono, Consolas, monospace",
    },
  },
  light: {
    name: "Light Theme",
    accent: { hue: 45, saturation: 91, lightness: 58, glow: 65 },
    secondary: { hue: 0, saturation: 0, lightness: 15 },
    primary: { hue: 194.84, saturation: 100, lightness: 35.69, glow: 35.69 },
    bg1: { hue: 0, saturation: 0, lightness: 98 },
    bg2: { hue: 0, saturation: 0, lightness: 95 },
    bg3: { hue: 0, saturation: 0, lightness: 90 },
    background: {
      dark: { hue: 0, saturation: 0, lightness: 98 },
      medium: { hue: 0, saturation: 0, lightness: 95 },
      light: { hue: 0, saturation: 0, lightness: 90 },
    },
    foreground: {
      primary: { hue: 0, saturation: 0, lightness: 5 },
      secondary: { hue: 0, saturation: 0, lightness: 30 },
      muted: { hue: 0, saturation: 0, lightness: 50 },
    },
    border: {
      default: { hue: 0, saturation: 0, lightness: 80 },
      light: { hue: 0, saturation: 0, lightness: 85 },
    },
    fonts: {
      primary: "Inter, system-ui, sans-serif",
      heading: "Inter, system-ui, sans-serif",
      mono: "JetBrains Mono, Consolas, monospace",
    },
  },
};

export const ACTIVE_THEME = "light";

const toHsl = (c: HslColor) => `${c.hue} ${c.saturation}% ${c.lightness}%`;

export const getThemeCssVariables = (themeName: string): Record<string, string> => {
  const theme = colorThemes[themeName];
  if (!theme) {
    console.error(`Theme "${themeName}" not found in colorThemes`);
    return {};
  }

  return {
    "--primary": toHsl(theme.primary),
    "--primary-glow": `${theme.primary.hue} ${theme.primary.saturation}% ${theme.primary.glow ?? theme.primary.lightness}%`,
    "--primary-foreground": "0 0% 100%",
    "--secondary": toHsl(theme.secondary),
    "--secondary-foreground": toHsl(theme.secondary),
    "--bg1": toHsl(theme.bg1),
    "--bg2": toHsl(theme.bg2),
    "--bg3": toHsl(theme.bg3),
    "--background": toHsl(theme.bg1),
    "--card": toHsl(theme.bg2),
    "--muted": toHsl(theme.bg3),
    "--popover": toHsl(theme.bg1),
    "--foreground": toHsl(theme.secondary),
    "--card-foreground": toHsl(theme.secondary),
    "--muted-foreground": toHsl(theme.foreground.muted),
    "--popover-foreground": toHsl(theme.secondary),
    "--border": toHsl(theme.border.default),
    "--input": toHsl(theme.bg3),
    "--ring": toHsl(theme.primary),
    "--accent": toHsl(theme.accent || theme.primary),
    "--accent-foreground": "0 0% 100%",
    "--destructive": "0 84.2% 60.2%",
    "--destructive-foreground": "0 0% 98%",
    "--gradient-primary": `linear-gradient(135deg, hsl(${toHsl(theme.primary)}), hsl(${theme.primary.hue} ${theme.primary.saturation}% ${theme.primary.glow ?? theme.primary.lightness}%))`,
    "--gradient-dark": `linear-gradient(180deg, hsl(${toHsl(theme.bg1)}), hsl(${theme.bg1.hue} ${theme.bg1.saturation}% ${Math.max(theme.bg1.lightness - 2, 0)}%))`,
    "--gradient-accent": `linear-gradient(90deg, hsl(${toHsl(theme.primary)}), hsl(${theme.primary.hue} ${theme.primary.saturation}% ${theme.primary.glow ?? theme.primary.lightness}%))`,
  };
};

class ThemeManager {
  currentTheme: string;

  constructor() {
    this.currentTheme = ACTIVE_THEME;
    this.init();
  }

  init() {
    if (typeof document === "undefined") return;
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => {
        this.applyTheme(this.currentTheme);
      });
    } else {
      this.applyTheme(this.currentTheme);
    }
  }

  applyTheme(themeName: string) {
    if (!colorThemes[themeName]) {
      console.warn(`Theme "${themeName}" not found. Using default theme.`);
      themeName = ACTIVE_THEME;
    }

    const vars = getThemeCssVariables(themeName);
    Object.entries(vars).forEach(([key, value]) => {
      document.documentElement.style.setProperty(key, value);
    });

    const theme = colorThemes[themeName];
    if (theme?.fonts) {
      document.documentElement.style.setProperty("--font-primary", theme.fonts.primary);
      document.documentElement.style.setProperty("--font-heading", theme.fonts.heading);
      document.documentElement.style.setProperty("--font-mono", theme.fonts.mono);
    }

    this.currentTheme = themeName;
    try {
      localStorage.setItem("selectedTheme", themeName);
    } catch {
      // ignore storage restrictions
    }
    window.dispatchEvent(
      new CustomEvent("themeChanged", {
        detail: { theme: themeName, colors: colorThemes[themeName] },
      })
    );
  }

  getCurrentTheme() {
    return this.currentTheme;
  }

  getCurrentColors() {
    return colorThemes[this.currentTheme];
  }

  getAvailableThemes() {
    return Object.keys(colorThemes).map((key) => ({
      key,
      name: colorThemes[key].name,
    }));
  }

  loadSavedTheme() {
    try {
      const saved = localStorage.getItem("selectedTheme");
      if (saved && colorThemes[saved]) {
        this.applyTheme(saved);
      }
    } catch {
      // ignore
    }
  }
}

export const themeManager = new ThemeManager();
