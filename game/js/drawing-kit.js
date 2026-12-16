// Shared flat-vector drawing primitives for every warehouse scene.
// Both panels call the same painter; the right panel only flips the
// ten answer-key switches, so all other geometry stays identical.
window.NS = window.NS || {};
NS.W = 580;
NS.H = 430;
NS.INK = "#0b1c24";
NS.CREAM = "#f6ecd7";
NS.AMBER = "#ffc857";
NS.ORANGE = "#ff7a29";
NS.GREEN = "#3ddc84";
NS.TEAL = "#2ec4b6";
NS.RED = "#ff5964";
NS.STEEL = "#7fa6b5";

NS.rr = function (c, x, y, w, h, r, fill, stroke, lw) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); }
};
NS.rect = function (c, x, y, w, h, fill) {
  c.fillStyle = fill; c.fillRect(x, y, w, h);
};
NS.circ = function (c, x, y, r, fill, stroke, lw) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); }
};
NS.line = function (c, x1, y1, x2, y2, color, lw) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = color; c.lineWidth = lw || 3; c.lineCap = "round"; c.stroke();
};
NS.poly = function (c, pts, fill, stroke, lw) {
  c.beginPath();
  pts.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); });
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); }
};
NS.txt = function (c, s, x, y, size, color, align, weight) {
  c.fillStyle = color || NS.CREAM;
  c.font = (weight || 800) + " " + size + "px Arial, Helvetica, sans-serif";
  c.textAlign = align || "center";
  c.textBaseline = "middle";
  c.fillText(s, x, y);
};

// Room shell: panelled teal wall, skirting, tiled floor with guide lanes.
NS.room = function (c, wall, floorY) {
  const g = c.createLinearGradient(0, 0, 0, NS.H);
  g.addColorStop(0, "#aee3f7");
  g.addColorStop(0.55, "#dff3e4");
  g.addColorStop(0.72, "#fdeed3");
  g.addColorStop(0.721, "#f2cf9b");
  g.addColorStop(1, "#e8b978");
  NS.rect(c, 0, 0, NS.W, NS.H, g);
  c.strokeStyle = "rgba(38,90,110,0.14)"; c.lineWidth = 2;
  for (let x = 58; x < NS.W; x += 58) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, floorY); c.stroke(); }
  NS.line(c, 0, 118, NS.W, 118, "rgba(38,90,110,0.12)", 2);
  NS.rect(c, 0, floorY - 8, NS.W, 8, "#c98d4e");
  // floor perspective seams + painted lane
  c.strokeStyle = "rgba(140,90,40,0.28)"; c.lineWidth = 2;
  for (let i = -4; i <= 4; i++) {
    c.beginPath(); c.moveTo(290 + i * 52, floorY); c.lineTo(290 + i * 118, NS.H); c.stroke();
  }
  NS.line(c, 0, floorY + 34, NS.W, floorY + 34, "rgba(140,90,40,0.20)", 2);
  NS.line(c, 0, floorY + 70, NS.W, floorY + 70, "rgba(140,90,40,0.16)", 2);
  NS.rect(c, 0, floorY + 2, NS.W, 5, "rgba(255,122,41,0.75)");
  // festive bunting + wall posters: colour density in every scene
  const cols = ["#ff5964", "#ffc857", "#3ddc84", "#2ec4b6", "#ff7a29", "#8e5bd6"];
  for (let i = 0; i < 12; i++) {
    const bx = 18 + i * 48, by = 16 + Math.sin(i * 1.1) * 5;
    NS.poly(c, [[bx, by], [bx + 26, by], [bx + 13, by + 24]], cols[i % 6]);
  }
  NS.circ(c, 540, 44, 22, "#ffd93b", "#e8a812", 3);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    NS.line(c, 540 + Math.cos(a) * 27, 44 + Math.sin(a) * 27,
      540 + Math.cos(a) * 35, 44 + Math.sin(a) * 35, "#e8a812", 4);
  }
};

