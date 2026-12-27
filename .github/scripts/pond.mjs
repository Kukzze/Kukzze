// Paints the pond at the top of the profile. One lily pad is one project that merged my
// code, one koi is one project I made, one folded leaf is a pull request in review.
import { readFileSync } from "node:fs";
import { koi, SKINS } from "./koi.mjs";
import { strokes, write } from "./letters.mjs";

const picture = (name) => `data:image/webp;base64,${readFileSync(new URL(`../pond/${name}.webp`, import.meta.url)).toString("base64")}`;
const PADS = 6;
const LEAVES = 4;

// Width and height of a picture, and the point in it that goes where you put it.
const BOXES = {
  pad: [100, 100, 50, 50],
  leaf: [48, 32, 22, 16],
  lotus: [44, 44, 22, 22],
  dragonfly: [84, 84, 42, 42],
  petal: [20, 20, 10, 10],
  shade: [100, 100, 50, 50],
  tree: [390, 226, 390, 0],
};

// After this many seconds everything rests, so a forgotten tab costs nothing.
const AWAKE = 150;
const INK = {
  night: { text: "#f6f2e2", edge: "#06202e", lift: "#04141f", shade: 0.28 },
  day: { text: "#0f2f3b", edge: "#dcf3ec", lift: "#eafaf4", shade: 0.2 },
};

const SHAPES = {
  wide: {
    width: 1280,
    height: (count) => (count > 14 ? 334 + Math.ceil(count / 8) * 132 : 460),
    spots: wideSpots,
    title: { x: 62, y: 152, size: 116 },
    line: { x: 70, y: 212, size: 39 },
    names: 24,
    tree: 0.98,
    // left, top, width and height of the places where no leaf may float
    clear: [
      [0, 0, 770, 246],
      [880, 0, 400, 215],
    ],
    // Middle and size of the round each koi swims, its direction, seconds, where it starts,
    // and how big it is. The small ones swim deeper.
    rounds: [
      [968, 236, 208, 130, 1, 33, 0.05, 1.24],
      [352, 340, 250, 90, -1, 40, 0.27, 1.24],
      [1085, 356, 158, 86, 1, 31, 0.42, 1.2],
      [664, 352, 200, 84, 1, 38, 0.62, 1.16],
      [196, 338, 150, 82, 1, 41, 0.36, 0.84],
      [812, 330, 236, 100, -1, 44, 0.12, 0.84],
      [1118, 176, 118, 96, -1, 37, 0.5, 0.8],
      [560, 326, 226, 92, -1, 47, 0.83, 0.8],
      [900, 132, 138, 88, 1, 39, 0.3, 0.8],
      [404, 372, 150, 62, 1, 36, 0.9, 0.78],
      [1010, 330, 196, 104, -1, 46, 0.7, 0.8],
    ],
    rings: [
      [742, 292, 0],
      [1128, 262, 4],
      [186, 262, 8],
    ],
    petals: [
      [812, 118, 24],
      [905, 262, -40],
      [1012, 236, 70],
    ],
  },
  phone: {
    width: 640,
    height: (count) => 296 + Math.ceil(count / 3) * 132,
    spots: (count) => backAndForth(count, { across: 3, x: 112, y: 372, step: 208 }),
    title: { x: 32, y: 204, size: 95 },
    line: { x: 38, y: 254, size: 37 },
    names: 29,
    tree: 0.74,
    clear: [
      [0, 110, 640, 170],
      [330, 0, 310, 150],
    ],
    rounds: [
      [330, 420, 235, 112, 1, 34, 0.86, 1.24],
      [330, 566, 240, 92, -1, 40, 0.12, 1.24],
      [420, 480, 170, 120, 1, 37, 0.35, 1.16],
      [210, 500, 150, 120, -1, 43, 0.6, 0.84],
      [470, 380, 130, 90, -1, 41, 0.9, 0.84],
    ],
    rings: [
      [170, 64, 0],
      [430, 330, 5],
    ],
    petals: [
      [300, 92, 24],
      [252, 52, -40],
    ],
  },
};

// Up to eight pads lie in a row. After that they take turns up and down, and from
// fifteen on the stem turns around at the edge and the pond gets deeper.
function wideSpots(count) {
  if (count > 14) return backAndForth(count, { across: 8, x: 108, y: 354, step: 152 });
  const step = Math.min(152, 1064 / Math.max(1, count - 1));
  return Array.from({ length: count }, (_, i) => {
    const low = count > 8 && i % 2 === 1;
    const y = count > 8 ? 345 + (low ? 40 : -34) : 347 + 16 * Math.sin(i * 1.35 + 0.4);
    return { x: 108 + i * step, y, name: low ? 68 : -54 };
  });
}

