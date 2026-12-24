import { flushSync } from 'react-dom';

// Colors for each theme are in index.css. The first one is the default.
export const THEMES = ['Palm', 'Coral', 'Lilac', 'Sky'];
const STORAGE_KEY = 'theme';

export function currentTheme() {
  const saved = document.documentElement.dataset.theme;
  return THEMES.includes(saved) ? saved : THEMES[0];
}

export function nextTheme(theme) {
  return THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
}

// Repaints the page outward from the element that was pressed.
export function repaint(theme, origin, onChange) {
  const root = document.documentElement;
  const apply = () => {
    root.dataset.theme = theme;
    flushSync(() => onChange(theme));
  };
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reducedMotion) {
    apply();
    return;
  }

  const { left, top, width, height } = origin.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const transition = document.startViewTransition(apply);
  transition.ready
    .then(() => root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 650, easing: 'cubic-bezier(.3, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' },
    ))
    .catch(() => {}); // A skipped transition still applies the theme.
}
