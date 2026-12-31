import { useEffect } from 'react';

// The intro plays on every visit, but not when moving around the site or changing the language.
let introDue = true;

export const isIntroDue = () => introDue;

/** Called by the root route: once the first page is shown, the visit has started. */
export function useVisitStart() {
  useEffect(() => {
    introDue = false;
  }, []);
}
