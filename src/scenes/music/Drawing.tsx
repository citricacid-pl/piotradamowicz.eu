// Generated from the "Scena-3-Muzyka" and "Telefon-Muzyka" boards in Claude Design,
// split into layers that move separately.

const BOARD = '0 0 1440 810';

/** Entrance hall with the dance floor behind an open door. */
export const Club = () => (
  <svg viewBox={BOARD} aria-hidden="true">
    <defs>
      <linearGradient id="clubKChrome" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#35a7ff" />
        <stop offset="0.3" stopColor="#073bee" />
        <stop offset="0.46" stopColor="#ecf7fd" />
        <stop offset="0.58" stopColor="#1a0a40" />
        <stop offset="1" stopColor="#a721da" />
      </linearGradient>
      <linearGradient id="clubKPink" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ff7db0" />
        <stop offset="0.22" stopColor="#ED277E" />
        <stop offset="0.65" stopColor="#8b1268" />
        <stop offset="1" stopColor="#380552" />
      </linearGradient>
      <linearGradient id="clubHall" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#4a0a66" />
        <stop offset="1" stopColor="#1f0440" />
      </linearGradient>
      <linearGradient id="clubSpill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ff8dbb" />
        <stop offset="0.5" stopColor="#7a1a8f" />
        <stop offset="1" stopColor="#1f0440" />
      </linearGradient>
      <radialGradient id="clubStage">
        <stop offset="0" stopColor="#ED277E" stopOpacity=".7" />
        <stop offset="1" stopColor="#ED277E" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="1440" height="810" fill="#120034" />
    <path d="M0 0 H1440 V0 L740 120 H0Z" fill="#0d0126" />
    <path d="M0 120 H740 V640 H0Z" fill="url(#clubHall)" />
    <path d="M740 120 L1440 -55 V842 L740 640Z" fill="#4a0a66" />
    <path d="M0 640 H740 L1440 842 H0Z" fill="#1f0440" />
    <path d="M740 640 L320 810M740 640 L540 810M740 640 L700 810M740 640 L870 810M740 640 L1070 810M0 662 H816M0 696 H934M0 746 H1107" stroke="#ED277E" strokeOpacity=".35" strokeWidth="2" />
    <path d="M610 120 V640 M680 120 V640" stroke="#5a1078" strokeWidth="4" />
    <path d="M0 120 H740 L1440 -55 M0 640 H740 L1440 842" fill="none" stroke="#8d3fc4" strokeWidth="4" />
    <path d="M740 120 V640" stroke="#120034" strokeWidth="4" />
    <path d="M0 156 H740 L1440 6" fill="none" stroke="#ED277E" strokeWidth="7" />
    <path d="M0 156 H740 L1440 6" fill="none" stroke="#ffd0e2" strokeWidth="2" />
    <path className="Club-spill" d="M806 660 L1396 830 V842 H700 L640 810Z" fill="url(#clubSpill)" />
    <clipPath id="clubDoor">
      <path d="M806 190 L1396 92 V829 L806 659Z" />
    </clipPath>
    <g clipPath="url(#clubDoor)">
      <rect x="780" y="60" width="640" height="750" fill="#1a0140" />
      <path d="M936.5 531.2 L1987.6 688.8 L1987.6 127.6 L936.5 208.5Z" fill="#3a0860" />
      <path d="M936.5 531.2 L936.5 208.5 L-212.7 -17.7 L-212.7 971.7Z" fill="#24054a" />
      <path d="M936.5 531.2 L936.5 208.5M984.5 538.4 L984.5 204.8M1035.9 546.1 L1035.9 200.9M1091.1 554.4 L1091.1 196.6M1150.4 563.3 L1150.4 192.0M1214.3 572.9 L1214.3 187.1M1283.4 583.2 L1283.4 181.8M1358.4 594.5 L1358.4 176.0M1440.1 606.7 L1440.1 169.7M1529.3 620.1 L1529.3 162.9M1627.2 634.8 L1627.2 155.3M1735.0 651.0 L1735.0 147.0M1854.5 668.9 L1854.5 137.8M1987.6 688.8 L1987.6 127.6" stroke="#6b1a8c" strokeWidth="2" />
      <path d="M936.5 531.2 L936.5 208.5M898.3 545.8 L898.3 201.0M854.6 562.6 L854.6 192.4M803.8 582.0 L803.8 182.4M744.4 604.8 L744.4 170.7M673.7 631.9 L673.7 156.8M588.2 664.7 L588.2 140.0M482.8 705.1 L482.8 119.2M349.6 756.2 L349.6 93.0M176.0 822.7 L176.0 58.8M-59.9 913.2 L-59.9 12.4" stroke="#4a0f70" strokeWidth="2" />
      <path d="M936.5 450.5 L1987.6 548.5" stroke="#6b1a8c" strokeWidth="2" />
      <path d="M936.5 450.5 L-212.7 724.4" stroke="#4a0f70" strokeWidth="2" />
      <path d="M936.5 369.9 L1987.6 408.2" stroke="#6b1a8c" strokeWidth="2" />
      <path d="M936.5 369.9 L-212.7 477.0" stroke="#4a0f70" strokeWidth="2" />
      <path d="M936.5 289.2 L1987.6 267.9" stroke="#6b1a8c" strokeWidth="2" />
      <path d="M936.5 289.2 L-212.7 229.7" stroke="#4a0f70" strokeWidth="2" />
      <path d="M936.5 248.9 L1987.6 197.7" stroke="#ED277E" strokeWidth="6" />
      <path d="M936.5 248.9 L-212.7 106.0" stroke="#35a7ff" strokeWidth="6" />
      <circle cx="1150" cy="413" r="250" fill="url(#clubStage)" />
      <path d="M936.5 531.2 L984.5 538.4 L948.4 554.1 L898.3 545.8ZM854.6 562.6 L906.8 572.1 L858.2 593.2 L803.8 582.0ZM948.4 554.1 L1002.3 562.9 L963.2 582.4 L906.8 572.1ZM858.2 593.2 L917.4 605.3 L863.0 632.5 L800.9 618.0ZM1035.9 546.1 L1091.1 554.4 L1060.3 572.5 L1002.3 562.9ZM963.2 582.4 L1024.4 593.6 L982.1 618.6 L917.4 605.3ZM863.0 632.5 L931.3 648.4 L869.3 684.9 L797.1 665.4ZM1060.3 572.5 L1123.1 582.8 L1091.1 605.8 L1024.4 593.6ZM982.1 618.6 L1053.0 633.1 L1006.9 666.1 L931.3 648.4ZM869.3 684.9 L950.1 706.8 L878.2 758.4 L791.9 730.5ZM1150.4 563.3 L1214.3 572.9 L1191.2 594.1 L1123.1 582.8ZM1091.1 605.8 L1163.9 619.1 L1131.1 649.1 L1053.0 633.1ZM1006.9 666.1 L1091.1 685.7 L1041.1 731.5 L950.1 706.8ZM878.2 758.4 L976.9 790.3 L891.4 868.5 L784.3 825.7ZM1191.2 594.1 L1265.3 606.3 L1243.7 633.6 L1163.9 619.1ZM1131.1 649.1 L1217.5 666.8 L1185.3 707.7 L1091.1 685.7ZM1041.1 731.5 L1144.4 759.5 L1091.1 827.2 L976.9 790.3ZM1283.4 583.2 L1358.4 594.5 L1346.2 619.6 L1265.3 606.3ZM1243.7 633.6 L1331.6 649.7 L1313.8 686.5 L1217.5 666.8ZM1185.3 707.7 L1291.5 732.5 L1262.8 791.6 L1144.4 759.5ZM1091.1 827.2 L1224.6 870.3 L1171.1 980.4 L1018.4 919.3ZM1346.2 619.6 L1435.1 634.2 L1429.0 667.5 L1331.6 649.7ZM1313.8 686.5 L1421.5 708.6 L1412.1 760.6 L1291.5 732.5ZM1262.8 791.6 L1399.7 828.6 L1382.8 921.4 L1224.6 870.3Z" fill="#1a0140" stroke="#120034" strokeWidth="2" />
      <path d="M898.3 545.8 L948.4 554.1 L906.8 572.1 L854.6 562.6ZM917.4 605.3 L982.1 618.6 L931.3 648.4 L863.0 632.5ZM931.3 648.4 L1006.9 666.1 L950.1 706.8 L869.3 684.9ZM976.9 790.3 L1091.1 827.2 L1018.4 919.3 L891.4 868.5Z" fill="#a721da" className="Club-tile Club-tile_2" stroke="#120034" strokeWidth="2" />
      <path d="M803.8 582.0 L858.2 593.2 L800.9 618.0 L744.4 604.8ZM797.1 665.4 L869.3 684.9 L791.9 730.5 L715.9 706.0ZM1091.1 554.4 L1150.4 563.3 L1123.1 582.8 L1060.3 572.5ZM1163.9 619.1 L1243.7 633.6 L1217.5 666.8 L1131.1 649.1Z" fill="#a721da" className="Club-tile" stroke="#120034" strokeWidth="2" />
      <path d="M984.5 538.4 L1035.9 546.1 L1002.3 562.9 L948.4 554.1ZM1024.4 593.6 L1091.1 605.8 L1053.0 633.1 L982.1 618.6ZM1053.0 633.1 L1131.1 649.1 L1091.1 685.7 L1006.9 666.1ZM1144.4 759.5 L1262.8 791.6 L1224.6 870.3 L1091.1 827.2ZM1358.4 594.5 L1440.1 606.7 L1435.1 634.2 L1346.2 619.6Z" fill="#073bee" className="Club-tile Club-tile_1" stroke="#120034" strokeWidth="2" />
      <path d="M906.8 572.1 L963.2 582.4 L917.4 605.3 L858.2 593.2ZM1214.3 572.9 L1283.4 583.2 L1265.3 606.3 L1191.2 594.1ZM1331.6 649.7 L1429.0 667.5 L1421.5 708.6 L1313.8 686.5Z" fill="#FDDD88" className="Club-tile Club-tile_2" stroke="#120034" strokeWidth="2" />
      <path d="M800.9 618.0 L863.0 632.5 L797.1 665.4 L732.3 647.8ZM791.9 730.5 L878.2 758.4 L784.3 825.7 L692.6 789.0ZM1123.1 582.8 L1191.2 594.1 L1163.9 619.1 L1091.1 605.8ZM784.3 825.7 L891.4 868.5 L772.0 977.9 L656.5 917.2ZM1217.5 666.8 L1313.8 686.5 L1291.5 732.5 L1185.3 707.7ZM1291.5 732.5 L1412.1 760.6 L1399.7 828.6 L1262.8 791.6Z" fill="#073bee" className="Club-tile" stroke="#120034" strokeWidth="2" />
      <path d="M1002.3 562.9 L1060.3 572.5 L1024.4 593.6 L963.2 582.4Z" fill="#a721da" className="Club-tile Club-tile_1" stroke="#120034" strokeWidth="2" />
      <path d="M950.1 706.8 L1041.1 731.5 L976.9 790.3 L878.2 758.4ZM1265.3 606.3 L1346.2 619.6 L1331.6 649.7 L1243.7 633.6Z" fill="#073bee" className="Club-tile Club-tile_2" stroke="#120034" strokeWidth="2" />
      <path d="M1091.1 685.7 L1185.3 707.7 L1144.4 759.5 L1041.1 731.5Z" fill="#FDDD88" className="Club-tile Club-tile_1" stroke="#120034" strokeWidth="2" />
      <path d="M1399.7 828.6 L1559.8 872.0 L1573.3 982.9 L1382.8 921.4Z" fill="#FDDD88" className="Club-tile" stroke="#120034" strokeWidth="2" />
      <path d="M936.5 531.2 L1987.6 688.8M936.5 531.2 L-212.7 971.7" stroke="#ff8dbb" strokeWidth="3" />
      <path d="M936.5 531.2 L936.5 208.5" stroke="#8d3fc4" strokeWidth="3" />
      <path d="M1015.6 549.3 L1015.6 368.0 L983.7 371.3 L983.7 564.7Z" fill="#1f0440" stroke="#8d3fc4" strokeWidth="3" />
      <path d="M925.0 554.9 L983.7 564.7 L983.7 371.3 L925.0 369.2Z" fill="#0d0126" stroke="#8d3fc4" strokeWidth="3" />
      <path d="M959.2 366.1 L1015.6 368.0 L983.7 371.3 L925.0 369.2Z" fill="#5a1078" stroke="#8d3fc4" strokeWidth="3" />
      <path d="M976.5 523.7 L975.4 514.9 L972.1 506.8 L967.1 500.0 L960.7 495.3 L953.8 493.1 L946.9 493.6 L940.7 496.7 L935.9 502.1 L932.8 509.2 L931.7 517.4 L932.8 525.9 L935.9 533.9 L940.7 540.7 L946.9 545.5 L953.8 547.9 L960.7 547.7 L967.1 544.8 L972.1 539.4 L975.4 532.1Z" fill="#2a0a5c" stroke="#ED277E" strokeWidth="3" />
      <path d="M961.7 521.6 L961.3 518.6 L960.1 515.7 L958.4 513.4 L956.2 511.7 L953.8 510.9 L951.3 511.0 L949.2 512.1 L947.5 514.0 L946.3 516.5 L946.0 519.4 L946.3 522.4 L947.5 525.2 L949.2 527.6 L951.3 529.3 L953.8 530.1 L956.2 530.0 L958.4 528.9 L960.1 527.1 L961.3 524.5Z" fill="#ff8dbb" />
      <path d="M974.3 460.5 L973.3 452.6 L970.4 445.3 L965.8 439.4 L960.1 435.3 L953.8 433.6 L947.5 434.3 L942.0 437.4 L937.6 442.4 L934.7 449.0 L933.8 456.5 L934.7 464.2 L937.6 471.3 L942.0 477.2 L947.5 481.3 L953.8 483.3 L960.1 482.8 L965.8 479.9 L970.4 474.8 L973.3 468.1Z" fill="#2a0a5c" stroke="#ED277E" strokeWidth="3" />
      <path d="M960.9 459.1 L960.5 456.4 L959.5 453.9 L957.9 451.8 L956.0 450.4 L953.8 449.8 L951.6 450.0 L949.6 451.0 L948.1 452.8 L947.1 455.1 L946.7 457.8 L947.1 460.5 L948.1 463.0 L949.6 465.0 L951.6 466.5 L953.8 467.1 L956.0 466.9 L957.9 465.9 L959.5 464.1 L960.5 461.8Z" fill="#ff8dbb" />
      <path d="M968.3 407.1 L967.6 401.5 L965.5 396.5 L962.3 392.4 L958.2 389.6 L953.8 388.5 L949.3 389.2 L945.4 391.5 L942.2 395.2 L940.2 400.0 L939.5 405.3 L940.2 410.8 L942.2 415.8 L945.4 419.9 L949.3 422.6 L953.8 423.8 L958.2 423.3 L962.3 421.1 L965.5 417.4 L967.6 412.5Z" fill="#2a0a5c" stroke="#ED277E" strokeWidth="3" />
      <path d="M958.8 406.5 L958.6 404.6 L957.9 402.8 L956.7 401.4 L955.3 400.4 L953.8 400.0 L952.2 400.2 L950.8 401.0 L949.7 402.3 L949.0 404.0 L948.7 405.9 L949.0 407.8 L949.7 409.6 L950.8 411.0 L952.2 412.0 L953.8 412.4 L955.3 412.2 L956.7 411.4 L957.9 410.1 L958.6 408.4Z" fill="#ff8dbb" />
      <path d="M1474.3 620.0 L1474.3 383.3 L1472.7 389.1 L1472.7 646.9Z" fill="#1f0440" stroke="#8d3fc4" strokeWidth="3" />
      <path d="M1369.8 629.6 L1472.7 646.9 L1472.7 389.1 L1369.8 385.4Z" fill="#0d0126" stroke="#8d3fc4" strokeWidth="3" />
      <path d="M1379.3 380.1 L1474.3 383.3 L1472.7 389.1 L1369.8 385.4Z" fill="#5a1078" stroke="#8d3fc4" strokeWidth="3" />
      <path d="M1459.9 591.7 L1457.9 580.0 L1452.1 568.9 L1443.2 559.6 L1432.0 553.0 L1419.8 549.8 L1407.8 550.1 L1397.0 553.8 L1388.6 560.7 L1383.2 569.9 L1381.4 580.7 L1383.2 591.9 L1388.6 602.7 L1397.0 611.9 L1407.8 618.7 L1419.8 622.4 L1432.0 622.6 L1443.2 619.1 L1452.1 612.4 L1457.9 602.9Z" fill="#2a0a5c" stroke="#ED277E" strokeWidth="3" />
      <path d="M1433.7 588.0 L1433.0 584.0 L1431.0 580.1 L1427.9 576.9 L1424.1 574.6 L1419.8 573.4 L1415.6 573.4 L1411.8 574.7 L1408.8 577.1 L1406.8 580.4 L1406.2 584.2 L1406.8 588.2 L1408.8 592.0 L1411.8 595.2 L1415.6 597.6 L1419.8 598.8 L1424.1 598.8 L1427.9 597.6 L1431.0 595.2 L1433.0 591.9Z" fill="#ff8dbb" />
      <path d="M1456.0 507.5 L1454.2 497.0 L1449.0 487.2 L1440.9 479.1 L1430.9 473.6 L1419.8 471.1 L1408.9 471.8 L1399.2 475.6 L1391.5 482.1 L1386.6 490.7 L1385.0 500.5 L1386.6 510.7 L1391.5 520.2 L1399.2 528.2 L1408.9 533.9 L1419.8 536.8 L1430.9 536.4 L1440.9 532.9 L1449.0 526.4 L1454.2 517.6Z" fill="#2a0a5c" stroke="#ED277E" strokeWidth="3" />
      <path d="M1432.3 505.2 L1431.7 501.5 L1429.9 498.1 L1427.2 495.3 L1423.7 493.3 L1419.8 492.4 L1416.0 492.6 L1412.5 494.0 L1409.8 496.2 L1408.1 499.3 L1407.5 502.7 L1408.1 506.3 L1409.8 509.7 L1412.5 512.5 L1416.0 514.5 L1419.8 515.4 L1423.7 515.3 L1427.2 514.0 L1429.9 511.7 L1431.7 508.7Z" fill="#ff8dbb" />
      <path d="M1445.4 436.3 L1444.1 428.9 L1440.5 422.1 L1434.8 416.6 L1427.7 412.9 L1419.8 411.4 L1412.1 412.2 L1405.1 415.1 L1399.6 419.9 L1396.1 426.2 L1394.9 433.2 L1396.1 440.4 L1399.6 447.1 L1405.1 452.6 L1412.1 456.4 L1419.8 458.1 L1427.7 457.5 L1434.8 454.7 L1440.5 449.9 L1444.1 443.5Z" fill="#2a0a5c" stroke="#ED277E" strokeWidth="3" />
      <path d="M1428.7 435.3 L1428.3 432.7 L1427.0 430.4 L1425.0 428.4 L1422.6 427.1 L1419.8 426.6 L1417.1 426.8 L1414.6 427.8 L1412.7 429.5 L1411.5 431.7 L1411.0 434.2 L1411.5 436.8 L1412.7 439.1 L1414.6 441.0 L1417.1 442.3 L1419.8 442.9 L1422.6 442.7 L1425.0 441.7 L1427.0 440.0 L1428.3 437.8Z" fill="#ff8dbb" />
      <path d="M897.7 262.2 L1492.6 238.2" stroke="#8d3fc4" strokeWidth="8" />
      <path d="M897.7 262.2 L1492.6 238.2" stroke="#c0d8fc" strokeWidth="2" />
      <g className="Club-laser" style={{ transformOrigin: '931px 261px' }}>
        <path d="M931.3 260.8 L712.8 597.5" stroke="#ED277E" strokeWidth="3.5" opacity=".7" />
        <path d="M931.3 260.8 L612.3 710.2" stroke="#ED277E" strokeWidth="3.5" opacity=".7" />
        <path d="M931.3 260.8 L900.5 693.4" stroke="#ED277E" strokeWidth="3.5" opacity=".7" />
      </g>
      <g className="Club-laser Club-laser_1" style={{ transformOrigin: '1056px 256px' }}>
        <path d="M1056.3 255.8 L825.1 623.7" stroke="#35a7ff" strokeWidth="3.5" opacity=".7" />
        <path d="M1056.3 255.8 L762.4 763.8" stroke="#35a7ff" strokeWidth="3.5" opacity=".7" />
        <path d="M1056.3 255.8 L1080.8 742.3" stroke="#35a7ff" strokeWidth="3.5" opacity=".7" />
      </g>
      <g className="Club-laser" style={{ transformOrigin: '1222px 249px' }}>
        <path d="M1222.0 249.1 L975.7 658.8" stroke="#FDDD88" strokeWidth="3.5" opacity=".7" />
        <path d="M1222.0 249.1 L983.2 842.8" stroke="#FDDD88" strokeWidth="3.5" opacity=".7" />
        <path d="M1222.0 249.1 L1342.4 813.1" stroke="#FDDD88" strokeWidth="3.5" opacity=".7" />
      </g>
      <g className="Club-laser Club-laser_1" style={{ transformOrigin: '1428px 241px' }}>
        <path d="M1427.6 240.8 L1165.5 703.1" stroke="#ED277E" strokeWidth="3.5" opacity=".7" />
        <path d="M1427.6 240.8 L1299.2 955.7" stroke="#ED277E" strokeWidth="3.5" opacity=".7" />
        <path d="M1427.6 240.8 L1709.0 912.4" stroke="#ED277E" strokeWidth="3.5" opacity=".7" />
      </g>
      <g transform="translate(1054.9 415.1) scale(0.603)">
        <g className="Club-nod">
          <path d="M-72 150 L-66 66 L-26 40 H26 L66 66 L72 150Z" fill="#0d0126" stroke="#35a7ff" strokeWidth="4" />
          <path d="M-40 52 L-18 100 V150 M40 52 L18 100 V150 M-18 100 H18" fill="none" stroke="#35a7ff" strokeWidth="4" />
          <path d="M-66 68 L-98 120 L-60 152 M66 68 L98 120 L60 152" fill="none" stroke="#0d0126" strokeWidth="24" strokeLinejoin="round" />
          <path d="M-76 72 L-108 122 M76 72 L108 122" stroke="#35a7ff" strokeWidth="4" />
          <path d="M-36 20 L-42 -20 L-22 -54 H22 L42 -20 L36 20 L18 34 H-18Z" fill="url(#clubKChrome)" stroke="#120034" strokeWidth="5" />
          <path d="M-36 -34 Q0 -48 36 -34 L38 0 L0 12 L-38 0Z" fill="#0d0126" />
          <path d="M-34 -22 H34 V-8 H-34Z" fill="#35a7ff" />
        </g>
      </g>
      <g transform="translate(1187.6 423.5) scale(0.655)">
        <g className="Club-nod">
          <path d="M-72 150 L-66 66 L-26 40 H26 L66 66 L72 150Z" fill="#0d0126" stroke="#FDDD88" strokeWidth="4" />
          <path d="M-40 52 L-18 100 V150 M40 52 L18 100 V150 M-18 100 H18" fill="none" stroke="#FDDD88" strokeWidth="4" />
          <path d="M-66 68 L-98 120 L-60 152 M66 68 L98 120 L60 152" fill="none" stroke="#0d0126" strokeWidth="24" strokeLinejoin="round" />
          <path d="M-76 72 L-108 122 M76 72 L108 122" stroke="#FDDD88" strokeWidth="4" />
          <path d="M-34 24 L-40 -30 Q0 -72 40 -30 L34 24 L0 38Z" fill="url(#clubKChrome)" stroke="#120034" strokeWidth="5" />
          <path d="M-36 -34 Q0 -48 36 -34 L38 0 L0 12 L-38 0Z" fill="#0d0126" />
          <path d="M-30 -30 L0 -14 L30 -30 L30 -16 L0 2 L-30 -16Z" fill="#FDDD88" />
        </g>
      </g>
      <path d="M1291.5 649.6 L1291.5 537.6 L1271.6 559.2 L1271.6 682.3Z" fill="#6b1060" stroke="#120034" strokeWidth="3" />
      <path d="M912.4 607.8 L1271.6 682.3 L1271.6 559.2 L912.4 509.9Z" fill="url(#clubKPink)" stroke="#120034" strokeWidth="3" />
      <path d="M954.7 495.9 L1291.5 537.6 L1271.6 559.2 L912.4 509.9Z" fill="#ff8dbb" stroke="#120034" strokeWidth="3" />
      <path d="M912.4 509.9 L1271.6 559.2M1271.6 559.2 L1291.5 537.6" stroke="#FDDD88" strokeWidth="4" />
      <path d="M1028.9 514.1 L1023.0 516.0 L1015.1 517.3 L1006.1 518.0 L996.9 518.0 L988.4 517.3 L981.7 516.0 L977.3 514.1 L975.7 512.1 L976.9 509.9 L980.7 507.9 L986.8 506.2 L994.4 505.0 L1002.8 504.4 L1011.5 504.4 L1019.4 505.0 L1026.0 506.2 L1030.7 507.9 L1032.8 509.9 L1032.2 512.1Z" fill="#120034" />
      <path d="M1011.1 511.1 L1009.5 511.5 L1007.3 511.9 L1004.9 512.1 L1002.4 512.1 L1000.1 511.9 L998.2 511.5 L997.0 511.1 L996.5 510.5 L996.7 509.9 L997.8 509.3 L999.4 508.9 L1001.6 508.5 L1004.0 508.3 L1006.4 508.3 L1008.7 508.5 L1010.5 508.9 L1011.8 509.3 L1012.3 509.9 L1012.1 510.5Z" fill="#FDDD88" />
      <path d="M1206.4 537.1 L1201.6 539.4 L1194.1 541.1 L1184.8 542.0 L1174.4 542.0 L1164.3 541.1 L1155.4 539.4 L1148.7 537.1 L1144.9 534.5 L1144.1 531.9 L1146.5 529.4 L1151.6 527.3 L1158.8 525.8 L1167.7 525.1 L1177.2 525.1 L1186.7 525.8 L1195.2 527.3 L1202.1 529.4 L1206.5 531.9 L1208.0 534.5Z" fill="#120034" />
      <path d="M1184.2 533.4 L1182.9 534.0 L1180.8 534.4 L1178.3 534.7 L1175.5 534.7 L1172.7 534.4 L1170.3 534.0 L1168.4 533.4 L1167.3 532.7 L1167.0 531.9 L1167.6 531.2 L1169.0 530.7 L1171.0 530.2 L1173.5 530.0 L1176.3 530.0 L1179.0 530.2 L1181.4 530.7 L1183.2 531.2 L1184.4 531.9 L1184.8 532.7Z" fill="#FDDD88" />
      <path d="M925.0 600.9 L1252.2 666.6 L1252.2 573.1 L925.0 525.1Z" fill="#120034" />
      <path d="M932.6 600.1 L945.5 602.6 L945.5 578.6 L932.6 576.2Z" fill="#ED277E" className="Club-tile" />
      <path d="M951.4 603.8 L964.6 606.4 L964.6 557.7 L951.4 555.5Z" fill="#35a7ff" className="Club-tile Club-tile_1" />
      <path d="M970.7 607.7 L984.3 610.4 L984.3 575.8 L970.7 573.4Z" fill="#FDDD88" className="Club-tile Club-tile_2" />
      <path d="M990.5 611.6 L1004.5 614.4 L1004.5 547.6 L990.5 545.4Z" fill="#ED277E" className="Club-tile" />
      <path d="M1010.8 615.6 L1025.2 618.5 L1025.2 574.5 L1010.8 572.0Z" fill="#35a7ff" className="Club-tile Club-tile_1" />
      <path d="M1031.8 619.8 L1046.5 622.7 L1046.5 547.2 L1031.8 545.0Z" fill="#FDDD88" className="Club-tile Club-tile_2" />
      <path d="M1053.3 624.1 L1068.5 627.1 L1068.5 569.6 L1053.3 567.2Z" fill="#ED277E" className="Club-tile" />
      <path d="M1075.4 628.5 L1091.1 631.6 L1091.1 596.3 L1075.4 593.5Z" fill="#35a7ff" className="Club-tile Club-tile_1" />
      <path d="M1098.2 633.0 L1114.3 636.2 L1114.3 560.9 L1098.2 558.5Z" fill="#FDDD88" className="Club-tile Club-tile_2" />
      <path d="M1121.7 637.7 L1138.3 641.0 L1138.3 590.1 L1121.7 587.3Z" fill="#ED277E" className="Club-tile" />
      <path d="M1145.9 642.5 L1163.0 645.9 L1163.0 577.6 L1145.9 574.9Z" fill="#35a7ff" className="Club-tile Club-tile_1" />
      <path d="M1170.8 647.5 L1188.4 651.0 L1188.4 619.1 L1170.8 615.9Z" fill="#FDDD88" className="Club-tile Club-tile_2" />
      <path d="M1196.4 652.6 L1214.6 656.2 L1214.6 597.1 L1196.4 594.1Z" fill="#ED277E" className="Club-tile" />
      <path d="M1222.9 657.8 L1241.7 661.6 L1241.7 617.1 L1222.9 613.8Z" fill="#35a7ff" className="Club-tile Club-tile_1" />
      <path d="M1000 0 V257" stroke="#c0d8fc" strokeWidth="4" />
      <g transform="translate(999.7 256.7) scale(0.946) rotate(-14)">
        <circle r="54" fill="url(#clubKChrome)" />
        <g fill="none" stroke="#120034" strokeWidth="2.5">
          <ellipse rx="14" ry="54" />
          <ellipse rx="30" ry="54" />
          <ellipse rx="44" ry="54" />
          <path d="M-36 -40 H36M-48 -24 H48M-53 -8 H53M-53 8 H53M-48 24 H48M-36 40 H36" />
          <circle r="54" strokeWidth="4" />
        </g>
        <path className="Neon" d="M-24 -34 l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5Z" fill="#fff" />
      </g>
      <ellipse cx="844" cy="637" rx="39" ry="11" fill="#0d0126" opacity=".55" />
      <g transform="translate(844.3 577.4) scale(0.621)">
        <g className="Club-hop Club-hop_2">
          <path d="M-14 -96 L-48 -66 L-20 -46 M14 -96 L54 -104 L82 -140 M-8 -30 L-14 30 L-36 84 M8 -30 L34 16 L30 86" fill="none" stroke="#ff8dbb" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-14 -96 L-48 -66 L-20 -46 M14 -96 L54 -104 L82 -140 M-8 -30 L-14 30 L-36 84 M8 -30 L34 16 L30 86" fill="none" stroke="#120034" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-26 -104 H26 L18 -20 H-18Z" fill="#120034" stroke="#ff8dbb" strokeWidth="4" />
          <circle cy="-132" r="20" fill="#120034" stroke="#ff8dbb" strokeWidth="4" />
        </g>
      </g>
      <ellipse cx="891" cy="685" rx="45" ry="13" fill="#0d0126" opacity=".55" />
      <g transform="translate(891.4 616.5) scale(0.714)">
        <g className="Club-hop">
          <path d="M-14 -96 L-44 -140 L-34 -186 M14 -96 L46 -128 L40 -176 M-8 -30 L-26 28 L-20 86 M8 -30 L30 22 L24 86" fill="none" stroke="#35a7ff" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-14 -96 L-44 -140 L-34 -186 M14 -96 L46 -128 L40 -176 M-8 -30 L-26 28 L-20 86 M8 -30 L30 22 L24 86" fill="none" stroke="#120034" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-26 -104 H26 L18 -20 H-18Z" fill="#120034" stroke="#35a7ff" strokeWidth="4" />
          <circle cy="-132" r="20" fill="#120034" stroke="#35a7ff" strokeWidth="4" />
        </g>
      </g>
      <ellipse cx="1086" cy="724" rx="49" ry="14" fill="#0d0126" opacity=".55" />
      <g transform="translate(1086.2 648.2) scale(0.790)">
        <g className="Club-hop Club-hop_1">
          <path d="M-14 -96 L-52 -84 L-66 -122 M14 -96 L42 -140 L30 -190 M-8 -30 L-34 20 L-30 86 M8 -30 L20 28 L44 82" fill="none" stroke="#FDDD88" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-14 -96 L-52 -84 L-66 -122 M14 -96 L42 -140 L30 -190 M-8 -30 L-34 20 L-30 86 M8 -30 L20 28 L44 82" fill="none" stroke="#120034" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-26 -104 H26 L18 -20 H-18Z" fill="#120034" stroke="#FDDD88" strokeWidth="4" />
          <circle cy="-132" r="20" fill="#120034" stroke="#FDDD88" strokeWidth="4" />
        </g>
      </g>
      <ellipse cx="1305" cy="760" rx="54" ry="16" fill="#0d0126" opacity=".55" />
      <g transform="translate(1304.9 677.6) scale(0.860)">
        <g className="Club-hop">
          <path d="M-14 -96 L-44 -140 L-34 -186 M14 -96 L46 -128 L40 -176 M-8 -30 L-26 28 L-20 86 M8 -30 L30 22 L24 86" fill="none" stroke="#ff8dbb" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-14 -96 L-44 -140 L-34 -186 M14 -96 L46 -128 L40 -176 M-8 -30 L-26 28 L-20 86 M8 -30 L30 22 L24 86" fill="none" stroke="#120034" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-26 -104 H26 L18 -20 H-18Z" fill="#120034" stroke="#ff8dbb" strokeWidth="4" />
          <circle cy="-132" r="20" fill="#120034" stroke="#ff8dbb" strokeWidth="4" />
        </g>
      </g>
    </g>
    <path d="M806 659 V190 L1396 92 V829" fill="none" stroke="#120034" strokeWidth="30" strokeLinejoin="round" />
    <path d="M806 659 V190 L1396 92 V829" fill="none" stroke="#ED277E" strokeWidth="11" strokeLinejoin="round" />
    <path d="M806 659 V190 L1396 92 V829" fill="none" stroke="#ffd0e2" strokeWidth="3" strokeLinejoin="round" />
    <path d="M812 661 L1390 827" stroke="#FDDD88" strokeWidth="5" />
  </svg>
);

