// Level catalogue and the answer key. Every level carries exactly ten
// differences: three obvious, four medium, three fine-detail, spread
// across the corners and the centre. x/y are in the 580x430 scene space;
// r is the generous click radius around each change.
window.NS = window.NS || {};

NS.LEVELS = [
  {
    id: "dock",
    name: "Inbound Dock",
    tag: "Bay 04 · night shift",
    seconds: 110,
    paint: "paintDock",
    diffs: [
      { id: "sign",    x: 290, y: 50,  r: 40, tier: "obvious", label: "Sign → OUTBOUND" },
      { id: "carton",  x: 112, y: 212, r: 36, tier: "obvious", label: "Top carton vanished" },
      { id: "cone",    x: 508, y: 356, r: 34, tier: "obvious", label: "Safety cone removed" },
      { id: "lamp",    x: 486, y: 64,  r: 34, tier: "medium",  label: "Hanging lamp off" },
      { id: "beacon",  x: 374, y: 292, r: 30, tier: "medium",  label: "Beacon red + square" },
      { id: "stripe",  x: 290, y: 176, r: 38, tier: "medium",  label: "Shutter stripe orange" },
      { id: "safety",  x: 516, y: 158, r: 30, tier: "medium",  label: "Triangle lost its !" },
      { id: "clock",   x: 84,  y: 76,  r: 34, tier: "detail",  label: "Clock time changed" },
      { id: "barcode", x: 452, y: 252, r: 30, tier: "detail",  label: "Barcode stripes changed" },
      { id: "arrow",   x: 196, y: 388, r: 38, tier: "detail",  label: "Floor arrow reversed" }
    ]
  },
  {
    id: "aisle",
    name: "Picking Aisle",
    tag: "Aisle A3 · goods-to-person",
    seconds: 110,
    paint: "paintAisle",
    diffs: [
      { id: "aisle",   x: 290, y: 46,  r: 40, tier: "obvious", label: "Aisle sign A3 → A8" },
      { id: "grip",    x: 372, y: 216, r: 36, tier: "obvious", label: "Gripper dropped parcel" },
      { id: "shelfbox",x: 488, y: 172, r: 36, tier: "obvious", label: "Rack parcel gone" },
      { id: "scanner", x: 290, y: 104, r: 34, tier: "medium",  label: "Scanner shows red ✗" },
      { id: "bin",     x: 84,  y: 128, r: 36, tier: "medium",  label: "Bin repainted purple" },
      { id: "screen",  x: 262, y: 336, r: 30, tier: "medium",  label: "AGV screen warning" },
      { id: "lamp",    x: 150, y: 52,  r: 32, tier: "medium",  label: "Ceiling lamp off" },
      { id: "board",   x: 488, y: 76,  r: 32, tier: "detail",  label: "Board digits changed" },
      { id: "label",   x: 104, y: 300, r: 32, tier: "detail",  label: "Bin label stripes" },
      { id: "arrow",   x: 452, y: 390, r: 38, tier: "detail",  label: "Floor arrow reversed" }
    ]
  },
  {
    id: "charging",
    name: "Charging Bay",
    tag: "Dock row C · opportunity charge",
    seconds: 110,
    paint: "paintCharging",
    diffs: [
      { id: "sign",    x: 290, y: 48,  r: 40, tier: "obvious", label: "Sign bolt → moon" },
      { id: "cart",    x: 510, y: 338, r: 36, tier: "obvious", label: "Tool cart wheeled away" },
      { id: "plug",    x: 514, y: 252, r: 34, tier: "obvious", label: "Plug pulled out" },
      { id: "fan",     x: 84,  y: 112, r: 36, tier: "medium",  label: "Fan lost a blade" },
      { id: "battery", x: 112, y: 243, r: 34, tier: "medium",  label: "Meter down to 1 bar" },
      { id: "beacon",  x: 290, y: 300, r: 30, tier: "medium",  label: "Beacon turned red" },
      { id: "lamp",    x: 150, y: 54,  r: 32, tier: "medium",  label: "Ceiling lamp off" },
      { id: "board",   x: 486, y: 110, r: 32, tier: "detail",  label: "Fleet % changed" },
      { id: "barcode", x: 150, y: 340, r: 30, tier: "detail",  label: "Side label stripes" },
      { id: "arrow",   x: 196, y: 392, r: 38, tier: "detail",  label: "Floor arrow reversed" }
    ]
  }
];
