import { useLayoutEffect, useRef, useState } from 'react';
import { useFlight } from './stage/flight';

/**
 * Entrance of a section's scene: a CSS timeline that plays only when the rider flies in, not on a visit
 * straight from a link. It lasts as long as its finite animations; without any (reduced motion) it ends at once.
 */
export function useEntrance<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { phase } = useFlight();
  const [entering, setEntering] = useState(phase !== 'idle');

  const timeline = () => document.getAnimations?.().filter(({ effect }) => (
    effect instanceof KeyframeEffect
    && ref.current?.contains(effect.target)
    && effect.getComputedTiming().iterations !== Infinity
  )) ?? [];

  useLayoutEffect(() => {
    if (!entering) {
      return undefined;
    }
    let current = true;
    Promise.allSettled(timeline().map((animation) => animation.finished)).then(() => {
      if (current) setEntering(false);
    });
    return () => { current = false; };
  }, [entering]);

  return { ref, entering, skip: () => timeline().forEach((animation) => animation.finish()) };
}