export const Jukebox = () => (
  <svg viewBox={BOARD} aria-hidden="true">
    <defs>
      <linearGradient id="jukeKChrome" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#35a7ff" />
        <stop offset="0.3" stopColor="#073bee" />
        <stop offset="0.46" stopColor="#ecf7fd" />
        <stop offset="0.58" stopColor="#1a0a40" />
        <stop offset="1" stopColor="#a721da" />
      </linearGradient>
      <linearGradient id="jukeKPink" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ff7db0" />
        <stop offset="0.22" stopColor="#ED277E" />
        <stop offset="0.65" stopColor="#8b1268" />
        <stop offset="1" stopColor="#380552" />
      </linearGradient>
    </defs>
    <path d="M20 830 V240 Q20 20 290 20 Q560 20 560 240 V830Z" fill="url(#jukeKPink)" stroke="#120034" strokeWidth="8" />
    <g className="Music-lights">
      <path d="M44 830 V244 Q44 44 290 44 Q536 44 536 244 V830" fill="none" stroke="#FDDD88" strokeWidth="12" />
      <path d="M66 830 V248 Q66 66 290 66 Q514 66 514 248 V830" fill="none" stroke="#35a7ff" strokeWidth="10" />
    </g>
    <path d="M86 830 V250 Q86 88 290 88 Q494 88 494 250 V830Z" fill="#120034" />
    <path d="M20 640 H86 V700 H20Z M494 640 H560 V700 H494Z" fill="url(#jukeKChrome)" stroke="#120034" strokeWidth="5" />
    <path d="M116 742 V810M140 742 V810M164 742 V810M188 742 V810M212 742 V810M236 742 V810M260 742 V810M284 742 V810M308 742 V810M332 742 V810M356 742 V810M380 742 V810M404 742 V810M428 742 V810M452 742 V810M476 742 V810" stroke="#ED277E" strokeWidth="10" />
    <rect x="116" y="694" width="46" height="26" fill="#ED277E" stroke="#120034" strokeWidth="3" />
    <rect x="176" y="694" width="46" height="26" fill="#FDDD88" stroke="#120034" strokeWidth="3" />
    <rect x="236" y="694" width="46" height="26" fill="#35a7ff" stroke="#120034" strokeWidth="3" />
    <rect x="296" y="694" width="46" height="26" fill="#a721da" stroke="#120034" strokeWidth="3" />
    <rect x="356" y="694" width="46" height="26" fill="#ff8dbb" stroke="#120034" strokeWidth="3" />
    <rect x="416" y="694" width="46" height="26" fill="#073bee" stroke="#120034" strokeWidth="3" />
  </svg>
);

