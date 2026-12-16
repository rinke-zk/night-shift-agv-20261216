// DAY SHIFT game state — diffEngine: state machine, hit-test, scoring
// DiffItem{id,x,y,r,tier,label} · Level{name,tag,seconds,paint,diffs[]}
// score = 100/find + 20/combo-step + 5/sec-left; hint -10s, miss -5s, input, timer, scoring and overlays.
// Screenshot mode: ?shot=1&level=2&found=4&time=73&score=640 drops
// straight into a level with some differences pre-marked and the
// clock frozen, so marketing shots are deterministic.
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const left = $("canvasLeft"), right = $("canvasRight");
  // The canvas viewport is taller than the 580x430 scene space so the
  // panels fill the stage; the scene is painted with a vertical offset
  // over a matching backdrop, and clicks are mapped back by the same
  // offset. Difference coordinates always stay in scene space.
  const VIEW_H = 430, Y_OFF = 0;
  const params = new URLSearchParams(location.search);
  const SHOT = params.get("shot") === "1";

  const state = {
    screen: "start",          // start | playing | paused | clear | failed | final
    levelIdx: 0,
    found: new Set(),
    score: 0,
    levelStartScore: 0,
    combo: 0,
    bestCombo: 0,
    hintsLeft: 3,
    hintsUsed: 0,
    misses: 0,
    timeLeft: 110,
    frozen: false,
    results: [],
    hintId: null,
    hintUntil: 0,
    missMark: null,           // {x, y, until}
    lastTickSecond: -1
  };

  function level() { return NS.LEVELS[state.levelIdx]; }
  function allIds() { return new Set(level().diffs.map(function (d) { return d.id; })); }

  /* ---------------- rendering ---------------- */
  function drawMarkers(c, now) {
    level().diffs.forEach(function (d) {
      if (!state.found.has(d.id)) return;
      c.beginPath(); c.arc(d.x, d.y, 19, 0, Math.PI * 2);
      c.strokeStyle = "#ff5964"; c.lineWidth = 3.5; c.stroke();
      c.beginPath(); c.arc(d.x, d.y, 23, 0, Math.PI * 2);
      c.strokeStyle = "rgba(255,89,100,0.35)"; c.lineWidth = 2; c.stroke();
      NS.circ(c, d.x + 17, d.y - 17, 10, "#0e9f6e", "#ffffff", 2.5);
      c.beginPath();
      c.moveTo(d.x + 12, d.y - 17); c.lineTo(d.x + 16, d.y - 12); c.lineTo(d.x + 23, d.y - 23);
      c.strokeStyle = "#ffffff"; c.lineWidth = 3.5; c.lineJoin = "round"; c.lineCap = "round"; c.stroke();
    });
    if (state.hintId && now < state.hintUntil) {
      const d = level().diffs.find(function (x) { return x.id === state.hintId; });
      const phase = ((now % 600) / 600);
      [0, 0.5].forEach(function (off) {
        const p = (phase + off) % 1;
        c.beginPath(); c.arc(d.x, d.y, 16 + p * 34, 0, Math.PI * 2);
        c.strokeStyle = "rgba(46,196,182," + (0.95 - p * 0.8) + ")";
        c.lineWidth = 5 - p * 3; c.stroke();
      });
      NS.circ(c, d.x, d.y, 5, "#2ec4b6");
    }
    if (state.missMark && now < state.missMark.until) {
      const m = state.missMark;
      NS.line(c, m.x - 13, m.y - 13, m.x + 13, m.y + 13, "#ff5964", 6);
      NS.line(c, m.x + 13, m.y - 13, m.x - 13, m.y + 13, "#ff5964", 6);
    }
  }

  function redraw() {
    const now = performance.now();
    const paint = NS[level().paint];
    const lc = left.getContext("2d"), rc = right.getContext("2d");
    [[lc, new Set()], [rc, allIds()]].forEach(function (pair) {
      const c = pair[0];
      const g = c.createLinearGradient(0, 0, 0, VIEW_H);
      g.addColorStop(0, "#aee3f7");
      g.addColorStop(0.78, "#fdeed3");
      g.addColorStop(1, "#f2cf9b");
      NS.rect(c, 0, 0, NS.W, VIEW_H, g);
      c.save();
      c.translate(0, Y_OFF);
      paint(c, pair[1]);
      drawMarkers(c, now);
      c.restore();
    });
    if ((state.hintId && now < state.hintUntil) ||
        (state.missMark && now < state.missMark.until)) {
      requestAnimationFrame(redraw);
    }
  }

  function fmtTime(s) {
    s = Math.max(0, Math.ceil(s));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  function refreshHud() {
    $("score").textContent = state.score;
    $("combo").textContent = "×" + state.combo;
    $("hints").textContent = state.hintsLeft;
    $("remain").textContent = level().diffs.length - state.found.size;
    $("clock").textContent = fmtTime(state.timeLeft);
    $("timeFill").style.width = (100 * state.timeLeft / level().seconds) + "%";
    $("timerRow").classList.toggle("low", state.timeLeft <= 20 && state.screen === "playing");
    $("btnHint").disabled = state.screen !== "playing" || state.hintsLeft <= 0;
    $("levelName").textContent = "Level " + (state.levelIdx + 1) + " · " + level().name;
    $("levelSub").textContent = level().tag;
    const list = $("checklist");
    list.innerHTML = "";
    level().diffs.forEach(function (d, i) {
      const li = document.createElement("li");
      if (state.found.has(d.id)) {
        li.className = "found";
        li.textContent = "✓ " + (i + 1);
        li.title = d.label;
      } else {
        li.textContent = (i + 1) + " · ?";
      }
      list.appendChild(li);
    });
  }

  let toastTimer = 0;
  function toast(msg, bad) {
    const el = $("toast");
    el.textContent = msg;
    el.className = "show" + (bad ? " bad" : "");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.className = ""; }, 1500);
  }

  /* ---------------- overlays ---------------- */
  let overlayAction = null;
  function showOverlay(kicker, title, bodyHtml, buttonText, action) {
    $("ovKicker").textContent = kicker;
    $("ovTitle").textContent = title;
    $("ovBody").innerHTML = bodyHtml;
    $("ovButton").textContent = buttonText;
    $("overlay").classList.add("show");
    overlayAction = action;
  }
  function hideOverlay() {
    $("overlay").classList.remove("show");
    overlayAction = null;
  }

  function showStart() {
    state.screen = "start";
    showOverlay(
      "AGV warehouse · 5 levels · 50 differences",
      "DAY SHIFT",
      "<p>Spot <b>10 differences</b> in every sunny bay. Compare the two " +
      "pictures and click each difference — on either side — before the " +
      "bell. Streaks build combo points; a wrong click costs " +
      "<b>5 seconds</b>, a hint costs <b>10</b>.</p>" +
      "<div class='levels'>" +
      NS.LEVELS.map(function (l, i) {
        return "<div><b>" + (i + 1) + " · " + l.name + "</b><span>" + l.tag + "</span></div>";
      }).join("") + "</div>",
      "Start shift",
      function () { startRun(); }
    );
    refreshHud(); redraw();
  }

  function showClear(bonus, levelScore) {
    state.screen = "clear";
    const last = state.levelIdx === NS.LEVELS.length - 1;
    showOverlay(
      "Level " + (state.levelIdx + 1) + " complete",
      level().name.toUpperCase() + " ✓",
      "<p class='big'>All 10 differences found</p>" +
      "<p>Time bonus <b>+" + bonus + "</b> · level score <b>" + levelScore +
      "</b> · best combo <b>×" + state.bestCombo + "</b><br>" +
      "Misses " + state.misses + " · hints used " + state.hintsUsed +
      " · total score <b>" + state.score + "</b></p>",
      last ? "See final report" : "Next level",
      function () { last ? showFinal() : startLevel(state.levelIdx + 1); }
    );
  }

  function showFailed() {
    state.screen = "failed";
    NS.Sound.fail();
    showOverlay(
      "Shift bell",
      "TIME UP",
      "<p>You found <b>" + state.found.size + " of 10</b> in " + level().name +
      ". The AGVs are not going anywhere — run the level again.</p>",
      "Retry level",
      function () { state.score = state.levelStartScore; startLevel(state.levelIdx); }
    );
  }

  function showFinal() {
    state.screen = "final";
    const grade = state.score >= 8600 ? "S" : state.score >= 7300 ? "A" :
                  state.score >= 5800 ? "B" : "C";
    const rows = state.results.map(function (r) {
      return "<tr><td>" + r.name + "</td><td>" + r.found + "/10</td><td>" +
        fmtTime(r.timeUsed) + "</td><td>" + r.misses + "</td><td>" + r.score + "</td></tr>";
    }).join("");
    showOverlay(
      "Shift report",
      "SHIFT COMPLETE",
      "<div class='grade'>" + grade + "</div>" +
      "<p class='big'>Final score " + state.score + "</p>" +
      "<table><tr><th>Level</th><th>Found</th><th>Time</th><th>Misses</th><th>Score</th></tr>" +
      rows + "</table>",
      "Play again",
      function () { startRun(); }
    );
    NS.Sound.clear();
  }

  /* ---------------- flow ---------------- */
  function startRun() {
    state.score = 0;
    state.results = [];
    startLevel(0);
  }

  function startLevel(idx) {
    state.levelIdx = idx;
    state.found = new Set();
    state.combo = 0;
    state.bestCombo = 0;
    state.hintsLeft = 3;
    state.hintsUsed = 0;
    state.misses = 0;
    state.timeLeft = level().seconds;
    state.levelStartScore = state.score;
    state.hintId = null;
    state.missMark = null;
    state.lastTickSecond = -1;
    state.screen = "playing";
    hideOverlay();
    refreshHud(); redraw();
    toast(level().name + " — find 10 differences");
  }

  function completeLevel() {
    const bonus = Math.ceil(state.timeLeft) * 5;
    state.score += bonus;
    const levelScore = state.score - state.levelStartScore;
    state.results[state.levelIdx] = {
      name: level().name,
      found: state.found.size,
      timeUsed: level().seconds - state.timeLeft,
      misses: state.misses,
      score: levelScore
    };
    NS.Sound.clear();
    refreshHud(); redraw();
    showClear(bonus, levelScore);
  }

  function pauseToggle() {
    if (state.screen === "playing") {
      state.screen = "paused";
      showOverlay("Paused", "ON BREAK",
        "<p>The warehouse waits. The clock is stopped.</p>",
        "Resume", function () { pauseToggle(); });
    } else if (state.screen === "paused") {
      state.screen = "playing";
      hideOverlay();
    }
    refreshHud();
  }

  /* ---------------- actions ---------------- */
  function useHint() {
    if (state.screen !== "playing" || state.hintsLeft <= 0) return;
    const open = level().diffs.filter(function (d) { return !state.found.has(d.id); });
    if (!open.length) return;
    const pick = open[Math.floor(Math.random() * open.length)];
    state.hintsLeft--;
    state.hintsUsed++;
    state.timeLeft = Math.max(0, state.timeLeft - 10);
    state.hintId = pick.id;
    state.hintUntil = performance.now() + 1900;
    NS.Sound.hint();
    toast("Hint −10s · follow the rings");
    refreshHud(); redraw();
    if (state.timeLeft <= 0) showFailed();
  }

  function canvasPoint(canvas, ev) {
    const r = canvas.getBoundingClientRect();
    const scale = Math.min(r.width / NS.W, r.height / VIEW_H);
    const ox = r.left + (r.width - NS.W * scale) / 2;
    const oy = r.top + (r.height - VIEW_H * scale) / 2;
    return { x: (ev.clientX - ox) / scale, y: (ev.clientY - oy) / scale - Y_OFF };
  }

  function onPanelClick(canvas, panelId) {
    return function (ev) {
      NS.Sound.unlock();
      if (state.screen !== "playing") return;
      const p = canvasPoint(canvas, ev);
      if (p.x < 0 || p.x > NS.W || p.y < 0 || p.y > NS.H) return;
      const hit = level().diffs.find(function (d) {
        return !state.found.has(d.id) &&
          Math.hypot(d.x - p.x, d.y - p.y) <= d.r + 14;
      });
      if (hit) {
        state.found.add(hit.id);
        state.combo++;
        state.bestCombo = Math.max(state.bestCombo, state.combo);
        const points = 100 + (state.combo - 1) * 20;
        state.score += points;
        if (state.hintId === hit.id) state.hintId = null;
        NS.Sound.found(state.combo);
        toast("✓ " + hit.label + "  +" + points);
        refreshHud(); redraw();
        if (state.found.size === level().diffs.length) completeLevel();
      } else {
        const already = level().diffs.some(function (d) {
          return state.found.has(d.id) && Math.hypot(d.x - p.x, d.y - p.y) <= d.r + 14;
        });
        if (already) { toast("Already found that one"); return; }
        state.combo = 0;
        state.misses++;
        state.timeLeft = Math.max(0, state.timeLeft - 5);
        state.missMark = { x: p.x, y: p.y, until: performance.now() + 650 };
        NS.Sound.miss();
        toast("✗ Not a difference · −5s", true);
        const panel = $(panelId);
        panel.classList.remove("shake");
        void panel.offsetWidth;
        panel.classList.add("shake");
        refreshHud(); redraw();
        if (state.timeLeft <= 0) showFailed();
      }
    };
  }

  left.addEventListener("click", onPanelClick(left, "panelLeft"));
  right.addEventListener("click", onPanelClick(right, "panelRight"));
  $("ovButton").addEventListener("click", function () {
    NS.Sound.unlock(); NS.Sound.click();
    if (overlayAction) overlayAction();
  });
  $("btnHint").addEventListener("click", useHint);
  $("btnPause").addEventListener("click", pauseToggle);
  $("btnRestart").addEventListener("click", function () {
    if (state.screen === "start") return;
    state.score = state.levelStartScore;
    startLevel(state.levelIdx);
  });
  $("btnMute").addEventListener("click", function () {
    const muted = NS.Sound.toggleMute();
    $("btnMute").textContent = muted ? "Sound off" : "Sound on";
  });

  document.addEventListener("keydown", function (ev) {
    const k = ev.key.toLowerCase();
    if (k === "enter" && overlayAction) { overlayAction(); }
    else if (k === "h") useHint();
    else if (k === "p") pauseToggle();
    else if (k === "r" && state.screen !== "start") {
      state.score = state.levelStartScore;
      startLevel(state.levelIdx);
    }
  });

  /* ---------------- clock ---------------- */
  let lastFrame = performance.now();
  setInterval(function () {
    const now = performance.now();
    const dt = (now - lastFrame) / 1000;
    lastFrame = now;
    if (state.screen !== "playing" || state.frozen) return;
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 10 && whole !== state.lastTickSecond && whole > 0) {
      state.lastTickSecond = whole;
      NS.Sound.tick();
    }
    refreshHud();
    if (state.timeLeft <= 0) showFailed();
  }, 100);

  /* ---------------- boot / screenshot mode ---------------- */
  if (SHOT) {
    const lvl = Math.min(NS.LEVELS.length, Math.max(1, parseInt(params.get("level") || "1", 10)));
    const foundCount = Math.min(10, Math.max(0, parseInt(params.get("found") || "0", 10)));
    startLevel(lvl - 1);
    // Pre-mark a well-spread subset so shots show markers across the scene.
    const spread = [3, 5, 9, 1, 7, 4, 2, 8, 6, 0];
    for (let i = 0; i < foundCount; i++) {
      state.found.add(level().diffs[spread[i]].id);
    }
    state.combo = foundCount;
    state.bestCombo = foundCount;
    state.score = parseInt(params.get("score") || String(foundCount * 130), 10);
    state.levelStartScore = 0;
    state.timeLeft = parseInt(params.get("time") || "74", 10);
    state.frozen = true;
    $("toast").className = "";
    const scr = params.get("screen");
    if (scr === "start") { showStart(); }
    else if (scr === "final") {
      state.results = NS.LEVELS.map(function (l, i) {
        return { name: l.name, found: 10, timeUsed: 62 + i * 7, misses: i % 3, score: 1640 + i * 90 };
      });
      state.score = 8920; refreshHud(); redraw(); showFinal();
    } else if (scr === "clear") {
      state.found = allIds(); state.combo = 10; state.bestCombo = 10;
      refreshHud(); redraw(); showClear(185, 1985);
    } else { refreshHud(); redraw(); }
  } else {
    showStart();
  }
})();
