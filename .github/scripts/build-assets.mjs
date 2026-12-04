// Content for the Kukzze profile cards. Components live in kit.mjs.
// Usage: node .github/scripts/build-assets.mjs [outDir=assets]   (light variants go to <outDir>/light)
import { readFileSync } from "node:fs";
import { C, setOut, setTheme, hero, header, programs, card, mergedCard, footer, treasury, usd, previewTile, previewMore } from "./kit.mjs";

// Kodawa's concept landing pages (kodawa.dev/#previews), in the order the site lists them, with each page's accent colour.
// The featured ones get a tile with their poster; .github/previews/<slug>.webp is a copy of kodawa.dev/work/pv-<slug>-400.webp.
const PREVIEWS = [
  ["halden", "#d6bd8b"], ["vela", "#d6ff3a"], ["nilaya", "#7a1b26"], ["maree", "#3e6b6b"], ["seedlibrary", "#a6321f"],
  ["hammam", "#b4532a"], ["ember", "#ff7a2f"], ["ferro", "#c27a4a"], ["meadow", "#9b2f22"], ["lido", "#3cc7d6"],
  ["turnstile", "#ff4a1c"], ["crumb", "#b66a2c"], ["wick", "#d9a441"], ["yuzu", "#d9e04a"], ["groove", "#e2451e"],
  ["flapboard", "#116149"], ["postmark", "#d9432b"], ["blackout", "#ffa21f"], ["hollis", "#1b4bff"], ["atelierkei", "#ff5a1f"],
];
const FEATURED = [
  { slug: "halden", name: "Halden Watch Co.", effect: "Glass shatter", kind: "Watchmaker" },
  { slug: "flapboard", name: "Kantor", effect: "Split-flap board", kind: "Money transfer app" },
  { slug: "nilaya", name: "Nilaya Silks", effect: "Silk cloth", kind: "Silk house" },
  { slug: "atelierkei", name: "Atelier Kei", effect: "Exploded view", kind: "Keyboard maker" },
  { slug: "wick", name: "Tallow and Wick", effect: "Melting type", kind: "Candle studio" },
  { slug: "groove", name: "Needle Drop Records", effect: "Turntable", kind: "Record shop" },
  { slug: "ferro", name: "Field Lines", effect: "Ferrofluid", kind: "Science museum" },
];
const poster = (slug) => `data:image/webp;base64,${readFileSync(new URL(`../previews/${slug}.webp`, import.meta.url)).toString("base64")}`;

// Treasury figures in USD: bump these when they change. The hero HUD and treasury card both read them.
// CI can override via env; AWS_CREDITS_USED is set by telemetry.yml when AWS secrets are configured.
const CAPITAL_SECURED_USD = Number(process.env.CAPITAL_SECURED_USD || 17030); // grants, ecosystem awards, client payouts
const AWS_CREDITS_USD = Number(process.env.AWS_CREDITS_USD || 10000);          // AWS compute credits granted
const AWS_CREDITS_USED = process.env.AWS_CREDITS_USED ? Number(process.env.AWS_CREDITS_USED) : null;
const AWS_SYNCED = process.env.AWS_CREDITS_SYNCED || null;
const AWS_CREDITS_SOURCE = "NVIDIA Inception";                                    // program the AWS credits came through
const CAPITAL_SECURED = `${usd(CAPITAL_SECURED_USD)} USD`;

