import { isReduceMotion } from "./isReduceMotion";

const hamburger = document.getElementById("hamburger")!;
const sidebar = document.getElementById("sidebar")!;
const navunderlay = document.getElementById("navunderlay")!;

/** Everything outside the menu. Inert while it's open so focus can't move behind it. */
const pageParts = document.querySelectorAll<HTMLElement>(".skip-link, main, footer");

function setPageInert(inert: boolean) {
  pageParts.forEach((el) => (el.inert = inert));
}

/**
 * @returns true if the hamburger menu is open.
 */
function isOpen() {
  return document.body.classList.contains("nav-open");
}

/**
 * Toggles nav menu open or closed.
 */
function toggleMenu() {
  if (isOpen()) {
    closeMenu();
  } else {
    openMenu();
  }
}

const animOptions = {
  easing: "ease",
  duration: 200,
};

/**
 * Opens nav menu if not already open.
 */
function openMenu() {
  if (isOpen()) return;

  document.body.classList.add("nav-open");
  hamburger.setAttribute("aria-expanded", String(true));
  setPageInert(true);

  if (isReduceMotion()) return;

  sidebar.animate(
    {
      transform: ["translateX(-100%)", "translateX(0)"],
    },
    animOptions
  );

  navunderlay.animate(
    {
      opacity: ["0", "1"],
    },
    animOptions
  );
}

/** Immediately puts everything in the closed state. */
function finishClose() {
  document.body.classList.remove("nav-open");
  hamburger.setAttribute("aria-expanded", String(false));
  setPageInert(false);
}

/**
 * Closes nav menu if not already closed.
 *
 * @param options.restoreFocus Move focus back to the hamburger button. Turn off if focus is about to
 * move somewhere else.
 */
async function closeMenu({ restoreFocus = true } = {}) {
  if (!isOpen()) return;

  if (!isReduceMotion()) {
    const anim = sidebar.animate(
      {
        transform: ["translateX(0)", "translateX(-100%)"],
      },
      animOptions
    );

    navunderlay.animate(
      {
        opacity: ["1", "0"],
      },
      animOptions
    );

    await anim.finished;
  }

  finishClose();
  if (restoreFocus) hamburger.focus();
}

// Toggle open and closed
hamburger.addEventListener("click", toggleMenu);

// Esc closes menu no matter what is focused.
document.body.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeMenu();
  }
});

// Click body underlay to close
navunderlay.addEventListener("click", () => closeMenu());

// The sidebar is always visible on wide screens, so don't leave the page inert if resized while open
window.matchMedia("(max-width: 768px)").addEventListener("change", (e) => {
  if (!e.matches) finishClose();
});

export { closeMenu };