function backAndForth(count, { across, x, y, step }) {
  return Array.from({ length: count }, (_, i) => {
    const row = Math.floor(i / across);
    const col = row % 2 ? across - 1 - (i % across) : i % across;
    return { x: x + col * step, y: y + row * 132 + 9 * Math.sin(i * 2.1), name: -53 };
  });
}

const short = (value) => String(Math.round(value * 10) / 10);
const degrees = (radians) => (radians * 180) / Math.PI;
const place = (x, y, turn, inside, more = "") =>
  `<g transform="translate(${short(x)} ${short(y)})${turn ? ` rotate(${short(turn)})` : ""}"${more}>${inside}</g>`;
const move = (type, values, seconds) =>
  `<animateTransform attributeName="transform" type="${type}" values="${values}" dur="${seconds}s" repeatDur="${AWAKE}s"/>`;

// The same seed gives the same numbers, so the picture only changes when the pull requests do.
function dice(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let mixed = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

// pads: [{ label, count }] from oldest to newest, waiting: how many are in review.
export function paintPond({ pads, waiting, shape: format, light, still = false }) {
  const shape = SHAPES[format];
  const ink = INK[light];
  const { width, title, line } = shape;
  const height = shape.height(pads.length);
  const spots = shape.spots(pads.length).map((spot, i) => ({ ...spot, ...pads[i] }));

  const defs = new Map();
  const stamp = (name) => {
    const [w, h, x, y] = BOXES[name.split("-")[0]];
    defs.set(name, `<image id="${name}" href="${picture(name)}" x="${-x}" y="${-y}" width="${w}" height="${h}"/>`);
    return `<use href="#${name}"/>`;
  };

  let stem = "";
  let shades = "";
  let floating = "";
  let names = "";
  spots.forEach((spot, i) => {
    const from = spots[i - 1];
    let turn = 0;
    if (from) {
      const down = Math.abs(spot.x - from.x) < 1;
      const bow = down ? (from.x > width / 2 ? 46 : -46) : 0;
      const [dx, dy] = [(spot.x - from.x) * 0.42, (spot.y - from.y) * 0.42];
      stem += `M${short(from.x)} ${short(from.y)}C${short(from.x + dx + bow)} ${short(from.y + dy + 6 * Math.sin(i * 2))} ${short(spot.x - dx + bow)} ${short(spot.y - dy + 6 * Math.cos(i * 3))} ${short(spot.x)} ${short(spot.y)}`;
      turn = down ? 90 + Math.sign(bow) * 38 : degrees(Math.atan2(spot.y - from.y, spot.x - from.x));
    }
    shades += place(spot.x + 8, spot.y + 15, 0, stamp("shade"));
    floating += place(spot.x, spot.y, turn, stamp(from ? `pad-${1 + ((i - 1) % PADS)}` : "pad-whole"));
    if (spot.count > 1) floating += place(spot.x + 17, spot.y + 14, 0, stamp("lotus"));
    names += write(spot.label, spot.x, spot.y + spot.name + 1, shape.names, "middle");
  });

  // Every leaf takes the emptiest of sixty places.
  const roll = dice(pads.length * 7 + waiting);
  const taken = spots.flatMap(({ x, y, name }) => [
    [x, y, 58],
    [x - 40, y + name, 26],
    [x + 40, y + name, 26],
  ]);
  let leaves = "";
  for (let i = 0; i < waiting; i++) {
    let best = { room: 14 };
    for (let tries = 0; tries < 60; tries++) {
      const [x, y] = [26 + roll() * (width - 52), 26 + roll() * (height - 52)];
      if (shape.clear.some(([left, top, w, h]) => x > left && x < left + w && y > top && y < top + h)) continue;
      const room = Math.min(...taken.map(([a, b, far]) => Math.hypot(x - a, y - b) - far));
      if (room > best.room) best = { x, y, room };
    }
    if (!best.x) break;
    taken.push([best.x, best.y, 44]);
    leaves += place(best.x, best.y, roll() * 360, stamp(`leaf-${1 + (i % LEAVES)}`));
  }

  // The first koi in SKINS swim on top, the later ones deeper.
  let fish = "";
  const swimmers = Object.keys(SKINS).slice(0, shape.rounds.length);
  for (const [i, name] of [...swimmers.entries()].reverse()) {
    const [cx, cy, rx, ry, way, seconds, start, size] = shape.rounds[i];
    const sweep = way > 0 ? 1 : 0;
    const round = `M${cx - rx} ${cy}A${rx} ${ry} 0 1 ${sweep} ${cx + rx} ${cy}A${rx} ${ry} 0 1 ${sweep} ${cx - rx} ${cy}Z`;
    const angle = Math.PI + start * Math.PI * 2 * way;
    const heading = degrees(Math.atan2(ry * Math.cos(angle) * way, -rx * Math.sin(angle) * way));
    const body = `<g transform="scale(${size})">${koi(name, { beat: 1.9 + (i % 4) * 0.2, rest: AWAKE, still })}</g>`;
    const shade = `<g transform="translate(${short(-12 * size)} 0) scale(${short(0.9 * size)} .24)">${stamp("shade")}</g>`;
    const swim = (inside) =>
      still
        ? place(cx + rx * Math.cos(angle), cy + ry * Math.sin(angle), heading, inside)
        : `<g>${inside}<animateMotion path="${round}" dur="${seconds}s" begin="-${short(start * seconds)}s" repeatDur="${AWAKE}s" fill="freeze" rotate="auto"/></g>`;
    if (size < 1) fish += `<g opacity=".82">${swim(body)}</g>`;
    else fish += `<g transform="translate(8 16)" opacity="${ink.shade}">${swim(shade)}</g>${swim(body)}`;
  }

  let rings = "";
  for (const [x, y, wait] of still ? [] : shape.rings) {
    const spread = (name, values, times) =>
      `<animate attributeName="${name}" values="${values}" keyTimes="${times}" dur="12s" begin="${wait}s" repeatDur="${AWAKE}s"/>`;
    rings += `<circle cx="${x}" cy="${y}" r="2" opacity="0">${spread("r", "2;74;74", "0;.4;1")}${spread("opacity", "0;.5;0;0", "0;.04;.4;1")}</circle>`;
  }

  let petals = "";
  shape.petals.forEach(([x, y, turn], i) => {
    petals += place(x, y, turn, `<g>${stamp(`petal-${1 + (i % 2)}`)}${still ? "" : move("translate", "0 0;9 5;-4 9;0 0", 15 + i * 4)}</g>`);
  });

  // The dragonfly sits on the newest one.
  const guest = place(spots.at(-1).x, spots.at(-1).y, 0, stamp("dragonfly"));
  const tree = `<g transform="translate(${width} 0) scale(${shape.tree})">${stamp("tree")}</g>`;

  // The greeting writes itself, one pen stroke after the other. When it is done, one plain
  // path takes its place, because that is a lot less work for the browser.
  const greeting = [
    { drawn: strokes("Hi, I'm Daksh.", title.x, title.y, title.size), size: title.size, tempo: 0.085 },
    { drawn: strokes("Rust by day, iron by night.", line.x, line.y, line.size), size: line.size, tempo: 0.03 },
  ];
  const done = "4.2s";
  let clock = 0.35;
  let hand = "";
  let ready = "";
  for (const { drawn, size, tempo } of greeting) {
    const wide = `stroke-width="${short(size * 0.088)}"`;
    ready += `<path d="${drawn.join("")}" ${wide} stroke="${ink.lift}" stroke-opacity=".4" transform="translate(0 ${short(size * 0.026)})"/><path d="${drawn.join("")}" ${wide}/>`;
    hand += `<g ${wide}>`;
    for (const d of drawn) {
      hand += `<path d="${d}" pathLength="1" stroke-dasharray="1 3" stroke-dashoffset="1.1"><animate attributeName="stroke-dashoffset" from="1.1" to="0" begin="${clock.toFixed(2)}s" dur="${(tempo * 1.25).toFixed(2)}s" fill="freeze"/></path>`;
      clock += tempo;
    }
    hand += "</g>";
    clock += 0.25;
  }
  if (!still) {
    ready = `<g>${ready}<set attributeName="display" to="none" begin="0s" dur="${done}"/></g>`;
    hand = `<g display="none">${hand}<set attributeName="display" to="inline" begin="0s" dur="${done}"/></g>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Hi, I’m Daksh. Rust by day, iron by night.">
<defs>
<clipPath id="page"><rect width="${width}" height="${height}" rx="16"/></clipPath>
${[...defs.values()].join("\n")}
</defs>
<g clip-path="url(#page)">
<image href="${picture(format === "phone" ? "water-phone" : `water-${light}`)}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice"/>
<g fill="none" stroke-linecap="round">${[
    ["#0a2a2e", 8.5],
    ["#5d8453", 5.4],
    ["#a3bf7c", 1.3],
  ]
    .map(([color, wide]) => `<path d="${stem}" stroke="${color}" stroke-width="${wide}"/>`)
    .join("")}</g>
${fish}
<g fill="none" stroke="#e9f8f2" stroke-width="1.6">${rings}</g>
${leaves}
<g opacity="${ink.shade}">${shades}</g>
${floating}
${petals}${guest}
${tree}
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="${names}" stroke="${ink.edge}" stroke-width="${short(shape.names * 0.29)}" stroke-opacity=".62"/><path d="${names}" stroke="${ink.text}" stroke-width="${short(shape.names * 0.1)}"/>
<g stroke="${ink.text}">${ready}${still ? "" : hand}</g>
</g>
</g>
</svg>
`;
}
