// Generated from the "Scena-5-Kontakt" board in Claude Design, split into layers that move separately.

const BOARD = '0 0 1440 810';

/** Wall and floor of the den. */
export const Room = () => (
  <svg viewBox={BOARD} aria-hidden="true">
    <defs>
      <linearGradient id="denDen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#160030" />
        <stop offset="1" stopColor="#3a0860" />
      </linearGradient>
    </defs>
    <g id="denRoom">
      <rect width="1440" height="810" fill="#0b0020" />
      <path d="M0 0 H1440 V640 H0Z" fill="url(#denDen)" />
      <path d="M0 40 H1440M0 80 H1440M0 120 H1440M0 160 H1440M0 200 H1440M0 240 H1440M0 280 H1440M0 320 H1440M0 360 H1440M0 400 H1440M0 440 H1440M0 480 H1440M0 520 H1440M0 560 H1440M0 600 H1440M0 0 v40M80 0 v40M160 0 v40M240 0 v40M320 0 v40M400 0 v40M480 0 v40M560 0 v40M640 0 v40M720 0 v40M800 0 v40M880 0 v40M960 0 v40M1040 0 v40M1120 0 v40M1200 0 v40M1280 0 v40M1360 0 v40M40 40 v40M120 40 v40M200 40 v40M280 40 v40M360 40 v40M440 40 v40M520 40 v40M600 40 v40M680 40 v40M760 40 v40M840 40 v40M920 40 v40M1000 40 v40M1080 40 v40M1160 40 v40M1240 40 v40M1320 40 v40M1400 40 v40M0 80 v40M80 80 v40M160 80 v40M240 80 v40M320 80 v40M400 80 v40M480 80 v40M560 80 v40M640 80 v40M720 80 v40M800 80 v40M880 80 v40M960 80 v40M1040 80 v40M1120 80 v40M1200 80 v40M1280 80 v40M1360 80 v40M40 120 v40M120 120 v40M200 120 v40M280 120 v40M360 120 v40M440 120 v40M520 120 v40M600 120 v40M680 120 v40M760 120 v40M840 120 v40M920 120 v40M1000 120 v40M1080 120 v40M1160 120 v40M1240 120 v40M1320 120 v40M1400 120 v40M0 160 v40M80 160 v40M160 160 v40M240 160 v40M320 160 v40M400 160 v40M480 160 v40M560 160 v40M640 160 v40M720 160 v40M800 160 v40M880 160 v40M960 160 v40M1040 160 v40M1120 160 v40M1200 160 v40M1280 160 v40M1360 160 v40M40 200 v40M120 200 v40M200 200 v40M280 200 v40M360 200 v40M440 200 v40M520 200 v40M600 200 v40M680 200 v40M760 200 v40M840 200 v40M920 200 v40M1000 200 v40M1080 200 v40M1160 200 v40M1240 200 v40M1320 200 v40M1400 200 v40M0 240 v40M80 240 v40M160 240 v40M240 240 v40M320 240 v40M400 240 v40M480 240 v40M560 240 v40M640 240 v40M720 240 v40M800 240 v40M880 240 v40M960 240 v40M1040 240 v40M1120 240 v40M1200 240 v40M1280 240 v40M1360 240 v40M40 280 v40M120 280 v40M200 280 v40M280 280 v40M360 280 v40M440 280 v40M520 280 v40M600 280 v40M680 280 v40M760 280 v40M840 280 v40M920 280 v40M1000 280 v40M1080 280 v40M1160 280 v40M1240 280 v40M1320 280 v40M1400 280 v40M0 320 v40M80 320 v40M160 320 v40M240 320 v40M320 320 v40M400 320 v40M480 320 v40M560 320 v40M640 320 v40M720 320 v40M800 320 v40M880 320 v40M960 320 v40M1040 320 v40M1120 320 v40M1200 320 v40M1280 320 v40M1360 320 v40M40 360 v40M120 360 v40M200 360 v40M280 360 v40M360 360 v40M440 360 v40M520 360 v40M600 360 v40M680 360 v40M760 360 v40M840 360 v40M920 360 v40M1000 360 v40M1080 360 v40M1160 360 v40M1240 360 v40M1320 360 v40M1400 360 v40M0 400 v40M80 400 v40M160 400 v40M240 400 v40M320 400 v40M400 400 v40M480 400 v40M560 400 v40M640 400 v40M720 400 v40M800 400 v40M880 400 v40M960 400 v40M1040 400 v40M1120 400 v40M1200 400 v40M1280 400 v40M1360 400 v40M40 440 v40M120 440 v40M200 440 v40M280 440 v40M360 440 v40M440 440 v40M520 440 v40M600 440 v40M680 440 v40M760 440 v40M840 440 v40M920 440 v40M1000 440 v40M1080 440 v40M1160 440 v40M1240 440 v40M1320 440 v40M1400 440 v40M0 480 v40M80 480 v40M160 480 v40M240 480 v40M320 480 v40M400 480 v40M480 480 v40M560 480 v40M640 480 v40M720 480 v40M800 480 v40M880 480 v40M960 480 v40M1040 480 v40M1120 480 v40M1200 480 v40M1280 480 v40M1360 480 v40M40 520 v40M120 520 v40M200 520 v40M280 520 v40M360 520 v40M440 520 v40M520 520 v40M600 520 v40M680 520 v40M760 520 v40M840 520 v40M920 520 v40M1000 520 v40M1080 520 v40M1160 520 v40M1240 520 v40M1320 520 v40M1400 520 v40M0 560 v40M80 560 v40M160 560 v40M240 560 v40M320 560 v40M400 560 v40M480 560 v40M560 560 v40M640 560 v40M720 560 v40M800 560 v40M880 560 v40M960 560 v40M1040 560 v40M1120 560 v40M1200 560 v40M1280 560 v40M1360 560 v40M40 600 v40M120 600 v40M200 600 v40M280 600 v40M360 600 v40M440 600 v40M520 600 v40M600 600 v40M680 600 v40M760 600 v40M840 600 v40M920 600 v40M1000 600 v40M1080 600 v40M1160 600 v40M1240 600 v40M1320 600 v40M1400 600 v40" stroke="#2a0a5c" strokeWidth="3" />
      <path d="M0 640 H1440 V810 H0Z" fill="#1a0140" />
      <path d="M0 640 H1440" stroke="#ED277E" strokeWidth="4" />
      <path d="M-50 640 L-1370 810M20 640 L-1180 810M90 640 L-990 810M160 640 L-800 810M230 640 L-610 810M300 640 L-420 810M370 640 L-230 810M440 640 L-40 810M510 640 L150 810M580 640 L340 810M650 640 L530 810M720 640 L720 810M790 640 L910 810M860 640 L1100 810M930 640 L1290 810M1000 640 L1480 810M1070 640 L1670 810M1140 640 L1860 810M1210 640 L2050 810M1280 640 L2240 810M1350 640 L2430 810M1420 640 L2620 810M1490 640 L2810 810" stroke="#ED277E" strokeOpacity=".3" strokeWidth="2" />
      <path d="M0 34 H1440" stroke="#5a2a92" strokeWidth="22" />
      <path d="M0 27 H1440" stroke="#8d3fc4" strokeWidth="4" />
    </g>
  </svg>
);

