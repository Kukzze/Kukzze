// Every project I made has its own koi, in the pond and next to its line in the README.
// A new project needs a skin in SKINS and a line in the README, then run:
// node .github/scripts/koi.mjs
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const JOINTS = 16;
const LENGTH = 86;
const HALF = 10.8;
// How wide the fish is at every joint, nose to tail.
const WIDTH = [0.34, 0.68, 0.88, 0.97, 1, 0.99, 0.95, 0.89, 0.81, 0.72, 0.62, 0.52, 0.42, 0.33, 0.27, 0.23];

const mix = (a, b, t) => a + (b - a) * t;
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const at = ({ x, y }, angle, far) => ({ x: x + Math.cos(angle) * far, y: y + Math.sin(angle) * far });
const short = (value) => String(Math.round(value * 10) / 10).replace(/^(-?)0\./, "$1.");
const spot = ({ x, y }) => `${short(x)} ${short(y)}`;

function dice(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let mixed = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

const JOINT = Array.from({ length: JOINTS }, (_, i) => ({ x: ((5 - i) * LENGTH) / (JOINTS - 1), y: 0 }));

// A place on the skin: u goes from the nose (0) to the tail (1), v from the left side (-1) to the right (1).
function on(u, v) {
  const t = clamp(u, 0, 1) * (JOINTS - 1);
  const i = Math.min(JOINTS - 2, Math.floor(t));
  return { x: mix(JOINT[i].x, JOINT[i + 1].x, t - i), y: mix(WIDTH[i], WIDTH[i + 1], t - i) * HALF * v };
}
const straight = (points) => points.map((point, i) => `${i ? "L" : "M"}${spot(point)}`).join("");
const round = (points) => {
  const middle = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
  return `M${spot(middle(points.at(-1), points[0]))}${points.map((point, i) => `Q${spot(point)} ${spot(middle(point, points[(i + 1) % points.length]))}`).join("")}Z`;
};

// Shapes on the skin.
const patch = (from, to, side, wide, habit = 0) => {
  const points = [];
  for (const edge of [1, -1]) {
    for (let i = 0; i <= 9; i++) {
      const u = edge === 1 ? i / 9 : 1 - i / 9;
      const wobble = 1 + 0.16 * Math.sin(u * 9 + habit + edge * 2);
      points.push(on(mix(from, to, u), side + edge * wide * 1.15 * Math.sin(Math.PI * clamp(u, 0.04, 0.96)) ** 0.45 * wobble));
    }
  }
  return round(points);
};
const cell = (from, to, left, right) =>
  `${straight([on(from, left), on(from, right), on((from + to) / 2, right), on(to, right), on(to, left), on((from + to) / 2, left)])}Z`;
const line = (...points) => straight(points.map(([u, v]) => on(u, v)));
const run = (from, to, v) => line(...Array.from({ length: 7 }, (_, i) => [mix(from, to, i / 6), v]));
const dot = (u, v, r) => {
  const { x, y } = on(u, v);
  return `M${short(x - r)} ${short(y)}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;
};
const paint = (fill, ...shapes) => ({ d: shapes.join(""), fill });
const draw = (stroke, width, ...shapes) => ({ d: shapes.join(""), fill: "none", stroke, "stroke-width": width, "stroke-linecap": "round" });

// Little squares, like in Minecraft.
function blocks(colors, seed, share = 1) {
  const roll = dice(seed);
  const found = new Map(colors.map((color) => [color, []]));
  for (let row = 0; row < 17; row++) {
    for (let col = 0; col < 4; col++) {
      if (roll() > share) continue;
      found.get(colors[Math.floor(roll() * colors.length)]).push(cell(row / 17, (row + 1) / 17, -1 + col / 2, -0.5 + col / 2));
    }
  }
  return [...found].filter(([, cells]) => cells.length).map(([color, cells]) => paint(color, ...cells));
}

const checks = [];
for (let row = 0; row < 12; row++)
  for (let col = 0; col < 3; col++)
    if ((row + col) % 2) checks.push(cell(0.17 + row * 0.069, 0.239 + row * 0.069, -1 + col * 0.667, -0.333 + col * 0.667));

const grid = [];
for (let row = 1; row < 13; row++) grid.push(line([row / 13, -1], [row / 13, 0], [row / 13, 1]));
for (const v of [-0.4, 0.4]) grid.push(run(0.08, 1, v));

export const SKINS = {
  "git-pond": {
    body: "#f7efe0",
    fins: "#f7efe0",
    edge: "#14202c",
    marks: [paint("#d6402a", patch(0.08, 0.28, 0, 0.8, 5), patch(0.36, 0.61, -0.25, 1, 5), patch(0.71, 0.86, 0.2, 0.9, 5))],
  },
  "next-move": {
    body: "#ece4d2",
    fins: "#d8a24a",
    edge: "#1f2a22",
    marks: [paint("#5f7d57", ...checks), paint("#d8a24a", patch(0.03, 0.17, 0, 0.9))],
  },
  "neon-veil": {
    body: "#1a1530",
    fins: "#3b2a78",
    edge: "#41e6f2",
    glow: true,
    marks: [
      draw("#ff5fd2", 2.2, run(0.1, 0.42, -0.5), run(0.52, 0.86, -0.42)),
      draw("#41e6f2", 2.2, run(0.2, 0.66, 0.02), run(0.76, 0.94, 0)),
      draw("#ffe46b", 2.2, run(0.12, 0.3, 0.5), run(0.42, 0.72, 0.5)),
    ],
  },
  "mongo-next-sentinel": {
    body: "#3fa35f",
    fins: "#8fce7f",
    edge: "#12351f",
    marks: [
      draw("#bfe8a6", 1.5, run(0.08, 0.98, 0)),
      draw(
        "#bfe8a6",
        1,
        ...[0.2, 0.31, 0.42, 0.53, 0.64, 0.75].flatMap((u) => [-1, 1].map((side) => line([u, 0], [u + 0.05, side * 0.55], [u + 0.09, side]))),
      ),
      paint("#f4b73f", dot(0.13, 0, 3)),
    ],
  },
  astrarium: {
    body: "#25326b",
    fins: "#d9b25f",
    edge: "#9db0ea",
    marks: [
      draw("#e9cf8d", 0.8, line([0.17, -0.3], [0.29, 0.42], [0.43, -0.12], [0.55, 0.5], [0.69, -0.2], [0.83, 0.3])),
      paint(
        "#ffe9a8",
        dot(0.17, -0.3, 1.7),
        dot(0.29, 0.42, 1.3),
        dot(0.43, -0.12, 2),
        dot(0.55, 0.5, 1.3),
        dot(0.69, -0.2, 1.6),
        dot(0.83, 0.3, 1.1),
      ),
      paint("#c9d5ff", dot(0.24, -0.65, 0.8), dot(0.36, 0.72, 0.8), dot(0.5, -0.62, 0.9), dot(0.62, 0.1, 0.7), dot(0.77, 0.62, 0.7)),
    ],
  },
  "grotesque-solar-blasts": {
    body: "#f6bd3b",
    fins: "#ffd98a",
    edge: "#5a2c0c",
    marks: [
      paint(
        "#e8792b",
        ...[-0.86, -0.5, -0.17, 0.17, 0.5, 0.86].map(
          (v) => `${straight([on(0.24, v * 0.62), on(0.52, v - 0.11), on(0.9, v - 0.16), on(0.9, v + 0.16), on(0.52, v + 0.11)])}Z`,
        ),
      ),
      paint("#fff4cf", dot(0.17, 0, 5.6)),
    ],
  },
  "oasis-smp": {
    body: "#d9b873",
    fins: "#46a8b4",
    edge: "#2b3b24",
    marks: blocks(["#d9b873", "#6fa84f", "#46a8b4", "#3f7a3c", "#ead29b"], 21),
  },
  "voidsmp-resourcepack": {
    body: "#1c1030",
    fins: "#5b2fa8",
    edge: "#b98cff",
    marks: blocks(["#8a45e6", "#4b2391", "#e07bff"], 9, 0.42),
  },
  "formula-core": {
    body: "#fbfcf8",
    fins: "#a9dcb9",
    edge: "#173d28",
    marks: [
      paint(
        "#2f9e5f",
        cell(2 / 13, 3 / 13, -1, -0.4),
        cell(4 / 13, 5 / 13, 0.4, 1),
        cell(6 / 13, 7 / 13, -0.4, 0.4),
        cell(9 / 13, 10 / 13, -1, -0.4),
        cell(10 / 13, 11 / 13, 0.4, 1),
      ),
      paint(
        "#bfe6cb",
        cell(3 / 13, 4 / 13, -0.4, 0.4),
        cell(7 / 13, 8 / 13, 0.4, 1),
        cell(5 / 13, 6 / 13, -1, -0.4),
        cell(11 / 13, 12 / 13, -0.4, 0.4),
      ),
      draw("#7fbf95", 0.7, ...grid),
    ],
  },
  "chic-core": {
    body: "#3a3f49",
    fins: "#c9ced6",
    edge: "#11151b",
    marks: [
      paint("#d8dce3", cell(0.17, 0.2, -1, 1), cell(0.7, 0.73, -1, 1)),
      paint("#d63a34", cell(0.24, 0.33, -1, 1)),
      paint("#2f6fd0", cell(0.35, 0.43, -1, 1)),
      paint("#f0c030", cell(0.45, 0.52, -1, 1)),
      paint("#37a35b", cell(0.54, 0.6, -1, 1)),
      paint("#f1f0ea", cell(0.62, 0.67, -1, 1)),
    ],
  },
  "chic-bot-service": {
    body: "#5f6cf4",
    fins: "#c6cbff",
    edge: "#1b1f4d",
    robot: true,
    marks: [
      draw("#aab2ff", 1, ...[0.34, 0.5, 0.66, 0.82].map((u) => line([u, -1], [u + 0.015, 0], [u, 1]))),
      paint("#dfe2ff", dot(0.42, -0.5, 1), dot(0.42, 0.5, 1), dot(0.58, -0.5, 1), dot(0.58, 0.5, 1), dot(0.74, 0, 1)),
      paint("#1b1f4d", cell(0.085, 0.2, -0.78, 0.78)),
      paint("#7df3e1", dot(0.142, -0.4, 2), dot(0.142, 0.4, 2)),
    ],
  },
};

const OUTLINE = round([
  at(JOINT[0], 0, 3.5),
  ...[1, -1].map((side) => JOINT.map((_, i) => on(i / (JOINTS - 1), side))).flatMap((points, i) => (i ? points.reverse() : points)),
]);

function fin(joint, side, length, open) {
  const root = on(joint / (JOINTS - 1), side * 0.8);
  const angle = open * side;
  const back = at(root, Math.PI, length * 0.36);
  const out = (turn, far) => at(root, angle + turn * side, length * far);
  return `M${spot(root)}Q${spot(out(-0.35, 0.7))} ${spot(out(0, 1))}Q${spot(out(0.3, 1.04))} ${spot(out(0.55, 0.86))}Q${spot(at(back, angle + 0.3 * side, length * 0.3))} ${spot(back)}Z`;
}
const FINS = [fin(4, -1, 19, 2.35), fin(4, 1, 19, 2.35), fin(9, -1, 10, 2.55), fin(9, 1, 10, 2.55)].join("");

const END = JOINT.at(-1);
const back = (turn, far) => at(END, Math.PI + turn, far);
const TAIL = `M${spot(back(-Math.PI / 2, 2.6))}Q${spot(back(-0.75, 15))} ${spot(back(-0.52, 29))}Q${spot(back(-0.22, 24))} ${spot(back(0, 17))}Q${spot(back(0.22, 24))} ${spot(back(0.52, 29))}Q${spot(back(0.75, 15))} ${spot(back(Math.PI / 2, 2.6))}Z`;
const RAYS = [-0.42, -0.24, 0.24, 0.42].map((turn) => straight([back(turn, 7), back(turn, 23)])).join("");
const NOSE = JOINT[0].x;
const BEARD = [-1, 1]
  .map((side) =>
    straight([
      { x: NOSE + 2.9, y: side * 2.2 },
      { x: NOSE + 6, y: side * 5.4 },
    ]),
  )
  .join("");

// The drawing itself, nose to the right. The tail is apart, so it can swing.
export function drawing(name) {
  const { body, fins, edge, marks, glow, robot } = SKINS[name];
  const layer = ({ d, ...looks }) =>
    `<path d="${d}"${Object.entries(looks)
      .map(([key, value]) => ` ${key}="${value}"`)
      .join("")}/>`;
  const web = { fill: fins, "fill-opacity": 0.8, stroke: edge, "stroke-opacity": 0.65, "stroke-width": 0.8, "stroke-linejoin": "round" };
  return {
    tail: layer({ d: TAIL, ...web }) + layer({ d: RAYS, fill: "none", stroke: edge, "stroke-opacity": 0.28, "stroke-width": 0.8 }),
    body: [
      `<clipPath id="skin-${name}"><path d="${OUTLINE}"/></clipPath>`,
      glow ? layer({ d: OUTLINE, fill: edge, "fill-opacity": 0.16, stroke: edge, "stroke-opacity": 0.2, "stroke-width": 7 }) : "",
      layer({ d: FINS, ...web }),
      robot
        ? layer({ d: `M${short(NOSE + 3)} 0L${short(NOSE + 10)} 0`, stroke: edge, "stroke-width": 1.4 }) +
          `<circle cx="${short(NOSE + 11)}" cy="0" r="1.9" fill="#7df3e1" stroke="${edge}" stroke-width=".7"/>`
        : "",
      layer({ d: OUTLINE, fill: body }),
      `<g clip-path="url(#skin-${name})">${marks.map(layer).join("")}${layer({ d: run(0.07, 0.86, -0.38), fill: "none", stroke: "#fff", "stroke-opacity": 0.2, "stroke-width": 4 })}</g>`,
      layer({ d: OUTLINE, fill: "none", stroke: edge, "stroke-width": 1 }),
      layer({ d: run(0.33, 0.66, 0), fill: "none", stroke: edge, "stroke-opacity": 0.4, "stroke-width": 2, "stroke-linecap": "round" }),
      robot
        ? ""
        : layer({ d: BEARD, fill: "none", stroke: edge, "stroke-width": 0.8 }) +
          layer({ d: dot(0.135, -0.8, 1.5) + dot(0.135, 0.8, 1.5), fill: glow ? "#fff" : edge }),
    ].join(""),
  };
}

// Where the two pictures of a koi go: left, top, width and height.
export const BODY_BOX = [-62, -30, 104, 60];
export const TAIL_BOX = [-88, -22, 36, 44];

// A koi that swims in place: the body leans from side to side and the tail follows a
// moment later. The pictures in .github/pond are the same drawings, made once with a
// browser, because they are less work to show. Without one, the drawing is used.
export function koi(name, { beat = 2.2, rest = 60, still = false } = {}) {
  const parts = drawing(name);
  const show = (part, [left, top, width, height]) => {
    const file = new URL(`../pond/koi${part === "tail" ? "-tail" : ""}-${name}.webp`, import.meta.url);
    return existsSync(file)
      ? `<image href="data:image/webp;base64,${readFileSync(file).toString("base64")}" x="${left}" y="${top}" width="${width}" height="${height}"/>`
      : parts[part];
  };
  const move = (type, values, more = "") =>
    still
      ? ""
      : `<animateTransform attributeName="transform" type="${type}" values="${values}" dur="${short(beat)}s" repeatDur="${rest}s" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1"${more}/>`;
  const tail = `<g>${show("tail", TAIL_BOX)}${move("rotate", "-15 -54 0;15 -54 0;-15 -54 0", ` begin="-${short(beat * 0.72)}s"`)}</g>`;
  return `<g>${tail}${show("body", BODY_BOX)}${move("skewY", "-4.5;4.5;-4.5")}</g>`;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const folder = new URL("../../assets/koi/", import.meta.url);
  mkdirSync(folder, { recursive: true });
  for (const [i, name] of Object.keys(SKINS).entries()) {
    for (const still of [false, true]) {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="72" height="34" viewBox="-90 -28 136 64">${koi(name, { still, beat: 1.9 + (i % 4) * 0.2 })}</svg>\n`;
      writeFileSync(new URL(`${name}${still ? "-still" : ""}.svg`, folder), svg);
    }
  }
}
