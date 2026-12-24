'use client';

// The last topic page the reader spent time on, kept on this device only.

const KEY = 'bgb-last';

export type LastRead = { path: string; title: string };

export function saveLastRead(entry: LastRead) {
  try { localStorage.setItem(KEY, JSON.stringify(entry)); } catch { /* ignore */ }
}

export function getLastRead(): LastRead | null {
  try {
    const e = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (e && typeof e.path === 'string' && typeof e.title === 'string') return e;
  } catch { /* ignore */ }
  return null;
}
