// Generated from the "Krajobraz" board in Claude Design; the ground is drawn in code.
import './Landscape.css';

// x, y, radius, opacity
const STARS = [
  [926, 238, 2, 0.6], [1040, 233, 1, 0.4], [1048, 91, 1, 0.4], [914, 44, 1, 0.9], [1420, 144, 2, 0.6], [1339, 184, 1, 0.9],
  [30, 223, 1, 0.4], [73, 21, 1, 0.9], [61, 200, 1.5, 0.6], [1210, 228, 1, 0.9], [602, 98, 1, 0.6], [1341, 38, 1, 0.9],
  [520, 47, 1, 0.9], [591, 1, 1, 0.6], [220, 229, 2, 0.4], [34, 230, 1, 0.4], [429, 265, 1, 0.6], [768, 290, 2, 0.6],
  [149, 120, 1, 0.9], [552, 52, 1.5, 0.6], [31, 282, 1, 0.4], [504, 172, 1, 0.4], [952, 208, 1, 0.9], [1145, 20, 1, 0.9],
  [268, 74, 2, 0.4], [808, 75, 1, 0.4], [552, 237, 1.5, 0.4], [431, 20, 1, 0.4], [299, 25, 1.5, 0.4], [1249, 50, 1.5, 0.6],
  [150, 4, 1, 0.9], [1303, 31, 1.5, 0.6], [1274, 84, 2, 0.9], [277, 238, 1, 0.9], [315, 46, 1, 0.9], [510, 179, 1, 0.9],
  [1288, 271, 1, 0.9], [795, 245, 1, 0.6], [97, 8, 1, 0.9], [522, 30, 2, 0.6], [861, 219, 2, 0.6], [1065, 18, 1, 0.4],
  [467, 92, 1, 0.6], [434, 261, 1, 0.9], [33, 4, 2, 0.6], [510, 3, 1, 0.6], [755, 108, 1, 0.4], [741, 12, 2, 0.6],
  [1345, 182, 1, 0.9], [71, 264, 2, 0.6], [1435, 46, 1, 0.4], [1225, 145, 2, 0.4], [637, 48, 1, 0.4], [927, 113, 1, 0.9],
  [265, 207, 1.5, 0.6], [173, 163, 1, 0.6], [61, 237, 1, 0.9], [1356, 64, 1, 0.9], [147, 5, 1, 0.6], [852, 180, 2, 0.9],
  [1421, 125, 2, 0.6], [1108, 5, 1, 0.6], [1231, 6, 1, 0.4], [1430, 9, 2, 0.6], [23, 60, 1, 0.9], [1252, 23, 1, 0.6],
  [1351, 267, 2, 0.4], [669, 70, 1.5, 0.4], [1298, 78, 1, 0.4], [787, 26, 1.5, 0.4], [278, 12, 1.5, 0.4], [131, 276, 1.5, 0.4],
  [231, 83, 1.5, 0.4], [847, 64, 2, 0.9], [645, 175, 2, 0.6], [152, 222, 1.5, 0.9], [84, 161, 1.5, 0.9], [725, 45, 1, 0.9],
  [278, 70, 1, 0.4], [545, 30, 1, 0.4], [1288, 9, 1, 0.9], [1096, 152, 1.5, 0.4], [1401, 22, 2, 0.6], [365, 175, 2, 0.9],
  [74, 19, 1.5, 0.6], [1105, 168, 1, 0.6], [1433, 256, 1, 0.6], [794, 11, 2, 0.4], [1281, 247, 1, 0.6], [1126, 121, 1.5, 0.6],
];

const RADIAL_LINES = Array.from({ length: 151 }, (_, i) => `M1000 0 L${1000 + (i - 75) * 118} 380`).join(' ');

/** Distance of the n-th cross line below the horizon, evenly spaced in perspective. */
const lineY = (n: number) => 1 / (1 / 380 + n * 0.0011364);
const CROSS_LINES = Array.from({ length: 26 }, (_, n) => ({
  '--from': lineY(n).toFixed(1),
  '--to': lineY(n - 1).toFixed(1),
  opacity: Math.min(1, 0.15 + lineY(n) / 380).toFixed(2),
}));

