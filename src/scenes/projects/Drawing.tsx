// Generated from the "Scena-4-Projekty" board in Claude Design, split into layers that move separately.

const BOARD = '0 0 1440 810';

/** Night city with neon signs and flying cars. */
export const City = () => (
  <svg viewBox={BOARD} aria-hidden="true">
    <defs>
      <linearGradient id="cityNight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#120034" />
        <stop offset="0.4" stopColor="#380552" />
        <stop offset="0.8" stopColor="#a01f78" />
        <stop offset="1" stopColor="#ED277E" />
      </linearGradient>
      <radialGradient id="cityHaze">
        <stop offset="0" stopColor="#ff8dbb" stopOpacity=".5" />
        <stop offset="1" stopColor="#ED277E" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="1440" height="810" fill="url(#cityNight)" />
    <circle cx="1180" cy="330" r="380" fill="url(#cityHaze)" />
    <path d="M0 810 V250 H90 V810Z" fill="#3a0860" />
    <path d="M0 250 H90" stroke="#8d3fc4" strokeWidth="3" />
    <path d="M26 288h8v9h-8zM10 308h8v9h-8zM26 328h8v9h-8zM58 328h8v9h-8zM10 388h8v9h-8zM58 388h8v9h-8zM42 408h8v9h-8zM10 428h8v9h-8zM42 428h8v9h-8zM74 428h8v9h-8zM26 448h8v9h-8zM10 508h8v9h-8zM58 508h8v9h-8zM26 528h8v9h-8zM10 548h8v9h-8zM42 548h8v9h-8zM58 548h8v9h-8zM58 588h8v9h-8zM10 608h8v9h-8zM26 608h8v9h-8zM74 608h8v9h-8zM42 628h8v9h-8zM58 628h8v9h-8zM58 668h8v9h-8zM74 688h8v9h-8zM10 708h8v9h-8z" fill="#b3478f" />
    <path d="M58 288h8v9h-8zM58 308h8v9h-8zM74 308h8v9h-8zM42 328h8v9h-8zM74 328h8v9h-8zM26 348h8v9h-8zM58 348h8v9h-8zM74 348h8v9h-8zM42 368h8v9h-8zM74 388h8v9h-8zM74 448h8v9h-8zM58 468h8v9h-8zM42 508h8v9h-8zM10 528h8v9h-8zM42 528h8v9h-8zM26 548h8v9h-8zM42 568h8v9h-8zM74 568h8v9h-8zM10 588h8v9h-8zM10 648h8v9h-8zM58 648h8v9h-8zM58 708h8v9h-8z" fill="#8d3fc4" />
    <path d="M100 810 V190 H170 V810Z" fill="#3a0860" />
    <path d="M100 190 H170" stroke="#8d3fc4" strokeWidth="3" />
    <path d="M126 208h8v9h-8zM110 328h8v9h-8zM110 368h8v9h-8zM126 368h8v9h-8zM142 408h8v9h-8zM110 488h8v9h-8zM126 488h8v9h-8zM110 548h8v9h-8zM142 548h8v9h-8zM110 608h8v9h-8zM110 668h8v9h-8zM142 708h8v9h-8z" fill="#b3478f" />
    <path d="M110 388h8v9h-8zM110 408h8v9h-8zM126 428h8v9h-8zM142 428h8v9h-8zM142 468h8v9h-8zM126 648h8v9h-8zM142 648h8v9h-8z" fill="#8d3fc4" />
    <path d="M180 810 V300 H290 V810Z" fill="#3a0860" />
    <path d="M180 300 H290" stroke="#8d3fc4" strokeWidth="3" />
    <path d="M206 318h8v9h-8zM238 318h8v9h-8zM270 318h8v9h-8zM190 338h8v9h-8zM254 338h8v9h-8zM270 338h8v9h-8zM206 358h8v9h-8zM254 358h8v9h-8zM270 378h8v9h-8zM222 398h8v9h-8zM190 418h8v9h-8zM254 418h8v9h-8zM222 478h8v9h-8zM254 478h8v9h-8zM238 518h8v9h-8zM254 538h8v9h-8zM254 578h8v9h-8zM270 578h8v9h-8zM238 598h8v9h-8zM254 598h8v9h-8zM238 618h8v9h-8zM222 698h8v9h-8zM254 698h8v9h-8zM190 718h8v9h-8z" fill="#b3478f" />
    <path d="M206 338h8v9h-8zM254 378h8v9h-8zM238 418h8v9h-8zM270 458h8v9h-8zM270 498h8v9h-8zM190 518h8v9h-8zM206 538h8v9h-8zM222 538h8v9h-8zM206 558h8v9h-8zM238 558h8v9h-8zM254 558h8v9h-8zM206 578h8v9h-8zM222 618h8v9h-8zM270 618h8v9h-8zM238 638h8v9h-8zM270 638h8v9h-8zM190 658h8v9h-8zM190 678h8v9h-8z" fill="#8d3fc4" />
    <path d="M420 810 V230 H500 V810Z" fill="#3a0860" />
    <path d="M420 230 H500" stroke="#8d3fc4" strokeWidth="3" />
    <path d="M446 248h8v9h-8zM446 288h8v9h-8zM446 308h8v9h-8zM462 308h8v9h-8zM446 328h8v9h-8zM430 408h8v9h-8zM478 448h8v9h-8zM430 468h8v9h-8zM430 548h8v9h-8zM446 548h8v9h-8zM462 568h8v9h-8zM478 588h8v9h-8zM446 608h8v9h-8zM462 668h8v9h-8zM462 688h8v9h-8zM478 688h8v9h-8z" fill="#b3478f" />
    <path d="M430 268h8v9h-8zM478 268h8v9h-8zM430 288h8v9h-8zM478 308h8v9h-8zM446 348h8v9h-8zM430 368h8v9h-8zM478 368h8v9h-8zM446 408h8v9h-8zM478 408h8v9h-8zM446 468h8v9h-8zM462 468h8v9h-8zM478 488h8v9h-8zM462 508h8v9h-8zM478 528h8v9h-8zM462 548h8v9h-8zM430 608h8v9h-8zM478 608h8v9h-8zM462 628h8v9h-8zM430 668h8v9h-8zM446 708h8v9h-8z" fill="#8d3fc4" />
    <path d="M520 810 V320 H640 V810Z" fill="#3a0860" />
    <path d="M520 320 H640" stroke="#8d3fc4" strokeWidth="3" />
    <path d="M594 338h8v9h-8zM578 358h8v9h-8zM626 358h8v9h-8zM562 398h8v9h-8zM594 398h8v9h-8zM610 398h8v9h-8zM530 438h8v9h-8zM530 458h8v9h-8zM562 458h8v9h-8zM594 458h8v9h-8zM594 478h8v9h-8zM594 498h8v9h-8zM626 498h8v9h-8zM530 538h8v9h-8zM530 638h8v9h-8zM578 678h8v9h-8zM610 678h8v9h-8zM562 698h8v9h-8zM594 698h8v9h-8zM626 698h8v9h-8zM578 718h8v9h-8z" fill="#b3478f" />
    <path d="M626 338h8v9h-8zM530 418h8v9h-8zM546 418h8v9h-8zM562 418h8v9h-8zM626 418h8v9h-8zM546 438h8v9h-8zM562 438h8v9h-8zM578 438h8v9h-8zM610 438h8v9h-8zM610 458h8v9h-8zM626 478h8v9h-8zM530 498h8v9h-8zM562 538h8v9h-8zM594 538h8v9h-8zM530 558h8v9h-8zM626 558h8v9h-8zM546 578h8v9h-8zM578 578h8v9h-8zM530 618h8v9h-8zM626 618h8v9h-8zM626 638h8v9h-8zM530 658h8v9h-8zM546 678h8v9h-8zM610 698h8v9h-8zM562 718h8v9h-8zM610 718h8v9h-8z" fill="#8d3fc4" />
    <path d="M660 810 V200 H730 V810Z" fill="#3a0860" />
    <path d="M660 200 H730" stroke="#8d3fc4" strokeWidth="3" />
    <path d="M686 238h8v9h-8zM686 258h8v9h-8zM702 258h8v9h-8zM686 278h8v9h-8zM670 338h8v9h-8zM702 338h8v9h-8zM702 358h8v9h-8zM702 378h8v9h-8zM702 458h8v9h-8zM686 498h8v9h-8zM686 518h8v9h-8zM670 558h8v9h-8zM686 558h8v9h-8zM686 578h8v9h-8zM670 598h8v9h-8zM686 618h8v9h-8zM670 638h8v9h-8zM686 638h8v9h-8zM686 678h8v9h-8zM670 698h8v9h-8zM702 718h8v9h-8z" fill="#b3478f" />
    <path d="M670 278h8v9h-8zM686 298h8v9h-8zM702 298h8v9h-8zM686 338h8v9h-8zM686 378h8v9h-8zM670 398h8v9h-8zM670 418h8v9h-8zM670 458h8v9h-8zM702 518h8v9h-8zM670 618h8v9h-8zM670 658h8v9h-8zM686 658h8v9h-8zM670 718h8v9h-8z" fill="#8d3fc4" />
    <path d="M760 810 V280 H860 V810Z" fill="#3a0860" />
    <path d="M760 280 H860" stroke="#8d3fc4" strokeWidth="3" />
    <path d="M818 298h8v9h-8zM770 318h8v9h-8zM770 338h8v9h-8zM818 358h8v9h-8zM770 398h8v9h-8zM802 398h8v9h-8zM802 418h8v9h-8zM834 418h8v9h-8zM770 458h8v9h-8zM834 458h8v9h-8zM802 478h8v9h-8zM834 478h8v9h-8zM818 498h8v9h-8zM834 498h8v9h-8zM786 538h8v9h-8zM802 538h8v9h-8zM786 558h8v9h-8zM802 578h8v9h-8zM818 598h8v9h-8zM786 638h8v9h-8zM770 658h8v9h-8zM802 678h8v9h-8zM770 698h8v9h-8zM786 698h8v9h-8zM786 718h8v9h-8zM802 718h8v9h-8z" fill="#8d3fc4" />
    <path d="M834 298h8v9h-8zM786 418h8v9h-8zM802 438h8v9h-8zM818 438h8v9h-8zM818 458h8v9h-8zM770 478h8v9h-8zM834 538h8v9h-8zM818 578h8v9h-8zM834 658h8v9h-8zM786 678h8v9h-8zM834 678h8v9h-8z" fill="#b3478f" />
    <path d="M880 810 V170 H960 V810Z" fill="#3a0860" />
    <path d="M880 170 H960" stroke="#8d3fc4" strokeWidth="3" />
    <path d="M906 188h8v9h-8zM922 228h8v9h-8zM938 228h8v9h-8zM922 248h8v9h-8zM938 248h8v9h-8zM906 288h8v9h-8zM906 308h8v9h-8zM938 308h8v9h-8zM890 328h8v9h-8zM906 388h8v9h-8zM922 388h8v9h-8zM906 408h8v9h-8zM922 408h8v9h-8zM938 448h8v9h-8zM890 508h8v9h-8zM906 508h8v9h-8zM938 508h8v9h-8zM922 528h8v9h-8zM922 548h8v9h-8zM890 588h8v9h-8zM906 588h8v9h-8zM922 588h8v9h-8zM906 608h8v9h-8zM922 628h8v9h-8zM890 648h8v9h-8zM938 688h8v9h-8zM890 708h8v9h-8z" fill="#b3478f" />
    <path d="M906 268h8v9h-8zM922 288h8v9h-8zM890 348h8v9h-8zM922 348h8v9h-8zM890 368h8v9h-8zM906 428h8v9h-8zM922 448h8v9h-8zM922 468h8v9h-8zM890 488h8v9h-8zM906 488h8v9h-8zM938 488h8v9h-8zM938 548h8v9h-8zM890 628h8v9h-8zM906 628h8v9h-8zM938 648h8v9h-8zM938 668h8v9h-8zM890 688h8v9h-8z" fill="#8d3fc4" />
    <path d="M980 810 V260 H1090 V810Z" fill="#3a0860" />
    <path d="M980 260 H1090" stroke="#8d3fc4" strokeWidth="3" />
    <path d="M990 278h8v9h-8zM1070 278h8v9h-8zM990 298h8v9h-8zM1054 318h8v9h-8zM1038 358h8v9h-8zM990 378h8v9h-8zM1054 418h8v9h-8zM990 438h8v9h-8zM1006 438h8v9h-8zM1038 458h8v9h-8zM1022 478h8v9h-8zM1070 498h8v9h-8zM990 518h8v9h-8zM1070 518h8v9h-8zM1022 558h8v9h-8zM1022 578h8v9h-8zM1070 578h8v9h-8zM1054 598h8v9h-8zM1070 598h8v9h-8zM1070 658h8v9h-8zM1054 678h8v9h-8z" fill="#8d3fc4" />
    <path d="M1022 298h8v9h-8zM1054 298h8v9h-8zM1070 298h8v9h-8zM1070 318h8v9h-8zM1054 338h8v9h-8zM1070 338h8v9h-8zM990 358h8v9h-8zM1006 358h8v9h-8zM1006 378h8v9h-8zM990 398h8v9h-8zM1054 398h8v9h-8zM1038 438h8v9h-8zM1006 458h8v9h-8zM1022 498h8v9h-8zM1054 498h8v9h-8zM1006 518h8v9h-8zM990 538h8v9h-8zM990 558h8v9h-8zM1054 558h8v9h-8zM990 578h8v9h-8zM1006 578h8v9h-8zM1022 598h8v9h-8zM1006 658h8v9h-8zM1006 678h8v9h-8zM1038 678h8v9h-8z" fill="#b3478f" />
    <path d="M1110 810 V140 H1190 V810Z" fill="#3a0860" />
    <path d="M1110 140 H1190" stroke="#8d3fc4" strokeWidth="3" />
    <path d="M1152 158h8v9h-8zM1120 178h8v9h-8zM1136 178h8v9h-8zM1120 198h8v9h-8zM1120 218h8v9h-8zM1136 218h8v9h-8zM1152 258h8v9h-8zM1152 278h8v9h-8zM1152 318h8v9h-8zM1120 338h8v9h-8zM1136 338h8v9h-8zM1120 358h8v9h-8zM1136 358h8v9h-8zM1152 358h8v9h-8zM1168 378h8v9h-8zM1168 438h8v9h-8zM1136 458h8v9h-8zM1168 498h8v9h-8zM1136 518h8v9h-8zM1152 518h8v9h-8zM1136 558h8v9h-8zM1120 578h8v9h-8zM1120 618h8v9h-8zM1152 618h8v9h-8zM1168 618h8v9h-8zM1120 678h8v9h-8zM1136 698h8v9h-8zM1152 698h8v9h-8zM1120 718h8v9h-8zM1136 718h8v9h-8z" fill="#b3478f" />
    <path d="M1136 198h8v9h-8zM1168 218h8v9h-8zM1120 238h8v9h-8zM1168 318h8v9h-8zM1120 458h8v9h-8zM1120 478h8v9h-8zM1168 478h8v9h-8zM1152 498h8v9h-8zM1120 518h8v9h-8zM1168 558h8v9h-8zM1120 638h8v9h-8zM1136 658h8v9h-8zM1152 658h8v9h-8zM1168 678h8v9h-8zM1168 698h8v9h-8zM1168 718h8v9h-8z" fill="#8d3fc4" />
    <path d="M1210 810 V240 H1320 V810Z" fill="#3a0860" />
    <path d="M1210 240 H1320" stroke="#8d3fc4" strokeWidth="3" />
    <path d="M1236 258h8v9h-8zM1252 258h8v9h-8zM1300 258h8v9h-8zM1236 298h8v9h-8zM1252 298h8v9h-8zM1268 298h8v9h-8zM1284 298h8v9h-8zM1252 378h8v9h-8zM1284 418h8v9h-8zM1300 418h8v9h-8zM1268 478h8v9h-8zM1284 518h8v9h-8zM1300 518h8v9h-8zM1236 558h8v9h-8zM1268 558h8v9h-8zM1300 558h8v9h-8zM1236 578h8v9h-8zM1284 618h8v9h-8zM1300 638h8v9h-8zM1284 658h8v9h-8zM1284 678h8v9h-8zM1252 698h8v9h-8z" fill="#b3478f" />
    <path d="M1268 258h8v9h-8zM1220 278h8v9h-8zM1252 318h8v9h-8zM1268 338h8v9h-8zM1300 338h8v9h-8zM1220 358h8v9h-8zM1252 358h8v9h-8zM1284 378h8v9h-8zM1236 398h8v9h-8zM1284 398h8v9h-8zM1220 418h8v9h-8zM1236 418h8v9h-8zM1252 418h8v9h-8zM1268 418h8v9h-8zM1252 438h8v9h-8zM1300 458h8v9h-8zM1236 498h8v9h-8zM1284 498h8v9h-8zM1252 518h8v9h-8zM1268 518h8v9h-8zM1220 538h8v9h-8zM1252 538h8v9h-8zM1252 578h8v9h-8zM1300 598h8v9h-8zM1220 618h8v9h-8zM1252 638h8v9h-8zM1268 638h8v9h-8zM1236 678h8v9h-8zM1220 698h8v9h-8z" fill="#8d3fc4" />
    <path d="M1330 810 V180 H1440 V810Z" fill="#3a0860" />
    <path d="M1330 180 H1440" stroke="#8d3fc4" strokeWidth="3" />
    <path d="M1356 198h8v9h-8zM1388 198h8v9h-8zM1404 198h8v9h-8zM1356 218h8v9h-8zM1404 218h8v9h-8zM1420 218h8v9h-8zM1372 238h8v9h-8zM1340 258h8v9h-8zM1356 258h8v9h-8zM1372 258h8v9h-8zM1404 258h8v9h-8zM1388 278h8v9h-8zM1420 278h8v9h-8zM1372 298h8v9h-8zM1372 318h8v9h-8zM1340 338h8v9h-8zM1372 338h8v9h-8zM1356 358h8v9h-8zM1420 358h8v9h-8zM1340 438h8v9h-8zM1388 438h8v9h-8zM1356 458h8v9h-8zM1420 458h8v9h-8zM1372 478h8v9h-8zM1388 478h8v9h-8zM1356 498h8v9h-8zM1372 598h8v9h-8zM1388 618h8v9h-8zM1404 618h8v9h-8zM1420 658h8v9h-8z" fill="#b3478f" />
    <path d="M1372 198h8v9h-8zM1420 198h8v9h-8zM1340 238h8v9h-8zM1388 258h8v9h-8zM1372 278h8v9h-8zM1404 298h8v9h-8zM1356 338h8v9h-8zM1388 338h8v9h-8zM1404 358h8v9h-8zM1340 398h8v9h-8zM1388 398h8v9h-8zM1420 418h8v9h-8zM1404 438h8v9h-8zM1404 498h8v9h-8zM1372 538h8v9h-8zM1420 538h8v9h-8zM1340 558h8v9h-8zM1340 578h8v9h-8zM1420 578h8v9h-8zM1404 598h8v9h-8zM1340 618h8v9h-8zM1340 718h8v9h-8zM1420 718h8v9h-8z" fill="#8d3fc4" />
    <path d="M-20 810 V400 H110 V810Z" fill="#1f0440" />
    <path d="M-20 400 H110" stroke="#ED277E" strokeWidth="3" />
    <path d="M22 418h8v9h-8zM86 498h8v9h-8zM70 598h8v9h-8zM86 638h8v9h-8z" fill="#FDDD88" />
    <path d="M38 418h8v9h-8zM86 478h8v9h-8zM22 498h8v9h-8zM-10 518h8v9h-8zM70 518h8v9h-8zM-10 538h8v9h-8zM6 538h8v9h-8zM38 538h8v9h-8zM70 538h8v9h-8zM54 578h8v9h-8zM22 618h8v9h-8zM38 618h8v9h-8zM86 618h8v9h-8zM38 638h8v9h-8zM6 658h8v9h-8zM22 658h8v9h-8zM70 678h8v9h-8zM6 698h8v9h-8z" fill="#35a7ff" />
    <path d="M-10 438h8v9h-8zM86 438h8v9h-8zM6 458h8v9h-8zM54 518h8v9h-8zM22 558h8v9h-8zM70 578h8v9h-8zM54 658h8v9h-8zM54 678h8v9h-8zM86 698h8v9h-8zM6 718h8v9h-8zM38 718h8v9h-8z" fill="#ED277E" />
    <path d="M300 810 V380 H410 V810Z" fill="#1f0440" />
    <path d="M300 380 H410" stroke="#ED277E" strokeWidth="3" />
    <path d="M342 398h8v9h-8zM326 438h8v9h-8zM342 458h8v9h-8zM326 518h8v9h-8zM358 518h8v9h-8zM358 538h8v9h-8zM374 578h8v9h-8zM390 578h8v9h-8zM342 598h8v9h-8zM390 618h8v9h-8zM358 638h8v9h-8zM326 698h8v9h-8zM358 718h8v9h-8z" fill="#FDDD88" />
    <path d="M358 398h8v9h-8zM374 398h8v9h-8zM358 478h8v9h-8zM326 498h8v9h-8zM342 518h8v9h-8zM326 558h8v9h-8zM310 618h8v9h-8zM310 658h8v9h-8zM374 678h8v9h-8zM390 718h8v9h-8z" fill="#35a7ff" />
    <path d="M390 398h8v9h-8zM342 418h8v9h-8zM390 438h8v9h-8zM310 478h8v9h-8zM342 478h8v9h-8zM358 498h8v9h-8zM374 518h8v9h-8zM358 578h8v9h-8zM374 598h8v9h-8zM326 638h8v9h-8zM374 698h8v9h-8z" fill="#ED277E" />
    <path d="M430 810 V450 H580 V810Z" fill="#1f0440" />
    <path d="M430 450 H580" stroke="#ED277E" strokeWidth="3" />
    <path d="M440 468h8v9h-8zM536 488h8v9h-8zM488 508h8v9h-8zM472 548h8v9h-8zM440 568h8v9h-8zM488 568h8v9h-8zM504 588h8v9h-8zM520 588h8v9h-8zM472 608h8v9h-8zM488 648h8v9h-8zM536 648h8v9h-8zM536 668h8v9h-8zM440 688h8v9h-8zM472 688h8v9h-8zM520 708h8v9h-8z" fill="#ED277E" />
    <path d="M456 468h8v9h-8zM472 468h8v9h-8zM456 548h8v9h-8zM472 628h8v9h-8zM440 648h8v9h-8zM552 648h8v9h-8zM456 668h8v9h-8zM488 668h8v9h-8zM536 688h8v9h-8z" fill="#35a7ff" />
    <path d="M552 468h8v9h-8zM440 488h8v9h-8zM440 528h8v9h-8zM456 528h8v9h-8zM472 528h8v9h-8zM520 548h8v9h-8zM552 548h8v9h-8zM552 588h8v9h-8zM536 608h8v9h-8zM440 628h8v9h-8zM488 688h8v9h-8zM504 708h8v9h-8zM536 708h8v9h-8z" fill="#FDDD88" />
    <path d="M900 810 V430 H1040 V810Z" fill="#1f0440" />
    <path d="M900 430 H1040" stroke="#ED277E" strokeWidth="3" />
    <path d="M942 448h8v9h-8zM926 488h8v9h-8zM1022 488h8v9h-8zM926 568h8v9h-8zM1022 588h8v9h-8zM942 608h8v9h-8zM958 668h8v9h-8zM990 688h8v9h-8zM990 708h8v9h-8zM1006 708h8v9h-8z" fill="#35a7ff" />
    <path d="M974 448h8v9h-8zM990 468h8v9h-8zM942 508h8v9h-8zM1022 508h8v9h-8zM910 568h8v9h-8zM958 568h8v9h-8zM974 588h8v9h-8zM990 588h8v9h-8zM1006 588h8v9h-8zM1022 608h8v9h-8zM958 628h8v9h-8zM974 628h8v9h-8zM990 628h8v9h-8zM974 648h8v9h-8zM990 648h8v9h-8zM910 668h8v9h-8zM926 688h8v9h-8z" fill="#ED277E" />
    <path d="M926 468h8v9h-8zM958 468h8v9h-8zM974 488h8v9h-8zM910 528h8v9h-8zM926 528h8v9h-8zM958 528h8v9h-8zM990 528h8v9h-8zM942 568h8v9h-8zM1022 568h8v9h-8zM942 588h8v9h-8zM990 608h8v9h-8zM942 708h8v9h-8z" fill="#FDDD88" />
    <path d="M1060 810 V350 H1180 V810Z" fill="#1f0440" />
    <path d="M1060 350 H1180" stroke="#ED277E" strokeWidth="3" />
    <path d="M1118 388h8v9h-8zM1070 408h8v9h-8zM1166 428h8v9h-8zM1150 468h8v9h-8zM1118 488h8v9h-8zM1150 528h8v9h-8zM1070 548h8v9h-8zM1150 548h8v9h-8zM1086 568h8v9h-8zM1086 588h8v9h-8zM1134 588h8v9h-8zM1150 588h8v9h-8zM1134 628h8v9h-8zM1086 688h8v9h-8zM1166 708h8v9h-8z" fill="#FDDD88" />
    <path d="M1166 388h8v9h-8zM1118 408h8v9h-8zM1134 408h8v9h-8zM1086 448h8v9h-8zM1086 508h8v9h-8zM1150 508h8v9h-8zM1166 508h8v9h-8zM1070 528h8v9h-8zM1118 528h8v9h-8zM1086 708h8v9h-8z" fill="#ED277E" />
    <path d="M1086 428h8v9h-8zM1102 428h8v9h-8zM1070 448h8v9h-8zM1102 448h8v9h-8zM1102 488h8v9h-8zM1150 488h8v9h-8zM1070 508h8v9h-8zM1166 608h8v9h-8zM1118 628h8v9h-8zM1118 668h8v9h-8zM1150 708h8v9h-8z" fill="#35a7ff" />
    <path d="M1200 810 V440 H1350 V810Z" fill="#1f0440" />
    <path d="M1200 440 H1350" stroke="#ED277E" strokeWidth="3" />
    <path d="M1210 458h8v9h-8zM1258 478h8v9h-8zM1210 538h8v9h-8zM1226 538h8v9h-8zM1242 538h8v9h-8zM1290 538h8v9h-8zM1290 618h8v9h-8zM1322 618h8v9h-8zM1242 638h8v9h-8zM1210 658h8v9h-8zM1290 658h8v9h-8zM1306 678h8v9h-8zM1290 698h8v9h-8zM1242 718h8v9h-8zM1274 718h8v9h-8z" fill="#ED277E" />
    <path d="M1290 458h8v9h-8zM1322 478h8v9h-8zM1258 498h8v9h-8zM1306 498h8v9h-8zM1226 518h8v9h-8zM1274 538h8v9h-8zM1322 558h8v9h-8zM1226 578h8v9h-8zM1322 578h8v9h-8zM1258 598h8v9h-8zM1226 618h8v9h-8zM1274 618h8v9h-8zM1226 638h8v9h-8zM1306 638h8v9h-8zM1242 658h8v9h-8zM1210 698h8v9h-8zM1274 698h8v9h-8zM1258 718h8v9h-8z" fill="#35a7ff" />
    <path d="M1306 478h8v9h-8zM1210 558h8v9h-8zM1322 658h8v9h-8zM1210 678h8v9h-8zM1242 678h8v9h-8zM1226 698h8v9h-8zM1258 698h8v9h-8z" fill="#FDDD88" />
    <path d="M1370 810 V340 H1460 V810Z" fill="#1f0440" />
    <path d="M1370 340 H1460" stroke="#ED277E" strokeWidth="3" />
    <path d="M1380 358h8v9h-8zM1412 358h8v9h-8zM1380 398h8v9h-8zM1396 438h8v9h-8zM1444 438h8v9h-8zM1444 478h8v9h-8zM1396 518h8v9h-8zM1444 518h8v9h-8zM1444 578h8v9h-8zM1428 598h8v9h-8zM1396 658h8v9h-8zM1428 678h8v9h-8z" fill="#FDDD88" />
    <path d="M1428 358h8v9h-8zM1380 378h8v9h-8zM1396 378h8v9h-8zM1396 398h8v9h-8zM1412 418h8v9h-8zM1412 478h8v9h-8zM1396 498h8v9h-8zM1428 498h8v9h-8zM1380 518h8v9h-8zM1412 618h8v9h-8zM1428 618h8v9h-8zM1396 638h8v9h-8zM1444 658h8v9h-8zM1380 678h8v9h-8zM1444 698h8v9h-8zM1396 718h8v9h-8z" fill="#ED277E" />
    <path d="M1428 418h8v9h-8zM1428 438h8v9h-8zM1396 458h8v9h-8zM1428 478h8v9h-8zM1396 538h8v9h-8zM1412 538h8v9h-8zM1412 558h8v9h-8zM1428 558h8v9h-8zM1428 578h8v9h-8zM1412 658h8v9h-8zM1428 658h8v9h-8z" fill="#35a7ff" />
    <g className="Neon">
      <rect x="1076" y="380" width="88" height="130" fill="#120034" stroke="#35a7ff" strokeWidth="5" />
      <circle cx="1120" cy="430" r="26" fill="#ED277E" />
      <path d="M1092 478 H1148 M1092 492 H1130" stroke="#FDDD88" strokeWidth="6" />
    </g>
    <g transform="translate(-20 -190)">
      <g className="Neon Neon_2">
        <rect x="1386" y="372" width="44" height="190" fill="#120034" stroke="#ED277E" strokeWidth="5" />
        <path d="M1397 396 h22 v22 h-22Z M1397 432 l11 -8 11 8 v18 h-22Z M1397 470 h22 M1408 470 v24 M1397 514 h22 v22 h-22Z" fill="none" stroke="#ff8dbb" strokeWidth="5" />
      </g>
    </g>
    <g className="Neon Neon_3">
      <rect x="6" y="430" width="92" height="66" fill="#120034" stroke="#FDDD88" strokeWidth="5" />
      <path d="M22 480 L42 448 L58 470 L68 458 L84 480Z" fill="#35a7ff" />
    </g>
    <g className="Car">
      <path d="M0 130 h34 l8 7 -8 6 h-34 l-6 -6Z" fill="#120034" />
      <path d="M36 136 h10" stroke="#FDDD88" strokeWidth="5" />
      <path d="M-6 136 h-34" stroke="#ED277E" strokeWidth="3" />
    </g>
    <g className="Car Car_2">
      <path d="M0 300 h34 l8 7 -8 6 h-34 l-6 -6Z" fill="#120034" />
      <path d="M36 306 h10" stroke="#FDDD88" strokeWidth="5" />
      <path d="M-6 306 h-34" stroke="#ED277E" strokeWidth="3" />
    </g>
  </svg>
);

