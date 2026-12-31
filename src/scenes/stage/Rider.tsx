// Generated from the "Motocyklista" board in Claude Design.
import './Rider.css';

/** The hoverbike rider, seen from behind. */
const Rider = () => (
  <svg viewBox="0 0 800 820" className="Rider" aria-hidden="true">
    <defs>
    <linearGradient id="rA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6b2a9c"/>
    <stop offset=".45" stopColor="#380552"/>
    <stop offset="1" stopColor="#1a0140"/></linearGradient>
    <linearGradient id="rB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2a0a5c"/>
    <stop offset="1" stopColor="#0d0126"/></linearGradient>
    <linearGradient id="rPad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9ae"/>
    <stop offset=".22" stopColor="#DCA000"/>
    <stop offset=".6" stopColor="#8a2a6b"/>
    <stop offset="1" stopColor="#380552"/></linearGradient>
    <linearGradient id="rChrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#35a7ff"/>
    <stop offset=".28" stopColor="#0b1266"/>
    <stop offset=".3" stopColor="#073bee"/>
    <stop offset=".46" stopColor="#ecf7fd"/>
    <stop offset=".56" stopColor="#1a0a40"/>
    <stop offset=".72" stopColor="#a721da"/>
    <stop offset="1" stopColor="#2a0a5c"/></linearGradient>
    <linearGradient id="rBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7db0"/>
    <stop offset=".2" stopColor="#ED277E"/>
    <stop offset=".62" stopColor="#8b1268"/>
    <stop offset="1" stopColor="#380552"/></linearGradient>
    <linearGradient id="rCowl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7216a1"/>
    <stop offset="1" stopColor="#23084f"/></linearGradient>
    <linearGradient id="rLeg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9444cf"/>
    <stop offset="1" stopColor="#2f0a63"/></linearGradient>
    <linearGradient id="rGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c0d8fc" stopOpacity=".6"/>
    <stop offset="1" stopColor="#35a7ff" stopOpacity=".12"/></linearGradient>
    <linearGradient id="rHelm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d3fc4"/>
    <stop offset=".4" stopColor="#3d0a66"/>
    <stop offset="1" stopColor="#14012f"/></linearGradient>
    <linearGradient id="rScarf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b3125c"/>
    <stop offset=".5" stopColor="#ED277E"/>
    <stop offset="1" stopColor="#ff8dbb"/></linearGradient>
    <radialGradient id="rHot"><stop offset="0" stopColor="#fffbe9"/>
    <stop offset=".3" stopColor="#FDDD88"/>
    <stop offset=".62" stopColor="#ED277E"/>
    <stop offset="1" stopColor="#4b0668"/></radialGradient>
    <radialGradient id="rGlow"><stop offset="0" stopColor="#ED277E" stopOpacity=".75"/>
    <stop offset="1" stopColor="#ED277E" stopOpacity="0"/></radialGradient>
    <radialGradient id="rGlowB"><stop offset="0" stopColor="#35a7ff" stopOpacity=".7"/>
    <stop offset="1" stopColor="#35a7ff" stopOpacity="0"/></radialGradient>
    <g id="rFar">
      {/* fairing, nose and glass, ahead of the rider */}
      <path d="M0 176 C70 178 118 206 150 268 L176 336 L0 336Z" fill="url(#rGlass)" stroke="#c0d8fc" strokeWidth="3"/>
      <path d="M96 206 L132 262 L150 318 L120 318 L104 262Z" fill="#fff" opacity=".22"/>
      <path d="M0 322 L176 322 L232 366 L250 420 L206 492 L110 520 L0 520Z" fill="url(#rCowl)"/>
      <path d="M176 322 L232 366 L250 420" fill="none" stroke="#FDDD88" strokeWidth="4" strokeLinejoin="round"/>
      <path d="M168 380 L236 398 L204 480 L150 498Z" fill="#1a0140" opacity=".55"/>
      <path d="M182 398 l40 9 M176 418 l40 9 M171 438 l37 8 M166 458 l33 7" stroke="#ff7db0" strokeWidth="3" opacity=".7"/>
      {/* mirror */}
      <path d="M170 326 L214 282" stroke="#1a0140" strokeWidth="8"/>
      <path d="M196 262 L254 250 L262 276 L212 292Z" fill="url(#rChrome)" stroke="#120034" strokeWidth="3"/>
    </g>
    <g id="rNear">
      {/* strut and side lifter */}
      <path d="M60 540 L214 512 L214 552 L70 590Z" fill="url(#rA)"/>
      <path d="M60 540 L214 512" stroke="#ff7db0" strokeWidth="3"/>
      <path d="M204 482 L236 456 L296 456 L326 486 L332 588 L304 634 L228 634 L202 594Z" fill="url(#rBody)" stroke="#120034" strokeWidth="4"/>
      <path d="M206 482 L237 457 L296 457 L325 486" fill="none" stroke="#FDDD88" strokeWidth="5" strokeLinejoin="round"/>
      <path d="M296 457 L372 414 L346 500 L329 520Z" fill="url(#rA)" stroke="#120034" strokeWidth="3"/>
      <path d="M297 457 L372 414" stroke="#FDDD88" strokeWidth="4"/>
      <path d="M346 446 L372 414 L362 446Z" fill="#35a7ff"/>
      <ellipse cx="266" cy="566" rx="49" ry="53" fill="#0d0126"/>
      <ellipse cx="266" cy="566" rx="43" ry="47" fill="url(#rChrome)"/>
      <ellipse cx="266" cy="567" rx="32" ry="35" fill="#0d0126"/>
      <ellipse cx="266" cy="568" rx="26" ry="29" fill="url(#rHot)"/>
      <path d="M240 480 H292" stroke="#0d0126" strokeWidth="6" strokeLinecap="round"/>
    <path d="M240 492 H292" stroke="#0d0126" strokeWidth="6" strokeLinecap="round" opacity=".6"/>
      {/* leg */}
      <path d="M20 424 L74 420 C120 420 164 432 190 456 C202 472 196 496 180 506 L112 516 L40 506Z" fill="url(#rLeg)" stroke="#120034" strokeWidth="4"/>
      <path d="M78 424 C122 424 160 434 186 458" fill="none" stroke="#ff9cc4" strokeWidth="4"/>
      <path d="M124 478 L188 466 L186 540 L172 604 L126 604 L118 540Z" fill="url(#rB)"/>
      <path d="M142 446 L186 450 L198 480 L182 512 L146 504Z" fill="url(#rPad)" stroke="#120034" strokeWidth="4"/>
      <path d="M128 528 L182 520 M127 546 L180 539" stroke="#5a2a92" strokeWidth="5"/>
      <path d="M116 588 L178 588 L190 640 L182 654 L112 654 L108 634Z" fill="#1d0647" stroke="#120034" strokeWidth="3"/>
      <path d="M109 640 H188 L182 654 H112Z" fill="#DCA000"/>
      {/* arm */}
      <path d="M116 232 C156 236 190 268 206 306 L216 336 L178 362 C150 330 126 300 104 296Z" fill="url(#rA)"/>
      <path d="M150 246 C178 262 198 288 208 314" fill="none" stroke="#FDDD88" strokeWidth="4"/>
      <path d="M172 318 L212 304 L226 334 L204 364 L176 354Z" fill="url(#rPad)" stroke="#120034" strokeWidth="4"/>
      <path d="M196 336 L236 330 L240 364 L200 372Z" fill="url(#rB)"/>
      <path d="M222 326 L250 322 Q262 324 262 338 L260 364 Q256 374 244 374 L226 372Z" fill="#2c0b57" stroke="#120034" strokeWidth="3"/>
      <path d="M232 334 H257 M231 346 H257 M230 358 H256" stroke="#8d3fc4" strokeWidth="4"/>
      <path d="M258 338 H288 V358 H258Z" fill="#120034"/>
    <path d="M286 336 H293 V360 H286Z" fill="#35a7ff"/>
    </g>
    <g id="rBack">
      <path d="M0 206 L58 208 L124 234 L112 316 L78 398 L76 444 L0 450Z" fill="url(#rA)"/>
      <path d="M124 236 L112 316 L78 398 L62 392 L92 306 L98 230Z" fill="#120034" opacity=".5"/>
      <path d="M0 404 L78 400 L80 430 L0 436Z" fill="#120034"/>
    <path d="M0 410 L77 406 L77 412 L0 416Z" fill="#DCA000"/>
      <path d="M34 214 L60 300 L46 398" fill="none" stroke="#120034" strokeWidth="4"/>
      {/* layered shoulder plates */}
      <path d="M96 268 L160 278 L152 304 L104 294Z" fill="#5a1078" stroke="#120034" strokeWidth="4"/>
      <path d="M88 240 L168 246 L166 280 L96 272Z" fill="#a51d72" stroke="#120034" strokeWidth="4"/>
      <path d="M66 208 L112 200 L160 214 L174 246 L90 246Z" fill="url(#rPad)" stroke="#120034" strokeWidth="4"/>
      <path d="M68 208 L112 201 L159 215" fill="none" stroke="#fff5e9" strokeWidth="4" strokeLinejoin="round"/>
    </g>
    <g id="rTail">
      <path d="M0 452 L58 456 L86 492 L104 566 L78 594 L0 600" fill="url(#rBody)" stroke="#120034" strokeWidth="4"/>
      <path d="M0 452 L58 456 L72 480 L0 486Z" fill="#120034"/>
      <path d="M0 500 L84 494 L88 514 L0 522Z" fill="#fff5e9"/>
    <path d="M0 503 L82 497 L85 511 L0 518Z" fill="#ff4d97"/>
    </g>
    <g id="rNoz">
      <path d="M0 556 L56 562 L96 602 L102 660 L66 716 L0 730" fill="url(#rChrome)" stroke="#120034" strokeWidth="5"/>
    </g>
    <g id="rHelmH">
      <path d="M0 58 C40 58 64 86 66 126 L62 166 L44 198 L0 204Z" fill="url(#rHelm)"/>
      <path d="M10 58 C46 62 64 90 66 126 L63 160" fill="none" stroke="#FDDD88" strokeWidth="5"/>
      <path d="M44 120 L64 116 L62 160 L46 168Z" fill="url(#rChrome)" stroke="#120034" strokeWidth="3"/>
      <path d="M0 168 L44 164 L34 186 L0 190Z" fill="#120034"/>
    </g>
    </defs>
    <ellipse className="r-pulse" cx="400" cy="660" rx="330" ry="150" fill="url(#rGlow)"/>
    <g transform="translate(400 0)">
      <use href="#rFar"/>
    <use href="#rFar" transform="scale(-1 1)"/>
      <path d="M-26 336 H26" stroke="#120034" strokeWidth="10"/>
      <use href="#rNear"/>
    <use href="#rNear" transform="scale(-1 1)"/>
      <use href="#rTail"/>
    <use href="#rTail" transform="scale(-1 1)"/>
      <use href="#rNoz"/>
    <use href="#rNoz" transform="scale(-1 1)"/>
      <ellipse cy="644" rx="78" ry="66" fill="#0d0126"/>
      <ellipse cy="645" rx="66" ry="55" fill="none" stroke="#7216a1" strokeWidth="5"/>
      <ellipse className="r-pulse" cy="646" rx="56" ry="46" fill="url(#rHot)"/>
      <path d="M-70 646 H70 M0 584 V706" stroke="#0d0126" strokeWidth="5"/>
      <use href="#rBack"/>
    <use href="#rBack" transform="scale(-1 1)"/>
      {/* striped sun on the jacket, taken from the page */}
      <circle cy="308" r="44" fill="#ED277E"/>
    <path d="M-44 308 A44 44 0 0 1 44 308Z" fill="#FDDD88"/>
      <path d="M-46 314 H46 M-46 326 H46 M-46 339 H46" stroke="#380552" strokeWidth="5"/>
      <use href="#rHelmH"/>
    <use href="#rHelmH" transform="scale(-1 1)"/>
      <path d="M-7 50 L7 50 L11 150 L0 164 L-11 150Z" fill="#ED277E" stroke="#120034" strokeWidth="3"/>
      <path className="r-pulse" d="M-3 64 H3 L4 142 H-4Z" fill="#FDDD88"/>
      <g className="r-scarf">
        <path d="M20 214 C70 236 96 220 134 262 C166 298 212 262 262 300 L244 318 L254 336 C206 310 168 340 128 304 C90 268 60 262 10 236Z" fill="url(#rScarf)"/>
        <path d="M24 226 C70 250 96 240 132 282 C164 312 206 288 246 312" fill="none" stroke="#7a0b48" strokeWidth="3" opacity=".7"/>
      </g>
      <path d="M-56 194 Q0 222 56 194 L62 216 Q0 248 -62 216Z" fill="#ED277E"/>
    <path d="M-56 196 Q0 224 56 196" fill="none" stroke="#ff9cc4" strokeWidth="4"/>
    </g>
  </svg>
);

export default Rider;