/** Synthwave landscape, 1440 by 900 units of --k, with the horizon at 520. */
const Landscape = () => (
  <div className="Landscape" aria-hidden="true">
    <svg viewBox="0 0 1440 900" className="Landscape-view">
    <defs>
    <linearGradient id="lSun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0bd"/>
    <stop offset=".35" stopColor="#FDDD88"/>
    <stop offset=".62" stopColor="#ffab4a"/>
    <stop offset="1" stopColor="#ED277E"/></linearGradient>
    <radialGradient id="lHalo"><stop offset=".3" stopColor="#DCA000" stopOpacity=".8"/>
    <stop offset=".6" stopColor="#ED277E" stopOpacity=".45"/>
    <stop offset="1" stopColor="#ED277E" stopOpacity="0"/></radialGradient>
    <linearGradient id="lFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a0a60"/>
    <stop offset=".3" stopColor="#1d0142"/>
    <stop offset="1" stopColor="#120034"/></linearGradient>
    <mask id="lStripes"><rect x="500" y="200" width="440" height="400" fill="#fff"/>
    <path d="M500 385H940" stroke="#000" strokeWidth="3"/>
    <path d="M500 408H940" stroke="#000" strokeWidth="5"/>
    <path d="M500 432H940" stroke="#000" strokeWidth="7"/>
    <path d="M500 457H940" stroke="#000" strokeWidth="9"/>
    <path d="M500 483H940" stroke="#000" strokeWidth="11"/>
    <path d="M500 510H940" stroke="#000" strokeWidth="13"/></mask>
    </defs>
    <g fill="#fff5e9">{STARS.map(([cx, cy, r, opacity]) => <circle key={`${cx} ${cy}`} cx={cx} cy={cy} r={r} opacity={opacity} />)}</g>
    <circle cx="720" cy="400" r="420" fill="url(#lHalo)"/>
    <circle cx="720" cy="400" r="176" fill="url(#lSun)" mask="url(#lStripes)"/>
    <path d="M-100 524 L40 372 L58 524Z" fill="#4a0a66"/>
    <path d="M190 524 L40 372 L58 524Z" fill="#a01f78"/>
    <path d="M-100 524 L40 372 L190 524 M40 372 L58 524 M92 425 L49 448 L142 475 M49 448 L124 524" fill="none" stroke="#e0508f" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M70 524 L190 400 L206 524Z" fill="#4a0a66"/>
    <path d="M320 524 L190 400 L206 524Z" fill="#a01f78"/>
    <path d="M70 524 L190 400 L320 524 M190 400 L206 524 M236 443 L198 462 L278 484 M198 462 L263 524" fill="none" stroke="#e0508f" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M210 524 L330 418 L346 524Z" fill="#4a0a66"/>
    <path d="M460 524 L330 418 L346 524Z" fill="#a01f78"/>
    <path d="M210 524 L330 418 L460 524 M330 418 L346 524 M376 455 L338 471 L418 490 M338 471 L403 524" fill="none" stroke="#e0508f" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M360 524 L460 452 L473 524Z" fill="#4a0a66"/>
    <path d="M570 524 L460 452 L473 524Z" fill="#a01f78"/>
    <path d="M360 524 L460 452 L570 524 M460 452 L473 524 M498 477 L467 488 L535 501 M467 488 L522 524" fill="none" stroke="#e0508f" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M1540 524 L1400 366 L1382 524Z" fill="#4a0a66"/>
    <path d="M1250 524 L1400 366 L1382 524Z" fill="#a01f78"/>
    <path d="M1250 524 L1400 366 L1540 524 M1400 366 L1382 524 M1348 421 L1391 445 L1298 473 M1391 445 L1316 524" fill="none" stroke="#e0508f" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M1370 524 L1250 396 L1234 524Z" fill="#4a0a66"/>
    <path d="M1120 524 L1250 396 L1234 524Z" fill="#a01f78"/>
    <path d="M1120 524 L1250 396 L1370 524 M1250 396 L1234 524 M1204 441 L1242 460 L1162 483 M1242 460 L1177 524" fill="none" stroke="#e0508f" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M1230 524 L1110 414 L1094 524Z" fill="#4a0a66"/>
    <path d="M980 524 L1110 414 L1094 524Z" fill="#a01f78"/>
    <path d="M980 524 L1110 414 L1230 524 M1110 414 L1094 524 M1064 452 L1102 469 L1022 489 M1102 469 L1037 524" fill="none" stroke="#e0508f" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M1080 524 L980 454 L967 524Z" fill="#4a0a66"/>
    <path d="M870 524 L980 454 L967 524Z" fill="#a01f78"/>
    <path d="M870 524 L980 454 L1080 524 M980 454 L967 524 M942 478 L973 489 L905 502 M973 489 L918 524" fill="none" stroke="#e0508f" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M-50 524 L110 418 L128 524Z" fill="#260347"/>
    <path d="M260 524 L110 418 L128 524Z" fill="#5d0f72"/>
    <path d="M-50 524 L110 418 L260 524 M110 418 L128 524 M162 455 L119 471 L212 490 M119 471 L194 524" fill="none" stroke="#ED277E" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M140 524 L270 446 L287 524Z" fill="#260347"/>
    <path d="M410 524 L270 446 L287 524Z" fill="#5d0f72"/>
    <path d="M140 524 L270 446 L410 524 M270 446 L287 524 M319 473 L278 485 L365 499 M278 485 L348 524" fill="none" stroke="#ED277E" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M1490 524 L1330 412 L1312 524Z" fill="#260347"/>
    <path d="M1180 524 L1330 412 L1312 524Z" fill="#5d0f72"/>
    <path d="M1180 524 L1330 412 L1490 524 M1330 412 L1312 524 M1278 451 L1321 468 L1228 488 M1321 468 L1246 524" fill="none" stroke="#ED277E" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M1300 524 L1170 448 L1153 524Z" fill="#260347"/>
    <path d="M1030 524 L1170 448 L1153 524Z" fill="#5d0f72"/>
    <path d="M1030 524 L1170 448 L1300 524 M1170 448 L1153 524 M1121 475 L1162 486 L1075 500 M1162 486 L1092 524" fill="none" stroke="#ED277E" strokeWidth="2" strokeLinejoin="round"/>
    <rect x="0" y="520" width="1440" height="380" fill="url(#lFloor)"/>
    <path d="M0 520H1440" stroke="#ffb3d1" strokeWidth="3"/>
    </svg>
    <div className="Landscape-ground">
      <svg viewBox="0 0 2000 380" className="Landscape-radial">
        <defs>
          <linearGradient id="lRad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="180">
            <stop offset="0" stopColor="#ED277E" stopOpacity="0" />
            <stop offset=".2" stopColor="#ED277E" stopOpacity=".12" />
            <stop offset="1" stopColor="#ED277E" />
          </linearGradient>
        </defs>
        <path d={RADIAL_LINES} stroke="url(#lRad)" strokeWidth="2" fill="none" />
      </svg>
      {CROSS_LINES.map((style) => <div key={style['--from']} className="Landscape-line" style={style} />)}
    </div>
  </div>
);

export default Landscape;