/** Unfinished building, from behind which the screen comes up. */
export const Building = () => (
  <svg viewBox={BOARD} aria-hidden="true">
    <path d="M250 420 H1440 V436 H250Z" fill="#6b2a9c" />
    <path d="M250 420 H1440" stroke="#ff9cc4" strokeWidth="3" />
    <path d="M250 498 H1440 V514 H250Z" fill="#6b2a9c" />
    <path d="M250 498 H1440" stroke="#ff9cc4" strokeWidth="3" />
    <path d="M250 576 H1440 V592 H250Z" fill="#6b2a9c" />
    <path d="M250 576 H1440" stroke="#ff9cc4" strokeWidth="3" />
    <path d="M250 654 H1440 V670 H250Z" fill="#6b2a9c" />
    <path d="M250 654 H1440" stroke="#ff9cc4" strokeWidth="3" />
    <path d="M250 732 H1440 V748 H250Z" fill="#6b2a9c" />
    <path d="M250 732 H1440" stroke="#ff9cc4" strokeWidth="3" />
    <path d="M250 810 H1440 V826 H250Z" fill="#6b2a9c" />
    <path d="M250 810 H1440" stroke="#ff9cc4" strokeWidth="3" />
    <path d="M262 330 H280 V810 H262Z" fill="#4a0a66" />
    <path d="M266 330 v-34 M275 330 v-26" stroke="#DCA000" strokeWidth="3" />
    <path d="M366 360 H384 V810 H366Z" fill="#4a0a66" />
    <path d="M370 360 v-34 M379 360 v-26" stroke="#DCA000" strokeWidth="3" />
    <path d="M470 300 H488 V810 H470Z" fill="#4a0a66" />
    <path d="M474 300 v-34 M483 300 v-26" stroke="#DCA000" strokeWidth="3" />
    <path d="M574 376 H592 V810 H574Z" fill="#4a0a66" />
    <path d="M578 376 v-34 M587 376 v-26" stroke="#DCA000" strokeWidth="3" />
    <path d="M678 340 H696 V810 H678Z" fill="#4a0a66" />
    <path d="M682 340 v-34 M691 340 v-26" stroke="#DCA000" strokeWidth="3" />
    <path d="M782 366 H800 V810 H782Z" fill="#4a0a66" />
    <path d="M786 366 v-34 M795 366 v-26" stroke="#DCA000" strokeWidth="3" />
    <path d="M886 330 H904 V810 H886Z" fill="#4a0a66" />
    <path d="M890 330 v-34 M899 330 v-26" stroke="#DCA000" strokeWidth="3" />
    <path d="M990 360 H1008 V810 H990Z" fill="#4a0a66" />
    <path d="M994 360 v-34 M1003 360 v-26" stroke="#DCA000" strokeWidth="3" />
    <path d="M1094 300 H1112 V810 H1094Z" fill="#4a0a66" />
    <path d="M1098 300 v-34 M1107 300 v-26" stroke="#DCA000" strokeWidth="3" />
    <path d="M1198 376 H1216 V810 H1198Z" fill="#4a0a66" />
    <path d="M1202 376 v-34 M1211 376 v-26" stroke="#DCA000" strokeWidth="3" />
    <path d="M1302 340 H1320 V810 H1302Z" fill="#4a0a66" />
    <path d="M1306 340 v-34 M1315 340 v-26" stroke="#DCA000" strokeWidth="3" />
    <path d="M1406 366 H1424 V810 H1406Z" fill="#4a0a66" />
    <path d="M1410 366 v-34 M1419 366 v-26" stroke="#DCA000" strokeWidth="3" />
  </svg>
);

