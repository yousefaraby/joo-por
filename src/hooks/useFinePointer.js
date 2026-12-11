import { useEffect, useState } from 'react';

// True on devices with a precise hovering pointer (mouse/trackpad), false on touch.
export function useFinePointer(query = '(hover: hover) and (pointer: fine)') {
  const [fine, setFine] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setFine(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);

  return fine;
}
