// Level 1 — Inbound Dock. `v` holds the answer-key switches that are
// flipped on the right-hand panel; everything else is drawn identically.
window.NS = window.NS || {};

NS.paintDock = function (c, v) {
  NS.room(c, "#1b3d4b", 332);

  // ceiling beams, conduit and a cable tray
  NS.rect(c, 0, 0, NS.W, 14, "#0d2733");
  [70, 230, 390, 530].forEach(function (x) { NS.rect(c, x, 0, 16, 26, "#0d2733"); });
  NS.line(c, 0, 30, NS.W, 30, "#33505f", 5);
  NS.line(c, 0, 38, NS.W, 38, "#24424f", 3);

  // wall vent + small high windows (left)
  NS.rr(c, 150, 52, 54, 34, 4, "#12303e", NS.STEEL, 2);
  for (let i = 0; i < 4; i++) NS.line(c, 156, 60 + i * 7, 198, 60 + i * 7, "#33505f", 3);
  NS.clock(c, 84, 76, 26, v.has("clock"));

  // hanging lamp (right)
  NS.lamp(c, 486, 64, !v.has("lamp"));

  // dock sign above the shutter
  NS.signBoard(c, 190, 24, 200, 52,
    v.has("sign") ? "OUTBOUND" : "INBOUND", "BAY 04 · NIGHT SHIFT", v.has("sign"));

  // roller shutter door with slats and a painted band
  NS.rr(c, 196, 92, 188, 240, 6, "#2b4d5e", NS.INK, 3);
  for (let y = 104; y < 326; y += 18) NS.line(c, 202, y, 378, y, "rgba(0,0,0,0.28)", 3);
  NS.rect(c, 196, 164, 188, 24, v.has("stripe") ? NS.ORANGE : NS.TEAL);
  c.fillStyle = "rgba(11,28,36,0.85)";
  for (let x = 214; x < 372; x += 34) {
    NS.poly(c, [[x, 170], [x + 14, 176], [x, 182], [x + 6, 176]], "rgba(11,28,36,0.85)");
  }
  NS.rr(c, 262, 300, 56, 20, 4, "#12303e", NS.STEEL, 2);
  NS.txt(c, "DOCK 04", 290, 310, 12, NS.CREAM);
  // dock bumpers + leveler plate
  NS.rect(c, 188, 286, 14, 46, NS.INK); NS.rect(c, 378, 286, 14, 46, NS.INK);
  NS.poly(c, [[210, 332], [370, 332], [392, 356], [188, 356]], "#24424f", NS.INK, 2);
  NS.hazard(c, 196, 352, 188, 10);

  // left carton stack on a pallet (top carton is a difference)
  NS.rect(c, 34, 326, 152, 10, "#8a5a2b");
  [44, 92, 140].forEach(function (x) { NS.rect(c, x, 336, 22, 10, "#6e451f"); });
  NS.carton(c, 40, 282, 140, 46, "#b97f42", true);
  NS.carton(c, 50, 234, 124, 48, "#c98d4e", false);
  if (!v.has("carton")) NS.carton(c, 62, 186, 100, 48, "#d29a58", true);
  else NS.rr(c, 62, 226, 100, 8, 3, "rgba(0,0,0,0.18)"); // dust outline where it sat
  // shrink-wrapped pallet behind the stack
  NS.rr(c, 24, 150, 66, 84, 5, "#3f7d8c", "#12303e", 2);
  NS.line(c, 24, 178, 90, 178, "rgba(255,255,255,0.35)", 3);
  NS.line(c, 24, 206, 90, 206, "rgba(255,255,255,0.35)", 3);
  NS.txt(c, "FRAGILE", 57, 164, 10, NS.CREAM);

  // safety triangle poster (right wall)
  NS.rr(c, 488, 124, 56, 68, 5, "#f2e8d2", NS.INK, 2);
  NS.poly(c, [[516, 134], [540, 176], [492, 176]], NS.AMBER, NS.INK, 3);
  if (!v.has("safety")) NS.txt(c, "!", 516, 162, 26, NS.INK);
  NS.txt(c, "WATCH AGV", 516, 186, 8, NS.INK);

  // right crate stack with a barcode label (stripe count is a difference)
  NS.rect(c, 408, 326, 140, 10, "#8a5a2b");
  NS.carton(c, 414, 280, 128, 46, "#b97f42", false);
  NS.rr(c, 416, 228, 124, 52, 4, "#c98d4e", "#7c5226", 2);
  NS.line(c, 478, 230, 478, 278, "rgba(124,82,38,0.65)", 4);
  NS.rr(c, 428, 238, 48, 28, 2, "#f2e8d2");
  c.fillStyle = NS.INK;
  let bx = 432;
  const bars = v.has("barcode") ? [6, 2, 6, 2, 6] : [2, 1, 3, 1, 2, 1, 4, 1, 2];
  bars.forEach(function (bw) { c.fillRect(bx, 242, bw, 16); bx += bw + 2.2; });
  NS.txt(c, "SKU-4471", 452, 262, 7, NS.INK);
  NS.txt(c, "↑↑ THIS SIDE UP", 508, 254, 10, "#7c5226");

  // fire extinguisher tucked beside the shutter + bollards
  NS.rr(c, 182, 292, 15, 40, 6, NS.RED, NS.INK, 2);
  NS.rect(c, 187, 282, 6, 12, NS.INK);
  NS.txt(c, "FIRE", 189, 312, 6, "#fff");
  [176, 404].forEach(function (x) {
    NS.rr(c, x, 356, 16, 44, 6, NS.AMBER, NS.INK, 2);
    NS.rect(c, x, 368, 16, 8, NS.INK);
  });

  // AGV crossing the dock (beacon is a difference)
  NS.agv(c, 312, 350, 1, {
    accent: NS.ORANGE,
    beacon: v.has("beacon") ? NS.RED : NS.GREEN,
    beaconSquare: v.has("beacon"),
    screen: "04→"
  });
  NS.carton(c, 238, 352, 52, 36, "#d29a58", true);

  // safety cone (a difference)
  if (!v.has("cone")) NS.cone(c, 508, 382, 1);
  NS.cone(c, 120, 398, 0.8);

  // painted floor guide arrow (direction is a difference)
  const ax = 196, ay = 388, dir = v.has("arrow") ? -1 : 1;
  c.save();
  c.translate(ax, ay); c.scale(dir, 1);
  NS.poly(c, [[-44, -9], [14, -9], [14, -20], [48, 0], [14, 20], [14, 9], [-44, 9]],
    "rgba(61,220,132,0.85)", "rgba(11,28,36,0.6)", 2);
  c.restore();
  NS.txt(c, "AGV LANE", 196, 418, 11, "rgba(246,236,215,0.75)");

  // pallet jack handle, bottom-left foreground
  NS.line(c, 26, 414, 92, 372, NS.ORANGE, 7);
  NS.circ(c, 24, 416, 9, NS.INK, NS.STEEL, 3);
  NS.rr(c, 84, 360, 40, 12, 5, NS.ORANGE, NS.INK, 2);
};
