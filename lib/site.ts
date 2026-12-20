// The site is static (GitHub Pages). Set NEXT_PUBLIC_SITE_URL at build time when it moves to its own domain.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://nervedeck.github.io";

// The plugin and theme registries: static files on nervedeck-registry's GitHub Pages.
export const APP_SITE_URL = process.env.NEXT_PUBLIC_APP_SITE_URL || "https://nervedeck.github.io/nervedeck-registry";

export const REPO_URL = "https://github.com/NerveDeck/nervedeck";

/** macOS and Linux install with one command; Windows from the Microsoft Store. */
export const INSTALL_COMMAND = "curl -fsSL https://raw.githubusercontent.com/NerveDeck/nervedeck/master/install.sh | sh";

export type OS = "macos" | "windows" | "linux";

/**
 * Where each OS's download button points. Empty: that OS reads "Coming soon".
 * macOS and Linux: the install section of the app's README (one command). Windows: the Microsoft Store.
 */
export const downloads: Record<OS, string> = {
  macos: `${REPO_URL}#install`,
  windows: "https://apps.microsoft.com/search?query=NerveDeck",
  linux: `${REPO_URL}#install`,
};

export const OS_LABEL: Record<OS, string> = { macos: "macOS", windows: "Windows", linux: "Linux" };

export const links = {
  app: REPO_URL,
  releases: `${REPO_URL}/releases/latest`,
  sdk: "https://github.com/NerveDeck/nervedeck-sdk",
  plugins: "https://github.com/NerveDeck/nervedeck-plugins",
  themes: "https://github.com/NerveDeck/nervedeck-themes",
  kando: "https://github.com/kando-menu/kando",
  registry: `${APP_SITE_URL}/plugins/index.json`,
  lucide: "https://lucide.dev/icons",
  issues: `${REPO_URL}/issues`,
} as const;