// Diagonal hazard strip.
NS.hazard = function (c, x, y, w, h) {
  c.save();
  c.beginPath(); c.rect(x, y, w, h); c.clip();
  NS.rect(c, x, y, w, h, NS.AMBER);
  c.fillStyle = NS.INK;
  for (let i = -2; i < w / 14 + 2; i++) {
    c.beginPath();
    c.moveTo(x + i * 28, y + h); c.lineTo(x + i * 28 + 14, y);
    c.lineTo(x + i * 28 + 28, y); c.lineTo(x + i * 28 + 14, y + h);
    c.closePath(); c.fill();
  }
  c.restore();
  c.strokeStyle = NS.INK; c.lineWidth = 2; c.strokeRect(x, y, w, h);
};

// Cardboard carton with tape cross and a shipping label.
NS.carton = function (c, x, y, w, h, tone, label) {
  NS.rr(c, x, y, w, h, 4, tone || "#c98d4e", "#7c5226", 2);
  NS.line(c, x + w / 2, y + 2, x + w / 2, y + h - 2, "rgba(124,82,38,0.65)", 4);
  NS.line(c, x + 2, y + h * 0.34, x + w - 2, y + h * 0.34, "rgba(124,82,38,0.45)", 3);
  if (label) {
    NS.rr(c, x + w * 0.14, y + h * 0.48, w * 0.42, h * 0.36, 2, "#f2e8d2");
    c.fillStyle = NS.INK;
    let bx = x + w * 0.18;
    [3, 1, 2, 1, 4, 1, 2].forEach(function (bw) {
      c.fillRect(bx, y + h * 0.54, bw, h * 0.2); bx += bw + 2.4;
    });
  }
};

// Storage bin with rim and handle slot.
NS.bin = function (c, x, y, w, h, color) {
  NS.rr(c, x, y, w, h, 5, color, "rgba(0,0,0,0.35)", 2);
  NS.rect(c, x, y, w, 9, "rgba(255,255,255,0.22)");
  NS.rr(c, x + w * 0.32, y + h * 0.42, w * 0.36, 8, 4, "rgba(0,0,0,0.30)");
  NS.rect(c, x + 7, y + h - 14, 26, 7, "rgba(255,255,255,0.55)");
};

// Wall clock; `variant` moves both hands to a clearly different time.
NS.clock = function (c, x, y, r, variant) {
  NS.circ(c, x, y, r + 4, "#0d2733", NS.STEEL, 3);
  NS.circ(c, x, y, r, "#f2e8d2");
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    NS.line(c, x + Math.sin(a) * (r - 6), y - Math.cos(a) * (r - 6),
      x + Math.sin(a) * (r - 2), y - Math.cos(a) * (r - 2), NS.INK, i % 3 ? 2 : 4);
  }
  const hour = variant ? 9.6 : 2.25, min = variant ? 8 : 2.6;
  const ha = hour * Math.PI / 6, ma = min * Math.PI / 6;
  NS.line(c, x, y, x + Math.sin(ha) * r * 0.52, y - Math.cos(ha) * r * 0.52, NS.INK, 5);
  NS.line(c, x, y, x + Math.sin(ma) * r * 0.78, y - Math.cos(ma) * r * 0.78, NS.ORANGE, 4);
  NS.circ(c, x, y, 4, NS.INK);
};

// Hanging work lamp; variant = dark shade, no glow cone.
NS.lamp = function (c, x, y, on) {
  NS.line(c, x, 0, x, y - 16, "#050f14", 4);
  if (on) {
    const g = c.createRadialGradient(x, y + 8, 4, x, y + 8, 74);
    g.addColorStop(0, "rgba(255,214,120,0.50)");
    g.addColorStop(1, "rgba(255,214,120,0)");
    NS.circ(c, x, y + 8, 74, g);
    NS.poly(c, [[x - 16, y + 4], [x + 16, y + 4], [x + 44, y + 78], [x - 44, y + 78]], "rgba(255,214,120,0.10)");
  }
  NS.poly(c, [[x - 26, y + 8], [x + 26, y + 8], [x + 13, y - 18], [x - 13, y - 18]],
    on ? "#24566b" : "#31454f", NS.INK, 2);
  NS.circ(c, x, y + 9, 9, on ? "#ffe3a1" : "#5c707a", NS.INK, 2);
};

