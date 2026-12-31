// Generated from the "Scena-2-Learning" and "Telefon-Learning" boards in Claude Design,
// split into layers that move separately.

const BOARD = '0 0 1440 810';

/** Classroom seen from the rider's desk. */
export const Classroom = () => (
  <svg viewBox={BOARD} aria-hidden="true">
    <defs>
      <linearGradient id="classWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5a1078" />
        <stop offset="1" stopColor="#3a0860" />
      </linearGradient>
      <linearGradient id="classDusk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#380552" />
        <stop offset="0.6" stopColor="#ED277E" />
        <stop offset="1" stopColor="#FDDD88" />
      </linearGradient>
    </defs>
    <rect width="1440" height="810" fill="#260347" />
    <path d="M0 0 H1440 L1250 90 H190Z" fill="#160030" />
    <path d="M190 90 H1250 V470 H190Z" fill="url(#classWall)" />
    <path d="M0 0 L190 90 V470 L0 720Z" fill="#1f0440" />
    <path d="M1440 0 L1250 90 V470 L1440 720Z" fill="#1f0440" />
    <path d="M190 470 H1250 L1440 720 V810 H0 V720Z" fill="#2f0a55" />
    <path d="M190 470 L-560 810M296 470 L-304 810M402 470 L-48 810M508 470 L208 810M614 470 L464 810M720 470 L720 810M826 470 L976 810M932 470 L1232 810M1038 470 L1488 810M1144 470 L1744 810M1250 470 L2000 810" stroke="#ED277E" strokeOpacity=".35" strokeWidth="2" />
    <path d="M0 500 H1440M0 545 H1440M0 610 H1440M0 700 H1440" stroke="#ED277E" strokeOpacity=".3" strokeWidth="2" />
    <path d="M330 40 H520 L508 58 H342Z" fill="#fff5e9" />
    <path d="M342 58 H508 L580 300 H270Z" fill="#FDDD88" opacity=".05" />
    <path d="M620 40 H810 L798 58 H632Z" fill="#fff5e9" />
    <path d="M632 58 H798 L870 300 H560Z" fill="#FDDD88" opacity=".05" />
    <path d="M910 40 H1100 L1088 58 H922Z" fill="#fff5e9" />
    <path d="M922 58 H1088 L1160 300 H850Z" fill="#FDDD88" opacity=".05" />
    <path d="M14 66 L84 95 V418 L14 461Z" fill="url(#classDusk)" stroke="#8d3fc4" strokeWidth="6" />
    <path d="M14 264 L84 257" stroke="#8d3fc4" strokeWidth="5" />
    <path d="M100 102 L160 127 V371 L100 408Z" fill="url(#classDusk)" stroke="#8d3fc4" strokeWidth="6" />
    <path d="M100 255 L160 249" stroke="#8d3fc4" strokeWidth="5" />
    <path d="M250 100 H1190 V400 H250Z" fill="#0c2b3a" stroke="#DCA000" strokeWidth="12" />
    <path d="M250 408 H1190" stroke="#ffe9ae" strokeWidth="5" />
    <g transform="translate(250 470) scale(0.8)">
      <path d="M-90 0 L90 0 L112 34 L-112 34Z" fill="#7a2f8f" />
      <path d="M-112 34 H112 V48 H-112Z" fill="#4a0a66" />
      <path d="M-90 0 H90" stroke="#ff9cc4" strokeWidth="4" />
      <path d="M-98 48 V150 M98 48 V150 M-74 48 V120 M74 48 V120" stroke="#2a0a5c" strokeWidth="9" />
    </g>
    <g transform="translate(1190 470) scale(0.8)">
      <path d="M-90 0 L90 0 L112 34 L-112 34Z" fill="#7a2f8f" />
      <path d="M-112 34 H112 V48 H-112Z" fill="#4a0a66" />
      <path d="M-90 0 H90" stroke="#ff9cc4" strokeWidth="4" />
      <path d="M-98 48 V150 M98 48 V150 M-74 48 V120 M74 48 V120" stroke="#2a0a5c" strokeWidth="9" />
    </g>
    <g transform="translate(130 560) scale(1.25)">
      <path d="M-90 0 L90 0 L112 34 L-112 34Z" fill="#7a2f8f" />
      <path d="M-112 34 H112 V48 H-112Z" fill="#4a0a66" />
      <path d="M-90 0 H90" stroke="#ff9cc4" strokeWidth="4" />
      <path d="M-98 48 V150 M98 48 V150 M-74 48 V120 M74 48 V120" stroke="#2a0a5c" strokeWidth="9" />
    </g>
    <g transform="translate(1310 560) scale(1.25)">
      <path d="M-90 0 L90 0 L112 34 L-112 34Z" fill="#7a2f8f" />
      <path d="M-112 34 H112 V48 H-112Z" fill="#4a0a66" />
      <path d="M-90 0 H90" stroke="#ff9cc4" strokeWidth="4" />
      <path d="M-98 48 V150 M98 48 V150 M-74 48 V120 M74 48 V120" stroke="#2a0a5c" strokeWidth="9" />
    </g>
    <path d="M120 700 L1320 700 L1440 790 V810 H0 V790Z" fill="#7a2f8f" />
    <path d="M120 700 H1320" stroke="#ffb3d1" strokeWidth="5" />
    <path d="M0 790 L120 700" stroke="#ffb3d1" strokeWidth="3" />
    <path d="M290 150 q20 -34 40 0 t40 0 t40 0 M450 128 h60 M450 144 h40 M560 152 L596 118 L632 152Z M680 134 h26 M693 121 v26 M740 122 h70 M740 138 h50 M740 154 h62 M860 150 V118 M860 150 h70 M864 146 q20 -34 60 -24" fill="none" stroke="#d9f2e6" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

/** The tablet without its screen, and the fingers behind it. */
export const Tablet = () => (
  <svg viewBox={BOARD} aria-hidden="true">
    <defs>
      <linearGradient id="tabletKChrome" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#35a7ff" />
        <stop offset="0.3" stopColor="#073bee" />
        <stop offset="0.46" stopColor="#ecf7fd" />
        <stop offset="0.58" stopColor="#1a0a40" />
        <stop offset="1" stopColor="#a721da" />
      </linearGradient>
      <linearGradient id="tabletKPink" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ff7db0" />
        <stop offset="0.22" stopColor="#ED277E" />
        <stop offset="0.65" stopColor="#8b1268" />
        <stop offset="1" stopColor="#380552" />
      </linearGradient>
      <linearGradient id="tabletKGlove" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8d3fc4" />
        <stop offset="0.6" stopColor="#3d0a66" />
        <stop offset="1" stopColor="#1a0140" />
      </linearGradient>
    </defs>
    <g transform="translate(22 0)">
      <path d="M10 840 L92 716 Q120 610 184 556 Q222 528 272 540 L310 780 L250 840Z" fill="url(#tabletKGlove)" stroke="#120034" strokeWidth="6" />
      <path d="M92 716 Q120 610 184 556 Q222 528 262 538" fill="none" stroke="#ff9cc4" strokeWidth="5" />
      <path d="M156 584 Q196 590 250 578 M130 632 Q180 640 250 626 M112 682 Q170 690 240 676" fill="none" stroke="#120034" strokeWidth="6" strokeLinecap="round" />
    </g>
    <g transform="translate(1440 0) scale(-1 1)">
      <g transform="translate(22 0)">
        <path d="M10 840 L92 716 Q120 610 184 556 Q222 528 272 540 L310 780 L250 840Z" fill="url(#tabletKGlove)" stroke="#120034" strokeWidth="6" />
        <path d="M92 716 Q120 610 184 556 Q222 528 262 538" fill="none" stroke="#ff9cc4" strokeWidth="5" />
        <path d="M156 584 Q196 590 250 578 M130 632 Q180 640 250 626 M112 682 Q170 690 240 676" fill="none" stroke="#120034" strokeWidth="6" strokeLinecap="round" />
      </g>
    </g>
    <g transform="translate(94 81) scale(.9)">
      <path d="M1040 92 L1130 -30" stroke="url(#tabletKChrome)" strokeWidth="9" className="Learning-antenna" />
      <path d="M1016 78 H1070 V104 H1016Z" fill="#120034" />
      <circle cx="1130" cy="-10" r="0" />
      <path d="M236 96 H1154 L1190 132 V720 L1154 756 H236 L200 720 V132Z" fill="url(#tabletKPink)" stroke="#120034" strokeWidth="8" />
      <path d="M238 104 H1152 L1182 134" fill="none" stroke="#FDDD88" strokeWidth="5" />
      <rect x="286" y="132" width="716" height="586" rx="34" fill="#120034" />
      <rect x="304" y="150" width="680" height="550" rx="26" fill="#04220f" />
      <circle cx="1094" cy="214" r="58" fill="#120034" />
      <circle cx="1094" cy="214" r="48" fill="url(#tabletKChrome)" />
      <circle cx="1094" cy="214" r="33" fill="#2a0a5c" />
      <path d="M1094 214 L1068 183" stroke="#FDDD88" strokeWidth="7" strokeLinecap="round" className="Learning-needle" />
      <circle cx="1094" cy="346" r="58" fill="#120034" />
      <circle cx="1094" cy="346" r="48" fill="url(#tabletKChrome)" />
      <circle cx="1094" cy="346" r="33" fill="#2a0a5c" />
      <path d="M1094 346 L1129 326" stroke="#FDDD88" strokeWidth="7" strokeLinecap="round" className="Learning-needle Learning-needle_2" />
      <path d="M1040 438 H1148M1040 458 H1148M1040 478 H1148M1040 498 H1148M1040 518 H1148M1040 538 H1148M1040 558 H1148" stroke="#120034" strokeWidth="9" strokeLinecap="round" />
      <circle className="Neon" cx="1056" cy="612" r="13" fill="#7dff9b" />
      <circle cx="1094" cy="612" r="13" fill="#5a1040" />
      <circle cx="1132" cy="612" r="13" fill="#FDDD88" />
      <path d="M1044 656 H1144 V694 H1044Z" fill="#DCA000" stroke="#120034" strokeWidth="5" />
    </g>
  </svg>
);

/** Thumbs in front of the tablet. */
export const Thumbs = () => (
  <svg viewBox={BOARD} aria-hidden="true">
    <defs>
      <linearGradient id="thumbsKGold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe9ae" />
        <stop offset="0.3" stopColor="#DCA000" />
        <stop offset="1" stopColor="#8a2a6b" />
      </linearGradient>
      <linearGradient id="thumbsKThumb" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#a45be0" />
        <stop offset="0.5" stopColor="#6b2a9c" />
        <stop offset="1" stopColor="#2a0a5c" />
      </linearGradient>
    </defs>
    <g transform="translate(22 0)">
      <path d="M96 840 L128 762 Q150 716 200 684 L240 606 Q254 572 282 578 Q310 586 304 622 L288 700 Q276 756 246 790 L228 840Z" fill="url(#thumbsKThumb)" stroke="#120034" strokeWidth="6" strokeLinejoin="round" />
      <path d="M128 762 Q150 716 200 684 L240 606 Q254 574 280 580" fill="none" stroke="#ff9cc4" strokeWidth="5" />
      <path d="M212 684 L236 640 L290 656 L280 704 Q244 712 212 684Z" fill="url(#thumbsKGold)" stroke="#120034" strokeWidth="5" strokeLinejoin="round" />
      <path d="M256 604 Q272 596 290 606" fill="none" stroke="#120034" strokeWidth="5" strokeLinecap="round" />
      <path d="M98 800 L236 806 L226 850 H76Z" fill="url(#thumbsKGold)" stroke="#120034" strokeWidth="5" />
    </g>
    <g transform="translate(1440 0) scale(-1 1)">
      <g transform="translate(22 0)">
        <path d="M96 840 L128 762 Q150 716 200 684 L240 606 Q254 572 282 578 Q310 586 304 622 L288 700 Q276 756 246 790 L228 840Z" fill="url(#thumbsKThumb)" stroke="#120034" strokeWidth="6" strokeLinejoin="round" />
        <path d="M128 762 Q150 716 200 684 L240 606 Q254 574 280 580" fill="none" stroke="#ff9cc4" strokeWidth="5" />
        <path d="M212 684 L236 640 L290 656 L280 704 Q244 712 212 684Z" fill="url(#thumbsKGold)" stroke="#120034" strokeWidth="5" strokeLinejoin="round" />
        <path d="M256 604 Q272 596 290 606" fill="none" stroke="#120034" strokeWidth="5" strokeLinecap="round" />
        <path d="M98 800 L236 806 L226 850 H76Z" fill="url(#thumbsKGold)" stroke="#120034" strokeWidth="5" />
      </g>
    </g>
  </svg>
);

export const PhoneAntenna = () => (
  <svg viewBox="280 40 64 116" aria-hidden="true">
    <defs>
      <linearGradient id="phoneAntennaQC" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#35a7ff" />
        <stop offset="0.3" stopColor="#073bee" />
        <stop offset="0.46" stopColor="#ecf7fd" />
        <stop offset="0.58" stopColor="#1a0a40" />
        <stop offset="1" stopColor="#a721da" />
      </linearGradient>
    </defs>
    <path d="M296 150 L340 40" stroke="url(#phoneAntennaQC)" strokeWidth="7" className="Learning-antenna" />
    <path d="M280 138 H318 V156 H280Z" fill="#120034" />
  </svg>
);

/** Knobs and thumbs below the screen on a phone. */
export const PhoneKnobs = () => (
  <svg viewBox="0 728 390 116" aria-hidden="true">
    <defs>
      <linearGradient id="phoneKnobsQC" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#35a7ff" />
        <stop offset="0.3" stopColor="#073bee" />
        <stop offset="0.46" stopColor="#ecf7fd" />
        <stop offset="0.58" stopColor="#1a0a40" />
        <stop offset="1" stopColor="#a721da" />
      </linearGradient>
      <linearGradient id="phoneKnobsQG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe9ae" />
        <stop offset="0.3" stopColor="#DCA000" />
        <stop offset="1" stopColor="#8a2a6b" />
      </linearGradient>
      <linearGradient id="phoneKnobsQT" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#a45be0" />
        <stop offset="0.5" stopColor="#6b2a9c" />
        <stop offset="1" stopColor="#2a0a5c" />
      </linearGradient>
    </defs>
    <circle cx="150" cy="784" r="37" fill="#120034" />
    <circle cx="150" cy="784" r="31" fill="url(#phoneKnobsQC)" />
    <circle cx="150" cy="784" r="20" fill="#2a0a5c" />
    <path d="M150 784 L134 765" stroke="#FDDD88" strokeWidth="5" strokeLinecap="round" className="Learning-needle" />
    <circle cx="240" cy="784" r="37" fill="#120034" />
    <circle cx="240" cy="784" r="31" fill="url(#phoneKnobsQC)" />
    <circle cx="240" cy="784" r="20" fill="#2a0a5c" />
    <path d="M240 784 L260 770" stroke="#FDDD88" strokeWidth="5" strokeLinecap="round" className="Learning-needle Learning-needle_2" />
    <path d="M-20 860 L10 806 L48 752 Q62 728 82 738 Q100 750 90 774 L66 822 L50 860Z" fill="url(#phoneKnobsQT)" stroke="#120034" strokeWidth="5" />
    <path d="M10 806 L48 752 Q62 730 80 739" fill="none" stroke="#ff9cc4" strokeWidth="4" />
    <path d="M30 792 L50 766 L82 784 L66 814Z" fill="url(#phoneKnobsQG)" stroke="#120034" strokeWidth="4" />
    <g transform="translate(390 0) scale(-1 1)">
      <path d="M-20 860 L10 806 L48 752 Q62 728 82 738 Q100 750 90 774 L66 822 L50 860Z" fill="url(#phoneKnobsQT)" stroke="#120034" strokeWidth="5" />
      <path d="M10 806 L48 752 Q62 730 80 739" fill="none" stroke="#ff9cc4" strokeWidth="4" />
      <path d="M30 792 L50 766 L82 784 L66 814Z" fill="url(#phoneKnobsQG)" stroke="#120034" strokeWidth="4" />
    </g>
  </svg>
);