/** The same room once more, behind the rider on a phone. */
export const RoomCopy = () => (
  <svg viewBox={BOARD} aria-hidden="true"><use href="#denRoom" /></svg>
);

/** Small monitors around the main screen, and their cables. */
export const Monitors = () => (
  <svg viewBox={BOARD} aria-hidden="true">
    <rect x="30" y="80" width="210" height="150" fill="#2a0a5c" stroke="#120034" strokeWidth="4" />
    <path d="M32 82 H238" stroke="#ff8dbb" strokeWidth="3" />
    <rect x="40" y="90" width="190" height="130" fill="#05000f" />
    <g className="Monitor">
      <path d="M48 133 h7 M48 137 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M48 146 h7 M48 150 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.48" />
      <path d="M48 159 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.61" />
      <path d="M48 172 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.74" />
      <path d="M48 185 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.87" />
      <path d="M61 126 v8 M67 126 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M61 139 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.51" />
      <path d="M61 152 h7 M61 156 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M61 165 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.84" />
      <path d="M74 104 v8 M80 104 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M74 117 v8 M80 117 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.48" />
      <path d="M74 130 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.61" />
      <path d="M74 143 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.74" />
      <path d="M74 156 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.87" />
      <path d="M87 101 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M87 114 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M100 144 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M100 157 h7 M100 161 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.48" />
      <path d="M100 170 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.61" />
      <path d="M100 183 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.74" />
      <path d="M100 196 v8 M106 196 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.87" />
      <path d="M113 143 h7 M113 147 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M113 156 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M126 111 h7 M126 115 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M126 124 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.48" />
      <path d="M126 137 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.61" />
      <path d="M126 150 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.74" />
      <path d="M126 163 v8 M132 163 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.87" />
      <path d="M139 151 v8 M145 151 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M139 164 v8 M145 164 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M152 95 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M152 108 v8 M158 108 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M152 121 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
      <path d="M165 94 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M165 107 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.46" />
      <path d="M165 120 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M165 133 h7 M165 137 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M165 146 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
      <path d="M165 159 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.89" />
      <path d="M178 128 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M178 141 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M178 154 v8 M184 154 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
      <path d="M191 152 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M191 165 v8 M197 165 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.46" />
      <path d="M191 178 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M191 191 v8 M197 191 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M191 204 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
      <path d="M204 138 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M204 151 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M217 140 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M217 153 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.46" />
      <path d="M217 166 h7 M217 170 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M217 179 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M217 192 h7 M217 196 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
      <path d="M217 205 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.89" />
    </g>
    <rect x="250" y="70" width="140" height="112" fill="#2a0a5c" stroke="#120034" strokeWidth="4" />
    <path d="M252 72 H388" stroke="#ff8dbb" strokeWidth="3" />
    <rect x="260" y="80" width="120" height="92" fill="#05000f" />
    <g className="Monitor Monitor_1">
      <path d="M260 126 L265 131 L270 139 L275 134 L280 116 L285 101 L290 106 L295 126 L300 143 L305 142 L310 131 L315 124 L320 128 L325 133 L330 125 L335 110 L340 103 L345 116 L350 138 L355 149 L360 141 L365 125 L370 119 L375 124 L380 128" fill="none" stroke="#35a7ff" strokeWidth="4" />
    </g>
    <rect x="30" y="252" width="150" height="170" fill="#2a0a5c" stroke="#120034" strokeWidth="4" />
    <path d="M32 254 H178" stroke="#ff8dbb" strokeWidth="3" />
    <rect x="40" y="262" width="130" height="150" fill="#05000f" />
    <g className="Monitor Monitor_2">
      <g transform="translate(105.0 334.0) scale(0.8823529411764706)" fill="none" stroke="#ff8dbb" strokeWidth="4">
        <path d="M-40 -20 Q-40 -66 0 -66 Q40 -66 40 -20 L34 30 L0 58 L-34 30Z M-40 -20 L0 -4 L40 -20 M0 -66 V58 M-34 30 L0 12 L34 30" />
      </g>
    </g>
    <rect x="190" y="202" width="200" height="140" fill="#2a0a5c" stroke="#120034" strokeWidth="4" />
    <path d="M192 204 H388" stroke="#ff8dbb" strokeWidth="3" />
    <rect x="200" y="212" width="180" height="120" fill="#05000f" />
    <g className="Monitor">
      <rect x="203" y="287" width="16" height="39" fill="#FDDD88" />
      <rect x="226" y="251" width="16" height="75" fill="#FDDD88" />
      <rect x="248" y="272" width="16" height="54" fill="#FDDD88" />
      <rect x="270" y="282" width="16" height="44" fill="#FDDD88" />
      <rect x="293" y="238" width="16" height="88" fill="#FDDD88" />
      <rect x="316" y="297" width="16" height="29" fill="#FDDD88" />
      <rect x="338" y="256" width="16" height="70" fill="#FDDD88" />
      <rect x="360" y="236" width="16" height="90" fill="#FDDD88" />
    </g>
    <rect x="186" y="362" width="204" height="160" fill="#2a0a5c" stroke="#120034" strokeWidth="4" />
    <path d="M188 364 H388" stroke="#ff8dbb" strokeWidth="3" />
    <rect x="196" y="372" width="184" height="140" fill="#05000f" />
    <g className="Monitor Monitor_1">
      <path d="M204 387 h7 M204 391 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M204 400 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.46" />
      <path d="M204 413 h7 M204 417 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M204 426 v8 M210 426 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M204 439 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
      <path d="M204 452 v8 M210 452 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.89" />
      <path d="M217 378 v8 M223 378 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M217 391 h7 M217 395 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M217 404 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
      <path d="M230 390 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M230 403 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.48" />
      <path d="M230 416 v8 M236 416 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.61" />
      <path d="M230 429 h7 M230 433 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.74" />
      <path d="M230 442 h7 M230 446 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.87" />
      <path d="M243 415 h7 M243 419 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M243 428 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M256 383 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M256 396 v8 M262 396 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.46" />
      <path d="M256 409 v8 M262 409 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M256 422 v8 M262 422 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M256 435 h7 M256 439 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
      <path d="M256 448 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.89" />
      <path d="M269 384 v8 M275 384 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M269 397 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.46" />
      <path d="M269 410 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M269 423 v8 M275 423 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M269 436 h7 M269 440 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
      <path d="M269 449 h7 M269 453 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.89" />
      <path d="M282 413 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M282 426 h7 M282 430 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M282 439 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
      <path d="M295 398 h7 M295 402 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M295 411 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M308 394 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M308 407 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M321 433 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M321 446 v8 M327 446 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M334 377 h7 M334 381 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M334 390 h7 M334 394 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.51" />
      <path d="M334 403 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M334 416 v8 M340 416 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.84" />
      <path d="M347 411 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M347 424 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.46" />
      <path d="M347 437 h7 M347 441 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M347 450 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M347 463 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
      <path d="M347 476 v8 M353 476 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.89" />
      <path d="M360 394 v8 M366 394 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M360 407 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.48" />
      <path d="M360 420 h7 M360 424 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.61" />
      <path d="M360 433 v8 M366 433 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.74" />
      <path d="M360 446 h7 M360 450 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.87" />
      <path d="M373 382 h7 M373 386 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M373 395 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
    </g>
    <rect x="30" y="442" width="146" height="120" fill="#2a0a5c" stroke="#120034" strokeWidth="4" />
    <path d="M32 444 H174" stroke="#ff8dbb" strokeWidth="3" />
    <rect x="40" y="452" width="126" height="100" fill="#05000f" />
    <g className="Monitor Monitor_2">
      <path d="M40 502 L45 508 L50 516 L56 511 L61 491 L66 475 L72 480 L77 502 L82 520 L87 520 L92 507 L98 500 L103 505 L108 510 L114 501 L119 484 L124 477 L129 491 L134 515 L140 527 L145 518 L150 501 L156 494 L161 500 L166 504" fill="none" stroke="#ED277E" strokeWidth="4" />
    </g>
    <rect x="1050" y="70" width="150" height="112" fill="#2a0a5c" stroke="#120034" strokeWidth="4" />
    <path d="M1052 72 H1198" stroke="#ff8dbb" strokeWidth="3" />
    <rect x="1060" y="80" width="130" height="92" fill="#05000f" />
    <g className="Monitor Monitor_2">
      <rect x="1063" y="137" width="9" height="29" fill="#35a7ff" />
      <rect x="1079" y="97" width="9" height="69" fill="#35a7ff" />
      <rect x="1096" y="108" width="9" height="58" fill="#35a7ff" />
      <rect x="1112" y="96" width="9" height="70" fill="#35a7ff" />
      <rect x="1128" y="143" width="9" height="23" fill="#35a7ff" />
      <rect x="1144" y="138" width="9" height="28" fill="#35a7ff" />
      <rect x="1160" y="99" width="9" height="67" fill="#35a7ff" />
      <rect x="1177" y="98" width="9" height="68" fill="#35a7ff" />
    </g>
    <rect x="1210" y="80" width="200" height="150" fill="#2a0a5c" stroke="#120034" strokeWidth="4" />
    <path d="M1212 82 H1408" stroke="#ff8dbb" strokeWidth="3" />
    <rect x="1220" y="90" width="180" height="130" fill="#05000f" />
    <g className="Monitor Monitor_1">
      <path d="M1228 148 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1228 161 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M1228 174 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
      <path d="M1241 123 v8 M1247 123 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1241 136 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.48" />
      <path d="M1241 149 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.61" />
      <path d="M1241 162 v8 M1247 162 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.74" />
      <path d="M1241 175 h7 M1241 179 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.87" />
      <path d="M1254 98 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1254 111 v8 M1260 111 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.46" />
      <path d="M1254 124 h7 M1254 128 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M1254 137 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M1254 150 h7 M1254 154 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
      <path d="M1254 163 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.89" />
      <path d="M1267 140 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1267 153 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M1267 166 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
      <path d="M1280 123 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1280 136 v8 M1286 136 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.48" />
      <path d="M1280 149 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.61" />
      <path d="M1280 162 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.74" />
      <path d="M1280 175 h7 M1280 179 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.87" />
      <path d="M1293 150 v8 M1299 150 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1293 163 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M1293 176 h7 M1293 180 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
      <path d="M1306 133 v8 M1312 133 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1306 146 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.46" />
      <path d="M1306 159 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M1306 172 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M1306 185 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
      <path d="M1306 198 v8 M1312 198 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.89" />
      <path d="M1319 131 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1319 144 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.48" />
      <path d="M1319 157 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.61" />
      <path d="M1319 170 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.74" />
      <path d="M1319 183 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.87" />
      <path d="M1332 98 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1332 111 h7 M1332 115 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M1345 124 v8 M1351 124 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1345 137 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.46" />
      <path d="M1345 150 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M1345 163 h7 M1345 167 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M1345 176 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
      <path d="M1345 189 h7 M1345 193 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.89" />
      <path d="M1358 123 v8 M1364 123 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1358 136 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M1371 124 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1371 137 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.48" />
      <path d="M1371 150 h7 M1371 154 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.61" />
      <path d="M1371 163 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.74" />
      <path d="M1371 176 v8 M1377 176 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.87" />
      <path d="M1384 106 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1384 119 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M1384 132 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
    </g>
    <rect x="1050" y="202" width="190" height="140" fill="#2a0a5c" stroke="#120034" strokeWidth="4" />
    <path d="M1052 204 H1238" stroke="#ff8dbb" strokeWidth="3" />
    <rect x="1060" y="212" width="170" height="120" fill="#05000f" />
    <g className="Monitor">
      <circle cx="1145.0" cy="274.4" r="36.0" fill="#FDDD88" />
      <rect x="1060" y="284.0" width="170" height="48.0" fill="#380552" />
      <path d="M1113.0 284.0 L1065.0 332M1121.0 284.0 L1085.0 332M1129.0 284.0 L1105.0 332M1137.0 284.0 L1125.0 332M1145.0 284.0 L1145.0 332M1153.0 284.0 L1165.0 332M1161.0 284.0 L1185.0 332M1169.0 284.0 L1205.0 332M1177.0 284.0 L1225.0 332" stroke="#ED277E" strokeWidth="2.5" />
    </g>
    <rect x="1252" y="252" width="158" height="170" fill="#2a0a5c" stroke="#120034" strokeWidth="4" />
    <path d="M1254 254 H1408" stroke="#ff8dbb" strokeWidth="3" />
    <rect x="1262" y="262" width="138" height="150" fill="#05000f" />
    <g className="Monitor">
      <path d="M1270 281 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1270 294 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M1283 279 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1283 292 v8 M1289 292 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.51" />
      <path d="M1283 305 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M1283 318 h7 M1283 322 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.84" />
      <path d="M1296 296 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1296 309 h7 M1296 313 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M1309 291 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1309 304 v8 M1315 304 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.46" />
      <path d="M1309 317 h7 M1309 321 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M1309 330 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M1309 343 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
      <path d="M1309 356 v8 M1315 356 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.89" />
      <path d="M1322 298 v8 M1328 298 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1322 311 h7 M1322 315 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M1335 294 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1335 307 h7 M1335 311 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.46" />
      <path d="M1335 320 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M1335 333 h7 M1335 337 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M1335 346 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
      <path d="M1335 359 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.89" />
      <path d="M1348 317 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1348 330 h7 M1348 334 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.51" />
      <path d="M1348 343 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M1348 356 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.84" />
      <path d="M1361 322 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1361 335 v8 M1367 335 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.51" />
      <path d="M1361 348 h7 M1361 352 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M1361 361 v8 M1367 361 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.84" />
      <path d="M1374 310 v8 M1380 310 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1374 323 v8 M1380 323 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.46" />
      <path d="M1374 336 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.57" />
      <path d="M1374 349 h7 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.68" />
      <path d="M1374 362 h7 M1374 366 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.78" />
      <path d="M1374 375 h7 M1374 379 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.89" />
      <path d="M1387 325 v8 M1393 325 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.35" />
      <path d="M1387 338 v8 M1393 338 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.48" />
      <path d="M1387 351 v8 M1393 351 v8" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.61" />
      <path d="M1387 364 v8 h7" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.74" />
      <path d="M1387 377 h7 M1387 381 h7 v5" fill="none" stroke="#7dff9b" strokeWidth="2.5" opacity="0.87" />
    </g>
    <rect x="1050" y="362" width="190" height="160" fill="#2a0a5c" stroke="#120034" strokeWidth="4" />
    <path d="M1052 364 H1238" stroke="#ff8dbb" strokeWidth="3" />
    <rect x="1060" y="372" width="170" height="140" fill="#05000f" />
    <g className="Monitor Monitor_1">
      <g transform="translate(1145.0 439.2) scale(0.8235294117647058)" fill="none" stroke="#35a7ff" strokeWidth="4">
        <path d="M-40 -20 Q-40 -66 0 -66 Q40 -66 40 -20 L34 30 L0 58 L-34 30Z M-40 -20 L0 -4 L40 -20 M0 -66 V58 M-34 30 L0 12 L34 30" />
      </g>
    </g>
    <rect x="1256" y="442" width="154" height="120" fill="#2a0a5c" stroke="#120034" strokeWidth="4" />
    <path d="M1258 444 H1408" stroke="#ff8dbb" strokeWidth="3" />
    <rect x="1266" y="452" width="134" height="100" fill="#05000f" />
    <g className="Monitor Monitor_2">
      <rect x="1269" y="501" width="10" height="45" fill="#ff8dbb" />
      <rect x="1286" y="523" width="10" height="23" fill="#ff8dbb" />
      <rect x="1302" y="506" width="10" height="40" fill="#ff8dbb" />
      <rect x="1319" y="521" width="10" height="25" fill="#ff8dbb" />
      <rect x="1336" y="516" width="10" height="30" fill="#ff8dbb" />
      <rect x="1353" y="506" width="10" height="40" fill="#ff8dbb" />
      <rect x="1370" y="492" width="10" height="54" fill="#ff8dbb" />
      <rect x="1386" y="525" width="10" height="21" fill="#ff8dbb" />
    </g>
    <path d="M130 560 C130 700 330 660 380 830" fill="none" stroke="#5a2a92" strokeWidth="10" />
    <path d="M290 520 C300 680 440 660 500 830" fill="none" stroke="#ED277E" strokeWidth="6" />
    <path d="M1320 560 C1320 620 1260 690 1180 700" fill="none" stroke="#5a2a92" strokeWidth="10" />
    <path d="M1140 520 C1140 580 1130 600 1130 640" fill="none" stroke="#35a7ff" strokeWidth="6" />
    <path d="M380 130 C410 130 400 60 430 34M1050 130 C1024 130 1030 60 1010 34" fill="none" stroke="#5a2a92" strokeWidth="8" />
  </svg>
);

