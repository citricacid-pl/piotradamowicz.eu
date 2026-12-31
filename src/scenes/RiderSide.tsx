// Generated from the "Motocyklista-bok" board in Claude Design.
import './RiderSide.css';

/** The hoverbike rider seen from the side. */
const RiderSide = () => (
  <svg viewBox="0 0 900 480" className="RiderSide" aria-hidden="true">
    <defs>
      <linearGradient id="sideRA" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6b2a9c" />
        <stop offset=".45" stopColor="#380552" />
        <stop offset="1" stopColor="#1a0140" />
      </linearGradient>
      <linearGradient id="sideRPad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe9ae" />
        <stop offset=".22" stopColor="#DCA000" />
        <stop offset=".6" stopColor="#8a2a6b" />
        <stop offset="1" stopColor="#380552" />
      </linearGradient>
      <linearGradient id="sideRChrome" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#35a7ff" />
        <stop offset=".28" stopColor="#0b1266" />
        <stop offset=".3" stopColor="#073bee" />
        <stop offset=".46" stopColor="#ecf7fd" />
        <stop offset=".56" stopColor="#1a0a40" />
        <stop offset=".72" stopColor="#a721da" />
        <stop offset="1" stopColor="#2a0a5c" />
      </linearGradient>
      <linearGradient id="sideRBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ff7db0" />
        <stop offset=".2" stopColor="#ED277E" />
        <stop offset=".62" stopColor="#8b1268" />
        <stop offset="1" stopColor="#380552" />
      </linearGradient>
      <linearGradient id="sideRCowl" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7216a1" />
        <stop offset="1" stopColor="#23084f" />
      </linearGradient>
      <linearGradient id="sideRLeg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#9444cf" />
        <stop offset="1" stopColor="#2f0a63" />
      </linearGradient>
      <linearGradient id="sideRGlass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#c0d8fc" stopOpacity=".6" />
        <stop offset="1" stopColor="#35a7ff" stopOpacity=".12" />
      </linearGradient>
      <linearGradient id="sideRHelm" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8d3fc4" />
        <stop offset=".4" stopColor="#3d0a66" />
        <stop offset="1" stopColor="#14012f" />
      </linearGradient>
      <radialGradient id="sideRHot">
        <stop offset="0" stopColor="#fffbe9" />
        <stop offset=".3" stopColor="#FDDD88" />
        <stop offset=".62" stopColor="#ED277E" />
        <stop offset="1" stopColor="#4b0668" />
      </radialGradient>
      <radialGradient id="sideRGlow">
        <stop offset="0" stopColor="#ED277E" stopOpacity=".75" />
        <stop offset="1" stopColor="#ED277E" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="sideKGlove" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8d3fc4" />
        <stop offset="0.6" stopColor="#3d0a66" />
        <stop offset="1" stopColor="#1a0140" />
      </linearGradient>
    </defs>
    <ellipse className="r-pulse" cx="430" cy="440" rx="330" ry="34" fill="url(#sideRGlow)" />
    <g className="r-flame">
      <path d="M112 322 L-70 334 L112 356Z" fill="#ED277E" opacity=".8" />
      <path d="M112 328 L10 337 L112 350Z" fill="#FDDD88" />
    </g>
    <path d="M560 366 H716 L744 392 L716 424 H580Z" fill="#380552" stroke="#120034" strokeWidth="4" />
    <path d="M150 236 L64 176 L112 258Z" fill="url(#sideRA)" stroke="#120034" strokeWidth="4" />
    <path d="M150 236 L64 176" stroke="#FDDD88" strokeWidth="5" />
    <path d="M64 176 L98 200 L88 212Z" fill="#35a7ff" />
    <path d="M130 250 L300 236 L352 268 H492 L566 206 L664 194 L786 262 L812 300 L760 344 L610 378 H250 L160 342Z" fill="url(#sideRBody)" stroke="#120034" strokeWidth="5" strokeLinejoin="round" />
    <path d="M132 252 L300 238 L352 270 M566 208 L664 196 L786 264 L810 300" fill="none" stroke="#FDDD88" strokeWidth="5" strokeLinejoin="round" />
    <path d="M240 246 L300 238 L352 270 H492 L478 296 H330Z" fill="#120034" />
    <path d="M150 292 L262 284 L270 302 L152 312Z" fill="#fff5e9" />
    <path d="M154 296 L260 288 L266 300 L155 308Z" fill="#ff4d97" />
    <path d="M600 236 L700 230 L752 270 L660 296 L596 286Z" fill="url(#sideRCowl)" stroke="#120034" strokeWidth="4" />
    <path d="M618 252 L694 246 M618 268 L706 262" stroke="#ff7db0" strokeWidth="4" />
    <path d="M776 274 L806 296 L778 312 L758 296Z" fill="#fff5e9" />
    <path d="M560 206 C584 150 620 112 672 104 C682 140 676 170 664 194Z" fill="url(#sideRGlass)" stroke="#c0d8fc" strokeWidth="4" />
    <path d="M300 330 H560 L540 372 H330Z" fill="url(#sideRChrome)" stroke="#120034" strokeWidth="4" />
    <path d="M360 332 V370 M410 332 V370 M460 332 V370 M510 332 V370" stroke="#120034" strokeWidth="5" />
    <path d="M196 300 L132 306 L108 322 V358 L132 374 L206 378 L226 340Z" fill="url(#sideRChrome)" stroke="#120034" strokeWidth="5" />
    <path d="M120 316 V364" stroke="#FDDD88" strokeWidth="8" />
    <path d="M250 372 H420 L450 398 L420 436 H262 L232 410Z" fill="url(#sideRBody)" stroke="#120034" strokeWidth="5" />
    <path d="M252 374 H420 L448 398" fill="none" stroke="#FDDD88" strokeWidth="4" />
    <path d="M280 392 H390 M280 406 H390" stroke="#120034" strokeWidth="6" />
    <path className="r-pulse" d="M268 436 H414 L400 450 H284Z" fill="url(#sideRHot)" />
    <path className="r-pulse" d="M592 424 H708 L694 436 H606Z" fill="url(#sideRHot)" />
    <path className="r-scarf" d="M424 146 C360 120 330 172 270 146 C230 130 206 152 166 140 L178 160 L160 178 C210 188 236 168 272 184 C336 208 372 160 428 176Z" fill="#ED277E" stroke="#120034" strokeWidth="3" />
    <path d="M352 272 C346 226 376 170 420 150 L476 160 C492 196 466 246 440 282 L370 292Z" fill="url(#sideRA)" stroke="#120034" strokeWidth="5" />
    <path d="M352 262 C350 222 378 172 420 152" fill="none" stroke="#ff9cc4" strokeWidth="4" />
    <path d="M356 250 L450 262 L444 276 L354 264Z" fill="#DCA000" />
    <path d="M364 262 C420 250 490 258 536 276 L540 312 L516 326 C470 306 410 312 372 304Z" fill="url(#sideRLeg)" stroke="#120034" strokeWidth="5" />
    <path d="M506 306 L540 312 L492 396 L452 388Z" fill="url(#sideRLeg)" stroke="#120034" strokeWidth="5" />
    <path d="M500 262 L548 276 L554 312 L520 330 L496 306Z" fill="url(#sideRPad)" stroke="#120034" strokeWidth="4" />
    <path d="M446 376 L496 390 L528 408 V424 H440Z" fill="#1d0647" stroke="#120034" strokeWidth="4" />
    <path d="M438 414 H530 V426 H438Z" fill="#DCA000" />
    <path d="M556 196 L596 176" stroke="#120034" strokeWidth="13" />
    <path d="M434 176 L474 172 L512 214 L570 178 L590 202 L520 254 L486 250Z" fill="url(#sideRLeg)" stroke="#120034" strokeWidth="5" strokeLinejoin="round" />
    <path d="M494 204 L524 204 L534 234 L508 254 L486 236Z" fill="url(#sideRPad)" stroke="#120034" strokeWidth="4" />
    <path d="M562 172 L592 160 L608 184 L586 206 L566 198Z" fill="url(#sideKGlove)" stroke="#120034" strokeWidth="4" />
    <path d="M404 146 L446 132 L488 158 L484 194 L424 200Z" fill="url(#sideRPad)" stroke="#120034" strokeWidth="4" />
    <path d="M404 146 L446 133 L488 158" fill="none" stroke="#fff5e9" strokeWidth="4" />
    <path d="M426 140 Q458 158 498 136 L500 154 Q462 176 424 158Z" fill="#ED277E" stroke="#120034" strokeWidth="3" />
    <path d="M418 84 C418 40 450 20 486 22 C526 24 546 56 546 88 L540 124 L506 142 L440 140 C424 124 418 106 418 84Z" fill="url(#sideRHelm)" stroke="#120034" strokeWidth="5" />
    <path d="M496 62 L546 72 L542 108 L506 100 L484 82Z" fill="url(#sideRChrome)" stroke="#120034" strokeWidth="4" />
    <path d="M418 86 C410 34 452 4 500 12 L512 30 C468 20 432 44 432 86Z" fill="#ED277E" stroke="#120034" strokeWidth="3" />
    <path d="M424 74 C424 40 456 16 500 20" fill="none" stroke="#FDDD88" strokeWidth="5" />
    <path d="M448 84 h26 v26 h-26Z" fill="url(#sideRChrome)" stroke="#120034" strokeWidth="3" />
  </svg>
);

export default RiderSide;
