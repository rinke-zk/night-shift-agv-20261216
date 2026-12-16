// Level 5 — Rooftop Garden & Solar. Bright open-air counterpart to
// the night scenes: `changed` holds the answer-key switches flipped
// on the right panel; everything else is drawn identically.
window.NS = window.NS || {};

NS.paintGarden = function (c, changed) {
  // sky, distant skyline, rooftop slab with grass patches
  const sky = c.createLinearGradient(0, 0, 0, 322);
  sky.addColorStop(0, "#6ecbf5"); sky.addColorStop(0.7, "#bdeaff");
  sky.addColorStop(1, "#eafbe7");
  NS.rect(c, 0, 0, NS.W, 322, sky);
  [[0, 238, 52, 84], [58, 256, 40, 66], [452, 246, 46, 76], [504, 230, 76, 92],
   [104, 268, 34, 54], [416, 266, 32, 56]].forEach(function (b) {
    NS.rect(c, b[0], b[1], b[2], b[3], "rgba(120,170,200,0.45)");
    for (let wy = b[1] + 10; wy < b[1] + b[3] - 8; wy += 16)
      for (let wx = b[0] + 7; wx < b[0] + b[2] - 8; wx += 14)
        NS.rect(c, wx, wy, 7, 9, "rgba(255,247,200,0.65)");
  });
  const roof = c.createLinearGradient(0, 322, 0, NS.H);
  roof.addColorStop(0, "#f2c48d"); roof.addColorStop(1, "#e0a266");
  NS.rect(c, 0, 322, NS.W, NS.H - 322, roof);
  c.strokeStyle = "rgba(150,90,40,0.28)"; c.lineWidth = 2;
  for (let x = 36; x < NS.W; x += 54) {
    c.beginPath(); c.moveTo(x, 322); c.lineTo(x - 18, NS.H); c.stroke();
  }
  NS.line(c, 0, 362, NS.W, 362, "rgba(150,90,40,0.25)", 2);
  NS.line(c, 0, 398, NS.W, 398, "rgba(150,90,40,0.20)", 2);
  [[70, 404, 120, 20], [330, 412, 150, 16], [492, 396, 80, 18]].forEach(function (g) {
    NS.rr(c, g[0], g[1], g[2], g[3], 9, "#7ed491", "#4da35e", 2);
  });

  // sun with rays (sunglasses are a difference)
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    NS.line(c, 76 + Math.cos(a) * 36, 72 + Math.sin(a) * 36,
      76 + Math.cos(a) * 48, 72 + Math.sin(a) * 48, "#ffb703", 6);
  }
  NS.circ(c, 76, 72, 33, "#ffd93d", "#e8a90c", 3);
  NS.circ(c, 64, 66, 8, "rgba(255,255,255,0.45)");
  if (changed.has("sun")) {
    NS.rr(c, 48, 62, 24, 15, 6, NS.INK); NS.rr(c, 80, 62, 24, 15, 6, NS.INK);
    NS.line(c, 72, 67, 80, 67, NS.INK, 4);
    NS.line(c, 48, 66, 40, 60, NS.INK, 4); NS.line(c, 104, 66, 112, 60, NS.INK, 4);
    NS.circ(c, 58, 66, 3, "rgba(255,255,255,0.7)");
  } else {
    NS.circ(c, 65, 68, 3.4, NS.INK); NS.circ(c, 87, 68, 3.4, NS.INK);
  }
  c.beginPath(); c.arc(76, 78, 13, 0.15 * Math.PI, 0.85 * Math.PI);
  c.strokeStyle = "#b97a06"; c.lineWidth = 3.5; c.stroke();
  NS.circ(c, 56, 82, 6, "rgba(255,140,120,0.65)");
  NS.circ(c, 96, 82, 6, "rgba(255,140,120,0.65)");

  // clouds (the big right one is a difference) + birds
  function cloud(x, y, s) {
    NS.circ(c, x - 26 * s, y + 6 * s, 17 * s, "#ffffff");
    NS.circ(c, x, y - 6 * s, 23 * s, "#ffffff");
    NS.circ(c, x + 27 * s, y + 6 * s, 18 * s, "#ffffff");
    NS.rr(c, x - 42 * s, y + 2 * s, 84 * s, 16 * s, 8 * s, "#ffffff");
  }
  cloud(168, 58, 0.72); cloud(352, 40, 0.55);
  if (!changed.has("cloud")) cloud(472, 68, 1);
  else cloud(520, 44, 0.45);
  [[238, 92], [268, 80], [428, 116]].forEach(function (p) {
    c.beginPath();
    c.arc(p[0] - 7, p[1], 7, Math.PI * 1.15, Math.PI * 1.85);
    c.arc(p[0] + 7, p[1], 7, Math.PI * 1.15, Math.PI * 1.85);
    c.strokeStyle = "#2b6f8e"; c.lineWidth = 2.5; c.stroke();
  });

  // sign board on two posts
  NS.rect(c, 232, 74, 7, 30, "#8a5a2b"); NS.rect(c, 342, 74, 7, 30, "#8a5a2b");
  NS.signBoard(c, 195, 24, 190, 52,
    changed.has("sign") ? "SOLAR FARM" : "ROOF GARDEN", "GREEN WAREHOUSE", changed.has("sign"));

  // bunting strings; the flag at (160,122) is a difference
  function bunting(x1, y1, x2, y2, sag, cols, specialIdx) {
    c.beginPath(); c.moveTo(x1, y1);
    c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
    c.strokeStyle = "rgba(11,28,36,0.55)"; c.lineWidth = 2; c.stroke();
    for (let i = 0; i < cols.length; i++) {
      const t = (i + 0.5) / cols.length;
      const x = x1 + (x2 - x1) * t;
      const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
      const col = (i === specialIdx && changed.has("flag")) ? "#2b6fe0" : cols[i];
      NS.poly(c, [[x - 10, y], [x + 10, y], [x, y + 20]], col, "rgba(11,28,36,0.35)", 1);
    }
  }
  // string A passes through (160,~112) so flag #3 hangs at ~(160,122)
  bunting(16, 100, 304, 100, 14,
    [NS.TEAL, NS.AMBER, NS.GREEN, NS.RED, "#ff8fab", NS.ORANGE, "#7b8cff"], 3);
  bunting(316, 104, 566, 92, 12,
    ["#ff8fab", NS.GREEN, NS.AMBER, NS.TEAL, NS.RED, "#7b8cff", NS.ORANGE], -1);
  NS.rect(c, 12, 96, 6, 120, "#8a5a2b"); NS.rect(c, 562, 88, 6, 128, "#8a5a2b");

  // parapet wall + railing behind the planting
  NS.rect(c, 0, 300, NS.W, 24, "#d98e5f");
  NS.rect(c, 0, 300, NS.W, 6, "#b96f42");
  for (let x = 18; x < NS.W; x += 36) NS.rect(c, x, 282, 5, 20, "#8a5a2b");
  NS.line(c, 0, 284, NS.W, 284, "#8a5a2b", 4);

  // windmill / anemometer, left of the panels
  NS.line(c, 138, 322, 138, 216, "#7a8a94", 6);
  NS.line(c, 138, 300, 118, 322, "#7a8a94", 4);
  NS.line(c, 138, 300, 158, 322, "#7a8a94", 4);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + 0.5;
    const bx = 138 + Math.cos(a) * 30, by = 206 + Math.sin(a) * 30;
    NS.line(c, 138, 206, bx, by, "#5b6a72", 4);
    NS.poly(c, [[bx, by], [bx + Math.cos(a + 1.2) * 18, by + Math.sin(a + 1.2) * 18],
      [bx + Math.cos(a) * 8, by + Math.sin(a) * 8]],
      [NS.RED, NS.AMBER, NS.TEAL, "#ff8fab"][i], "rgba(11,28,36,0.4)", 1);
  }
  NS.circ(c, 138, 206, 7, "#2b6f8e", NS.INK, 2);

  // solar panel array; the centre panel is a difference
  function panel(x, y, w, h, fill) {
    NS.line(c, x + 10, y + h, x + 4, y + h + 34, "#5b6a72", 6);
    NS.line(c, x + w - 10, y + h, x + w - 4, y + h + 34, "#5b6a72", 6);
    NS.poly(c, [[x, y + 12], [x + 12, y], [x + w, y], [x + w - 12, y + h], [x, y + h]],
      fill, NS.INK, 2.5);
    c.save();
    c.beginPath();
    c.moveTo(x, y + 12); c.lineTo(x + 12, y); c.lineTo(x + w, y);
    c.lineTo(x + w - 12, y + h); c.lineTo(x, y + h); c.closePath(); c.clip();
    c.strokeStyle = "rgba(255,255,255,0.55)"; c.lineWidth = 2;
    for (let gx = x + 16; gx < x + w; gx += 20) {
      c.beginPath(); c.moveTo(gx, y - 2); c.lineTo(gx - 10, y + h + 2); c.stroke();
    }
    for (let gy = y + 13; gy < y + h; gy += 13) {
      c.beginPath(); c.moveTo(x - 2, gy); c.lineTo(x + w + 2, gy); c.stroke();
    }
    NS.poly(c, [[x + 14, y + h], [x + 44, y], [x + 66, y], [x + 36, y + h]],
      "rgba(255,255,255,0.20)");
    c.restore();
  }
  panel(158, 196, 78, 48, "#1d5fa8");
  panel(238, 192, 104, 52, changed.has("solar") ? "#ff8c1a" : "#1d5fa8");
  panel(346, 196, 78, 48, "#1d5fa8");
  NS.rr(c, 252, 286, 76, 30, 5, "#2b6f8e", NS.INK, 2); // inverter box
  NS.txt(c, "⚡ 4.2 kW", 290, 301, 12, "#ffe9a8");
  NS.circ(c, 262, 294, 3.5, NS.GREEN);

  // butterfly over the panels (a difference)
  if (!changed.has("butterfly")) {
    c.save(); c.translate(402, 142); c.rotate(-0.25);
    [[-15, -10], [15, -10], [-12, 10], [12, 10]].forEach(function (p, i) {
      c.beginPath();
      c.ellipse(p[0], p[1], i < 2 ? 16 : 12, i < 2 ? 11 : 9, p[0] < 0 ? -0.6 : 0.6, 0, Math.PI * 2);
      c.fillStyle = i < 2 ? "#ff8fab" : "#ffb703"; c.fill();
      c.strokeStyle = "#8a4a6a"; c.lineWidth = 2; c.stroke();
    });
    NS.circ(c, -16, -12, 4, "#ffffff"); NS.circ(c, 16, -12, 4, "#ffffff");
    c.beginPath(); c.ellipse(0, 0, 4.5, 15, 0, 0, Math.PI * 2);
    c.fillStyle = NS.INK; c.fill();
    NS.line(c, 0, -14, -9, -24, NS.INK, 2); NS.line(c, 0, -14, 9, -24, NS.INK, 2);
    NS.circ(c, -10, -25, 3, NS.INK); NS.circ(c, 10, -25, 3, NS.INK);
    c.restore();
  }

  // sunflowers + mixed flower bed, left (big head is a difference)
  function sunflower(x, y, r, petal) {
    NS.line(c, x, y + r, x - 4, 392, "#2f8f4e", 6);
    NS.poly(c, [[x - 2, y + 66], [x - 30, y + 50], [x - 4, y + 88]], "#3fae5a", "#2f8f4e", 1);
    NS.poly(c, [[x, y + 92], [x + 28, y + 78], [x + 2, y + 112]], "#3fae5a", "#2f8f4e", 1);
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      c.save(); c.translate(x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.95);
      c.rotate(a);
      c.beginPath(); c.ellipse(0, 0, r * 0.52, r * 0.26, 0, 0, Math.PI * 2);
      c.fillStyle = petal; c.fill();
      c.strokeStyle = "rgba(150,90,10,0.6)"; c.lineWidth = 1.5; c.stroke();
      c.restore();
    }
    NS.circ(c, x, y, r * 0.62, "#7a4a1f", "#5a3413", 2);
    [[-6, -5], [5, -8], [0, 2], [-8, 6], [8, 6], [2, -1]].forEach(function (p) {
      NS.circ(c, x + p[0] * r / 22, y + p[1] * r / 22, 2.4, "#a9743a");
    });
  }
  sunflower(72, 252, 24, changed.has("sunflower") ? "#ff6fae" : "#ffc61a");
  sunflower(118, 286, 15, "#ffc61a");
  NS.rr(c, 18, 388, 128, 30, 5, "#a9713f", "#7c5226", 2); // planter
  NS.line(c, 18, 403, 146, 403, "rgba(124,82,38,0.7)", 3);
  [[34, "#ff5964"], [56, "#ff8fab"], [80, "#ffffff"], [104, "#ffb703"], [128, "#ff5964"]]
    .forEach(function (f) {
      NS.line(c, f[0], 392, f[0], 372, "#2f8f4e", 3);
      for (let i = 0; i < 5; i++) {
        const a = i * Math.PI * 2 / 5;
        NS.circ(c, f[0] + Math.cos(a) * 6, 366 + Math.sin(a) * 6, 5.5, f[1]);
      }
      NS.circ(c, f[0], 366, 4, "#ffd93d");
    });

  // beehive on a stand + bees (stripe colour is a difference)
  NS.line(c, 482, 292, 474, 322, "#8a5a2b", 6);
  NS.line(c, 528, 292, 536, 322, "#8a5a2b", 6);
  NS.rr(c, 468, 224, 74, 70, 8, changed.has("beehive") ? "#bfe3ff" : "#ffd93d",
    "#a97b06", 2.5);
  [240, 256, 272].forEach(function (y) {
    NS.rect(c, 470, y, 70, 9, changed.has("beehive") ? "#2b6fe0" : "#8a5a2b");
  });
  NS.poly(c, [[460, 226], [505, 202], [550, 226]], "#e2725b", "#a34a38", 2);
  NS.circ(c, 505, 262, 9, "#5a3413"); // entrance
  NS.txt(c, "HONEY", 505, 234, 9, "#7a4a1f");
  [[448, 216], [462, 246], [552, 240], [540, 206], [492, 188]].forEach(function (p) {
    c.beginPath(); c.ellipse(p[0], p[1], 8, 6, 0.4, 0, Math.PI * 2);
    c.fillStyle = "#ffd93d"; c.fill();
    c.strokeStyle = NS.INK; c.lineWidth = 1.5; c.stroke();
    NS.line(c, p[0] - 2, p[1] - 5, p[0] - 1, p[1] + 5, NS.INK, 3);
    c.beginPath(); c.ellipse(p[0] + 1, p[1] - 8, 6, 3.5, -0.5, 0, Math.PI * 2);
    c.fillStyle = "rgba(255,255,255,0.85)"; c.fill();
  });

  // herb pots + watering can + coiled hose, foreground left/centre
  [[162, 392, "#3fae5a"], [196, 400, "#7ed491"]].forEach(function (p) {
    NS.poly(c, [[p[0] - 14, p[1]], [p[0] + 14, p[1]], [p[0] + 10, p[1] + 24],
      [p[0] - 10, p[1] + 24]], "#e2725b", "#a34a38", 2);
    [[-8, -12], [0, -18], [8, -12], [-4, -6], [5, -7]].forEach(function (o) {
      NS.circ(c, p[0] + o[0], p[1] + o[1], 7, p[2]);
    });
  });
  NS.rr(c, 118, 404, 30, 20, 5, NS.TEAL, "#1d8a7f", 2); // watering can
  NS.line(c, 118, 410, 100, 400, "#1d8a7f", 6);
  NS.circ(c, 98, 399, 5, "#1d8a7f");
  c.beginPath(); c.arc(138, 402, 10, Math.PI, 0);
  c.strokeStyle = "#1d8a7f"; c.lineWidth = 4; c.stroke();
  [16, 11, 6].forEach(function (r) {
    c.beginPath(); c.arc(356, 402, r, 0, Math.PI * 2);
    c.strokeStyle = "#2f8f4e"; c.lineWidth = 4; c.stroke();
  });

  // AGV carrying a potted flower (beacon is a difference)
  NS.agv(c, 210, 400, 0.85, {
    accent: NS.GREEN,
    beacon: changed.has("beacon") ? NS.RED : NS.GREEN,
    beaconSquare: changed.has("beacon"),
    screen: "☀▸"
  });
  NS.poly(c, [[218, 348], [244, 348], [240, 366], [222, 366]], "#e2725b", "#a34a38", 2);
  [[224, 340], [232, 332], [240, 340]].forEach(function (p) {
    NS.circ(c, p[0], p[1], 7, "#3fae5a");
  });
  NS.circ(c, 232, 334, 5, "#ff8fab");

  // tomato planter, right foreground (tomatoes are a difference)
  NS.ellipseShadow(c, 452, 398, 58);
  NS.rr(c, 402, 358, 100, 36, 5, "#a9713f", "#7c5226", 2);
  NS.line(c, 402, 376, 502, 376, "rgba(124,82,38,0.7)", 3);
  NS.txt(c, "TOMATO", 452, 386, 10, "#fff3d3");
  NS.line(c, 452, 360, 452, 318, "#2f8f4e", 5);
  NS.line(c, 452, 340, 424, 326, "#2f8f4e", 4);
  NS.line(c, 452, 336, 480, 322, "#2f8f4e", 4);
  [[424, 324], [452, 314], [480, 320], [436, 342], [468, 340], [452, 330]].forEach(function (p) {
    NS.circ(c, p[0], p[1], 13, "#3fae5a");
    NS.circ(c, p[0] - 4, p[1] - 4, 7, "#57c474");
  });
  if (!changed.has("tomato")) {
    [[430, 338], [452, 330], [474, 340]].forEach(function (p) {
      NS.circ(c, p[0], p[1], 10, NS.RED, "#b23a48", 2);
      NS.circ(c, p[0] - 3, p[1] - 3, 3, "rgba(255,255,255,0.8)");
      NS.poly(c, [[p[0] - 5, p[1] - 9], [p[0] + 5, p[1] - 9], [p[0], p[1] - 14]], "#2f8f4e");
    });
  }

  // grass tufts + stepping stones scattered on the roof
  [[286, 420], [392, 424], [536, 420], [156, 424], [58, 330]].forEach(function (p) {
    [-8, -3, 2, 7].forEach(function (o) {
      NS.line(c, p[0] + o, p[1], p[0] + o * 1.6, p[1] - 13, "#3fae5a", 3);
    });
  });
  [[322, 386], [368, 392]].forEach(function (p) {
    c.beginPath(); c.ellipse(p[0], p[1], 20, 7, 0, 0, Math.PI * 2);
    c.fillStyle = "#cbb9a3"; c.fill();
    c.strokeStyle = "#9a8468"; c.lineWidth = 2; c.stroke();
  });
  NS.cone(c, 548, 424, 0.7);
};
