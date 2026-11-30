import { flushSync } from 'react-dom';
import { useSyncExternalStore } from 'react';
import {
  THEME_CHANGE_EVENT,
  THEME_REVEAL_DURATION_MS,
  THEME_STORAGE_KEY,
} from '@/constants/theme.constants';
import type { Point } from '@/types/editor.types';
import type { Theme } from '@/types/theme.types';

function subscribe(onChange: () => void): () => void {
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  return () => window.removeEventListener(THEME_CHANGE_EVENT, onChange);
}

function currentTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function applyTheme(theme: Theme): void {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  document.documentElement.style.colorScheme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {}
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

let activeTransition: ViewTransition | null = null;

export function toggleTheme(origin?: Point): void {
  setTheme(currentTheme() === 'dark' ? 'light' : 'dark', origin);
}

export function setTheme(theme: Theme, origin?: Point): void {
  activeTransition?.skipTransition();
  activeTransition = null;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!origin || reduceMotion || !document.startViewTransition) {
    applyTheme(theme);
    return;
  }

  const radius = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y),
  );
  const transition = document.startViewTransition(() => {
    flushSync(() => applyTheme(theme));
  });
  activeTransition = transition;
  transition.finished
    .finally(() => {
      if (activeTransition === transition) activeTransition = null;
    })
    .catch(() => {});
  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${origin.x}px ${origin.y}px)`,
            `circle(${radius}px at ${origin.x}px ${origin.y}px)`,
          ],
        },
        {
          duration: THEME_REVEAL_DURATION_MS,
          easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      );
    })
    .catch(() => {});
}

export function useTheme(): Theme | null {
  return useSyncExternalStore(subscribe, currentTheme, () => null);
}