// Safety cone.
NS.cone = function (c, x, y, s) {
  NS.ellipseShadow(c, x, y + 4, 30 * s);
  NS.poly(c, [[x - 20 * s, y], [x + 20 * s, y], [x + 6 * s, y - 52 * s], [x - 6 * s, y - 52 * s]], NS.ORANGE, "#9c4410", 2);
  NS.poly(c, [[x - 14 * s, y - 18 * s], [x + 14 * s, y - 18 * s], [x + 10 * s, y - 32 * s], [x - 10 * s, y - 32 * s]], "#f6ecd7");
  NS.rr(c, x - 26 * s, y - 3, 52 * s, 8, 3, "#d95d16", "#9c4410", 2);
};

NS.ellipseShadow = function (c, x, y, rx) {
  c.save();
  c.fillStyle = "rgba(0,0,0,0.35)";
  c.beginPath(); c.ellipse(x, y, rx, rx * 0.22, 0, 0, Math.PI * 2); c.fill();
  c.restore();
};

// Low-profile AGV seen from the side. opts: accent, beacon color/shape,
// screen glyph, label stripe count. Returns nothing; beacon sits at
// (x + 62*s, y - 58*s) so scenes can register it as a difference.
NS.agv = function (c, x, y, s, opts) {
  opts = opts || {};
  const accent = opts.accent || NS.AMBER;
  NS.ellipseShadow(c, x + 62 * s, y + 6, 78 * s);
  // beacon mast + dome
  NS.line(c, x + 62 * s, y - 34 * s, x + 62 * s, y - 52 * s, "#0d2733", 5 * s);
  if (opts.beaconSquare) {
    NS.rr(c, x + 53 * s, y - 68 * s, 18 * s, 18 * s, 3, opts.beacon || NS.RED, NS.INK, 2);
  } else {
    NS.circ(c, x + 62 * s, y - 58 * s, 10 * s, opts.beacon || NS.GREEN, NS.INK, 2);
    NS.circ(c, x + 58 * s, y - 62 * s, 3.4 * s, "rgba(255,255,255,0.8)");
  }
  // deck load
  if (opts.load) NS.carton(c, x + 18 * s, y - 72 * s, 62 * s, 40 * s, "#d29a58", true);
  // body
  NS.rr(c, x, y - 36 * s, 124 * s, 34 * s, 12 * s, "#e8eef0", NS.INK, 2.5);
  NS.rr(c, x, y - 36 * s, 124 * s, 13 * s, 6 * s, accent);
  NS.rr(c, x + 8 * s, y - 20 * s, 34 * s, 13 * s, 3, "#12303e");
  NS.txt(c, opts.screen || "▸▸", x + 25 * s, y - 13 * s, 11 * s, NS.GREEN);
  // lidar puck + sensor eyes
  NS.circ(c, x + 104 * s, y - 14 * s, 8 * s, "#12303e", NS.TEAL, 2);
  NS.circ(c, x + 104 * s, y - 14 * s, 3 * s, NS.TEAL);
  NS.circ(c, x + 86 * s, y - 14 * s, 3.4 * s, NS.ORANGE);
  // side label stripes (detail differences hook in here)
  const stripes = opts.stripes == null ? 4 : opts.stripes;
  for (let i = 0; i < stripes; i++) {
    NS.rect(c, x + (50 + i * 7) * s, y - 19 * s, 3.6 * s, 11 * s, NS.INK);
  }
  // wheels
  [24, 100].forEach(function (wx) {
    NS.circ(c, x + wx * s, y - 2 * s, 11 * s, "#0d1b23", "#33505f", 3);
    NS.circ(c, x + wx * s, y - 2 * s, 4 * s, NS.STEEL);
  });
};

// Overhead sign board with border lamps.
NS.signBoard = function (c, x, y, w, h, text, sub, flipped) {
  NS.rr(c, x, y, w, h, 8, "#0d2733", NS.AMBER, 3);
  NS.txt(c, text, x + w / 2, y + h / 2 - (sub ? 8 : 0), 24, NS.AMBER);
  if (sub) NS.txt(c, sub, x + w / 2, y + h - 13, 12, NS.TEAL);
  for (let i = 0; i < 7; i++) {
    NS.circ(c, x + 14 + i * (w - 28) / 6, y + 7, 3, i % 2 ? NS.ORANGE : NS.GREEN);
  }
  if (flipped) NS.txt(c, "◀", x + 20, y + h / 2, 20, NS.ORANGE);
  else NS.txt(c, "▶", x + w - 20, y + h / 2, 20, NS.GREEN);
};
