<a href="https://kukzze.kodawa.dev/">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="assets/light/nameplate.svg" />
    <img src="assets/nameplate.svg" width="100%" alt="Daksh Rawat (Kukzze). Rust by day, iron by night. Visit my portfolio." />
  </picture>
</a>

<p align="center">
  <strong><a href="https://kukzze.kodawa.dev/">Portfolio</a>&nbsp; · &nbsp;<a href="https://kodawa.dev/">Kodawa Studio</a>&nbsp; · &nbsp;<a href="mailto:kukzze@excelmasters.in">Email</a></strong>
</p>

I'm Daksh, a full-stack engineer and athlete from India. [Khushi](https://khushi.kodawa.dev/) and I run [Kodawa](https://kodawa.dev/), a web studio in Noida. Between sets, I log my lifts in [Chic Builder](https://chic-builder.kodawa.dev/), the app I built for the gym.

### From the studio

<a href="https://kodawa.dev/previews/saaral/">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="assets/common-ground-still.webp" />
    <img src="assets/common-ground.webp" width="100%" alt="Common Ground, a 3D architectural concept. Two homes rise around a shared gym and gaming room at dusk." />
  </picture>
</a>

**[Common Ground](https://kodawa.dev/previews/saaral/)** started with a question: what if two neighbours shared a powerlifting gym? Scroll to build both homes, then step inside and look around.

<a href="https://kodawa.dev/previews/halden/"><img src="assets/watch.webp" width="33%" alt="Break the glass on a Halden watch" /></a><a href="https://kodawa.dev/previews/atelierkei/"><img src="assets/keyboard.webp" width="33%" alt="Take apart the Atelier Kei mechanical keyboard" /></a><a href="https://kodawa.dev/previews/groove/"><img src="assets/vinyl.webp" width="33%" alt="Scratch a record at Needle Drop" /></a>

[Shatter glass](https://kodawa.dev/previews/halden/) · [Take apart a keyboard](https://kodawa.dev/previews/atelierkei/) · [Scratch a record](https://kodawa.dev/previews/groove/) · **[All 21 concepts ↗](https://kodawa.dev/previews)**

### Software I build

**[Next Move](https://github.com/Kukzze/next-move)** runs Stockfish 19 locally on Windows. Pick a position, compare five lines or review a whole game. [Download](https://github.com/Kukzze/next-move/releases/latest) · [Case study](https://kodawa.dev/projects/nextmove)

**[Excel Masters](https://www.excelmasters.in/)** teaches spreadsheets with 579 formula levels. The [formula engine](https://github.com/ExcelMasters-in/formula-core) parses each answer and evaluates it against the cells in the exercise.

**[Chic Builder](https://chic-builder.kodawa.dev/)** keeps your workout plan, rest timer and training log on your phone. No signal required. [Android](https://play.google.com/store/apps/details?id=com.kukzze.chicbuilder) · [Training calculations](https://github.com/ChicBuilder/chic-core)

**[Neon Veil](https://github.com/Kukzze/neon-veil)** is a co-op parkour game I wrote in Rust with Bevy. [Explore the city](https://kodawa.dev/projects/neonveil) · [Releases](https://github.com/Kukzze/neon-veil/releases)

**[mongo-next-sentinel](https://github.com/Kukzze/mongo-next-sentinel)** tracks which Next.js routes and server actions check out MongoDB connections without returning them.

<details>
<summary>Inside the formula engine and connection monitor</summary>

#### Excel Masters

```mermaid
flowchart LR
    F[Formula] --> T[Tokenizer] --> P[Parser] --> A[Syntax tree]
    A --> E[Evaluator]
    G[Cell values] --> E
    E --> R[Result]
    A --> S[SheetSense diagnostics] --> R
```

#### mongo-next-sentinel

```mermaid
flowchart LR
    M[MongoDB pool] --> E[Checkout and return events] --> S[Route statistics]
    S --> P[Prometheus metrics]
    S --> H[Health check]
    S --> B[Circuit breaker]
```

</details>

### Patches upstream

I documented [origin-keyed agent clusters for MDN](https://github.com/mdn/content/pull/46305), added [`getChannel()` to JDA](https://github.com/discord-jda/JDA/pull/3162) and fixed two Paper checks for [inline Javadoc](https://github.com/PaperMC/Paper/pull/14427) and [nested types](https://github.com/PaperMC/Paper/pull/14430).

[Syncing edits between WhatsApp and Discord](https://github.com/Karvy-Singh/OSdc-wa/pull/30) · [All pull requests ↗](https://github.com/search?q=author%3AKukzze&type=pullrequests)

<details>
<summary>More projects, plugins and patches</summary>

- [Barre Minimum](https://barre-minimum.kodawa.dev/) loops a tricky guitar passage at a slower speed without changing its pitch.
- [4EVER SMP](https://kodawa.dev/projects/4ever-smp) is a 3D dashboard for a private game server. The public demo uses sample data.
- [Astrarium](https://github.com/Kukzze/astrarium) and [Grotesque Solar Blasts](https://github.com/Kukzze/grotesque-solar-blasts) are my RuneLite plugins. [Gamer's Oasis](https://github.com/Kukzze/oasis-smp) collects my server plugins and packs.
- Other contributions: [Biome](https://github.com/biomejs/biome/pull/12704), [Quest Helper](https://github.com/Zoinkwiz/quest-helper/pull/2875) and [RuneLite](https://github.com/runelite/runelite/pull/20613).
- Excel Masters is part of [NVIDIA Inception](https://www.nvidia.com/en-us/startups/) and [MongoDB for Startups](https://www.mongodb.com/startups).

</details>

<details>
<summary>GitHub activity, languages and releases</summary>

<picture>
  <source media="(prefers-color-scheme: light)" srcset="assets/light/telemetry.svg" />
  <img src="assets/telemetry.svg" width="100%" alt="Contribution history, language mix and recent upstream pull requests" />
</picture>

<picture>
  <source media="(prefers-color-scheme: light)" srcset="assets/light/shipping.svg" />
  <img src="assets/shipping.svg" width="100%" alt="Recent commits and releases from my public repositories" />
</picture>

<picture>
  <source media="(prefers-color-scheme: light)" srcset="profile-3d-contrib/profile-obsidian-light.svg" />
  <img src="profile-3d-contrib/profile-obsidian-dark.svg" width="100%" alt="An isometric view of my GitHub contributions" />
</picture>

</details>

### Get in touch

[Start a project with Kodawa](https://kodawa.dev/#contact) · [Portfolio](https://kukzze.kodawa.dev/) · [Email](mailto:kukzze@excelmasters.in)

[LinkedIn](https://www.linkedin.com/in/kukzze/) · [Instagram](https://www.instagram.com/kukzze/) · [YouTube](https://www.youtube.com/@kukzze) · [Discord](https://discord.gg/7vaHhewmtJ)
