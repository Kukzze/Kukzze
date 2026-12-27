// Draws the small pictures of the profile: section titles, link tags, lanterns and the turtle.
// They only change when this file does: node .github/scripts/pictures.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { write, widthOf } from "./letters.mjs";

const INK = "#14202c";
const PAPER = "#f5ead2";
const assets = new URL("../../assets/", import.meta.url);
const n = (value) => String(Math.round(value * 10) / 10);
const save = (name, [left, top, width, height], inside) =>
  writeFileSync(
    new URL(`${name}.svg`, assets),
    `<svg xmlns="http://www.w3.org/2000/svg" width="${n(width)}" height="${n(height)}" viewBox="${n(left)} ${n(top)} ${n(width)} ${n(height)}">${inside}</svg>\n`,
  );
const pen = (d, color, width, more = "") =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${more}/>`;
const shape = (d, fill, width = 1.6, line = INK) =>
  `<path d="${d}" fill="${fill}" stroke="${line}" stroke-width="${width}" stroke-linejoin="round"/>`;
for (const folder of ["titles", "tags", "lanterns"]) mkdirSync(new URL(`${folder}/`, assets), { recursive: true });

// Section titles, one for each GitHub theme.
const TITLES = {
  made: "Open source I've made",
  merged: "Merged into other projects",
  waiting: "Waiting for review",
  apps: "Apps to try",
  hi: "Say hi",
};
for (const [name, words] of Object.entries(TITLES)) {
  for (const [theme, color] of [
    ["", "#f0f6fc"],
    ["-day", "#1f2328"],
  ]) {
    const width = widthOf(words, 30) + 6;
    // The line under a title is one pull of the brush.
    const under = `M3 41C${n(width * 0.3)} 38 ${n(width * 0.62)} 43.5 ${n(width - 3)} 39.5`;
    save(`titles/${name}${theme}`, [0, 0, width, 46], pen(write(words, 2, 27, 30), color, 3) + pen(under, "#d6402a", 2.4));
  }
}

// Link tags: slips of paper with a red knot.
const TAGS = { portfolio: "Portfolio", kodawa: "Kodawa", linkedin: "LinkedIn", email: "Email" };
Object.entries(TAGS).forEach(([name, words], i) => {
  const wide = widthOf(words, 21) + 40;
  const paper = `M8 3L${n(wide - 4)} 3.6L${n(wide)} 8L${n(wide - 0.6)} 29L${n(wide - 5)} 33L8.6 33.4L3 28L3.4 8Z`;
  save(
    `tags/${name}`,
    [0, 0, wide + 6, 39],
    `<g transform="rotate(${[-0.8, 0.6, -0.4, 0.9][i]} ${n(wide / 2)} 18)"><path d="${paper}" transform="translate(1.6 2.8)" fill="#04141f" opacity=".32"/>${shape(paper, PAPER, 1.3)}${pen("M10 18C6 10 1 13 2 18C3 23 7 25 13 18C17 13 17 11 13 11C9 11 10 25 15 24", "#c5341d", 1.7)}${pen(write(words, 24, 25, 21), INK, 2.3)}</g>`,
  );
});

// Marks for the lists of pull requests: an open pad, and a leaf that is still folded.
mkdirSync(new URL("marks/", assets), { recursive: true });
save(
  "marks/pad",
  [-12, -13, 30, 25],
  shape("M-3-10.4C4-13 11-7 11.2 0C11.4 7 6 11.4 0 11.3C-7 11.2-11.4 6-11.2 0C-11.1-3-10-5.6-8.2-7.4L0 0.6Z", "#7fa263", 1.3, "#1c3a2c") +
    pen("M0 .6L8.4-4.6M0 .6L9 3.6M0 .6L3.4 9M0 .6L-5.4 8M0 .6L-9 2.6M0 .6L3-8.6", "#c3d79a", 0.9),
);
save(
  "marks/leaf",
  [-12, -13, 30, 25],
  `<g transform="rotate(-38)">${shape("M-10.6 0C-6-5.6 4-6.6 10.8 0C4 6.4-6 5.6-10.6 0Z", "#8cab6b", 1.3, "#1c3a2c")}${pen("M-10 0L9 0M-5-.4L-1.6-3.4M-5 .4L-1.6 3.4M0-.4L3.6-3.4M0 .4L3.6 3.4", "#d3e2ad", 0.9)}</g>`,
);
// Every app has a lantern with its own sign on it.
const LANTERNS = {
  "excel-masters": ["#2f9e5f", "#7fd3a0", pen("M-8-4L8-5M-8 4L8 3", "#f7fff9", 3.4)],
  "chic-builder": [
    "#3a3f49",
    "#8b93a3",
    pen("M-7 0L7 0", "#ffd27a", 2.8) + pen("M-9-7L-9 7M9-7L9 7", "#ffd27a", 4) + pen("M-13-4L-13 4M13-4L13 4", "#ffd27a", 2.6),
  ],
  "barre-minimum": ["#c0692f", "#f1b27e", pen("M-9-9L-9 10M-3-9L-3 10M3-9L3 10M9-9L9 10", "#fff1df", 1.4) + pen("M-10-3L10-3", "#fff1df", 4.2)],
  "kodawa-learn": ["#2f6fd0", "#9cc3ff", pen("M-4-9C-11-10-5-1-11 0C-5 1-11 10-4 9M4-9C11-10 5-1 11 0C5 1 11 10 4 9", "#f4f8ff", 2.6)],
  "kodawa-concepts": [
    "#efe4c8",
    "#fffaf0",
    pen("M-7-11L-7 9M5-5L-7 3M-3 1L6 9", INK, 2.8) + `<rect x="8.5" y="6.4" width="4" height="4" fill="#c5341d"/>`,
  ],
};
for (const [name, [color, light, sign]] of Object.entries(LANTERNS)) {
  const body = "M-12-17C-22-12-22 13-12 18L12 18C22 13 22-12 12-17Z";
  const ribs = "M-17.4-9.5C-8-7.6 8-7.6 17.4-9.5M-19.4 0.6C-9 2.8 9 2.8 19.4 0.6M-17.4 10.6C-8 12.6 8 12.6 17.4 10.6";
  save(
    `lanterns/${name}`,
    [-22, -27, 44, 58],
    [
      pen("M0-26L0-20", "#c5341d", 1.6),
      shape(body, color, 1.4),
      `<path d="M-11-14C-17-9-17 9-12 14C-9 6-9-6-11-14Z" fill="${light}" opacity=".5"/>`,
      pen(ribs, INK, 0.9, ' opacity=".35"'),
      sign,
      shape("M-10-20L10-20L10.6-16L-10.6-16Z", "#5a3a22", 1.2),
      shape("M-10.6 17L10.6 17L10 21L-10 21Z", "#5a3a22", 1.2),
      pen("M0 21L0 24.5M-2 29L-1.4 24.8M0 30L0 24.8M2 29L1.4 24.8", "#c5341d", 1.6),
    ].join(""),
  );
}

// The turtle presses a bamboo bar with lily pads for plates.
const pad = (x, tilt) =>
  `<g transform="translate(${x} 0) rotate(${tilt}) scale(.5 1)">${shape("M-3.4-27C-25-25-31-6-27 9C-22 26-3 31 11 25C27 18 31-1 23-15C18-23 10-27 3.4-27.6L0-6Z", "#7fa263", 1.8, "#1c3a2c")}${pen("M0 2L-20-9M0 2L-22 8M0 2L-12 21M0 2L4 24M0 2L19 14M0 2L23-3M0 2L15-17", "#c3d79a", 1.4)}</g>`;
const REP = { dur: "3.6s", times: "0;.16;.42;.56;.9;1" };
const beat = (name, values, more = "") =>
  `<animate attributeName="${name}" values="${values.join(";")}" keyTimes="${REP.times}" dur="${REP.dur}" repeatCount="indefinite" calcMode="spline" keySplines="${Array(5).fill(".4 0 .4 1").join(";")}"${more}/>`;

function turtle(still) {
  const [low, high] = [-31, -66];
  const arm = (side, y) => `M${side * 25}-14C${side * 39}-14 ${side * 41} ${y + 20} ${side * 37} ${y + 3}`;
  const poses = [low, low, high, high, low, low];
  const arms = [-1, 1]
    .map((side) => {
      const moving = still
        ? ""
        : beat(
            "d",
            poses.map((y) => arm(side, y)),
          );
      const one = (color, width) =>
        `<path d="${arm(side, still ? high : low)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round">${moving}</path>`;
      return one(INK, 14) + one("#93a262", 11);
    })
    .join("");
  const lift = still
    ? ""
    : `<animateTransform attributeName="transform" type="translate" values="${poses.map((y) => `0 ${y}`).join(";")}" keyTimes="${REP.times}" dur="${REP.dur}" repeatCount="indefinite" calcMode="spline" keySplines="${Array(5).fill(".4 0 .4 1").join(";")}"/>`;
  return [
    // a flat stone to stand on
    shape("M-54 50C-50 41-22 39 4 40C32 40 55 43 56 51C57 60 34 63 0 63C-36 63-58 60-54 50Z", "#6d7f86", 1.8),
    pen("M-40 49C-26 45-8 45 6 46", "#a9b9bd", 2),
    // shell, belly and feet
    shape("M0-34C27-34 38-12 37 9C36 32 22 44 0 44C-22 44-36 32-37 9C-38-12-27-34 0-34Z", "#7c7440", 2),
    shape("M-24 40C-30 40-31 50-22 50L-9 50C-4 49-5 41-11 40Z M24 40C30 40 31 50 22 50L9 50C4 49 5 41 11 40Z", "#93a262", 1.8),
    shape("M0-25C20-25 28-8 27 10C26 28 16 37 0 37C-16 37-26 28-27 10C-28-8-20-25 0-25Z", "#ecdcaa", 1.6),
    pen("M-24-6C-9-2 9-2 24-6M-27 10C-9 14 9 14 27 10M-22 25C-8 29 8 29 22 25M0-24L0 36", "#b8a565", 1.6),
    // head with a headband
    shape("M0-66C14-66 21-57 20-46C19-34 11-28 0-28C-11-28-19-34-20-46C-21-57-14-66 0-66Z", "#a3b26f", 1.8),
    shape("M-19.6-52C-8-57 8-57 19.6-52L20-46C8-51-8-51-20-46Z", "#d6402a", 1.4),
    shape("M19-51C27-56 32-50 37-54C34-47 28-46 20-47Z", "#d6402a", 1.3),
    `<circle cx="-7.5" cy="-42" r="2.5" fill="${INK}"/><circle cx="7.5" cy="-42" r="2.5" fill="${INK}"/><circle cx="-12.5" cy="-37" r="2.6" fill="#e8907c" opacity=".7"/><circle cx="12.5" cy="-37" r="2.6" fill="#e8907c" opacity=".7"/>`,
    pen("M-5-36C-2-33 2-33 5-36", INK, 1.7),
    // the bar in front of everything but the arms
    `<g transform="translate(0 ${still ? high : low})">${lift}${pen("M-78 0L78 0", INK, 6.4)}${pen("M-77 0L77 0", "#c9b46a", 3.8)}${pen("M-52-2L-52 2M-20-2L-20 2M12-2L12 2M46-2L46 2", "#8a7838", 1.6)}${pad(-66, -3)}${pad(-79, 4)}${pad(66, 3)}${pad(79, -4)}</g>`,
    arms,
  ].join("");
}
for (const [theme, color] of [
  ["", "#f0f6fc"],
  ["-day", "#1f2328"],
]) {
  for (const still of theme ? [false] : [false, true]) {
    const words = "Thanks for stopping by.";
    save(
      `turtle${theme}${still ? "-still" : ""}`,
      [-100, -98, 214 + widthOf(words, 30) + 12, 164],
      `${turtle(still)}${pen(write(words, 122, 22, 30), still ? "#8b98a5" : color, 3)}${pen(`M124 36C${n(170)} 33 ${n(300)} 39 ${n(118 + widthOf(words, 30))} 34.5`, "#d6402a", 2.4)}`,
    );
  }
}
