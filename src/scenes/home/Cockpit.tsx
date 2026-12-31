// Generated from the "Scena-1b-HUD" board in Claude Design.

/** The fairing and handlebars seen by the rider; the HUD is placed on the glass. */
const Cockpit = () => (
  <svg viewBox="0 0 1440 810" className="Home-cockpit" aria-hidden="true">
    <defs>
    <linearGradient id="cBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7db0"/>
    <stop offset=".22" stopColor="#ED277E"/>
    <stop offset=".65" stopColor="#8b1268"/>
    <stop offset="1" stopColor="#380552"/></linearGradient>
    <linearGradient id="cChrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#35a7ff"/>
    <stop offset=".3" stopColor="#073bee"/>
    <stop offset=".46" stopColor="#ecf7fd"/>
    <stop offset=".58" stopColor="#1a0a40"/>
    <stop offset="1" stopColor="#a721da"/></linearGradient>
    <linearGradient id="cGlove" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d3fc4"/>
    <stop offset=".6" stopColor="#3d0a66"/>
    <stop offset="1" stopColor="#1a0140"/></linearGradient>
    <linearGradient id="cPad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9ae"/>
    <stop offset=".3" stopColor="#DCA000"/>
    <stop offset="1" stopColor="#8a2a6b"/></linearGradient>
    <linearGradient id="cGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120034" stopOpacity=".5"/>
    <stop offset="1" stopColor="#120034" stopOpacity=".25"/></linearGradient>
    <g id="cHalf">
    <path d="M0 640 L250 628 L430 596 L560 650 L600 740 L560 830 L0 830Z" fill="url(#cBody)"/>
    <path d="M0 640 L250 628 L430 596 L560 650 L600 740" fill="none" stroke="#FDDD88" strokeWidth="5" strokeLinejoin="round"/>
    <path d="M0 664 L240 652 L300 690 L280 830 L0 830Z" fill="#120034"/>
    <path d="M0 664 L240 652 L300 690 L280 830" fill="none" stroke="#ff7db0" strokeWidth="3"/>
    <path d="M340 662 L500 648 L536 690 L380 712Z" fill="#1a0140" opacity=".6"/>
    <path d="M366 676 L506 660 M376 690 L518 675" stroke="#ff7db0" strokeWidth="3"/>
    {/* bar, grip, glove */}
    <path d="M250 760 L480 716 L486 752 L262 800Z" fill="url(#cChrome)" stroke="#120034" strokeWidth="4"/>
    <path d="M470 706 L716 672 L722 726 L478 762Z" fill="#160338" stroke="#120034" strokeWidth="4"/>
    <path d="M702 668 L724 665 L732 730 L710 733Z" fill="#35a7ff"/>
    <path d="M494 692 L540 660 L680 644 Q700 650 700 672 L706 706 L700 760 L640 830 L520 830 L496 780Z" fill="url(#cGlove)" stroke="#120034" strokeWidth="5"/>
    <path d="M494 692 L540 660 L680 644 Q700 650 700 670" fill="none" stroke="#ff9cc4" strokeWidth="5"/>
    <path d="M534 668 L528 722 M578 662 L574 716 M624 655 L622 710 M668 650 L668 704" stroke="#120034" strokeWidth="6"/>
    <path d="M520 700 L686 680 L692 722 L524 746Z" fill="url(#cPad)" stroke="#120034" strokeWidth="4"/>
    <path d="M496 716 Q462 716 456 738 Q462 764 504 766Z" fill="#5a2a92" stroke="#120034" strokeWidth="4"/>
    <path d="M520 790 L664 772 L640 830 L520 830Z" fill="#DCA000"/>
    </g>
    </defs>
    <path d="M150 662 L196 150 Q206 40 330 34 L1110 34 Q1234 40 1244 150 L1290 662Z" fill="url(#cGlass)"/>
    <path d="M300 34 L470 34 L250 640 L158 640 L170 480Z" fill="#c0d8fc" opacity=".08"/>
    <path d="M510 34 L550 34 L330 640 L290 640Z" fill="#c0d8fc" opacity=".08"/>
    <path d="M150 662 L196 150 Q206 40 330 34 L1110 34 Q1234 40 1244 150 L1290 662" fill="none" stroke="#120034" strokeWidth="16"/>
    <path d="M150 662 L196 150 Q206 40 330 34 L1110 34 Q1234 40 1244 150 L1290 662" fill="none" stroke="#c0d8fc" strokeWidth="6"/>
    <g transform="translate(720 0)"><use href="#cHalf"/>
    <use href="#cHalf" transform="scale(-1 1)"/>
    <g fill="none"><circle cy="762" r="72" fill="#0a0020" stroke="url(#cChrome)" strokeWidth="9"/>
    <path d="M-41 792 A50 50 0 1 1 41 792" stroke="#7216a1" strokeWidth="10"/>
    <path d="M-41 792 A50 50 0 0 1 18 716" stroke="#ED277E" strokeWidth="10"/>
    <path d="M0 764 L22 722" stroke="#FDDD88" strokeWidth="6" strokeLinecap="round"/>
    <circle cx="-168" cy="766" r="46" fill="#0a0020" stroke="url(#cChrome)" strokeWidth="7"/>
    <path d="M-196 776 A30 30 0 0 1 -146 746" stroke="#35a7ff" strokeWidth="8"/>
    <path d="M-168 768 L-150 750" stroke="#FDDD88" strokeWidth="5" strokeLinecap="round"/>
    <circle cx="168" cy="766" r="46" fill="#0a0020" stroke="url(#cChrome)" strokeWidth="7"/>
    <path d="M140 776 A30 30 0 0 1 172 736" stroke="#35a7ff" strokeWidth="8"/>
    <path d="M168 768 L170 744" stroke="#FDDD88" strokeWidth="5" strokeLinecap="round"/></g></g>
  </svg>
);

export default Cockpit;
