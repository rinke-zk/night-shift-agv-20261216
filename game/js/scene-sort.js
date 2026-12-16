// Level 4 — Sorting Centre. Bright daytime counterpart to the night
// dock: `changed` holds the answer-key switches flipped on the right
// panel; everything else is drawn identically.
window.NS = window.NS || {};

NS.paintSort = function (c, changed) {
  // bright wall + warm floor (self-drawn; NS.room is a night shell)
  const wall = c.createLinearGradient(0, 0, 0, 336);
  wall.addColorStop(0, "#bfe9ff"); wall.addColorStop(1, "#fff3d3");
  NS.rect(c, 0, 0, NS.W, 336, wall);
  const floor = c.createLinearGradient(0, 336, 0, NS.H);
  floor.addColorStop(0, "#f9d49b"); floor.addColorStop(1, "#eeb877");
  NS.rect(c, 0, 336, NS.W, NS.H - 336, floor);
  c.strokeStyle = "rgba(160,100,40,0.25)"; c.lineWidth = 2;
  for (let i = -4; i <= 4; i++) {
    c.beginPath(); c.moveTo(290 + i * 52, 336); c.lineTo(290 + i * 118, NS.H); c.stroke();
  }
  NS.line(c, 0, 372, NS.W, 372, "rgba(160,100,40,0.22)", 2);
  NS.rect(c, 0, 330, NS.W, 7, "#e8a75c");
  NS.rect(c, 0, 337, NS.W, 5, "rgba(46,196,182,0.65)");

  // ceiling strip lights + conduit
  NS.rect(c, 0, 0, NS.W, 10, "#8fd0e8");
  [36, 150, 420, 516].forEach(function (x) {
    NS.rr(c, x, 12, 44, 7, 3, "#fff7dd", "#d9b96a", 1);
  });
  NS.line(c, 0, 26, NS.W, 26, "rgba(90,140,160,0.45)", 3);

  // windows with sky, sun glints and distant rooftops
  [[112, 44, 92, 72], [392, 44, 76, 60]].forEach(function (w) {
    NS.rr(c, w[0], w[1], w[2], w[3], 6, "#eaf9ff", "#7fb8cc", 3);
    NS.circ(c, w[0] + 18, w[1] + 16, 9, "#ffd93d");
    NS.poly(c, [[w[0] + 4, w[1] + w[3] - 4], [w[0] + 30, w[1] + w[3] - 26],
      [w[0] + 52, w[1] + w[3] - 12], [w[0] + w[2] - 4, w[1] + w[3] - 30],
      [w[0] + w[2] - 4, w[1] + w[3] - 4]], "#b8e3c8");
    NS.line(c, w[0] + w[2] / 2, w[1] + 3, w[0] + w[2] / 2, w[1] + w[3] - 3, "#7fb8cc", 3);
  });

  // wall chart + safety poster (left / centre-right)
  NS.rr(c, 20, 128, 58, 72, 5, "#ffffff", NS.STEEL, 2);
  NS.txt(c, "FLOW", 49, 140, 10, NS.INK);
  [NS.TEAL, NS.ORANGE, NS.AMBER, NS.GREEN].forEach(function (col, i) {
    NS.rect(c, 28, 150 + i * 12, 20 + (i * 7) % 22, 7, col);
  });
  NS.rr(c, 402, 116, 44, 54, 5, "#fff7dd", NS.INK, 2);
  NS.poly(c, [[424, 124], [440, 152], [408, 152]], NS.AMBER, NS.INK, 2);
  NS.txt(c, "!", 424, 144, 18, NS.INK);
  NS.txt(c, "MIND BELT", 424, 162, 7, NS.INK);

  // bunting strung under the ceiling, both sides of the sign
  function bunting(x1, x2, y, sag) {
    const cols = [NS.RED, NS.AMBER, NS.TEAL, "#ff8fab", NS.GREEN, "#7b8cff"];
    c.beginPath(); c.moveTo(x1, y);
    c.quadraticCurveTo((x1 + x2) / 2, y + sag * 2, x2, y);
    c.strokeStyle = "rgba(11,28,36,0.55)"; c.lineWidth = 2; c.stroke();
    for (let i = 0; i < 6; i++) {
      const t = (i + 0.5) / 6, x = x1 + (x2 - x1) * t;
      const yy = y + sag * 2 * 2 * t * (1 - t);
      NS.poly(c, [[x - 9, yy], [x + 9, yy], [x, yy + 18]], cols[i % 6], "rgba(11,28,36,0.35)", 1);
    }
  }
  bunting(8, 186, 30, 12); bunting(394, 572, 30, 12);

  // clock, sign, hanging lamp
  NS.clock(c, 72, 72, 26, changed.has("clock"));
  NS.signBoard(c, 190, 22, 200, 52,
    changed.has("sign") ? "SHIPPING" : "SORTING", "PARCEL HUB · DAY SHIFT", changed.has("sign"));
  NS.lamp(c, 500, 62, !changed.has("lamp"));

  // balloon bunch tied to the window frame (a difference)
  if (!changed.has("balloon")) {
    NS.line(c, 132, 140, 124, 168, "rgba(11,28,36,0.6)", 2);
    NS.line(c, 132, 140, 142, 166, "rgba(11,28,36,0.6)", 2);
    NS.circ(c, 116, 108, 17, NS.RED, "#b23a48", 2);
    NS.circ(c, 148, 106, 17, NS.TEAL, "#1d8a7f", 2);
    NS.circ(c, 132, 128, 18, NS.AMBER, "#c9932b", 2);
    NS.circ(c, 110, 102, 5, "rgba(255,255,255,0.75)");
    NS.circ(c, 142, 100, 5, "rgba(255,255,255,0.75)");
    NS.circ(c, 126, 122, 5, "rgba(255,255,255,0.75)");
  } else {
    NS.line(c, 132, 140, 138, 122, "rgba(11,28,36,0.6)", 2); // snapped string
  }

  // left rack: cartons, bins, a trailing plant on top
  NS.rect(c, 16, 196, 6, 140, "#5b8fa8"); NS.rect(c, 104, 196, 6, 140, "#5b8fa8");
  [206, 258, 310].forEach(function (y) { NS.rect(c, 12, y, 102, 7, "#7fb8cc"); });
  NS.carton(c, 24, 164, 52, 42, "#d29a58", true);
  NS.bin(c, 78, 172, 34, 34, "#ff8fab");
  NS.bin(c, 22, 220, 40, 38, NS.TEAL); NS.bin(c, 66, 220, 40, 38, NS.AMBER);
  NS.carton(c, 26, 272, 46, 38, "#c98d4e", false); NS.bin(c, 76, 276, 34, 34, "#7b8cff");
  NS.rr(c, 30, 146, 26, 18, 3, "#e2725b", "#a34a38", 2);
  [[34, 146], [44, 138], [54, 146], [40, 132], [50, 132]].forEach(function (p) {
    NS.circ(c, p[0], p[1], 8, "#3fae5a");
  });

  // right shelving with colourful bins (one bin is a difference)
  NS.rect(c, 452, 104, 7, 148, "#5b8fa8"); NS.rect(c, 556, 104, 7, 148, "#5b8fa8");
  [122, 182, 242].forEach(function (y) { NS.rect(c, 448, y, 118, 7, "#7fb8cc"); });
  NS.bin(c, 462, 88, 40, 34, NS.ORANGE); NS.bin(c, 508, 88, 40, 34, NS.GREEN);
  NS.bin(c, 462, 128, 66, 48, changed.has("shelfbin") ? "#9b5de5" : NS.TEAL);
  NS.bin(c, 532, 136, 32, 40, "#ff8fab");
  NS.bin(c, 460, 196, 36, 40, NS.AMBER); NS.bin(c, 502, 196, 36, 40, "#7b8cff");
  NS.carton(c, 540, 202, 26, 34, "#d29a58", false);
  NS.txt(c, "BINS B2", 507, 262, 10, "#7a5a2b");

  // scanner arch over the belt, status lights + readout
  NS.rect(c, 300, 176, 12, 76, "#5b8fa8"); NS.rect(c, 408, 176, 12, 76, "#5b8fa8");
  NS.rr(c, 294, 158, 132, 24, 8, "#2b6f8e", NS.INK, 2);
  NS.txt(c, "SCAN ▸▸", 352, 170, 12, "#bff5e8");
  [NS.GREEN, NS.AMBER, NS.RED].forEach(function (col, i) {
    NS.circ(c, 398 + i * 11, 170, 4, col, NS.INK, 1);
  });
  NS.line(c, 312, 182, 344, 246, "rgba(255,89,100,0.45)", 3);
  NS.line(c, 408, 182, 376, 246, "rgba(255,89,100,0.45)", 3);

  // robot arm from the ceiling, gripper parcel is a difference
  NS.rr(c, 216, 78, 44, 16, 5, "#2b6f8e", NS.INK, 2);
  NS.line(c, 238, 94, 196, 126, "#ff9f43", 15);
  NS.line(c, 196, 126, 238, 148, "#ff9f43", 13);
  NS.circ(c, 238, 94, 11, "#2b6f8e", NS.INK, 2);
  NS.circ(c, 196, 126, 12, "#2b6f8e", NS.INK, 2);
  NS.circ(c, 196, 126, 5, NS.AMBER);
  const open = changed.has("gripper") ? 10 : 3;
  NS.line(c, 238, 148, 222 - open, 166, NS.INK, 5);
  NS.line(c, 238, 148, 254 + open, 166, NS.INK, 5);
  if (!changed.has("gripper")) NS.carton(c, 214, 151, 48, 34, "#e8b06a", true);

  // conveyor: frame, belt, rollers, legs, end drums
  NS.ellipseShadow(c, 290, 340, 270);
  [70, 190, 310, 430, 522].forEach(function (x) {
    NS.rect(c, x, 278, 10, 56, "#5b8fa8");
    NS.rect(c, x - 6, 330, 22, 7, "#3d6a80");
  });
  NS.rr(c, 26, 246, 528, 34, 10, "#33505f", NS.INK, 2);
  NS.rect(c, 26, 246, 528, 10, "#48697a");
  for (let x = 52; x < 545; x += 34) {
    NS.circ(c, x, 266, 9, "#7fa6b5", "#223f4d", 2);
    NS.circ(c, x, 266, 3, "#223f4d");
  }
  NS.circ(c, 34, 263, 15, NS.ORANGE, NS.INK, 2);
  NS.circ(c, 546, 263, 15, NS.ORANGE, NS.INK, 2);
  NS.hazard(c, 26, 282, 528, 9);
  NS.txt(c, "BELT 2 · 0.8 m/s", 150, 300, 11, "#7a5a2b");

  // parcels riding the belt (the teal one is a difference)
  NS.carton(c, 52, 204, 58, 44, "#d29a58", true);
  NS.rr(c, 122, 212, 46, 36, 5, "#ff8fab", "#c25a7a", 2);
  NS.line(c, 145, 212, 145, 248, "rgba(255,255,255,0.7)", 5);
  NS.rr(c, 180, 218, 40, 30, 5, "#7b8cff", "#4a5ac2", 2);
  NS.txt(c, "AIR", 200, 233, 10, "#ffffff");
  NS.rr(c, 328, 198, 64, 52, 6, changed.has("parcel") ? "#9b5de5" : NS.TEAL,
    changed.has("parcel") ? "#6d3bb5" : "#1d8a7f", 3);
  NS.line(c, 360, 198, 360, 250, "rgba(255,255,255,0.75)", 6);
  NS.rr(c, 340, 222, 40, 18, 2, "#ffffff");
  NS.txt(c, "FRAGILE", 360, 231, 8, NS.INK);
  NS.carton(c, 430, 206, 52, 42, "#c98d4e", true);
  NS.rr(c, 490, 216, 42, 32, 5, NS.GREEN, "#1f9d5c", 2);
  NS.txt(c, "✓", 511, 232, 16, "#ffffff");

  // chute + sorted pile at the belt's left end, cone, extinguisher
  NS.poly(c, [[30, 300], [96, 300], [82, 336], [44, 336]], "#8fd0e8", "#3d6a80", 2);
  NS.circ(c, 52, 322, 10, NS.AMBER); NS.circ(c, 72, 326, 9, "#ff8fab");
  NS.cone(c, 196, 424, 0.75);
  NS.rr(c, 438, 300, 15, 36, 6, NS.RED, NS.INK, 2);
  NS.rect(c, 443, 291, 6, 11, NS.INK);
  NS.txt(c, "FIRE", 445, 318, 6, "#ffffff");

  // potted plant, foreground left
  NS.poly(c, [[30, 386], [66, 386], [60, 420], [36, 420]], "#e2725b", "#a34a38", 2);
  [[48, 356], [32, 368], [64, 368], [40, 346], [58, 346]].forEach(function (p) {
    NS.circ(c, p[0], p[1], 13, "#3fae5a");
  });
  NS.circ(c, 48, 350, 6, "#ff8fab"); NS.circ(c, 62, 364, 5, NS.AMBER);

  // painted floor arrow (direction is a difference)
  const dir = changed.has("arrow") ? -1 : 1;
  c.save(); c.translate(130, 394); c.scale(dir, 1);
  NS.poly(c, [[-42, -8], [12, -8], [12, -18], [46, 0], [12, 18], [12, 8], [-42, 8]],
    "rgba(31,157,92,0.9)", "rgba(11,28,36,0.55)", 2);
  c.restore();
  NS.txt(c, "AGV LANE", 130, 422, 10, "#7a5a2b");

  // AGV with a load crossing the floor (beacon is a difference)
  NS.agv(c, 250, 398, 0.85, {
    accent: NS.TEAL,
    beacon: changed.has("beacon") ? NS.RED : NS.GREEN,
    beaconSquare: changed.has("beacon"),
    screen: "S2▸", load: true
  });

  // worker with a parcel, hard hat is a difference
  NS.ellipseShadow(c, 490, 420, 34);
  NS.line(c, 490, 386, 478, 416, "#2b4d8e", 9);   // legs
  NS.line(c, 490, 386, 502, 416, "#2b4d8e", 9);
  NS.rr(c, 466, 414, 18, 8, 3, NS.INK); NS.rr(c, 494, 414, 18, 8, 3, NS.INK);
  NS.rr(c, 474, 360, 32, 30, 8, NS.ORANGE, "#c25a16", 2); // hi-vis torso
  NS.rect(c, 474, 374, 32, 6, "#ffe9a8");
  NS.line(c, 478, 366, 458, 384, "#f2b98a", 8);    // arms holding parcel
  NS.line(c, 502, 366, 520, 384, "#f2b98a", 8);
  NS.carton(c, 456, 378, 40, 28, "#d29a58", true);
  NS.circ(c, 490, 348, 15, "#f2b98a", "#c98a5a", 2); // head
  NS.circ(c, 485, 348, 2, NS.INK); NS.circ(c, 495, 348, 2, NS.INK);
  c.beginPath(); c.arc(490, 352, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  c.strokeStyle = NS.INK; c.lineWidth = 2; c.stroke();
  c.beginPath(); c.arc(490, 346, 16, Math.PI, 0);  // hard hat dome
  c.closePath();
  c.fillStyle = changed.has("hat") ? NS.RED : NS.AMBER; c.fill();
  c.strokeStyle = NS.INK; c.lineWidth = 2; c.stroke();
  NS.rr(c, 470, 343, 40, 6, 3, changed.has("hat") ? "#c23a48" : "#e0a92e", NS.INK, 1);
};