/** The jib and the tower are repeated beyond the board, for windows of other proportions. */
export const Crane = () => (
  <svg viewBox={BOARD} aria-hidden="true">
      <defs>
        <linearGradient id="craneRA" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b2a9c" />
          <stop offset=".45" stopColor="#380552" />
          <stop offset="1" stopColor="#1a0140" />
        </linearGradient>
        <linearGradient id="craneRPad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9ae" />
          <stop offset=".22" stopColor="#DCA000" />
          <stop offset=".6" stopColor="#8a2a6b" />
          <stop offset="1" stopColor="#380552" />
        </linearGradient>
        <linearGradient id="craneRChrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#35a7ff" />
          <stop offset=".28" stopColor="#0b1266" />
          <stop offset=".3" stopColor="#073bee" />
          <stop offset=".46" stopColor="#ecf7fd" />
          <stop offset=".56" stopColor="#1a0a40" />
          <stop offset=".72" stopColor="#a721da" />
          <stop offset="1" stopColor="#2a0a5c" />
        </linearGradient>
        <linearGradient id="craneRHelm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8d3fc4" />
          <stop offset=".4" stopColor="#3d0a66" />
          <stop offset="1" stopColor="#14012f" />
        </linearGradient>
        <linearGradient id="craneRScarf" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b3125c" />
          <stop offset=".5" stopColor="#ED277E" />
          <stop offset="1" stopColor="#ff8dbb" />
        </linearGradient>
        <g id="craneRBack">
          <path d="M0 206 L58 208 L124 234 L112 316 L78 398 L76 444 L0 450Z" fill="url(#craneRA)" />
          <path d="M124 236 L112 316 L78 398 L62 392 L92 306 L98 230Z" fill="#120034" opacity=".5" />
          <path d="M0 404 L78 400 L80 430 L0 436Z" fill="#120034" />
          <path d="M0 410 L77 406 L77 412 L0 416Z" fill="#DCA000" />
          <path d="M34 214 L60 300 L46 398" fill="none" stroke="#120034" strokeWidth="4" />
          <path d="M96 268 L160 278 L152 304 L104 294Z" fill="#5a1078" stroke="#120034" strokeWidth="4" />
          <path d="M88 240 L168 246 L166 280 L96 272Z" fill="#a51d72" stroke="#120034" strokeWidth="4" />
          <path d="M66 208 L112 200 L160 214 L174 246 L90 246Z" fill="url(#craneRPad)" stroke="#120034" strokeWidth="4" />
          <path d="M68 208 L112 201 L159 215" fill="none" stroke="#fff5e9" strokeWidth="4" strokeLinejoin="round" />
        </g>
        <g id="craneRHelmH">
          <path d="M0 58 C40 58 64 86 66 126 L62 166 L44 198 L0 204Z" fill="url(#craneRHelm)" />
          <path d="M10 58 C46 62 64 90 66 126 L63 160" fill="none" stroke="#FDDD88" strokeWidth="5" />
          <path d="M44 120 L64 116 L62 160 L46 168Z" fill="url(#craneRChrome)" stroke="#120034" strokeWidth="3" />
          <path d="M0 168 L44 164 L34 186 L0 190Z" fill="#120034" />
        </g>
        <g id="craneHero">
          <use href="#craneRBack" />
          <use href="#craneRBack" transform="scale(-1 1)" />
          <circle cy="308" r="44" fill="#ED277E" />
          <path d="M-44 308 A44 44 0 0 1 44 308Z" fill="#FDDD88" />
          <path d="M-46 314 H46 M-46 326 H46 M-46 339 H46" stroke="#380552" strokeWidth="5" />
          <use href="#craneRHelmH" />
          <use href="#craneRHelmH" transform="scale(-1 1)" />
          <path d="M-7 50 L7 50 L11 150 L0 164 L-11 150Z" fill="#ED277E" stroke="#120034" strokeWidth="3" />
          <path d="M-3 64 H3 L4 142 H-4Z" fill="#FDDD88" />
          <path d="M20 214 C70 236 84 260 92 300 C100 340 84 360 96 396 L70 404 L52 392 C58 340 40 280 10 236Z" fill="url(#craneRScarf)" stroke="#120034" strokeWidth="3" />
          <path d="M-56 194 Q0 222 56 194 L62 216 Q0 248 -62 216Z" fill="#ED277E" />
          <path d="M-56 196 Q0 224 56 196" fill="none" stroke="#ff9cc4" strokeWidth="4" />
        </g>
        <linearGradient id="craneKPink" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff7db0" />
          <stop offset="0.22" stopColor="#ED277E" />
          <stop offset="0.65" stopColor="#8b1268" />
          <stop offset="1" stopColor="#380552" />
        </linearGradient>
        <linearGradient id="craneKGoldU" gradientUnits="userSpaceOnUse" x1="0" y1="200" x2="0" y2="810">
          <stop offset="0" stopColor="#ffe9ae" />
          <stop offset=".3" stopColor="#DCA000" />
          <stop offset="1" stopColor="#8a2a6b" />
        </linearGradient>
      </defs>
      <g id="craneTower">
        <path d="M150 250 V820 M214 250 V820" stroke="url(#craneKGoldU)" strokeWidth="9" />
        <path d="M150 250 L214 313 M214 250 L150 313 M150 250 H214" stroke="#DCA000" strokeWidth="4" />
        <path d="M150 313 L214 377 M214 313 L150 377 M150 313 H214" stroke="#DCA000" strokeWidth="4" />
        <path d="M150 377 L214 440 M214 377 L150 440 M150 377 H214" stroke="#DCA000" strokeWidth="4" />
        <path d="M150 440 L214 503 M214 440 L150 503 M150 440 H214" stroke="#DCA000" strokeWidth="4" />
        <path d="M150 503 L214 567 M214 503 L150 567 M150 503 H214" stroke="#DCA000" strokeWidth="4" />
        <path d="M150 567 L214 630 M214 567 L150 630 M150 567 H214" stroke="#DCA000" strokeWidth="4" />
        <path d="M150 630 L214 693 M214 630 L150 693 M150 630 H214" stroke="#DCA000" strokeWidth="4" />
        <path d="M150 693 L214 757 M214 693 L150 757 M150 693 H214" stroke="#DCA000" strokeWidth="4" />
        <path d="M150 757 L214 820 M214 757 L150 820 M150 757 H214" stroke="#DCA000" strokeWidth="4" />
      </g>
      <use href="#craneTower" y="570" />
      <path d="M182 20 L-10 78 M182 20 L900 78" stroke="#c0d8fc" strokeWidth="4" />
      <path d="M164 96 L182 16 L200 96Z" fill="#DCA000" stroke="#120034" strokeWidth="4" />
      <g id="craneJib">
        <path d="M-20 92 H1440 M-20 132 H1440" stroke="#DCA000" strokeWidth="8" />
        <path d="M-20 89 H1440" stroke="#ffe9ae" strokeWidth="3" />
        <path d="M-20 132 L4 92 L29 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M29 132 L53 92 L77 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M77 132 L102 92 L126 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M126 132 L150 92 L175 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M175 132 L199 92 L223 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M223 132 L248 92 L272 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M272 132 L296 92 L321 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M321 132 L345 92 L369 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M369 132 L394 92 L418 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M418 132 L442 92 L467 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M467 132 L491 92 L515 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M515 132 L540 92 L564 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M564 132 L588 92 L613 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M613 132 L637 92 L661 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M661 132 L686 92 L710 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M710 132 L734 92 L759 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M759 132 L783 92 L807 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M807 132 L832 92 L856 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M856 132 L880 92 L905 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M905 132 L929 92 L953 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M953 132 L978 92 L1002 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M1002 132 L1026 92 L1051 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M1051 132 L1075 92 L1099 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M1099 132 L1124 92 L1148 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M1148 132 L1172 92 L1197 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M1197 132 L1221 92 L1245 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M1245 132 L1270 92 L1294 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M1294 132 L1318 92 L1343 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M1343 132 L1367 92 L1391 132" fill="none" stroke="#DCA000" strokeWidth="4" />
        <path d="M1391 132 L1416 92 L1440 132" fill="none" stroke="#DCA000" strokeWidth="4" />
      </g>
      <use href="#craneJib" x="-1460" />
      <use href="#craneJib" x="1460" />
      <path d="M0 132 H84 V206 H0Z" fill="#5a2a92" stroke="#120034" strokeWidth="5" />
      <path d="M96 136 H286 L318 200 V330 H96Z" fill="url(#craneKPink)" stroke="#120034" strokeWidth="6" />
      <path d="M98 140 H284" stroke="#FDDD88" strokeWidth="5" />
      <path d="M116 156 H274 L300 206 V296 H116Z" fill="#35a7ff" fillOpacity=".9" />
      <path d="M116 156 H274 L300 206 V296 H116Z" fill="#120034" fillOpacity=".62" />
      <clipPath id="craneCab">
        <path d="M116 156 H274 L300 206 V296 H116Z" />
      </clipPath>
      <g clipPath="url(#craneCab)">
        <g transform="translate(192 138) scale(.5)">
          <use href="#craneHero" />
        </g>
        <g className="Projects-levers">
          <path d="M262 296 L272 250 M286 296 L290 256" stroke="#c0d8fc" strokeWidth="6" />
          <circle cx="273" cy="246" r="8" fill="#ED277E" />
          <circle cx="291" cy="252" r="8" fill="#FDDD88" />
        </g>
        <path d="M140 156 L170 156 L128 296 L98 296Z" fill="#fff" opacity=".14" />
      </g>
      <path d="M80 330 H330 V346 H80Z" fill="#120034" />
  </svg>
);

