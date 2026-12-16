// Tiny WebAudio synth — no audio files, everything is oscillators.
window.NS = window.NS || {};

NS.Sound = (function () {
  let ctx = null;
  let muted = false;

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, dur, type, gain, when, slideTo) {
    if (muted || !ensure()) return;
    const t = ctx.currentTime + (when || 0);
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    amp.gain.setValueAtTime(gain || 0.12, t);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(amp).connect(ctx.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  }

  return {
    toggleMute: function () { muted = !muted; return muted; },
    isMuted: function () { return muted; },
    unlock: function () { ensure(); },
    found: function (combo) {
      const base = 660 + Math.min(combo, 8) * 55;
      tone(base, 0.14, "sine", 0.14);
      tone(base * 1.5, 0.2, "sine", 0.12, 0.07);
    },
    miss: function () { tone(180, 0.22, "sawtooth", 0.07, 0, 110); },
    hint: function () { tone(990, 0.12, "triangle", 0.1); tone(1320, 0.16, "triangle", 0.1, 0.1); },
    tick: function () { tone(1200, 0.05, "square", 0.04); },
    clear: function () {
      [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.28, "triangle", 0.13, i * 0.11); });
    },
    fail: function () { tone(392, 0.3, "triangle", 0.12); tone(311, 0.45, "triangle", 0.12, 0.22); },
    click: function () { tone(740, 0.06, "triangle", 0.08); }
  };
})();
