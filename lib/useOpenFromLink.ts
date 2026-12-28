'use client';

import { useEffect } from 'react';

// Opens a card named in the address (/concepts/?open=karma), which is how search leads to it.
export function useOpenFromLink<T extends { id: string }>(list: T[], open: (item: T) => void) {
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('open');
    const item = id && list.find((x) => x.id === id);
    if (!item) return;
    // Dropped from the address so that a refresh, or closing the card, does not bring it back.
    window.history.replaceState(window.history.state, '', window.location.pathname);
    open(item);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