export const Trolley = () => (
  <svg viewBox={BOARD} aria-hidden="true">
      <defs>
        <linearGradient id="trolleyKChrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#35a7ff" />
          <stop offset="0.3" stopColor="#073bee" />
          <stop offset="0.46" stopColor="#ecf7fd" />
          <stop offset="0.58" stopColor="#1a0a40" />
          <stop offset="1" stopColor="#a721da" />
        </linearGradient>
      </defs>
      <path d="M640 128 H1010 V150 H640Z" fill="url(#trolleyKChrome)" stroke="#120034" strokeWidth="4" />
  </svg>
);

export const Ropes = () => (
  <svg viewBox={BOARD} aria-hidden="true">
      <path d="M660 150 L440 214 M990 150 L1250 214 M825 150 V214" stroke="#c0d8fc" strokeWidth="5" />
  </svg>
);

/** Hook of the "Telefon-Projekty" board, which holds the panel on a phone. */
export const PhoneTrolley = () => (
  <svg viewBox="290 0 100 240" className="Projects-phoneTrolley" aria-hidden="true">
    <defs>
      <linearGradient id="phoneChrome" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#35a7ff" />
        <stop offset="0.3" stopColor="#073bee" />
        <stop offset="0.46" stopColor="#ecf7fd" />
        <stop offset="0.58" stopColor="#1a0a40" />
        <stop offset="1" stopColor="#a721da" />
      </linearGradient>
    </defs>
    <path d="M356 66 L300 240 M356 66 L376 240" stroke="#c0d8fc" strokeWidth="4" />
    <path d="M332 52 H380 V68 H332Z" fill="url(#phoneChrome)" stroke="#120034" strokeWidth="3" />
  </svg>
);