/** The rider from behind, with a hand on the buttons of the jukebox. */
export const Rider = () => (
  <svg viewBox={BOARD} aria-hidden="true">
    <defs>
      <linearGradient id="fanRA" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6b2a9c" />
        <stop offset=".45" stopColor="#380552" />
        <stop offset="1" stopColor="#1a0140" />
      </linearGradient>
      <linearGradient id="fanRPad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe9ae" />
        <stop offset=".22" stopColor="#DCA000" />
        <stop offset=".6" stopColor="#8a2a6b" />
        <stop offset="1" stopColor="#380552" />
      </linearGradient>
      <linearGradient id="fanRChrome" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#35a7ff" />
        <stop offset=".28" stopColor="#0b1266" />
        <stop offset=".3" stopColor="#073bee" />
        <stop offset=".46" stopColor="#ecf7fd" />
        <stop offset=".56" stopColor="#1a0a40" />
        <stop offset=".72" stopColor="#a721da" />
        <stop offset="1" stopColor="#2a0a5c" />
      </linearGradient>
      <linearGradient id="fanRHelm" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8d3fc4" />
        <stop offset=".4" stopColor="#3d0a66" />
        <stop offset="1" stopColor="#14012f" />
      </linearGradient>
      <linearGradient id="fanRScarf" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#b3125c" />
        <stop offset=".5" stopColor="#ED277E" />
        <stop offset="1" stopColor="#ff8dbb" />
      </linearGradient>
      <g id="fanRBack">
        <path d="M0 206 L58 208 L124 234 L112 316 L78 398 L76 444 L0 450Z" fill="url(#fanRA)" />
        <path d="M124 236 L112 316 L78 398 L62 392 L92 306 L98 230Z" fill="#120034" opacity=".5" />
        <path d="M0 404 L78 400 L80 430 L0 436Z" fill="#120034" />
        <path d="M0 410 L77 406 L77 412 L0 416Z" fill="#DCA000" />
        <path d="M34 214 L60 300 L46 398" fill="none" stroke="#120034" strokeWidth="4" />
        <path d="M96 268 L160 278 L152 304 L104 294Z" fill="#5a1078" stroke="#120034" strokeWidth="4" />
        <path d="M88 240 L168 246 L166 280 L96 272Z" fill="#a51d72" stroke="#120034" strokeWidth="4" />
        <path d="M66 208 L112 200 L160 214 L174 246 L90 246Z" fill="url(#fanRPad)" stroke="#120034" strokeWidth="4" />
        <path d="M68 208 L112 201 L159 215" fill="none" stroke="#fff5e9" strokeWidth="4" strokeLinejoin="round" />
      </g>
      <g id="fanRHelmH">
        <path d="M0 58 C40 58 64 86 66 126 L62 166 L44 198 L0 204Z" fill="url(#fanRHelm)" />
        <path d="M10 58 C46 62 64 90 66 126 L63 160" fill="none" stroke="#FDDD88" strokeWidth="5" />
        <path d="M44 120 L64 116 L62 160 L46 168Z" fill="url(#fanRChrome)" stroke="#120034" strokeWidth="3" />
        <path d="M0 168 L44 164 L34 186 L0 190Z" fill="#120034" />
      </g>
      <g id="fanHero">
        <use href="#fanRBack" />
        <use href="#fanRBack" transform="scale(-1 1)" />
        <circle cy="308" r="44" fill="#ED277E" />
        <path d="M-44 308 A44 44 0 0 1 44 308Z" fill="#FDDD88" />
        <path d="M-46 314 H46 M-46 326 H46 M-46 339 H46" stroke="#380552" strokeWidth="5" />
        <use href="#fanRHelmH" />
        <use href="#fanRHelmH" transform="scale(-1 1)" />
        <path d="M-7 50 L7 50 L11 150 L0 164 L-11 150Z" fill="#ED277E" stroke="#120034" strokeWidth="3" />
        <path d="M-3 64 H3 L4 142 H-4Z" fill="#FDDD88" />
        <path d="M20 214 C70 236 84 260 92 300 C100 340 84 360 96 396 L70 404 L52 392 C58 340 40 280 10 236Z" fill="url(#fanRScarf)" stroke="#120034" strokeWidth="3" />
        <path d="M-56 194 Q0 222 56 194 L62 216 Q0 248 -62 216Z" fill="#ED277E" />
        <path d="M-56 196 Q0 224 56 196" fill="none" stroke="#ff9cc4" strokeWidth="4" />
      </g>
      <linearGradient id="fanKGlove" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8d3fc4" />
        <stop offset="0.6" stopColor="#3d0a66" />
        <stop offset="1" stopColor="#1a0140" />
      </linearGradient>
    </defs>
    <g transform="translate(652 232)">
      <g className="Music-body">
        <path d="M-78 420 L-92 620 H-10 L0 480 L10 620 H92 L78 420Z" fill="url(#fanRA)" stroke="#120034" strokeWidth="5" />
        <path d="M104 250 C152 290 158 360 140 432 L100 424 C108 370 98 326 76 300Z" fill="url(#fanRA)" stroke="#120034" strokeWidth="4" />
        <path d="M96 424 L144 430 Q150 470 128 486 Q100 484 92 456Z" fill="url(#fanKGlove)" stroke="#120034" strokeWidth="4" />
        <g className="Music-arm">
          <path d="M-104 252 C-150 286 -178 330 -186 372 L-226 428 L-196 458 L-146 404 C-126 370 -100 330 -76 300Z" fill="url(#fanRA)" stroke="#120034" strokeWidth="4" />
          <path d="M-112 256 C-156 290 -182 332 -190 372" fill="none" stroke="#FDDD88" strokeWidth="4" />
          <path d="M-196 354 L-144 366 L-150 410 L-206 398Z" fill="url(#fanRPad)" stroke="#120034" strokeWidth="4" />
          <path d="M-206 418 L-184 444 Q-190 474 -214 480 L-236 476 L-268 488 Q-280 484 -274 472 L-246 454 Q-240 428 -206 418Z" fill="url(#fanKGlove)" stroke="#120034" strokeWidth="4" strokeLinejoin="round" />
        </g>
        <use href="#fanHero" />
      </g>
    </g>
  </svg>
);

/** Buttons at the bottom of the jukebox on a phone. */
export const PhoneButtons = () => (
  <svg viewBox="40 806 310 22" aria-hidden="true">
    <rect x="40" y="806" width="40" height="22" fill="#ED277E" />
    <rect x="94" y="806" width="40" height="22" fill="#FDDD88" />
    <rect x="148" y="806" width="40" height="22" fill="#35a7ff" />
    <rect x="202" y="806" width="40" height="22" fill="#a721da" />
    <rect x="256" y="806" width="40" height="22" fill="#ff8dbb" />
    <rect x="310" y="806" width="40" height="22" fill="#073bee" />
  </svg>
);

/** Cover of a track that has none. */
export const Vinyl = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="23" fill="#05000f" stroke="#7d6bc9" strokeWidth="2" />
    <circle cx="24" cy="24" r="17" fill="none" stroke="#3d2a77" />
    <circle cx="24" cy="24" r="13" fill="none" stroke="#3d2a77" />
    <circle cx="24" cy="24" r="8" fill="#ED277E" />
    <circle cx="24" cy="24" r="2" fill="#05000f" />
  </svg>
);
