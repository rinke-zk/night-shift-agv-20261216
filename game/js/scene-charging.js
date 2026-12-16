// Level 3 — Charging Bay. Same contract: `v` flips only the ten
// answer-key switches on the right-hand panel.
window.NS = window.NS || {};

function dockTower(c, x, pct, barColor, bars) {
  NS.rr(c, x, 164, 92, 154, 10, "#16323f", NS.INK, 3);
  NS.rr(c, x + 10, 176, 72, 44, 6, "#0d2733", NS.STEEL, 2);
  NS.txt(c, pct, x + 46, 192, 19, NS.GREEN);
  NS.txt(c, "CHARGING", x + 46, 210, 9, NS.TEAL);
  // battery meter: four slots, `bars` of them lit
  NS.rr(c, x + 14, 232, 64, 22, 4, null, NS.CREAM, 2);
  NS.rect(c, x + 78, 238, 5, 10, NS.CREAM);
  for (let i = 0; i < 4; i++) {
    NS.rect(c, x + 18 + i * 15, 236, 11, 14, i < bars ? barColor : "#24424f");
  }
  [0, 1, 2].forEach(function (i) {
    NS.circ(c, x + 24 + i * 22, 276, 6, [NS.GREEN, NS.AMBER, NS.TEAL][i], NS.INK, 2);
  });
  NS.hazard(c, x + 8, 296, 76, 12);
}

