import type { CSSProperties, ReactNode } from 'react';
import { useMessages } from '../i18n';
import RiderSide from './RiderSide';
import './Arrival.css';

type Props = {
  /** Drawing of the place, on a 1440 by 810 board. */
  children: ReactNode;
  /** Top left corner of the landed rider, in units of the board. */
  landing: [x: number, y: number];
  /** Point that the camera enters. */
  door: [x: number, y: number];
};

/** First part of a section's entrance: the rider lands and the camera goes in. Large screens only. */
export const Arrival = ({ children, landing, door }: Props) => {
  const style = {
    '--landing-x': landing[0], '--landing-y': landing[1], '--door-x': door[0], '--door-y': door[1],
  } as CSSProperties;
  return (
    <div className="Arrival" style={style} aria-hidden="true">
      {children}
      <div className="Arrival-land"><div className="Arrival-hover"><RiderSide /></div></div>
    </div>
  );
};

export const SkipEntrance = ({ onClick }: { onClick: () => void }) => (
  <button type="button" className="Arrival-skip" onClick={onClick}>{useMessages().skipEntrance}</button>
);
