import { useEffect, useRef, useState } from 'react';

export function useTypingEffect(text: string | null, cps = 60) {
  // cps: characters per second
  const [displayed, setDisplayed] = useState('');
  const indexRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const cancelledRef = useRef(false);

  useEffect(() => {
    setDisplayed('');
    indexRef.current = 0;
    cancelledRef.current = false;
    startTimeRef.current = null;
    if (!text) return;

    const total = text.length;
    const interval = 1000 / cps;

    function tick() {
      if (cancelledRef.current) return;
      indexRef.current += 1;
      const next = text?.slice(0, indexRef.current) ?? '';
      setDisplayed(next);
      if (indexRef.current < total) {
        rafRef.current = window.setTimeout(tick, interval);
      }
    }

    rafRef.current = window.setTimeout(tick, interval);

    return () => {
      cancelledRef.current = true;
      if (rafRef.current) {
        clearTimeout(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [text, cps]);

  return { displayed };
}
