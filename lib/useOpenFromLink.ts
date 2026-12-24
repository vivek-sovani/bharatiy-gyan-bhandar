'use client';

import { useEffect } from 'react';
import { enterLibrary } from './home-mode';

// Opens a card named in the address (/?open=karma#concepts), which is how search leads to it.
export function useOpenFromLink<T extends { id: string }>(sectionId: string, list: T[], open: (item: T) => void) {
  useEffect(() => {
    if (window.location.hash !== `#${sectionId}`) return;
    const id = new URLSearchParams(window.location.search).get('open');
    const item = id && list.find((x) => x.id === id);
    if (!item) return;
    // Dropped from the address so that a refresh, or closing the card, does not bring it back.
    window.history.replaceState(window.history.state, '', `${window.location.pathname}#${sectionId}`);
    enterLibrary();
    document.getElementById(sectionId)?.scrollIntoView();
    open(item);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