/** The rider in the chair, with the cable that plugs into his helmet. */
export const Rider = () => (
  <svg viewBox={BOARD} aria-hidden="true">
    <defs>
      <linearGradient id="plugRA" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6b2a9c" />
        <stop offset=".45" stopColor="#380552" />
        <stop offset="1" stopColor="#1a0140" />
      </linearGradient>
      <linearGradient id="plugRPad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe9ae" />
        <stop offset=".22" stopColor="#DCA000" />
        <stop offset=".6" stopColor="#8a2a6b" />
        <stop offset="1" stopColor="#380552" />
      </linearGradient>
      <linearGradient id="plugRChrome" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#35a7ff" />
        <stop offset=".28" stopColor="#0b1266" />
        <stop offset=".3" stopColor="#073bee" />
        <stop offset=".46" stopColor="#ecf7fd" />
        <stop offset=".56" stopColor="#1a0a40" />
        <stop offset=".72" stopColor="#a721da" />
        <stop offset="1" stopColor="#2a0a5c" />
      </linearGradient>
      <linearGradient id="plugRHelm" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8d3fc4" />
        <stop offset=".4" stopColor="#3d0a66" />
        <stop offset="1" stopColor="#14012f" />
      </linearGradient>
      <linearGradient id="plugRScarf" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#b3125c" />
        <stop offset=".5" stopColor="#ED277E" />
        <stop offset="1" stopColor="#ff8dbb" />
      </linearGradient>
      <g id="plugRBack">
        <path d="M0 206 L58 208 L124 234 L112 316 L78 398 L76 444 L0 450Z" fill="url(#plugRA)" />
        <path d="M124 236 L112 316 L78 398 L62 392 L92 306 L98 230Z" fill="#120034" opacity=".5" />
        <path d="M0 404 L78 400 L80 430 L0 436Z" fill="#120034" />
        <path d="M0 410 L77 406 L77 412 L0 416Z" fill="#DCA000" />
        <path d="M34 214 L60 300 L46 398" fill="none" stroke="#120034" strokeWidth="4" />
        <path d="M96 268 L160 278 L152 304 L104 294Z" fill="#5a1078" stroke="#120034" strokeWidth="4" />
        <path d="M88 240 L168 246 L166 280 L96 272Z" fill="#a51d72" stroke="#120034" strokeWidth="4" />
        <path d="M66 208 L112 200 L160 214 L174 246 L90 246Z" fill="url(#plugRPad)" stroke="#120034" strokeWidth="4" />
        <path d="M68 208 L112 201 L159 215" fill="none" stroke="#fff5e9" strokeWidth="4" strokeLinejoin="round" />
      </g>
      <g id="plugRHelmH">
        <path d="M0 58 C40 58 64 86 66 126 L62 166 L44 198 L0 204Z" fill="url(#plugRHelm)" />
        <path d="M10 58 C46 62 64 90 66 126 L63 160" fill="none" stroke="#FDDD88" strokeWidth="5" />
        <path d="M44 120 L64 116 L62 160 L46 168Z" fill="url(#plugRChrome)" stroke="#120034" strokeWidth="3" />
        <path d="M0 168 L44 164 L34 186 L0 190Z" fill="#120034" />
      </g>
      <g id="plugHero">
        <use href="#plugRBack" />
        <use href="#plugRBack" transform="scale(-1 1)" />
        <circle cy="308" r="44" fill="#ED277E" />
        <path d="M-44 308 A44 44 0 0 1 44 308Z" fill="#FDDD88" />
        <path d="M-46 314 H46 M-46 326 H46 M-46 339 H46" stroke="#380552" strokeWidth="5" />
        <use href="#plugRHelmH" />
        <use href="#plugRHelmH" transform="scale(-1 1)" />
        <path d="M-7 50 L7 50 L11 150 L0 164 L-11 150Z" fill="#ED277E" stroke="#120034" strokeWidth="3" />
        <path d="M-3 64 H3 L4 142 H-4Z" fill="#FDDD88" />
        <path d="M20 214 C70 236 84 260 92 300 C100 340 84 360 96 396 L70 404 L52 392 C58 340 40 280 10 236Z" fill="url(#plugRScarf)" stroke="#120034" strokeWidth="3" />
        <path d="M-56 194 Q0 222 56 194 L62 216 Q0 248 -62 216Z" fill="#ED277E" />
        <path d="M-56 196 Q0 224 56 196" fill="none" stroke="#ff9cc4" strokeWidth="4" />
      </g>
      <linearGradient id="plugKChrome" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#35a7ff" />
        <stop offset="0.3" stopColor="#073bee" />
        <stop offset="0.46" stopColor="#ecf7fd" />
        <stop offset="0.58" stopColor="#1a0a40" />
        <stop offset="1" stopColor="#a721da" />
      </linearGradient>
      <linearGradient id="plugKPink" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ff7db0" />
        <stop offset="0.22" stopColor="#ED277E" />
        <stop offset="0.65" stopColor="#8b1268" />
        <stop offset="1" stopColor="#380552" />
      </linearGradient>
      <linearGradient id="plugKGold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe9ae" />
        <stop offset="0.3" stopColor="#DCA000" />
        <stop offset="1" stopColor="#8a2a6b" />
      </linearGradient>
    </defs>
    <ellipse cx="720" cy="800" rx="330" ry="50" fill="#ED277E" opacity=".25" />
    <g className="Contact-body">
    <g transform="translate(720 548) scale(.72)">
      <path d="M-190 300 L-214 250 H-120 V300Z M190 300 L214 250 H120 V300Z" fill="url(#plugKGold)" stroke="#120034" strokeWidth="5" />
      <path d="M-116 250 C-168 246 -200 250 -206 262 L-200 280 L-110 290Z M116 250 C168 246 200 250 206 262 L200 280 L110 290Z" fill="url(#plugRA)" stroke="#120034" strokeWidth="4" />
      <use href="#plugHero" />
      <path d="M-104 420 V322 Q-104 282 -70 282 H70 Q104 282 104 322 V420Z" fill="url(#plugKPink)" stroke="#120034" strokeWidth="6" />
      <path d="M-98 322 Q-98 288 -70 288 H70 Q98 288 98 322" fill="none" stroke="#FDDD88" strokeWidth="5" />
      <path d="M-60 310 V420 M0 310 V420 M60 310 V420" stroke="#380552" strokeWidth="6" />
    </g>
    </g>
    <g className="Contact-cable">
      <path d="M720 676 C742 760 860 700 930 740 S1090 780 1130 700" fill="none" stroke="#120034" strokeWidth="16" />
      <path d="M720 676 C742 760 860 700 930 740 S1090 780 1130 700" fill="none" stroke="#35a7ff" strokeWidth="9" />
      <path className="Contact-pulse" d="M720 676 C742 760 860 700 930 740 S1090 780 1130 700" fill="none" stroke="#ecf7fd" strokeWidth="4" strokeDasharray="16 60" />
      <circle cx="720" cy="672" r="13" fill="url(#plugKChrome)" stroke="#120034" strokeWidth="4" />
    </g>
    <path d="M1086 640 H1180 V740 H1086Z" fill="url(#plugKPink)" stroke="#120034" strokeWidth="5" />
    <path d="M1100 662 H1166 M1100 678 H1166" stroke="#120034" strokeWidth="6" />
    <circle className="Monitor" cx="1108" cy="712" r="8" fill="#7dff9b" />
    <circle cx="1134" cy="712" r="8" fill="#FDDD88" />
  </svg>
);
