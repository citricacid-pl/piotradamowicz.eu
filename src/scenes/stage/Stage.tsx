import { useState } from 'react';
import LogoText from '../../components/header/LogoText';
import type { Flight } from './flight';
import Landscape from './Landscape';
import Rider from './Rider';
import './Stage.css';

/** Landscape and rider: the background of the home page and the curtain between pages. */
const Stage = ({ flight }: { flight: Flight }) => {
  const { phase, from, to, side, boost, intro } = flight;
  // Sets the clock of the endless animations, so it must not change while the stage is up.
  const [first] = useState(intro);

  const classes = ['Stage', `Stage_${side}`];
  if (first) classes.push('Stage_first');
  if (intro) classes.push('Stage_intro');
  if (phase !== 'idle') classes.push('Stage_flying', `Stage_${phase}`, `Stage_from-${from}`, `Stage_to-${to}`);
  if (boost) classes.push('Stage_boost');

  return (
    <div className={classes.join(' ')} aria-hidden="true">
      <div className="Stage-camera"><div className="Stage-drift"><Landscape /></div></div>
      <div className="Stage-introLogo"><LogoText /></div>
      <div className="Stage-rider">
        <div className="Stage-riderFly">
          <div className="Stage-riderSway">
            <div className="Stage-flame" />
            <Rider />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stage;