NS.paintCharging = function (c, v) {
  NS.room(c, "#193845", 336);
  NS.rect(c, 0, 0, NS.W, 14, "#0d2733");
  [80, 260, 440].forEach(function (x) { NS.rect(c, x, 0, 16, 24, "#0d2733"); });
  NS.line(c, 0, 28, NS.W, 28, "#33505f", 5);
  // cable tray with drooping feeds to each dock
  NS.line(c, 40, 140, 540, 140, "#24424f", 8);
  [112, 290, 468].forEach(function (x) {
    c.beginPath(); c.moveTo(x, 140);
    c.quadraticCurveTo(x + 16, 168, x, 196);
    c.strokeStyle = "#0d2733"; c.lineWidth = 5; c.stroke();
  });

  NS.lamp(c, 150, 54, !v.has("lamp"));
  NS.lamp(c, 430, 54, true);

  // bay sign: lightning bolt becomes a moon (a difference)
  NS.rr(c, 190, 22, 200, 52, 8, "#0d2733", NS.AMBER, 3);
  NS.txt(c, "CHARGING BAY", 282, 42, 21, NS.AMBER);
  NS.txt(c, "DOCK ROW C", 282, 61, 11, NS.TEAL);
  NS.txt(c, v.has("sign") ? "☾" : "⚡", 362, 48, 26, v.has("sign") ? NS.STEEL : NS.AMBER);
  for (let i = 0; i < 7; i++) NS.circ(c, 204 + i * 28.6, 29, 3, i % 2 ? NS.ORANGE : NS.GREEN);

  // wall fan (a missing blade is a difference)
  NS.circ(c, 84, 112, 36, "#0d2733", NS.STEEL, 3);
  const blades = v.has("fan") ? 2 : 3;
  for (let i = 0; i < blades; i++) {
    const a = i * (Math.PI * 2 / 3) + 0.5;
    c.save(); c.translate(84, 112); c.rotate(a);
    NS.rr(c, -8, -32, 16, 28, 8, "#7fa6b5", NS.INK, 2);
    c.restore();
  }
  NS.circ(c, 84, 112, 8, "#e07b2a", NS.INK, 2);
  for (let r = 14; r <= 34; r += 10) {
    c.beginPath(); c.arc(84, 112, r, 0, Math.PI * 2);
    c.strokeStyle = "rgba(127,166,181,0.35)"; c.lineWidth = 2; c.stroke();
  }

  // fleet status board (percentage is a difference)
  NS.rr(c, 438, 84, 96, 52, 5, "#0d2733", NS.STEEL, 2);
  NS.txt(c, "FLEET", 486, 98, 11, NS.TEAL);
  NS.txt(c, v.has("board") ? "42%" : "87%", 486, 120, 22, v.has("board") ? NS.AMBER : NS.GREEN);
  // small poster, left of the board
  NS.rr(c, 392, 92, 36, 44, 4, "#f2e8d2", NS.INK, 2);
  NS.txt(c, "⚡", 410, 108, 18, NS.ORANGE);
  NS.txt(c, "400V", 410, 126, 10, NS.INK);

  // three charging docks; left meter + right plug are differences
  dockTower(c, 66, "92%", v.has("battery") ? NS.RED : NS.GREEN, v.has("battery") ? 1 : 4);
  dockTower(c, 244, "67%", NS.GREEN, 3);
  dockTower(c, 422, "81%", NS.GREEN, 3);
  // charging cables from towers to vehicles
  c.strokeStyle = "#0d2733"; c.lineWidth = 6; c.lineCap = "round";
  c.beginPath(); c.moveTo(140, 290); c.quadraticCurveTo(180, 330, 196, 340); c.stroke();
  c.beginPath(); c.moveTo(318, 290); c.quadraticCurveTo(352, 330, 336, 342); c.stroke();
  if (v.has("plug")) {
    // plug pulled out of the right tower's side socket: cable dangles
    c.beginPath(); c.moveTo(514, 252); c.quadraticCurveTo(548, 296, 528, 338); c.stroke();
    NS.rr(c, 504, 242, 20, 20, 4, "#0d2733", NS.RED, 3);
    NS.circ(c, 514, 252, 4, NS.RED);
    NS.rr(c, 516, 332, 24, 15, 4, NS.ORANGE, NS.INK, 2);
    NS.line(c, 540, 336, 551, 332, NS.STEEL, 4);
    NS.line(c, 540, 342, 551, 344, NS.STEEL, 4);
  } else {
    c.beginPath(); c.moveTo(520, 258); c.quadraticCurveTo(544, 300, 496, 340); c.stroke();
    NS.rr(c, 500, 238, 28, 28, 5, NS.ORANGE, NS.INK, 2);
    NS.txt(c, "⚡", 514, 252, 15, NS.INK);
  }

  // floor charging pads
  [158, 290, 448].forEach(function (x) {
    NS.rr(c, x - 66, 362, 132, 26, 10, "#12303e", NS.TEAL, 2);
    NS.txt(c, "⚡", x, 375, 15, NS.TEAL);
  });

  // three AGVs on charge (middle beacon + left label are differences)
  NS.agv(c, 96, 356, 1, {
    accent: NS.GREEN, beacon: NS.GREEN, screen: "92%",
    stripes: v.has("barcode") ? 7 : 4
  });
  NS.agv(c, 228, 358, 1, {
    accent: NS.AMBER,
    beacon: v.has("beacon") ? NS.RED : NS.GREEN,
    beaconSquare: v.has("beacon"),
    screen: "67%"
  });
  NS.agv(c, 386, 356, 1, { accent: NS.TEAL, beacon: NS.GREEN, screen: "81%" });

  // tool cart, right foreground (its absence is a difference)
  if (!v.has("cart")) {
    NS.ellipseShadow(c, 510, 382, 46);
    NS.rr(c, 468, 304, 84, 62, 7, "#c0392b", NS.INK, 2);
    [318, 336, 352].forEach(function (y) {
      NS.rr(c, 476, y - 8, 68, 13, 3, "#e8eef0", NS.INK, 2);
      NS.rr(c, 500, y - 5, 20, 6, 3, NS.INK);
    });
    NS.line(c, 552, 312, 566, 296, NS.STEEL, 6);
    NS.circ(c, 482, 374, 9, NS.INK, NS.STEEL, 3);
    NS.circ(c, 538, 374, 9, NS.INK, NS.STEEL, 3);
    NS.rr(c, 486, 284, 30, 20, 4, "#24566b", NS.INK, 2); // battery pack on top
    NS.txt(c, "⚡", 501, 294, 13, NS.AMBER);
  }

  // extinguisher, cone, spare battery crates
  NS.rr(c, 30, 300, 16, 40, 6, NS.RED, NS.INK, 2);
  NS.rect(c, 35, 290, 6, 12, NS.INK);
  NS.cone(c, 356, 402, 0.8);
  NS.carton(c, 24, 372, 56, 36, "#c98d4e", true);

  // painted floor guide arrow (direction is a difference)
  const dir = v.has("arrow") ? -1 : 1;
  c.save(); c.translate(196, 392); c.scale(dir, 1);
  NS.poly(c, [[-44, -9], [14, -9], [14, -20], [48, 0], [14, 20], [14, 9], [-44, 9]],
    "rgba(61,220,132,0.85)", "rgba(11,28,36,0.6)", 2);
  c.restore();
  NS.txt(c, "CHARGE LANE", 196, 420, 11, "rgba(246,236,215,0.75)");
};
