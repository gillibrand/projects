const AllThemes = ["theme-bright", "theme-light", "theme-dark"] as const;
type Theme = (typeof AllThemes)[number];

/** What the user picked. "auto" follows the OS: bright normally, dark in dark mode. */
type ThemeChoice = Theme | "auto";

const StorageKey = "theme";

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");
const themeSelect = document.getElementById("theme-select") as HTMLSelectElement;
const themeName = document.getElementById("theme-name")!;
const themeColorMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

function isTheme(theme: string | null): theme is Theme {
  return AllThemes.includes(theme as Theme);
}

function readChoice(): ThemeChoice {
  try {
    const saved = localStorage.getItem(StorageKey);
    return isTheme(saved) ? saved : "auto";
  } catch {
    // storage can be blocked by browser privacy settings
    return "auto";
  }
}

function writeChoice(choice: ThemeChoice) {
  try {
    localStorage.setItem(StorageKey, choice);
  } catch {
    // still applies to this page, just won't be remembered
  }
}

/**
 * Applies a choice to the page and updates the switcher to match. The initial theme class is set by
 * an inline script in index.html to avoid a flash, so keep that in sync.
 */
function applyChoice(choice: ThemeChoice) {
  const theme = choice === "auto" ? (prefersDark.matches ? "theme-dark" : "theme-bright") : choice;

  const root = document.documentElement;
  root.classList.remove(...AllThemes);
  root.classList.add(theme);

  themeSelect.value = choice;
  themeName.textContent = themeSelect.selectedOptions[0].text;

  // Tints the browser UI on mobile
  themeColorMeta?.setAttribute("content", getComputedStyle(root).getPropertyValue("--bg-color").trim());
}

let choice = readChoice();
applyChoice(choice);

themeSelect.addEventListener("change", () => {
  choice = themeSelect.value as ThemeChoice;
  applyChoice(choice);
  writeChoice(choice);
});

// Follow the OS live, which only matters while on auto
prefersDark.addEventListener("change", () => applyChoice(choice));
