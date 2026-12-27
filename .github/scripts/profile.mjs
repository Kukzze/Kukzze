// Keeps the pond and the two pull request lists in the README current.
// GITHUB_TOKEN=... USERNAME=Kukzze node .github/scripts/profile.mjs
// A new pull request shows up with its own title. For better words, add a line to
// .github/pond/pulls.json.
import { readFileSync, writeFileSync } from "node:fs";
import { paintPond } from "./pond.mjs";

const { GITHUB_TOKEN: token, USERNAME: login } = process.env;
const root = new URL("../../", import.meta.url);
const { skip, names, words } = JSON.parse(readFileSync(new URL(".github/pond/pulls.json", root), "utf8"));
const mine = new Set([login, ...(process.env.OWN_ORGS ?? "").split(",")].map((owner) => owner.toLowerCase()));

const query = `query ($login: String!, $after: String) {
  user(login: $login) {
    pullRequests(first: 100, after: $after, states: [OPEN, MERGED], orderBy: { field: CREATED_AT, direction: DESC }) {
      pageInfo { hasNextPage endCursor }
      nodes { number title url state isDraft mergedAt repository { nameWithOwner url isPrivate stargazerCount owner { login } } }
    }
  }
}`;

async function pullRequests() {
  const all = [];
  for (let after = null; ;) {
    const answer = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { authorization: `bearer ${token}`, "user-agent": login },
      body: JSON.stringify({ query, variables: { login, after } }),
    });
    const { data, errors } = await answer.json();
    if (!answer.ok || errors) throw new Error(JSON.stringify(errors ?? answer.status));
    const { nodes, pageInfo } = data.user.pullRequests;
    all.push(...nodes);
    if (!pageInfo.hasNextPage) break;
    after = pageInfo.endCursor;
  }
  return all.filter(
    ({ isDraft, repository: { nameWithOwner, isPrivate, owner } }) =>
      !isDraft && !isPrivate && !mine.has(owner.login.toLowerCase()) && !skip.includes(nameWithOwner),
  );
}

function byProject(pulls) {
  const projects = new Map();
  for (const pull of pulls) {
    const { nameWithOwner: id, url, stargazerCount } = pull.repository;
    if (!projects.has(id))
      projects.set(id, { id, url, name: names[id] ?? id.split("/")[1], size: Math.round(Math.log2(stargazerCount + 1)), pulls: [] });
    projects.get(id).pulls.push(pull);
  }
  return [...projects.values()];
}

// "fix(core): Keep the pad" becomes "keep the pad"
function say({ title, number, repository }) {
  const own = words[`${repository.nameWithOwner}#${number}`];
  if (own) return own;
  const plain = title
    .replace(/^\[[^\]]*\]\s*/, "")
    .replace(/^\w+(\([^)]*\))?!?:\s*/, "")
    .replace(/[<>|[\]]/g, "")
    .trim();
  return /^[A-Z][a-z]/.test(plain) ? plain[0].toLowerCase() + plain.slice(1) : plain;
}

// The projects most people know come first.
const list = (projects, mark) =>
  projects
    .sort((a, b) => b.size - a.size || a.name.localeCompare(b.name))
    .map(
      ({ name, url, pulls }) =>
        `**[<img src="assets/marks/${mark}.svg" width="22" alt="" />${name}](${url})**: ${pulls.map((pull) => `${say(pull)} [#${pull.number}](${pull.url})`).join(", ")}`,
    )
    .join("<br />\n");

const title = (name, words) =>
  `<h3><picture><source media="(prefers-color-scheme: light)" srcset="assets/titles/${name}-day.svg" /><img src="assets/titles/${name}.svg" alt="${words}" /></picture></h3>`;

const pulls = await pullRequests();
const merged = pulls.filter((pull) => pull.state === "MERGED").sort((a, b) => a.mergedAt.localeCompare(b.mergedAt));
const waiting = pulls.filter((pull) => pull.state === "OPEN");
if (!merged.length) throw new Error("GitHub sent no merged pull requests, so nothing was changed.");

// A project moves to the end of the stem when it merges something new.
const pads = byProject(merged)
  .sort((a, b) => a.pulls.at(-1).mergedAt.localeCompare(b.pulls.at(-1).mergedAt))
  .map(({ name, pulls }) => ({ label: name.length > 16 ? `…` : name, count: pulls.length }));
for (const [file, shape, light, still] of [
  ["pond", "wide", "night"],
  ["pond-day", "wide", "day"],
  ["pond-still", "wide", "night", true],
  ["pond-phone", "phone", "night"],
  ["pond-phone-still", "phone", "night", true],
]) {
  writeFileSync(new URL(`assets/${file}.svg`, root), paintPond({ pads, waiting: waiting.length, shape, light, still }));
}

const readme = new URL("README.md", root);
let text = readFileSync(readme, "utf8");
const fill = (name, lines) => {
  const part = new RegExp(`(<!-- ${name} -->\n)[\\s\\S]*?(<!-- /${name} -->)`);
  if (!part.test(text)) throw new Error(`README.md has no <!-- ${name} --> block.`);
  text = text.replace(part, (_, open, close) => `${open}${lines}${lines ? "\n" : ""}${close}`);
};
fill("merged", `\n${merged.length} so far. Thank you to every maintainer who took the time to review them.\n\n${list(byProject(merged), "pad")}\n`);
fill("waiting", waiting.length ? `\n${title("waiting", "Waiting for review")}\n\n${list(byProject(waiting), "leaf")}\n` : "");
writeFileSync(readme, text);
console.log(`${merged.length} merged in ${pads.length} projects, ${waiting.length} in review`);
