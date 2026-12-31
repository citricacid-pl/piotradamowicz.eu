import { useSyncExternalStore } from 'react';
import type { MiddlewareFunction } from 'react-router';
import { sectionFromPath, type Section } from '../../paths';

/**
 * Flight between two places of the site. The router waits for it: the middleware below holds
 * a navigation until the stage covers the old page, and the page itself loads in the meantime.
 *
 *   cover   the stage takes over the old page
 *   cruise  only when the new page is still loading: the rider flies in a loop
 *   depart  the new page is in place under the stage, which now uncovers it
 */
export type Flight = {
  phase: 'idle' | 'cover' | 'cruise' | 'depart';
  from: 'home' | 'section';
  to: 'home' | 'section';
  /** Side on which the rider leaves for a section, and from which he comes back. */
  side: 'left' | 'right';
  /** The page made the rider wait, so he leaves with the afterburner on. */
  boost: boolean;
  /** The intro plays on every visit, but not when moving around the site. */
  intro: boolean;
};

type Place = 'home' | Section;

const START: Flight = { phase: 'idle', from: 'home', to: 'home', side: 'left', boost: false, intro: true };

/** Animations of a hidden tab stand still; a navigation must not wait for them forever. */
const LONGEST_PHASE = 4000;

const SIDES: Record<Section, Flight['side']> = {
  learning: 'left', music: 'right', projects: 'left', contact: 'right',
};

let flight = START;
let currentPlace: Place | null = null;
let trip = 0;
const listeners = new Set<() => void>();

function update(change: Partial<Flight>) {
  flight = { ...flight, ...change };
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function useFlight() {
  return useSyncExternalStore(subscribe, () => flight, () => START);
}

const placeOf = (pathname: string): Place => sectionFromPath(pathname) ?? 'home';
const kindOf = (place: Place) => (place === 'home' ? 'home' : 'section');

const sleep = (ms: number) => new Promise((resolve) => { setTimeout(resolve, ms); });

/** The entrance of a scene plays on after the flight, so a flight never waits for it. */
const isEntrance = ({ effect }: Animation) => (
  effect instanceof KeyframeEffect && Boolean(effect.target?.closest('[data-entrance]'))
);

/** Resolves when the animations of the current phase end; at once when there are none (reduced motion). */
async function phaseEnd() {
  await sleep(0); // React renders the new phase first.
  const running = (document.getAnimations?.() ?? [])
    .filter((animation) => animation.effect?.getComputedTiming().iterations !== Infinity && !isEntrance(animation))
    .map((animation) => animation.finished);
  await Promise.race([Promise.allSettled(running), sleep(LONGEST_PHASE)]);
}

export const flightMiddleware: MiddlewareFunction = async ({ request }, next) => {
  const target = placeOf(new URL(request.url).pathname);
  trip += 1;
  const thisTrip = trip;

  if (!currentPlace || target === currentPlace) {
    // Same place: another language or an entry of the same section. Also calls off a flight that has just begun.
    if (flight.phase === 'cover' || flight.phase === 'cruise') {
      update({ phase: 'idle' });
    }
    return next();
  }

  const section = target === 'home' ? currentPlace : target;
  const route = { to: kindOf(target), side: SIDES[section as Section] } as const;
  if (flight.phase === 'cover' || flight.phase === 'cruise') {
    update(route); // Already in the air: only the destination changes.
  } else {
    update({ ...route, phase: 'cover', from: kindOf(currentPlace), boost: false, intro: false });
  }

  let loaded = false;
  const page = next().finally(() => { loaded = true; });
  await phaseEnd();
  if (!loaded && thisTrip === trip) {
    update({ phase: 'cruise', boost: true });
  }
  return page;
};

/** Called when a page is in place: at the start of the visit and after each navigation. */
export async function arrive(pathname: string) {
  currentPlace = placeOf(pathname);
  if (flight.intro && currentPlace !== 'home') {
    update({ intro: false });
  }
  if (flight.phase !== 'cover' && flight.phase !== 'cruise') {
    return;
  }
  const thisTrip = trip;
  update({ phase: 'depart' });
  await phaseEnd();
  if (thisTrip === trip) {
    update({ phase: 'idle' });
  }
}

/** For tests: a new visit. */
export function resetFlight() {
  currentPlace = null;
  trip += 1;
  update(START);
}