const build = () => {
const P = C.violet, G = C.mongo, D = C.dim, T = C.text, Y = C.cyan;

hero({
  name: "Daksh Rawat",
  subtitle: "co-founder @ kodawa · websites, web apps and rust tools",
  host: "kukzze@obsidian: ~ · zsh · 120×32",
  uplink: "github.com/Kukzze",
  lines: [
    [["❯ ", G], ["whoami", T]],
    [["daksh rawat", T], [" · @kukzze · co-founder @ kodawa · systems architect · india", D]],
    [[" ", D]],
    [["❯ ", G], ["systemctl status ", T], ["--ventures --projects", D]],
    [["● ", G], ["kodawa.dev     ", T], ["active (running)   ", G], ["full-stack web studio · co-founded with khushi", D]],
    [["● ", G], ["kodawa.dev/#previews", T], ["20 pages live", G], ["concept landing pages · one effect each", D]],
    [["● ", G], ["excelmasters.in", T], ["active (running)", G], ["ast formula engine · sheetsense diagnostics", D]],
    [["● ", G], ["chic-builder.kodawa.dev", T], ["live on google play", G], ["1rm kinematics · progressive overload", D]],
    [["● ", P], ["neon-veil", T], ["v1.3.0 released", P], ["rust + bevy action game · 10 km city · co-op", D]],
    [["● ", P], ["next-move", T], ["v1.0.0 released", P], ["stockfish 19 chess analysis · rust + tauri", D]],
    [["● ", P], ["mongo-next-sentinel", T], ["v1.1.0 released", P], ["pool leak detector · circuit breaker", D]],
    [["● ", P], ["formula-core", T], ["open core", P], ["zero-dep tokenizer → ast → evaluator", D]],
    [[" ", D]],
    [["❯ ", G], ["funding status ", T], ["--capital --grants", D]],
    [["● ", G], [CAPITAL_SECURED, G], ["capital secured", T], ["grants · ecosystem awards · payouts", D]],
    [[" ", D]],
    [["❯ ", G], ["cat ", T], ["/etc/compiler.targets", D]],
    [["typescript", C.ts], [" → esm+cjs   ", D], ["java", C.java], [" → paper, runelite   ", D], ["rust", C.rust], [" → bevy, tauri, biome   ", D], ["mdx", Y], [" → mdn", D]],
    [[" ", D]],
    [["❯ ", G], ["programs ", T], ["--enrolled", D]],
    [["nvidia-inception", C.nvidia], ["  ", D], ["mongodb-for-startups", C.mongo], ["  ", D], ["yc-startup-school", C.yc], ["  ", D], ["w3c-oss-cg", C.w3c], ["  ", D], ["lfx", C.lf]],
  ],
});

header("h-ventures.svg", "01", "Ventures", "products in production", C.indigo);
header("h-previews.svg", "02", "Kodawa Previews", "20 concept landing pages · one effect each", C.indigo);
header("h-packages.svg", "03", "Projects", "apps, games, libraries and plugins i maintain", C.indigo);
header("h-upstream.svg", "04", "Upstream Contributions", "pull requests to projects i use", C.indigo);
header("h-telemetry.svg", "05", "Live Telemetry", "refreshed every 6h from the github graphql api", C.indigo);
header("h-systems.svg", "06", "Live Systems", "uptime · releases · ci", C.indigo);
header("h-stack.svg", "07", "Stack", "what i ship with", C.indigo);
header("h-matrix.svg", "08", "Contribution Matrix", "isometric · refreshed daily", C.indigo);

programs([
  ["NVIDIA Inception", C.nvidia], ["MongoDB for Startups", C.mongo], ["YC Startup School", C.yc],
  ["W3C Open Source CG", C.w3c], ["Linux Foundation · LFX", C.lf],
]);

treasury({ capital: CAPITAL_SECURED_USD, awsGranted: AWS_CREDITS_USD, awsUsed: AWS_CREDITS_USED, awsSynced: AWS_SYNCED, awsSource: AWS_CREDITS_SOURCE });

card({
  file: "v-kodawa.svg", w: 1200, h: 272, accent: C.text, accent2: C.violet, kicker: "STUDIO · CO-FOUNDED WITH KHUSHI", title: "Kodawa", title2: "kodawa.dev",
  tagline: "Full-stack web studio: websites, web apps and digital products, designed and built from scratch",
  status: "TAKING PROJECTS", statusColor: C.mongo,
  bullets: ["Websites from $99, web apps from $899, monthly care from $19 · a live price estimate on the site", "20 concept landing pages, each built around one effect: WebGL, Three.js, CSS 3D and SVG filters", "Lighthouse 100 on accessibility, best practices and SEO · plain HTML, CSS and JS with GSAP and Lenis"],
  chips: [["next.js", C.text], ["react", C.ts], ["three.js", C.cyan], ["webgl", C.violet], ["gsap", C.mongo], ["vercel", C.indigo]],
});
card({
  file: "v-excelmasters.svg", accent: C.indigo, accent2: C.mongo, kicker: "VENTURE · 01", title: "Excel Masters",
  tagline: "Excel learning arena that runs in the browser", status: "LIVE", statusColor: C.mongo,
  bullets: ["579 formula levels, 520 shortcuts, 189 charts, 100 data skills", "AST formula engine checks every answer exactly", "SheetSense™ diagnostics · 100 GIS farm-mapping levels"],
  chips: [["react", C.ts], ["typescript", C.ts], ["ast", C.violet], ["vite", C.violet]],
});
card({
  file: "v-chicbuilder.svg", accent: C.violet, accent2: C.cyan, kicker: "VENTURE · 02", title: "Chic Builder",
  tagline: "Workout tracker and ranked fitness app", status: "ON GOOGLE PLAY", statusColor: C.mongo,
  bullets: ["Weekly plans, set logging and rest timers, 900+ exercises", "Training ranks, lift records and multi-formula 1RM models", "Works offline with no account · Android and web"],
  chips: [["next.js", C.text], ["mongodb", C.mongo], ["pwa", C.violet], ["kinematics", C.cyan]],
});
card({
  file: "p-neonveil.svg", w: 1200, h: 272, accent: C.cyan, accent2: C.indigo, kicker: "GAME · RUST · WINDOWS + LINUX", title: "Neon Veil", title2: "v1.3.0",
  tagline: "Cyberpunk parkour action game: a 10 km city, katana combat, a voiced first mission and co-op",
  status: "RELEASED", statusColor: C.mongo,
  bullets: ["15-crate Cargo workspace on Bevy 0.15 and Avian3D · 64 Hz fixed tick · 700+ tests", "Client prediction against an authoritative server · co-op over renet, offline play over loopback", "86-slider character creator: CPU morph targets, a refitted skeleton and clothes that follow every slider"],
  chips: [["rust", C.rust], ["bevy 0.15", C.text], ["avian3d", C.cyan], ["renet", C.violet], ["next.js", C.text]],
});
card({
  file: "p-sentinel.svg", w: 1200, h: 272, accent: C.indigo, accent2: C.mongo, kicker: "TYPESCRIPT LIBRARY · MIT", title: "mongo-next-sentinel", title2: "v1.1.0",
  tagline: "MongoDB connection-pool leak detector for Next.js App Router, Server Actions & serverless runtimes",
  status: "RELEASED", statusColor: C.mongo,
  bullets: ["Microsecond CMAP event tracking per route handler and server action", "Self-healing circuit breaker: CLOSED → OPEN → HALF-OPEN", "Prometheus scrape endpoint for Grafana · dual ESM + CJS builds · CodeQL scanned"],
  chips: [["typescript", C.ts], ["mongodb 6/7", C.mongo], ["next.js 15", C.text], ["prometheus", C.yc], ["bun test", C.rust]],
});
card({
  file: "p-nextmove.svg", w: 1200, h: 272, accent: C.java, accent2: C.mongo, kicker: "DESKTOP APP · OPEN SOURCE", title: "Next Move", title2: "v1.0.0",
  tagline: "Chess analysis for Windows: native Stockfish 19 on every core, Syzygy endgame tablebases and full game review",
  status: "RELEASED", statusColor: C.mongo,
  bullets: ["Best move, up to five lines and win/draw/loss odds the moment a position changes", "Five-piece endgames solved exactly from Syzygy tables · game review with accuracy, mistakes and blunders", "Rust + Tauri 2 shell runs the engine at below-normal priority with automatic restart · single portable exe"],
  chips: [["rust", C.rust], ["tauri 2", C.yc], ["stockfish 19", C.mongo], ["syzygy", C.cyan], ["javascript", C.java]],
});
card({
  file: "p-formulacore.svg", accent: C.violet, kicker: "OPEN CORE · EXCEL MASTERS", title: "formula-core",
  tagline: "Zero-dependency spreadsheet formula engine", status: "OPEN CORE", statusColor: C.violet,
  bullets: ["Tokenizer → AST with operator-precedence parsing", "Math, logical, lookup, text & array evaluation", "Deterministic: the same input gives the same result"],
  chips: [["typescript", C.ts], ["lexer", C.violet], ["ast", C.cyan]],
});
card({
  file: "p-chiccore.svg", accent: C.cyan, accent2: C.violet, kicker: "OPEN CORE · CHIC BUILDER", title: "chic-core",
  tagline: "Biomechanics calculation engine", status: "OPEN CORE", statusColor: C.cyan,
  bullets: ["Rep velocity-loss tracking", "Multi-formula 1RM estimation models", "Offline PWA sync state machine"],
  chips: [["typescript", C.ts], ["kinematics", C.cyan], ["state machine", C.violet]],
});
card({
  file: "p-astrarium.svg", accent: C.java, accent2: C.violet, kicker: "RUNELITE PLUGIN", title: "Astrarium",
  tagline: "Player progression astrolabe & readiness auditor", status: "PLUGIN HUB · IN REVIEW", statusColor: C.java,
  bullets: ["Combat calculators & readiness checks", "Achievement diary tracking", "Gear audits against your goals"],
  chips: [["java 17", C.java], ["runelite", C.yc], ["gradle", C.dim]],
});
card({
  file: "p-grotesque.svg", accent: C.yc, accent2: C.cyan, kicker: "RUNELITE PLUGIN", title: "Grotesque Solar Blasts",
  tagline: "Visual overhaul for Grotesque Guardians", status: "PLUGIN HUB · IN REVIEW", statusColor: C.java,
  bullets: ["Replaces Dusk's lightning with solar beam blasts", "Pure client-side rendering hooks", "Zero gameplay impact, all style"],
  chips: [["java 17", C.java], ["runelite", C.yc], ["graphics", C.cyan]],
});

mergedCard({
  file: "hof-paper.svg", repo: "PaperMC/Paper", number: 14427, mergedOn: "2026-10-27", commit: "9d95051",
  title: "Fix JavadocAlignParameterDescriptionCheck with inline tags",
  description: [
    "The Checkstyle AST rule misaligned @param descriptions whenever an inline {@link} tag was present.",
    "Merged into the build tooling of the most widely used high-performance Minecraft server.",
  ],
  chips: [["java", C.java], ["checkstyle", C.violet], ["ast", C.cyan]],
  additions: 28, deletions: 0, files: 2,
});

mergedCard({
  file: "hof-paper-2.svg", repo: "PaperMC/Paper", number: 14430, mergedOn: "2026-10-30", commit: "174574d",
  title: "Fix RedundantNullabilityCheck for nested types",
  description: [
    "Redundant @NullMarked on nested classes, records and enums went unflagged when an enclosing type was already marked.",
    "The check now walks enclosing type declarations, backed by new unit tests and test data.",
  ],
  chips: [["java", C.java], ["checkstyle", C.violet], ["jspecify", C.cyan]],
  additions: 65, deletions: 2, files: 3,
});

for (const p of FEATURED) previewTile({ file: `pv-${p.slug}.svg`, poster: poster(p.slug), ...p });
previewMore({
  file: "pv-all.svg", accents: PREVIEWS.map(([, c]) => c), shown: FEATURED.map((p) => PREVIEWS.findIndex(([s]) => s === p.slug)),
  head: `All ${PREVIEWS.length} pages`, sub: "kodawa.dev/#previews",
});

footer("KUKZZE · END OF TRANSMISSION");
};

const root = process.argv[2] ?? "assets";
for (const [theme, dir] of [["dark", root], ["light", `${root}/light`]]) {
  setTheme(theme);
  setOut(dir);
  build();
}
console.log("assets written (dark + light)");
