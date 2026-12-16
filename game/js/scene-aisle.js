// Level 2 — Picking Aisle. Same contract as the dock: `v` flips only
// the ten answer-key switches on the right-hand panel.
window.NS = window.NS || {};

function rackFrame(c, x) {
  NS.rr(c, x, 92, 184, 244, 6, "#16323f", NS.INK, 3);
  [92, 164, 236, 308].forEach(function (y) {
    NS.rect(c, x, y, 184, 10, "#e07b2a");
    NS.rect(c, x, y + 10, 184, 4, "rgba(0,0,0,0.35)");
  });
  NS.rect(c, x, 92, 10, 244, "#24566b");
  NS.rect(c, x + 174, 92, 10, 244, "#24566b");
  for (let y = 110; y < 330; y += 24) {
    NS.circ(c, x + 5, y, 2.4, NS.STEEL);
    NS.circ(c, x + 179, y, 2.4, NS.STEEL);
  }
}

NS.paintAisle = function (c, v) {
  NS.room(c, "#1a3947", 336);
  NS.rect(c, 0, 0, NS.W, 14, "#0d2733");
  [60, 200, 340, 500].forEach(function (x) { NS.rect(c, x, 0, 16, 24, "#0d2733"); });
  NS.line(c, 0, 28, NS.W, 28, "#33505f", 5);

  NS.lamp(c, 150, 52, !v.has("lamp"));
  NS.lamp(c, 430, 52, true);

  // aisle sign (a difference)
  NS.signBoard(c, 190, 20, 200, 52,
    v.has("aisle") ? "AISLE A8" : "AISLE A3", "GOODS-TO-PERSON", v.has("aisle"));

  // status board with a shift clock (digits are a difference)
  NS.rr(c, 444, 52, 88, 48, 5, "#0d2733", NS.STEEL, 2);
  NS.txt(c, v.has("board") ? "02:41" : "02:14", 488, 70, 20, NS.GREEN);
  NS.txt(c, "PICKS 1,204", 488, 90, 10, NS.AMBER);
  // small wall clock echo on the left
  NS.rr(c, 44, 52, 72, 34, 5, "#0d2733", NS.STEEL, 2);
  NS.txt(c, "ZONE B", 80, 64, 12, NS.TEAL);
  NS.txt(c, "98.2% OK", 80, 79, 10, NS.CREAM);

  // distant rack silhouettes behind the scanner arch
  NS.rr(c, 232, 140, 116, 196, 4, "#102833");
  for (let y = 168; y < 330; y += 40) NS.rect(c, 232, y, 116, 6, "#1d4256");
  for (let i = 0; i < 9; i++) {
    NS.rect(c, 242 + (i % 3) * 36, 146 + Math.floor(i / 3) * 40, 28, 20,
      ["#2b5d72", "#7a5a33", "#38695c"][i % 3]);
  }

  // left rack: bins in three rows
  rackFrame(c, 18);
  NS.bin(c, 28, 104, 112, 52, v.has("bin") ? "#8e5bd6" : NS.TEAL); // repaint = difference
  NS.bin(c, 146, 104, 48, 52, "#e0a32e");
  NS.bin(c, 28, 176, 76, 52, "#d96c3f");
  NS.bin(c, 110, 176, 84, 52, "#3f7d8c");
  NS.carton(c, 40, 196, 52, 32, "#c98d4e", true);
  // bottom row: one wide bin whose label stripes are a difference
  NS.bin(c, 28, 248, 166, 52, "#466f83");
  NS.rr(c, 76, 288, 56, 24, 3, "#f2e8d2");
  c.fillStyle = NS.INK;
  let bx = 80;
  (v.has("label") ? [7, 2, 7, 2, 7] : [2, 1, 3, 1, 2, 1, 4, 1]).forEach(function (bw) {
    c.fillRect(bx, 292, bw, 12); bx += bw + 2.2;
  });
  NS.txt(c, "BIN-104", 104, 320, 8, NS.INK);

  // right rack: bins plus a parcel that can vanish
  rackFrame(c, 378);
  NS.bin(c, 388, 104, 80, 52, "#3f7d8c");
  NS.bin(c, 474, 104, 80, 52, "#d96c3f");
  NS.bin(c, 388, 176, 52, 52, "#e0a32e");
  if (!v.has("shelfbox")) NS.carton(c, 448, 148, 80, 50, "#d29a58", true);
  else NS.rr(c, 448, 190, 80, 8, 3, "rgba(0,0,0,0.20)");
  NS.bin(c, 388, 248, 80, 52, NS.TEAL);
  NS.bin(c, 474, 248, 80, 52, "#466f83");
  NS.carton(c, 492, 262, 52, 34, "#c98d4e", false);

  // scanner arch over the aisle centre (indicator is a difference)
  NS.rr(c, 222, 96, 16, 240, 5, "#24566b", NS.INK, 2);
  NS.rr(c, 342, 96, 16, 240, 5, "#24566b", NS.INK, 2);
  NS.rr(c, 214, 84, 152, 40, 8, "#0d2733", NS.TEAL, 3);
  NS.txt(c, "SCAN", 252, 104, 15, NS.TEAL);
  if (v.has("scanner")) {
    NS.circ(c, 290, 104, 15, NS.RED, NS.INK, 2);
    NS.line(c, 282, 96, 298, 112, "#fff", 5);
    NS.line(c, 298, 96, 282, 112, "#fff", 5);
  } else {
    NS.circ(c, 290, 104, 15, NS.GREEN, NS.INK, 2);
    NS.poly(c, [[281, 104], [288, 111], [300, 96]], null, "#fff", 5);
    c.beginPath(); c.moveTo(281, 104); c.lineTo(288, 111); c.lineTo(300, 96);
    c.strokeStyle = "#fff"; c.lineWidth = 5; c.lineJoin = "round"; c.stroke();
  }
  NS.txt(c, "RFID", 328, 104, 12, NS.AMBER);
  // scan light curtain
  c.fillStyle = "rgba(46,196,182,0.07)";
  c.fillRect(238, 124, 104, 212);
  for (let x = 248; x < 340; x += 16) NS.line(c, x, 124, x, 336, "rgba(46,196,182,0.13)", 2);

  // robot picking arm (gripper parcel is a difference)
  NS.ellipseShadow(c, 386, 352, 44);
  NS.rr(c, 362, 316, 48, 36, 6, "#24566b", NS.INK, 2);
  NS.circ(c, 386, 316, 17, "#e07b2a", NS.INK, 2);
  NS.line(c, 386, 316, 414, 222, "#e8eef0", 17);
  NS.line(c, 386, 316, 414, 222, "#e07b2a", 7);
  NS.circ(c, 414, 222, 14, "#e07b2a", NS.INK, 2);
  NS.line(c, 414, 222, 376, 202, "#e8eef0", 14);
  NS.line(c, 414, 222, 376, 202, "#e07b2a", 6);
  NS.circ(c, 372, 202, 11, "#12303e", NS.STEEL, 2);
  // gripper fingers
  NS.line(c, 372, 208, 356, 230, NS.STEEL, 6);
  NS.line(c, 372, 208, 388, 230, NS.STEEL, 6);
  if (!v.has("grip")) NS.carton(c, 344, 222, 56, 40, "#d29a58", true);

  // AGV waiting under the arch (screen glyph is a difference)
  NS.agv(c, 237, 349, 1, {
    accent: NS.TEAL,
    beacon: NS.GREEN,
    screen: v.has("screen") ? "⚠!" : "▸▸"
  });
  if (v.has("screen")) NS.rr(c, 243, 326, 38, 17, 3, null, NS.RED, 3);

  // floor props: tote stack, step ladder, stray parcel
  NS.bin(c, 40, 356, 84, 40, "#e0a32e");
  NS.bin(c, 48, 322, 84, 40, "#3f7d8c");
  NS.line(c, 150, 404, 176, 348, NS.STEEL, 6);
  NS.line(c, 196, 404, 184, 348, NS.STEEL, 6);
  [366, 382, 396].forEach(function (y) { NS.line(c, 160, y, 192, y, NS.STEEL, 5); });
  NS.carton(c, 520, 368, 52, 36, "#c98d4e", true);
  NS.cone(c, 226, 402, 0.75);

  // painted floor guide arrow (direction is a difference)
  const dir = v.has("arrow") ? -1 : 1;
  c.save(); c.translate(452, 390); c.scale(dir, 1);
  NS.poly(c, [[-44, -9], [14, -9], [14, -20], [48, 0], [14, 20], [14, 9], [-44, 9]],
    "rgba(255,200,87,0.9)", "rgba(11,28,36,0.6)", 2);
  c.restore();
  NS.txt(c, "PICK LANE", 452, 418, 11, "rgba(246,236,215,0.75)");
};
