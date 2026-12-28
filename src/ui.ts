// ui.ts — the whole front end, inlined so the compiled binary is one file.

export const HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">
<title>Sema — a mind without weights</title>
<!-- Inline, so a page load never logs a 404 for /favicon.ico: a seal, cut
     with a walk across four notes. -->
<link rel="icon" href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2032%2032%22%3E%3Ccircle%20cx%3D%2216%22%20cy%3D%2216%22%20r%3D%2216%22%20fill%3D%22%23dc3216%22/%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M8%2020.5%2014.5%209.5%2018%2022.5%2024.5%2013%22%20stroke-width%3D%221.5%22/%3E%3Cpath%20d%3D%22M8%2020.5h0M14.5%209.5h0M18%2022.5h0M24.5%2013h0%22%20stroke-width%3D%225%22/%3E%3C/g%3E%3C/svg%3E">
<link rel="preload" href="/fonts/newsreader.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/newsreader-italic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/instrument-sans.woff2" as="font" type="font/woff2" crossorigin>
<style>
  /* ------------------------------------------------------------------ faces
     Served by the binary itself (see fonts.ts), so the page looks the same on
     every machine and offline. The Latin files are preloaded; the extended
     ones are fetched only by a page that has such a letter on it. */
  @font-face { font-family: "Newsreader"; font-style: normal; font-weight: 200 600; font-display: block;
    src: url(/fonts/newsreader.woff2) format("woff2");
    unicode-range: U+20-7E, U+A0-FF, U+131, U+152-153, U+2C6, U+2DA, U+2DC, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2212, U+2215; }
  @font-face { font-family: "Newsreader"; font-style: italic; font-weight: 200 600; font-display: block;
    src: url(/fonts/newsreader-italic.woff2) format("woff2");
    unicode-range: U+20-7E, U+A0-FF, U+131, U+152-153, U+2C6, U+2DA, U+2DC, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2212, U+2215; }
  @font-face { font-family: "Newsreader"; font-style: normal; font-weight: 200 600; font-display: swap;
    src: url(/fonts/newsreader-ext.woff2) format("woff2");
    unicode-range: U+100-130, U+134-148, U+14A-151, U+154-17E, U+18F, U+192, U+1A0-1A1, U+1AF-1B0, U+1C4-1CC, U+1E6-1E7, U+1EA-1EB, U+1FA-21B, U+22A-22D, U+230-233, U+237, U+259, U+1E80-1E85, U+1E9E, U+1EF2-1EF9; }
  @font-face { font-family: "Newsreader"; font-style: italic; font-weight: 200 600; font-display: swap;
    src: url(/fonts/newsreader-ext-italic.woff2) format("woff2");
    unicode-range: U+100-130, U+134-148, U+14A-151, U+154-17E, U+18F, U+192, U+1A0-1A1, U+1AF-1B0, U+1C4-1CC, U+1E6-1E7, U+1EA-1EB, U+1FA-21B, U+22A-22D, U+230-233, U+237, U+259, U+1E80-1E85, U+1E9E, U+1EF2-1EF9; }
  @font-face { font-family: "Instrument Sans"; font-style: normal; font-weight: 400 600; font-display: block;
    src: url(/fonts/instrument-sans.woff2) format("woff2"); }

  :root {
    color-scheme: light dark;
    /* TWO VOICES, AND THE FACE SAYS WHICH ONE IS SPEAKING.
       Serif is VERBATIM: what you typed, what Sema answered, what a stored
       note says. Sans is the INTERFACE talking about those words. Mono is kept
       for one thing only, the engine's own raw records. */
    --word: "Newsreader", ui-serif, "Iowan Old Style", Palatino, Georgia, serif;
    --ui: "Instrument Sans", ui-sans-serif, -apple-system, "Segoe UI", Roboto, sans-serif;
    --raw: ui-monospace, SFMono-Regular, Menlo, Consolas, "DejaVu Sans Mono", monospace;

    /* TWO SIDES. Paper is what was said; night is what happened inside. Every
       colour is a pair, and an element picks its side with color-scheme alone,
       which is how the explanation is night on a page that is paper. */
    --bg: light-dark(#f4f4f2, #121214);
    --raise: light-dark(#ffffff, #1b1b1e);
    --line: light-dark(#d6d6d3, #333338);
    --ink: light-dark(#131315, #f3f2ee);
    --ink-soft: light-dark(#55565b, #b0b0b5);
    --ink-faint: light-dark(#66676c, #93949a);
    /* One colour, vermilion: the ink a seal is stamped with. It marks what the
       engine did and nothing else, so a failure is never drawn in it. */
    --accent: light-dark(#dc3216, #ff5a3a);
    --accent-ink: light-dark(#c02a10, #ff7355);
    --on-accent: light-dark(#ffffff, #121214);
    /* The trace needs a CATEGORY as well as a meaning; these two exist only
       there, and the shape of the mark says the same thing without them. */
    --cool: light-dark(#3a57c4, #93aaff);
    --warm: light-dark(#8f6410, #e6b858);

    /* Space, one scale. Everything is in rem, so a reader who has set a larger
       default font size gets a larger interface, not larger text in boxes
       built for smaller text. */
    --s1: .25rem; --s2: .5rem; --s3: .75rem; --s4: 1rem;
    --s5: 1.5rem; --s6: 2.5rem; --s7: 4rem; --s8: 6.5rem;
    --f-xs: .78125rem; --f-sm: .875rem; --f-md: .9375rem; --f-base: 1rem;
    --lh: 1.5;
    /* A finger is not a mouse: every control clears this. */
    --tap: 2.75rem;
    --gutter: clamp(1.125rem, 4.4vw, 4.5rem);
    /* Where the words of the conversation begin: the seal stands to the left
       of this line, in the margin, as a seal does. */
    --margin: 0rem;
    --head: 4rem;
    --side: 0rem;       /* the width the open explanation takes, wide only */
    --u: 1vw;           /* the unit display type grows with */
    --sbw: 0px;         /* a classic scrollbar's real width, measured below */
    --ease: cubic-bezier(.2, .7, .1, 1);
    --fast: .16s;
  }
  @media (pointer: fine) { :root { --tap: 2.25rem; } }
  @media (min-width: 760px) { :root { --margin: 8rem; } }
  @media (max-height: 560px) { :root { --head: 3rem; } }

  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  html { height: 100%; }
  body {
    margin: 0; background: var(--bg); color: var(--ink);
    font: 400 var(--f-base)/var(--lh) var(--ui);
    -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
    /* Never a faked slant: a script with no italic of its own stands upright. */
    font-synthesis: none;
    display: flex; flex-direction: column; overflow: hidden;
    /* The height really available: --vvh is written by the script, because on
       iOS nothing else moves the composer above the keyboard. */
    height: 100%; height: 100dvh; height: var(--vvh, 100dvh);
    padding-right: var(--side);
  }
  ::selection { background: var(--accent); color: var(--on-accent); }
  button { font: inherit; color: inherit; }
  .wrap {
    width: 100%; max-width: 122rem; margin: 0 auto;
    padding-left: max(var(--gutter), env(safe-area-inset-left));
    padding-right: max(var(--gutter), env(safe-area-inset-right));
  }
  .sr {
    position: absolute; width: 1px; height: 1px; overflow: hidden;
    clip-path: inset(50%); white-space: nowrap;
  }

  /* ---------------- header ---------------- */
  /* It floats over the page, so the disc is never cut off by a band. Once the
     page has moved under it, it brings its own ground, fading out below. */
  header { position: absolute; left: 0; right: var(--side); top: 0; z-index: 5; padding-right: var(--sbw); pointer-events: none; }
  header button { pointer-events: auto; }
  header::before {
    content: ""; position: absolute; z-index: -1; inset: 0 var(--sbw) -1.25rem 0; opacity: 0; transition: opacity .15s;
    background: linear-gradient(var(--bg) 72%, transparent);
  }
  header.over::before { opacity: 1; }
  /* A panel in the flow is a slab of night: its edges are cut, not misted. */
  body.inlay header::before { inset: 0 var(--sbw) 0 0; background: var(--bg); }
  body.inlay .composer::before { content: none; }
  .bar { display: flex; align-items: center; gap: var(--s4); min-height: var(--head); }
  .mark {
    display: inline-flex; align-items: center; gap: .55rem; flex: none;
    font-family: var(--word); font-size: 1.5rem; font-weight: 420;
    letter-spacing: -.02em; line-height: 1;
  }
  .mark svg { width: 1.5rem; height: 1.5rem; display: block; }
  .mark circle.d { fill: var(--accent); }
  .mark path { stroke: var(--on-accent); fill: none; stroke-linecap: round; }
  .tag {
    font-family: var(--word); font-style: italic; font-size: 1.0625rem; color: var(--ink-soft);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    flex: 0 1 auto; min-width: 0;
  }
  /* Under the title that says it, the tagline would say it twice. */
  .tag { transition: opacity .3s, visibility .3s; }
  header.titled:not(.over) .tag { opacity: 0; visibility: hidden; }
  .spacer { margin-left: auto; }
  .status {
    display: inline-flex; align-items: center; gap: var(--s2); flex: none;
    font-size: var(--f-sm); color: var(--ink-soft); white-space: nowrap;
  }
  /* Filled is ready, a breathing ring is work in flight, a cross is a fault:
     three shapes, so none of them depends on being told apart by hue. */
  .dot { width: .5rem; height: .5rem; border-radius: 50%; flex: none; background: var(--ink); }
  .dot.busy { background: none; box-shadow: inset 0 0 0 1.5px var(--accent); animation: blink 1.4s ease-in-out infinite; }
  .dot.bad {
    border-radius: 0;
    background: linear-gradient(45deg, transparent 40%, var(--ink) 40% 60%, transparent 60%),
      linear-gradient(-45deg, transparent 40%, var(--ink) 40% 60%, transparent 60%);
  }
  @keyframes blink { 0%, 100% { opacity: 1 } 50% { opacity: .25 } }
  .icon-btn {
    display: none; flex: none; align-items: center; justify-content: center; gap: var(--s2);
    min-width: var(--tap); min-height: var(--tap); padding: 0 var(--s3);
    margin-right: calc(-1 * var(--s3));
    border: 0; border-radius: 99px; background: none; cursor: pointer;
    font-size: var(--f-sm); font-weight: 500; transition: background var(--fast), color var(--fast);
  }
  .icon-btn.on { display: inline-flex; }
  .icon-btn .lab { display: none; white-space: nowrap; }
  @media (min-width: 560px) { .icon-btn .lab { display: inline; } }
  @media (max-width: 700px) { .tag { display: none; } }

  /* ---------------- buttons: a line of text, or a pill ---------------- */
  .linkbtn {
    display: inline-flex; align-items: center; min-height: var(--tap);
    background: none; border: 0; padding: 0; cursor: pointer; text-align: left;
    font-size: var(--f-sm); font-weight: 500; color: inherit;
    text-decoration: underline; text-decoration-thickness: 1px;
    text-decoration-color: color-mix(in srgb, currentColor 40%, transparent);
    text-underline-offset: .3em; transition: color var(--fast), text-decoration-color var(--fast);
  }
  .linkbtn:disabled { opacity: .45; cursor: not-allowed; }
  .retry, #exgo {
    min-height: var(--tap); padding: 0 1.15rem; cursor: pointer; flex: none;
    border: 1px solid var(--ink); border-radius: 99px; background: none; color: var(--ink);
    font-size: var(--f-sm); font-weight: 500; transition: background var(--fast), color var(--fast);
  }
  .retry { background: var(--ink); color: var(--bg); margin-top: var(--s4); }
  .retry:disabled, #exgo:disabled { opacity: .45; cursor: not-allowed; }
  @media (hover: hover) {
    .icon-btn:hover { background: var(--ink); color: var(--bg); }
    .linkbtn:not(:disabled):hover { color: var(--accent-ink); text-decoration-color: currentColor; }
    #exgo:not(:disabled):hover { background: var(--ink); color: var(--bg); }
  }

  /* ---------------- boot ----------------
     The memory arriving, drawn as the memory: the same disc of points the
     welcome opens on, filling outward from its first note. */
  #boot { flex: 1; min-height: 0; display: grid; align-content: safe center; overflow: hidden auto; padding: calc(var(--head) + var(--s4)) 0 var(--s6); }
  .card { display: grid; gap: var(--s6); align-items: center; }
  #boot-field { width: min(70vw, 34vh); aspect-ratio: 1; justify-self: end; border: 0 solid var(--accent); }
  .card h1 {
    margin: 0; font-family: var(--word); font-weight: 320; font-size: clamp(2.125rem, 1.4rem + 2.6vw, 3.75rem);
    letter-spacing: -.03em; line-height: 1; text-wrap: balance;
  }
  .card .sub { margin: var(--s3) 0 0; color: var(--ink-soft); }
  .figure { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: baseline; gap: var(--s4); margin-top: var(--s6); }
  .pct {
    font-family: var(--word); font-weight: 220; font-size: clamp(5rem, 2rem + 11vw, 11rem);
    letter-spacing: -.06em; line-height: .8; margin-left: -.045em; font-variant-numeric: lining-nums tabular-nums;
  }
  .pct small { font-size: .36em; letter-spacing: 0; margin-left: .1em; color: var(--ink-soft); }
  .of { font-size: var(--f-sm); color: var(--ink-soft); }
  .graph { grid-column: 1 / -1; width: 100%; height: 0; overflow: hidden; opacity: 0; transition: opacity .4s, height .2s; }
  .graph.on { height: 2.5rem; opacity: 1; }
  .graph path.area { fill: color-mix(in srgb, var(--accent) 12%, transparent); }
  .graph path.line { fill: none; stroke: var(--accent); stroke-width: 1.4; vector-effect: non-scaling-stroke; stroke-linejoin: round; }
  .meter { height: 1px; background: var(--line); position: relative; margin-top: var(--s4); }
  .meter > i { display: block; position: relative; top: -1px; height: 3px; width: 0; background: var(--accent); transition: width .45s var(--ease); overflow: hidden; }
  .meter.live > i::after {
    content: ""; position: absolute; inset: 0; animation: sheen 1.6s linear infinite;
    background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--bg) 65%, transparent), transparent);
  }
  @keyframes sheen { from { transform: translateX(-100%) } to { transform: translateX(100%) } }
  /* Indeterminate is a segment TRAVELLING the line; a full one means done. */
  .meter.idle { overflow: hidden; height: 3px; background: linear-gradient(var(--line), var(--line)) 0 1px / 100% 1px no-repeat; }
  .meter.idle > i { top: 0; width: 24% !important; animation: travel 1.6s ease-in-out infinite alternate; }
  @keyframes travel { from { transform: translateX(0) } to { transform: translateX(317%) } }
  .stats { display: flex; justify-content: space-between; gap: var(--s3); font-size: var(--f-sm); color: var(--ink-soft); margin-top: var(--s2); min-height: 1.3em; }
  .stats b { color: var(--ink); font-weight: 600; font-variant-numeric: tabular-nums; }
  .files:empty { display: none; }
  .files { margin-top: var(--s4); border-bottom: 1px solid var(--line); }
  .file { padding: var(--s3) 0; border-top: 1px solid var(--line); }
  .file .row { display: flex; align-items: baseline; gap: var(--s1) var(--s3); flex-wrap: wrap; font-size: var(--f-sm); color: var(--ink-soft); }
  .file code { font-family: var(--ui); font-weight: 500; color: var(--ink); min-width: 0; overflow-wrap: anywhere; }
  .file .val { flex: none; margin-left: auto; font-variant-numeric: tabular-nums; }
  .file .val.tick { color: var(--ink); font-weight: 500; }
  /* A file's progress runs along the rule under it. */
  .file .meter { margin: var(--s3) 0 calc(-1 * var(--s3) - 1px); background: none; z-index: 1; }
  .file.is-done .meter, .file.is-idle .meter { display: none; }
  .file.is-idle code { color: var(--ink-soft); }
  @media (max-width: 560px) {
    .file .role { flex: 1 0 100%; order: 1; margin-left: calc(.625rem + var(--s3)); }
  }
  /* Not begun is a ring, begun is half of one, here is the whole disc. */
  .state { width: .625rem; height: .625rem; flex: none; border-radius: 50%; box-shadow: inset 0 0 0 1.5px var(--ink-faint); }
  .state.part { box-shadow: none; border: 1.5px solid var(--accent); background: linear-gradient(90deg, var(--accent) 50%, transparent 50%); }
  .state.done { box-shadow: none; background: var(--ink); }
  .state.active { box-shadow: none; border: 1.5px solid var(--accent); border-top-color: transparent; animation: spin .8s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg) } }
  .why-note:not(:empty) { margin: var(--s1) 0 0 calc(.625rem + var(--s3)); font-size: var(--f-sm); color: var(--ink-soft); }
  .hint { margin: var(--s5) 0 0; font-size: var(--f-sm); color: var(--ink-soft); max-width: 56ch; }
  /* A failure is the page turned over: ink ground, paper letters. */
  .err { margin-top: var(--s5); padding: var(--s4) var(--s5); background: var(--ink); color: var(--bg); }
  .err > :first-child { font-weight: 600; overflow-wrap: anywhere; }
  .err > :last-child:not(:first-child) { margin-top: var(--s1); font-size: var(--f-sm); opacity: .82; }
  @media (min-width: 900px) and (min-height: 561px) {
    .card { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); column-gap: clamp(2rem, 7vw, 8rem); }
    #boot-field { width: 100%; max-width: 76vh; grid-column: 2; }
    .boot-main { grid-column: 1; grid-row: 1; }
  }
  @media (max-width: 899px) { .boot-main { margin-top: calc(-1 * var(--s6) - 9vh); } }
  @media (max-height: 560px) { #boot-field { display: none; } .boot-main { margin-top: 0; } .pct { font-size: 4.5rem; } }

  /* ---------------- the page ---------------- */
  #app { flex: 1; display: none; flex-direction: column; min-height: 0; }
  #app.on { display: flex; }
  /* The conversation scrolls and the two bands around it do not, so a classic
     scrollbar takes its width out of ONE of the three. The gutter is reserved
     always, and the other two reserve the same (--sbw). */
  #scroll { flex: 1; overflow: hidden auto; overscroll-behavior: contain; scrollbar-gutter: stable; scrollbar-width: thin; scrollbar-color: var(--line) transparent; padding-top: var(--head); scroll-padding-top: calc(var(--head) + 1.5rem); }
  #log { padding-bottom: var(--s7); }

  /* ---------------- welcome ---------------- */
  .hero { position: relative; padding: clamp(1.5rem, 7vh, 5.5rem) 0 var(--s6); }
  .field-disc {
    position: absolute; z-index: 0; aspect-ratio: 1;
    width: clamp(24rem, 58vw, 84rem); right: clamp(-13rem, -9vw, -4rem); top: 50%;
    transform: translateY(-53%);
    color: var(--ink); border: 0 solid var(--accent); touch-action: pan-y;
  }
  .hero > :not(canvas) { position: relative; z-index: 1; pointer-events: none; }
  /* The title does what it says: the word is set in the lightest weight the
     face has. */
  .hero h2 {
    margin: 0 0 0 -.045em; font-family: var(--word); font-weight: 400;
    font-size: clamp(3.75rem, 1.1rem + 11.2vw, 17rem); letter-spacing: -.055em; line-height: .84;
    /* A halo of paper round each letter: the points stop short of the words. */
    -webkit-text-stroke: .05em var(--bg); paint-order: stroke fill;
  }
  .hero h2 i { font-weight: 200; letter-spacing: -.045em; padding-right: .06em; }
  .pitch { display: grid; gap: var(--s4); margin-top: clamp(2rem, 6vh, 4rem); max-width: 34rem; }
  .pitch p { margin: 0; font-size: 1.125rem; line-height: 1.5; text-wrap: pretty; }
  .caveat { color: var(--ink-soft); font-size: var(--f-md); }
  .caveat b { color: var(--ink); font-weight: 600; }
  .field-note { margin: var(--s4) 0 0; font-size: var(--f-sm); color: var(--ink-soft); min-height: 1.5em; }
  .field-note::before {
    content: ""; display: inline-block; width: .5rem; height: .5rem; border-radius: 50%;
    background: var(--accent); margin-right: .5rem;
  }
  .field-note:empty::before { content: none; }
  @media (min-width: 1000px) {
    .pitch { grid-template-columns: minmax(0, 26rem) minmax(0, 21rem); gap: 2.25rem; max-width: none; }
  }
  @media (max-width: 759px) {
    .field-disc { width: 122vw; right: -60vw; top: 0; transform: translateY(-37%); }
    .hero { padding-top: 24vh; padding-bottom: var(--s6); }
    .hero h2 { font-size: clamp(3.5rem, 21vw, 8rem); }
  }
  @media (max-height: 560px) {
    .hero { padding-top: var(--s4); padding-bottom: var(--s5); }
    .hero h2 { font-size: 4rem; }
    .field-disc { width: 24rem; right: -6rem; top: 40%; transform: translateY(-50%); }
  }

  /* ---------------- the training data: an index, not a wall of cards ------- */
  .explorer { border-top: 1px solid var(--ink); padding-top: var(--s5); display: grid; gap: var(--s5) var(--s7); align-items: start; }
  .welcome.retired .explorer { border-top: 0; padding-top: var(--s4); }
  .explorer h3 { margin: 0; font-family: var(--word); font-weight: 360; font-size: clamp(1.75rem, 1.6rem + .4vw, 2rem); letter-spacing: -.03em; line-height: 1.04; }
  .ex-side .caption { margin: var(--s3) 0 var(--s5); max-width: 44ch; font-size: var(--f-md); color: var(--ink-soft); }
  @media (min-width: 1000px) {
    body:not(.split) .explorer { grid-template-columns: minmax(15rem, 22rem) minmax(0, 1fr); }
  }
  .ex-field { display: flex; flex-wrap: wrap; align-items: center; gap: var(--s2); border-bottom: 1px solid var(--ink); padding: 0 0 var(--s2); transition: box-shadow var(--fast); }
  .ex-field:focus-within { box-shadow: 0 1px 0 var(--accent), 0 2px 0 var(--accent); border-color: var(--accent); }
  .ex-field svg { flex: none; color: var(--ink-soft); }
  #exq {
    flex: 1 1 10rem; min-width: 0; min-height: var(--tap); border: 0; background: none; color: var(--ink);
    font: 400 1.125rem/1.3 var(--word); outline: none; padding: 0; caret-color: var(--accent); border-radius: 0;
  }
  #exq::placeholder, #q::placeholder { color: var(--ink-faint); font-style: italic; opacity: 1; }
  #exq::-webkit-search-cancel-button { -webkit-appearance: none; appearance: none; }
  .ex-meta { margin: var(--s3) 0 0; font-size: var(--f-sm); color: var(--ink-soft); min-height: 1.5em; display: flex; flex-wrap: wrap; align-items: center; gap: 0 var(--s3); }
  .ex-meta .dim { color: var(--ink-faint); white-space: nowrap; }
  .ex-meta.bad { color: var(--ink); font-weight: 600; }
  .spin { width: .6875rem; height: .6875rem; flex: none; border-radius: 50%; border: 1.5px solid var(--line); border-top-color: var(--accent); animation: spin .7s linear infinite; }
  .ex-heads { display: none; }
  /* One note is one line of the index: what it was given, and what it learnt
     comes after. The whole line is the control. */
  .pair {
    position: relative; display: grid; gap: .15rem; width: 100%; padding: var(--s4) 2.5rem var(--s4) 0;
    border: 0; border-bottom: 1px solid var(--line); background: none; cursor: pointer; text-align: left;
    font-family: var(--word); font-size: 1.1875rem; line-height: 1.28;
  }
  .pair .val { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; min-width: 0; overflow-wrap: anywhere; }
  .pair .given .val { font-style: italic; color: var(--ink-soft); }
  .pair .go { position: absolute; right: 0; top: 50%; margin-top: -.5rem; display: inline-flex; color: var(--accent); transition: transform .3s var(--ease); }
  .pair .sc { font: 400 var(--f-xs)/1.5 var(--ui); color: var(--ink-faint); }
  @media (min-width: 760px) {
    .ex-heads, .pair { grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); column-gap: var(--s6); }
    .ex-heads { display: grid; padding: 0 2.5rem var(--s2) 0; border-bottom: 1px solid var(--line); font-size: var(--f-sm); color: var(--ink-faint); }
    .pair .sc { grid-column: 2; }
  }
  /* Pointed at, the line fills with ink from the left. */
  .pair::before {
    content: ""; position: absolute; inset: -1px calc(-1 * var(--s4)); background: var(--ink); z-index: -1;
    transform: scaleX(0); transform-origin: left; transition: transform .38s var(--ease);
  }
  .pair { z-index: 0; transition: color .2s; }
  .pair .val, .pair .sc { transition: color .2s; }
  .pair:active::before { transform: none; }
  .pair:active, .pair:active .val, .pair:active .sc { color: var(--bg); }
  @media (hover: hover) {
    .pair:hover::before { transform: none; }
    .pair:hover, .pair:hover .val, .pair:hover .sc { color: var(--bg); }
    .pair:hover .go { transform: translateX(.35rem); }
  }
  .ex-more { margin-top: var(--s4); }
  .ex-empty { padding: var(--s5) 0; }
  .ex-empty-title { margin: 0 0 var(--s2); font-family: var(--word); font-weight: 360; font-size: 2rem; letter-spacing: -.03em; line-height: 1.1; }
  .ex-empty-msg { margin: 0; max-width: 52ch; color: var(--ink-soft); }

  /* ---------------- the conversation ----------------
     No bubbles. The two speakers are told apart by the hand they are set in:
     yours leans, Sema's stands upright and as large as its length allows. */
  .msg { position: relative; padding-left: var(--margin); }
  .msg.me { margin-top: var(--s7); padding-top: var(--s7); }
  .msg.me::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 1px; background: var(--line); }
  .bubble { white-space: pre-wrap; overflow-wrap: anywhere; font-family: var(--word); }
  .me .bubble { font-style: italic; font-size: clamp(1.25rem, 1.1rem + .6vw, 1.625rem); line-height: 1.3; color: var(--ink-soft); max-width: 40em; }
  .ai .bubble {
    margin-top: var(--s4); font-variant-numeric: lining-nums tabular-nums; font-weight: 380;
    font-size: 1.1875rem; line-height: 1.5; max-width: 42em;
  }
  .ai .bubble.m { font-size: clamp(1.4375rem, .9rem + 1.5 * var(--u), 2.125rem); line-height: 1.26; letter-spacing: -.015em; max-width: 30em; font-weight: 360; }
  .ai .bubble.l { font-size: clamp(2.25rem, .9rem + 3.9 * var(--u), 4.75rem); line-height: 1.02; letter-spacing: -.04em; max-width: 15em; font-weight: 340; text-wrap: balance; }
  .ai .bubble.xl { margin: .16em 0 0 -.03em; font-size: clamp(4rem, 1rem + 9 * var(--u), 10rem); line-height: .9; letter-spacing: -.055em; font-weight: 280; }
  /* Scripts that stack marks above and below the line need the room. */
  .ai .bubble.tall { line-height: 1.45; letter-spacing: 0; }
  .ai .bubble.silent { font-style: italic; color: var(--ink-soft); }
  .msg .bubble.bubble:dir(rtl) { max-width: none; }
  /* The answer arrives whole. It is never typed out, because it was never
     sampled a token at a time. */
  .ai .bubble.said { animation: said .7s var(--ease); }
  @keyframes said { from { opacity: 0; transform: translateY(.18em) } }
  .ai .bubble.err-bubble {
    font: 400 var(--f-base)/1.5 var(--ui); letter-spacing: 0; color: var(--bg); background: var(--ink);
    padding: var(--s4) var(--s5); max-width: 38rem;
  }
  .err-line { margin: 0; }
  .again { margin-top: var(--s1); }
  @media (hover: hover) { .linkbtn.on-error:not(:disabled):hover { color: inherit; } }

  /* ---- the seal ----
     Sema is Greek for a sign. Every answer is signed with one, engraved from
     the steps the engine really took, clockwise from the top: a ray for each,
     and a ring around whatever ran inside another. The same steps always
     engrave the same seal, and two different answers never look alike. An
     answer is stamped; a silence leaves the outline and no ink. */
  @property --sweep { syntax: "<angle>"; inherits: false; initial-value: 360deg; }
  .seal { display: block; border-radius: 50%; background: var(--accent); color: var(--on-accent); }
  .seal svg { display: block; width: 100%; height: 100%; animation: engrave 1s .12s cubic-bezier(.5, 0, .2, 1) backwards;
    -webkit-mask: conic-gradient(#000 var(--sweep), transparent 0); mask: conic-gradient(#000 var(--sweep), transparent 0); }
  @keyframes engrave { from { --sweep: 0deg } to { --sweep: 360deg } }
  .seal path { fill: none; stroke: currentColor; }
  .seal.blank { background: none; color: var(--accent); box-shadow: inset 0 0 0 1.5px var(--accent); }
  .why {
    display: inline-flex; align-items: center; gap: var(--s3); min-height: var(--tap);
    margin-top: var(--s4); padding: 0; background: none; border: 0; cursor: pointer;
    font-size: var(--f-md); font-weight: 500; border-radius: 99px;
  }
  .why .lab {
    text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: .32em;
    text-decoration-color: color-mix(in srgb, currentColor 40%, transparent); transition: text-decoration-color var(--fast);
  }
  .why .arrow { color: var(--accent); transition: transform .35s var(--ease); }
  .why .seal { width: 3.75rem; height: 3.75rem; flex: none; transition: transform .9s var(--ease); animation: stamp .5s var(--ease); }
  @keyframes stamp { from { opacity: 0; transform: scale(1.35) } }
  @media (hover: hover) {
    .why:hover .lab { text-decoration-color: currentColor; }
    .why:hover .arrow { transform: translateX(.3rem); }
    .why:hover .seal { transform: rotate(30deg); }
  }
  .why[aria-expanded="true"] .arrow { transform: rotate(180deg); }
  @media (min-width: 760px) {
    .why .seal { position: absolute; left: 0; top: .2rem; width: 5.75rem; height: 5.75rem; }
  }
  /* While it works, the rays of the seal to come go round. */
  .working { position: relative; width: 3.75rem; height: 3.75rem; margin-top: var(--s4); }
  .working i { position: absolute; inset: 0; border-radius: 50%; animation: spin 2.4s steps(24) infinite;
    background: conic-gradient(from 0deg, transparent 10%, var(--accent));
    -webkit-mask: repeating-conic-gradient(#000 0 3deg, transparent 3deg 15deg), radial-gradient(closest-side, transparent 72%, #000 73%);
    -webkit-mask-composite: source-in; mask-composite: intersect; }
  @media (min-width: 760px) { .working { position: absolute; left: 0; top: .2rem; width: 5.75rem; height: 5.75rem; margin: 0; } .msg.busy { min-height: 6.5rem; } }

  /* ---------------- the inside ----------------
     The explanation is the other side of the page. It is night whatever the
     theme, because the scheme is the panel's own. */
  .explain {
    color-scheme: dark; --bg: #0b0b0d; --line: #2d2d33; --raise: #18181b;
    --pt: 4rem; --px: clamp(1.25rem, 4vw, 3.5rem);
    background: var(--bg); color: var(--ink); position: relative; overflow: clip;
    padding: var(--pt) var(--px) var(--s6);
    font-size: var(--f-md);
  }
  .explain.inline-panel { margin: var(--s5) 0 0 calc(-1 * var(--margin)); animation: open .6s var(--ease); }
  @keyframes open { from { clip-path: inset(0 0 100% 0) } to { clip-path: inset(0) } }
  /* The panel's own header: it says what this is and closes it, and stays in
     reach however far down the trace one is. */
  .sheet-bar { position: sticky; top: 0; height: 0; z-index: 3; }
  .inline-panel .sheet-bar { top: var(--pt); }
  .bar-in {
    position: absolute; inset: calc(-1 * var(--pt)) calc(-1 * var(--px)) auto; height: var(--pt); padding: 0 .625rem 0 var(--px);
    display: flex; align-items: center; justify-content: space-between; gap: var(--s4);
  }
  .bar-in::before {
    content: ""; position: absolute; z-index: -1; inset: 0 0 -1.25rem; opacity: 0; pointer-events: none; transition: opacity .3s;
    background: linear-gradient(var(--bg) 72%, transparent);
  }
  .explain.over .bar-in::before { opacity: 1; }
  .bar-in h3 { margin: 0; font: 500 var(--f-sm)/1.2 var(--ui); }
  .bar-in h3:focus { outline: none; }
  .scrim { position: fixed; inset: 0; z-index: 20; background: rgba(8, 8, 10, .55); animation: fade .25s; }
  @keyframes fade { from { opacity: 0 } }
  /* Wide: the page folds open. What was said stays on the left, readable and
     live, while what happened inside is read beside it. */
  ::view-transition-old(root) { display: none; }
  ::view-transition-new(root) { animation: none; }
  ::view-transition-group(seal) { animation-duration: .75s; animation-timing-function: var(--ease); }
  .explain.side {
    position: fixed; z-index: 10; top: 0; right: 0; bottom: 0; width: var(--side);
    overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: #3a3a40 transparent;
    animation: unfold .7s var(--ease);
  }
  @keyframes unfold { from { clip-path: inset(0 0 0 100%) } to { clip-path: inset(0) } }
  @media (min-width: 1100px) and (min-height: 561px) {
    body.split { --side: clamp(32rem, 46vw, 54rem); --u: .56vw; --margin: 7rem; --gutter: clamp(1.5rem, 2.4vw, 3rem); }
    body.split .tag { display: none; }
  }
  /* A phone: the same side of the page, risen from the bottom edge. */
  .explain.sheet {
    position: fixed; z-index: 21; left: 0; right: 0; bottom: 0; max-height: 92vh; max-height: 92dvh;
    overflow: hidden auto; overscroll-behavior: contain;
    padding-bottom: calc(var(--s6) + env(safe-area-inset-bottom, 0px));
    animation: rise .5s var(--ease);
  }
  @keyframes rise { from { transform: translateY(100%) } }
  .sheet-close {
    width: 2.75rem; height: 2.75rem; display: grid; place-items: center; flex: none; border: 0; border-radius: 50%;
    background: none; color: var(--ink); cursor: pointer; transition: transform .4s var(--ease), background var(--fast), color var(--fast);
  }
  @media (hover: hover) { .sheet-close:hover { transform: rotate(90deg); background: var(--ink); color: var(--bg); } }

  /* The seal again, opened up: every step told apart, and readable. Point at
     one and the words beside the figure say what it was. */
  .sign { display: grid; gap: var(--s5) var(--s6); align-items: end; margin: var(--s3) 0 0; }
  .seal.big { background: none; box-shadow: none; width: 100%; max-width: 24rem; aspect-ratio: 1; cursor: crosshair; touch-action: pan-y; }
  .seal.big svg { animation-duration: 1.7s; } .seal.big.whole svg { animation: none; }
  .seal.big path { transition: opacity .2s; }
  .seal.big .read { stroke: var(--ink-faint); } .seal.big .recall { stroke: var(--cool); }
  .seal.big .walk { stroke: var(--accent); } .seal.big .weigh { stroke: var(--warm); } .seal.big .speak { stroke: var(--ink); }
  .seal.big.probing path { opacity: .2; }
  .seal.big.probing .in, .seal.big.probing .fed { opacity: .7; }
  .seal.big.probing .on { opacity: 1; }
  .sign-side { display: grid; align-items: end; min-width: 0; }
  .sign-side > * { grid-area: 1 / 1; }
  .legend { margin: 0; padding: 0; list-style: none; font-size: var(--f-sm); color: var(--ink-soft); }
  .legend li { display: grid; grid-template-columns: .5rem 1fr auto; align-items: center; gap: var(--s3); padding: .4rem 0; border-top: 1px solid var(--line); cursor: default; }
  .legend li:first-child { border-top: 0; }
  .legend b { font: 400 1.25rem/1 var(--word); color: var(--ink); font-variant-numeric: lining-nums tabular-nums; }
  .probe { visibility: hidden; font-size: var(--f-sm); color: var(--ink-soft); }
  .probe .nm { display: flex; align-items: baseline; gap: .6rem; color: var(--ink); font: 400 1.375rem/1.15 var(--word); letter-spacing: -.015em; }
  .probe p { margin: var(--s2) 0 0; display: -webkit-box; -webkit-line-clamp: 6; -webkit-box-orient: vertical; overflow: hidden; }
  .sign.reading .probe { visibility: visible; } .sign.reading .legend { visibility: hidden; }
  .sign:not(.pinned) .probe .linkbtn { visibility: hidden; }
  @media (min-width: 640px) { .sign { grid-template-columns: minmax(0, 3fr) minmax(10.5rem, 2fr); } }
  @media (max-width: 639px) {
    .seal.big { width: min(100%, 44vh, 21rem); justify-self: center; }
    .legend { display: grid; grid-template-columns: 1fr 1fr; column-gap: var(--s4); align-self: start; }
    .legend li { gap: .5rem; }
    .legend li:nth-child(2) { border-top: 0; }
    .sign-side { min-height: 8.5rem; } .probe { align-self: start; } .probe p { -webkit-line-clamp: 3; }
  }
  .claim {
    margin: clamp(1.75rem, 4vh, 2.75rem) 0 0; font-family: var(--word); font-weight: 300; font-size: clamp(2.125rem, 1.4rem + 2.1vw, 3.5rem);
    letter-spacing: -.04em; line-height: 1; max-width: 13em; text-wrap: balance;
  }
  .sign-note { margin: var(--s4) 0 0; font-size: var(--f-sm); color: var(--ink-soft); max-width: 52ch; text-wrap: pretty; }
  .tags { display: flex; flex-wrap: wrap; align-items: center; gap: 0 var(--s4); margin-top: var(--s2); font-size: var(--f-sm); color: var(--ink-soft); }
  .tagx + .tagx::before { content: "·"; margin-right: var(--s4); }
  .explain:not(.tech) .enote, .explain:not(.tech) .rej-raw, .explain:not(.tech) .nid,
  .explain:not(.tech) .ns, .explain:not(.tech) .cost, .explain:not(.tech) .io { display: none; }
  .enote, .rej-raw { margin-top: var(--s2); font-family: var(--raw); font-size: var(--f-xs); color: var(--ink-faint); line-height: 1.5; overflow-wrap: anywhere; }
  .tags .enote { margin: 0; font-family: inherit; font-size: inherit; color: inherit; }
  .explain .lede, .explain .tally, .explain .caption, .explain .note-under, .explain .rules p, .explain .inner > p { max-width: 62ch; }

  .act { padding-top: var(--s7); }
  .act > h4 { margin: 0; font-family: var(--word); font-weight: 340; font-size: clamp(1.625rem, 1.3rem + .9vw, 2.125rem); letter-spacing: -.03em; line-height: 1.08; }
  .act > .lede { margin: var(--s2) 0 0; color: var(--ink-soft); }
  .note-under, .tally { margin: var(--s3) 0 0; color: var(--ink-soft); }
  .tally b { color: var(--ink); font-weight: 600; font-variant-numeric: tabular-nums; }
  .caption { margin: var(--s2) 0 0; font-size: var(--f-sm); color: var(--ink-faint); }

  /* THE WALK. One line, and it is the only line in the panel that is drawn in
     vermilion: it runs from your words to the answer without a break, and each
     place it stood is a point on it. */
  .way { --x: .5625rem; --in: 2.75rem; margin-top: var(--s5); }
  .way > * { position: relative; padding-left: var(--in); }
  .way > *::before { content: ""; position: absolute; left: var(--x); top: 0; bottom: 0; width: 1.5px; background: var(--accent); }
  .way > :first-child::before { top: .75rem; }
  .way > :last-child::before { bottom: auto; height: .75rem; }
  .fnode { padding-bottom: var(--s4); }
  .fhead { position: relative; display: flex; align-items: center; flex-wrap: wrap; gap: var(--s1) var(--s3); min-height: 1.5rem; font-size: var(--f-sm); color: var(--ink-soft); }
  .fhead::before {
    content: ""; position: absolute; left: calc(var(--x) - var(--in) - .34375rem + .5px); top: .40625rem; width: .6875rem; height: .6875rem;
    border-radius: 50%; background: var(--ink);
  }
  .asked .fhead::before { background: var(--bg); box-shadow: inset 0 0 0 1.5px var(--ink); }
  .agreement .fhead::before { background: var(--accent); }
  .answer .fhead::before { width: 1.125rem; height: 1.125rem; left: calc(var(--x) - var(--in) - .5625rem + .5px); top: .1875rem; background: var(--accent); }
  .ftext, .pane { font-family: var(--word); font-size: 1.375rem; line-height: 1.32; letter-spacing: -.01em; overflow-wrap: anywhere; font-variant-numeric: lining-nums; }
  .pane { max-height: 15rem; overflow-y: auto; font-style: italic; margin-top: var(--s2); }
  .answer .ftext { font-size: clamp(1.625rem, 1.3rem + 1.1vw, 2.375rem); line-height: 1.08; letter-spacing: -.03em; font-weight: 360; margin-top: var(--s1); }
  .nid { font-family: var(--raw); font-size: var(--f-xs); color: var(--ink-faint); }
  .exact { color: var(--ink); font-weight: 500; }
  .exact::before { content: "= "; color: var(--accent-ink); }
  .anchor, .piece {
    min-height: 1.75rem; border: 1px solid var(--line); background: none; color: var(--ink); cursor: pointer; border-radius: 99px;
    padding: .1rem .7rem; font-size: var(--f-xs); transition: border-color var(--fast), background var(--fast), color var(--fast);
  }
  @media (pointer: coarse) { .anchor, .piece { min-height: 2.5rem; padding: 0 1rem; } }
  .anchor[aria-pressed="true"], .piece[aria-pressed="true"] { background: var(--ink); color: var(--bg); border-color: var(--ink); }
  @media (hover: hover) { button.anchor:hover, button.piece:hover { border-color: var(--ink); } }
  .flink { padding-bottom: var(--s5); padding-top: var(--s1); }
  /* The head of the arrow sits on the line, not beside it. */
  .flink .glyph { position: absolute; left: calc(var(--x) - .375rem + .5px); bottom: .25rem; width: .75rem; height: .75rem; color: var(--accent); }
  .flink .glyph svg { display: block; width: 100%; height: 100%; }
  .flink .move { font-weight: 600; display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 var(--s3); }
  .flink .lead { color: var(--ink-soft); margin-top: .1rem; max-width: 56ch; }
  .cost { font-size: var(--f-xs); font-weight: 400; color: var(--ink-faint); font-variant-numeric: tabular-nums; }

  /* Arithmetic is not a walk, so there is no line to follow: an equals sign
     and a value, set as large as the claim. */
  .way.sum > *::before { content: none; }
  .equation { display: flex; align-items: baseline; gap: var(--s4); padding: var(--s4) 0 0 0 !important; }
  .eqsign, .eqval { font-family: var(--word); font-weight: 260; font-size: clamp(3rem, 2rem + 3.4vw, 5.5rem); line-height: .95; letter-spacing: -.04em; }
  .eqsign { color: var(--accent); }
  .eqval { min-width: 0; overflow-wrap: anywhere; font-variant-numeric: lining-nums tabular-nums; }
  .eqval.long { font-size: clamp(1.75rem, 1.3rem + 1.4vw, 2.75rem); line-height: 1.08; }

  /* Three readings of your words, told apart by weight and by the rule under
     them as well as by colour. The fill is a background and the rule a shadow
     because both paint across spaces; an underline does not. */
  .pane mark { background: none; color: inherit; }
  .pane mark.carried { color: var(--accent-ink); font-weight: 500; box-shadow: inset 0 -2px 0 var(--accent); }
  .pane mark.known { box-shadow: inset 0 -1px 0 var(--ink-soft); }
  .pane mark.aside { color: var(--ink-faint); background: linear-gradient(90deg, currentColor 55%, transparent 55%) 0 100% / 5px 1px repeat-x; }
  .pane mark.flash { background: var(--ink); color: var(--bg); box-shadow: none; }
  .key, .tree-key { display: flex; flex-wrap: wrap; gap: var(--s1) var(--s4); font-size: var(--f-sm); color: var(--ink-soft); }
  .key { margin-top: var(--s3); }
  .key span, .tree-key span { display: inline-flex; align-items: center; gap: .45rem; }
  .key b { width: 1.25rem; height: .8rem; flex: none; }
  .key b.carried { box-shadow: inset 0 -2px 0 var(--accent); }
  .key b.known { box-shadow: inset 0 -1px 0 var(--ink-soft); }
  .key b.aside { color: var(--ink-faint); background: linear-gradient(90deg, currentColor 55%, transparent 55%) 0 100% / 5px 1px repeat-x; }
  .pieces { display: flex; flex-wrap: wrap; gap: var(--s2); margin-top: var(--s3); }
  .piece { font-family: var(--word); font-size: var(--f-md); max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .piece.carried { border-color: var(--accent); color: var(--accent-ink); }
  .piece.aside { border-style: dashed; color: var(--ink-soft); }
  .piece.more { cursor: default; border-color: transparent; font-family: var(--ui); }

  /* The overlap: the part that is your text solid, the rest of the note faded. */
  .overlap .same, .near-row2 .same { color: var(--ink); }
  .overlap .same { box-shadow: inset 0 -2px 0 var(--accent); }
  .overlap .rest, .near-row2 .rest { color: var(--ink-faint); }
  /* The convergence: a line from every note, all bending into the walk. */
  .fan { position: relative; margin: var(--s3) 0 0 calc(var(--x) - var(--in)); padding-left: calc(var(--in) - var(--x)); }
  .fanrows { display: grid; }
  .fanrows > div, .voters div { font-family: var(--word); font-size: 1.125rem; line-height: 1.3; padding: .3rem 0 .3rem var(--s2); overflow-wrap: anywhere; }
  .fanlines { position: absolute; left: 0; top: 0; bottom: calc(-1 * var(--s4)); width: calc(var(--in) - var(--x)); color: var(--accent); }
  .fanlines svg { display: block; width: 100%; height: 100%; overflow: visible; }
  .way > .agreement::before { bottom: 0; }
  .fanmore { margin: var(--s2) 0 0; padding-left: var(--s2); font-size: var(--f-sm); color: var(--ink-soft); }
  .voters { margin-top: var(--s2); border-left: 1px solid var(--line); padding-left: var(--s2); }
  .support { display: flex; gap: var(--s3); align-items: flex-start; margin-top: var(--s4); color: var(--ink-soft); max-width: 58ch; }
  .support svg { flex: none; margin-top: .2rem; color: var(--ink); }
  .support b { color: var(--ink); font-weight: 600; }

  .near { margin-top: var(--s4); }
  .near-row2 { display: flex; align-items: baseline; gap: var(--s4); padding: var(--s3) 0; border-top: 1px solid var(--line); }
  .near-row2 .nt { flex: 1; min-width: 0; font-family: var(--word); font-size: 1.25rem; line-height: 1.3; overflow-wrap: anywhere; }
  .near-row2 .same { box-shadow: inset 0 -1px 0 var(--ink); }
  .near-row2 .ns { flex: none; font-size: var(--f-sm); color: var(--ink-soft); font-variant-numeric: tabular-nums; }

  /* How the routes came out, one mark to a route. */
  .bouts { display: grid; grid-template-columns: auto 1fr; gap: var(--s2) var(--s5); align-items: center; margin: var(--s4) 0; font-size: var(--f-sm); color: var(--ink-soft); }
  .bouts span { display: flex; flex-wrap: wrap; gap: .4rem; }
  .bouts i { width: .875rem; height: .875rem; border-radius: 50%; box-shadow: inset 0 0 0 1.5px var(--ink-soft); }
  .bouts .won { background: var(--accent); box-shadow: none; }
  .bouts .ran { background: linear-gradient(90deg, var(--ink-soft) 50%, transparent 50%); }
  .bouts .outgunned { box-shadow: none; border: 1.5px dotted var(--ink-faint); }
  .bouts .blocked { box-shadow: none; background: radial-gradient(circle, var(--ink-faint) 2px, transparent 2.5px); }

  /* A cost is a length spent; a floor is a position on the same scale. One is
     a line, the other a mark across it, and never the reverse. */
  .rung { padding: var(--s3) 0; }
  .rung .top { display: flex; align-items: baseline; gap: 0 var(--s3); flex-wrap: wrap; }
  .rung .name { font-weight: 500; }
  .rung .stat { font-size: var(--f-sm); color: var(--ink-soft); }
  .rung.won .stat { color: var(--accent-ink); font-weight: 600; }
  .rung .grade { margin-left: auto; font-size: var(--f-sm); color: var(--ink-soft); font-variant-numeric: tabular-nums; }
  .rung .gauge { position: relative; height: 1px; background: var(--line); margin: .7rem 0 .5rem; }
  .rung .gauge > i { position: absolute; left: 0; top: -1px; height: 3px; background: var(--ink-soft); }
  .rung.won .gauge > i { background: var(--accent); }
  .rung .gauge > i.tick { top: -.3125rem; height: .6875rem; width: 1px; background: var(--ink); }
  .rung .lead { margin: 0; font-size: var(--f-sm); color: var(--ink-soft); }
  .rung.blocked .name { color: var(--ink-soft); }
  .rules { margin: var(--s4) 0 0; display: grid; gap: var(--s2); }
  .rules p { margin: 0; font-size: var(--f-sm); color: var(--ink-soft); }

  details.inline { margin-top: var(--s3); }
  details.more { border-top: 1px solid var(--line); }
  .acts + .flag, .acts + details.more { margin-top: var(--s7); }
  summary { cursor: pointer; list-style: none; user-select: none; display: flex; align-items: center; gap: var(--s3); min-height: var(--tap); font-weight: 500; }
  details.inline > summary { width: fit-content; }
  details.more > summary { min-height: 3.75rem; font-size: var(--f-base); }
  summary::-webkit-details-marker { display: none; }
  /* A plus that loses its upright when there is nothing more to add. */
  summary::before {
    content: ""; flex: none; width: .6875rem; height: .6875rem; color: var(--accent);
    background: linear-gradient(currentColor, currentColor) 50% 50% / 100% 1.5px no-repeat, linear-gradient(currentColor, currentColor) 50% 50% / 1.5px 100% no-repeat;
    transition: transform .4s var(--ease), background-size .3s;
  }
  details[open] > summary::before { background-size: 100% 1.5px, 1.5px 0; transform: rotate(180deg); }
  @media (hover: hover) { summary:hover { color: var(--accent-ink); } }
  .inner { padding-bottom: var(--s5); color: var(--ink-soft); }
  .inner > p { margin: 0 0 var(--s4); }
  .rej { padding: var(--s3) 0; border-top: 1px solid var(--line); }
  .rej b { color: var(--ink); font-weight: 500; display: block; }
  .flag { display: flex; gap: var(--s3); align-items: flex-start; margin-bottom: var(--s5); padding: var(--s4); border: 1px solid var(--warm); }
  .flag svg { flex: none; color: var(--warm); margin-top: .2rem; }

  /* ---- the trace, in the engine's own nesting ---- */
  .tree { max-height: 32rem; overflow: auto; overscroll-behavior: contain; border-top: 1px solid var(--line); scrollbar-width: thin; scrollbar-color: #3a3a40 transparent; }
  .tree .tree-key { position: sticky; top: 0; z-index: 1; padding: var(--s3) 0; background: var(--bg); border-bottom: 1px solid var(--line); }
  .trow { display: grid; grid-template-columns: 2rem minmax(0, 1fr); gap: var(--s3); padding: .4rem 0; }
  .trow .ix { font-size: var(--f-xs); color: var(--ink-faint); text-align: right; padding-top: .15rem; font-variant-numeric: tabular-nums; }
  .trow .body { min-width: 0; }
  .trow .nm { display: flex; align-items: center; gap: .6rem; color: var(--ink); }
  .trow .nm .lbl { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .trow .plain { font-size: var(--f-sm); padding-left: 1.1rem; }
  .trow .enote, .trow .io { padding-left: 1.1rem; }
  /* Five families: square, ring, disc, diamond, disc. The shape carries the
     category and the hue only confirms it. */
  .dotf { width: .5rem; height: .5rem; border-radius: 50%; flex: none; }
  .dotf.read { border-radius: 0; background: var(--ink-faint); }
  .dotf.recall { box-shadow: inset 0 0 0 2px var(--cool); }
  .dotf.walk { background: var(--accent); }
  .dotf.weigh { border-radius: 0; background: var(--warm); transform: rotate(45deg) scale(.85); }
  .dotf.speak { background: var(--ink); }
  .trow:focus { outline: none; }
  .trow.here { background: var(--raise); box-shadow: -.5rem 0 0 var(--raise), inset 2px 0 0 var(--accent); }
  .trow .rep { flex: none; font-size: var(--f-xs); font-weight: 600; color: var(--accent-ink); }
  .trow .dep { flex: none; margin-left: auto; padding-right: var(--s2); font-size: var(--f-xs); color: var(--ink-faint); font-variant-numeric: tabular-nums; }
  .trow .io { display: flex; align-items: center; gap: var(--s2); margin-top: .2rem; font-family: var(--raw); font-size: var(--f-xs); color: var(--ink-faint); min-width: 0; }
  .trow .io span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .trow .io span.to { color: var(--accent-ink); }
  /* A scroller inside a disclosure inside a sheet is a trap; let them grow. */
  @media (max-width: 560px), (max-height: 560px) {
    .pane, .tree { max-height: none; } .tree .tree-key { position: static; }
  }

  /* ---------------- composer ---------------- */
  .composer { position: relative; z-index: 1; flex: none; padding: 0 var(--sbw) env(safe-area-inset-bottom, 0px) 0; background: var(--bg); }
  /* What scrolls under it sinks into the page instead of being cut by it. */
  .composer::before { content: ""; position: absolute; left: 0; right: var(--sbw); bottom: 100%; height: 2.5rem; pointer-events: none; background: linear-gradient(transparent, var(--bg)); }
  .thread { display: flex; flex-wrap: wrap; align-items: center; gap: 0 var(--s4); font-size: var(--f-sm); color: var(--ink-soft); }
  .thread > span { flex: 1 1 12rem; min-width: 0; }
  .thread .linkbtn { margin-left: auto; flex: none; }
  .field { position: relative; display: flex; align-items: flex-end; gap: var(--s4); border-top: 1px solid var(--ink); padding: var(--s3) 0; transition: border-color var(--fast); }
  .field:focus-within { border-color: var(--accent); box-shadow: inset 0 2px 0 -1px var(--accent); }
  #q {
    flex: 1; min-width: 0; border: 0; background: none; color: var(--ink); outline: none; resize: none; border-radius: 0;
    font: 400 clamp(1.25rem, 1.1rem + .6vw, 1.625rem)/1.35 var(--word); caret-color: var(--accent);
    min-height: 3.25rem; max-height: min(10rem, 30vh); padding: .65rem 0 .35rem; scrollbar-width: thin;
  }
  #send {
    flex: none; width: 3rem; height: 3rem; border-radius: 50%; border: 0; cursor: pointer; display: grid; place-items: center;
    background: var(--accent); color: var(--on-accent); transition: transform .35s var(--ease), background .25s, box-shadow .25s, color .25s;
  }
  /* Nothing to send yet: the seal is there, not inked. */
  #send:disabled { background: none; color: var(--ink-faint); box-shadow: inset 0 0 0 1px var(--ink-faint); cursor: not-allowed; }
  #send:not(:disabled):active { transform: scale(.9); }
  @media (hover: hover) { #send:not(:disabled):hover { transform: scale(1.08); } }
  .foot { display: flex; justify-content: space-between; gap: var(--s3); margin: 0; padding-bottom: var(--s3); font-size: var(--f-xs); color: var(--ink-faint); }
  .foot b { font-weight: 600; color: var(--ink-soft); }
  @media (max-width: 560px) { .foot { display: none; } }
  @media (pointer: coarse) { .foot .keys { display: none; } }
  @media (max-height: 560px) {
    .foot { display: none; }
    .seal.big { max-width: 62vh; }
    .field { padding: var(--s1) 0; } #q { max-height: 5.25rem; min-height: 2.75rem; }
    #send { width: 2.75rem; height: 2.75rem; }
    .msg.me { margin-top: var(--s5); padding-top: var(--s5); }
  }
  @media (max-width: 560px) {
    .msg.me { margin-top: var(--s6); padding-top: var(--s6); }
    .act { padding-top: var(--s6); }
    .way { --in: 2.125rem; }
  }

  /* Focus is always visible, in ink rather than in the accent, because the
     accent is already saying something else on most of these. */
  :is(button, summary, a):focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
  .pair:focus-visible { outline-offset: 0; }
  .skip { position: absolute; left: var(--s4); top: -100px; z-index: 30; background: var(--ink); color: var(--bg); padding: var(--s3) var(--s5); font-size: var(--f-sm); font-weight: 500; text-decoration: none; }
  .skip:focus { top: var(--s2); }

  /* Reduced motion drops every entrance. What stays is the only signal that
     work is in flight, and it breathes in place instead of travelling. */
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
    .dot.busy, .working i, .spin, .state.active, .meter.idle > i { animation: blink 1.6s ease-in-out infinite !important; }
    .meter.idle > i { width: 100% !important; }
  }
  /* A theme the reader forces on the page still has to show state. */
  @media (forced-colors: active) {
    .meter > i, .gauge > i, .dot, .state.done { forced-color-adjust: none; }
    #send { border: 1px solid ButtonText; }
  }
</style>
</head>
<body>

<header>
  <div class="wrap bar">
    <div class="mark"><svg viewBox="0 0 32 32" aria-hidden="true"><circle class="d" cx="16" cy="16" r="16"/><path d="M8 20.5 14.5 9.5 18 22.5 24.5 13" stroke-width="1.5" stroke-linejoin="round"/><path d="M8 20.5h0M14.5 9.5h0M18 22.5h0M24.5 13h0" stroke-width="5"/></svg>Sema</div>
    <div class="tag">A mind without weights — reasoning, not sampling</div>
    <div class="spacer"></div>
    <div class="status" role="status" aria-live="polite"><span class="dot busy" id="dot"></span><span id="state">starting</span></div>
    <button class="icon-btn" id="reset" title="Start a new conversation" aria-label="Start a new conversation">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>
      </svg>
      <span class="lab">New conversation</span>
    </button>
  </div>
</header>

<!-- ============ boot ============ -->
<section id="boot">
 <div class="wrap">
  <div class="card">
   <canvas id="boot-field" aria-hidden="true"></canvas>
   <div class="boot-main">
    <!-- What is announced is the PHASE, which changes a handful of times.
         The figure, the meter, the counters and the file list are rewritten
         several times a second for the length of a multi-gigabyte download:
         inside a live region that is a screen reader talking over itself. -->
    <div role="status" aria-live="polite">
      <h1 id="boot-title">Preparing the trained memory</h1>
      <p class="sub" id="boot-sub">Checking the local data directory…</p>
    </div>

    <div class="figure" id="figure" hidden>
      <div class="pct" id="pct">0<small>%</small></div>
      <div class="of" id="of"></div>
      <svg class="graph" id="graph" viewBox="0 0 128 34" preserveAspectRatio="none" aria-hidden="true">
        <path class="area" id="graph-area" d=""></path>
        <path class="line" id="graph-line" d=""></path>
      </svg>
    </div>

    <div class="meter idle" id="total-meter" aria-hidden="true"><i></i></div>
    <div class="stats" aria-live="off"><span id="stat-left"></span><span id="stat-right"></span></div>
    <div class="files" id="files" aria-live="off"></div>
    <div id="boot-error"></div>
    <p class="hint">
      Sema keeps its knowledge as knowledge — a graph on disk, not weights. These files
      are fetched once from Hugging&nbsp;Face and saved beside this application.
    </p>
   </div>
  </div>
 </div>
</section>

<!-- ============ chat ============ -->
<main id="app">
  <a class="skip" href="#q">Skip to the question box</a>
  <div id="scroll">
    <div class="wrap"><div id="log"></div></div>
  </div>
  <div class="composer">
    <div class="wrap">
      <div class="thread" id="thread" hidden>
        <span id="thread-txt"></span>
        <button type="button" class="linkbtn" id="thread-explore"></button>
      </div>
      <div class="field">
        <textarea id="q" rows="1" placeholder="Ask Sema something…" aria-label="Ask Sema something" autocomplete="off"></textarea>
        <button id="send" title="Send" aria-label="Send">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 19V5M6 11l6-6 6 6"/>
          </svg>
        </button>
      </div>
      <p class="foot"><span>deterministic · auditable · CPU-only</span><span class="keys"><b>Enter</b> to send · <b>Shift+Enter</b> for a new line</span></p>
    </div>
  </div>
</main>

<script>
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var session = (crypto.randomUUID && crypto.randomUUID()) || String(Math.random()).slice(2) + Date.now();

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  // The header status is a live region, so it must mutate ONLY when the words
  // really change: a download progress event that re-sets the same string would
  // make a screen reader repeat "downloading" on every tick.
  function setState(t) {
    var s = $('state');
    if (s.textContent !== t) s.textContent = t;
  }
  function svg(paths, size, cls) {
    return '<svg class="' + (cls || '') + '" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" ' +
      'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + paths + '</svg>';
  }
  function bytes(n) {
    if (n == null) return '—';
    var u = ['B', 'KB', 'MB', 'GB'], i = 0;
    while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
    // Precision follows magnitude: 820 MB, not 820.0 MB; 2.2 GB, not 2 GB.
    return n.toFixed(i === 0 || n >= 100 ? 0 : 1) + ' ' + u[i];
  }
  function duration(s) {
    if (s == null || !isFinite(s)) return '';
    if (s < 90) return Math.max(1, Math.round(s)) + ' sec';
    var m = Math.round(s / 60);
    if (m < 60) return m + ' min';
    var h = Math.floor(m / 60), r = m % 60;
    return r ? h + ' hr ' + r + ' min' : h + ' hr';
  }
  // Long stored sentences are the norm; a chip must stay one line to be scannable.
  function short(t) { return t.length > 52 ? t.slice(0, 51).trimEnd() + '…' : t; }

  // Thousands separators, fixed to the language the UI is actually written in.
  // toLocaleString() follows the browser, so a reader in pt-BR or de-DE saw
  // "325.615" — which in an English sentence reads as three hundred and
  // twenty-five point six.
  function group(n) { return Number(n).toLocaleString('en-US'); }

  /* ================= the memory, drawn =================
     A disc of points set by the golden angle, the way a sunflower packs its
     seeds, so any number of them fills the circle evenly. One point stands for
     a stated number of notes, never for a decoration. The points swell toward
     one side as a halftone does, which is all that makes the disc a sphere,
     and which also keeps it light where the title crosses it.
     Nothing here runs when nothing changes: the engine reasons on this CPU. */
  var GOLDEN = Math.PI * (3 - Math.sqrt(5));
  var STILL = window.matchMedia('(prefers-reduced-motion: reduce)');

  function disc(cv, clear) {
    var n = 0, lit = [], hot = -1, fill = null, live = false, bloom = 1, swell = 0;
    var px = null, py = null, raf = 0, last = 0;
    var turn = 0, aim = null, from = 0, going = 1, hand = 1;
    function draw(now) {
      raf = 0;
      if (!cv.isConnected) return;
      var w = cv.clientWidth, dpr = Math.min(2, window.devicePixelRatio || 1);
      if (!w || !n) return;
      if (cv.width !== Math.round(w * dpr)) cv.width = cv.height = Math.round(w * dpr);
      var dt = Math.min(50, now - last); last = now;
      var more = false;
      if (bloom < 1) { bloom = STILL.matches ? 1 : Math.min(1, bloom + dt / 1500); more = bloom < 1; }
      var goal = hot >= 0 ? 1 : 0;
      if (swell !== goal) {
        swell = STILL.matches ? goal : goal > swell ? Math.min(1, swell + dt / 180) : Math.max(0, swell - dt / 180);
        more = more || swell !== goal;
      }
      var g = cv.getContext('2d'), R = w / 2, cs = getComputedStyle(cv);
      var ink = cs.color, red = cs.borderTopColor;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, w);
      var gap = Math.min(36, R * Math.sqrt(Math.PI / n)), reach = Math.max(70, R * .3);
      function at(i) {
        var d = Math.sqrt((i + .5) / n), a = hand * (i * GOLDEN + turn);
        return [Math.cos(a) * d, Math.sin(a) * d, d];
      }
      // Points make way for words: none is drawn where a line of text runs.
      var box = cv.getBoundingClientRect(), words = clear ? clear().map(function (b) {
        return [b.left - box.left - 9, b.top - box.top - 5, b.right - box.left + 9, b.bottom - box.top + 5];
      }) : [];
      function covered(x, y, r) {
        for (var k = 0; k < words.length; k++) {
          var b = words[k];
          if (x + r > b[0] && x - r < b[2] && y + r > b[1] && y - r < b[3]) return true;
        }
        return false;
      }
      // Which way up a disc of points is means nothing, so it is turned like a
      // dial until no lit point lies under a word.
      if (aim === null && lit.length) {
        var keep = clear.title().map(function (b) {
          var h = (b.bottom - b.top) * .16;
          return [b.left - box.left, b.top - box.top + h, b.right - box.left, b.bottom - box.top - h];
        }).concat(words), was = turn, wasHand = hand, best = -1e9, view = scroller.getBoundingClientRect();
        var bestHand = hand;
        // Clear of every word first, and then, if there is a choice, on screen.
        // The spiral may also wind the other way, on arrival only: nothing on
        // screen could be seen to do it.
        for (var s = 0; s < (bloom < .05 ? 360 : 180) && best < 220; s++) {
          turn = was + (s % 180) * Math.PI / 90;
          hand = s < 180 ? wasHand : -wasHand;
          var room = 20, shown = 20;
          lit.forEach(function (i) {
            var p = at(i), x = R + p[0] * R * .97, y = R + p[1] * R * .97;
            keep.forEach(function (b) {
              room = Math.min(room, Math.max(b[0] - x, x - b[2], b[1] - y, y - b[3]));
            });
            shown = Math.min(shown, view.right - box.left - x, y + box.top - view.top);
          });
          if (room * 10 + shown > best) { best = room * 10 + shown; aim = turn; bestHand = hand; }
        }
        hand = bestHand;
        turn = was; from = was; going = bloom < 1 || STILL.matches ? 1 : 0;
      }
      if (aim !== null && turn !== aim) {
        going = Math.min(1, going + dt / 1400);
        turn = going === 1 ? aim : from + (aim - from) * (1 - Math.pow(1 - going, 4));
        more = more || going < 1;
      }
      function dot(x, y, r) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 6.2832); }
      function put(i, r) {
        var p = at(i), x = R + p[0] * R * .97, y = R + p[1] * R * .97;
        r = r || size(p);
        if (!covered(x, y, r)) dot(x, y, r);
      }
      function size(p) {
        // The lit side is up and to the left; the points grow away from it.
        var s = (p[0] * .8 + p[1] * .6 + 1) / 2;
        return gap * (.055 + .45 * Math.pow(s, 2.6));
      }
      g.fillStyle = ink;
      if (fill !== null) {
        // The download: what has arrived is ink, what has not is a pinprick.
        g.globalAlpha = .3; g.beginPath();
        for (var k = Math.ceil(fill * n); k < n; k++) put(k, gap * .1);
        g.fill(); g.globalAlpha = 1; g.beginPath();
        var edge = live ? Math.max(0, fill * n - 34) : fill * n;
        for (k = 0; k < edge; k++) put(k, 0);
        g.fill();
        // The ones arriving now, at the edge of what is already here.
        g.fillStyle = red; g.beginPath();
        for (k = Math.ceil(edge); k < fill * n; k++) put(k, gap * .42);
        g.fill();
      } else {
        g.beginPath();
        for (var i = 0; i < n; i++) {
          var p = at(i), grow = 1;
          if (bloom < 1) {
            grow = Math.max(0, Math.min(1, (bloom * 1.45 - p[2]) / .45));
            grow = 1 - Math.pow(1 - grow, 3);
            if (!grow) continue;
          }
          var x = R + p[0] * R * .97, y = R + p[1] * R * .97, r = size(p) * grow;
          if (px !== null) {
            var dx = x - px, dy = y - py, q = Math.sqrt(dx * dx + dy * dy);
            if (q < reach && q > 0) {
              var f = 1 - q / reach; f *= f;
              x += dx / q * f * gap * 1.6; y += dy / q * f * gap * 1.6; r = r * (1 - f) + gap * .46 * f;
            }
          }
          if (!covered(x, y, r) && lit.indexOf(i) < 0) dot(x, y, r);
        }
        g.fill();
        g.fillStyle = red; g.beginPath();
        var base = Math.max(4.5, Math.min(gap * .9, 11));
        lit.forEach(function (i, k) {
          var p = at(i), r = base * Math.max(0, Math.min(1, bloom * 3 - 2));
          r *= k === hot ? 1 + 1.5 * swell : 1 - .35 * swell;
          dot(R + p[0] * R * .97, R + p[1] * R * .97, r);
        });
        g.fill();
      }
      if (more) wake();
    }
    function wake() { if (!raf) raf = requestAnimationFrame(draw); }
    if (window.ResizeObserver) new ResizeObserver(function () { aim = null; wake(); }).observe(cv);
    if (document.fonts) document.fonts.ready.then(function () { aim = null; wake(); });
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', wake);
    return {
      /** Show a memory of this many notes, and light the ones listed below it.
       *  Returns how many notes one point stands for. */
      hold: function (total, ids) {
        var room = Math.max(300, Math.round(cv.clientWidth * cv.clientWidth * .0115));
        var per = 1, steps = [2, 2.5, 2], s = 0;
        while (total / per > room) per *= steps[s++ % 3];
        var count = Math.max(1, Math.round(total / per));
        if (count !== n) { if (!n) { bloom = 0; last = performance.now(); } n = count; }
        var used = {};
        lit = ids.map(function (id) {
          // The same note always lights the same point.
          var i = Math.floor((id * .6180339887 % 1) * n * .86);
          while (used[i] && i < n - 1) i++;
          used[i] = 1;
          return i;
        });
        hot = -1; aim = null; last = performance.now(); wake();
        return per;
      },
      fill: function (share, arriving) { n = 1600; fill = share; live = arriving; wake(); },
      hot: function (k) { if (k >= 0) { swell = Math.min(swell, .4); hot = k; } else hot = -1; last = performance.now(); wake(); },
      lens: function (x, y) { px = x; py = y; wake(); }
    };
  }

  /* ================= boot ================= */
  /** The boxes of the text itself, line by line, not of the blocks holding it. */
  function lines(nodes) {
    var out = [], run = document.createRange();
    nodes.forEach(function (n) {
      run.selectNodeContents(n);
      out.push.apply(out, Array.from(run.getClientRects()));
    });
    return out;
  }
  var bootDisc = disc($('boot-field'), function () { return lines([$('boot-title'), $('boot-sub'), $('pct')]); });
  bootDisc.fill(0);
  var rows = {};
  var history = [];   // recent throughput samples, for the live graph
  var HISTORY = 48;

  // Why a file is being fetched again — worth saying out loud, since a
  // re-download of something already on disk otherwise looks like a bug.
  // What each file IS. Without this the largest block on the first screen
  // anyone sees is three internal filenames.
  // Longest key first: a store is two SQLite files, and 'sema.derived.sqlite'
  // contains 'sqlite' too — matched loosely it would be announced as the notes
  // themselves.
  var FILES = [
    ['derived.sqlite', 'the indexes built from them'],
    ['content.vec', 'what each note is about'],
    ['halo.vec', 'how the notes relate'],
    ['sqlite', 'the notes themselves']
  ];
  function fileRole(name) {
    for (var i = 0; i < FILES.length; i++) {
      if (name.indexOf(FILES[i][0]) >= 0) return FILES[i][1];
    }
    return '';
  }

  var REASONS = {
    'changed-upstream': 'republished since you downloaded it — fetching the new version',
    'unverified': 'present but unverified, so it is being fetched again',
    'incomplete': 'resuming where the last transfer stopped'
  };

  function drawGraph(rate) {
    history.push(rate || 0);
    if (history.length > HISTORY) history.shift();
    // Below a handful of samples the line is a degenerate spike that reads as
    // a rendering fault rather than as data.
    if (history.length < 6) return;
    $('graph').classList.add('on');

    // Scale to the peak, but never let noise around a steady rate get
    // amplified into a mountain range.
    var peak = Math.max(Math.max.apply(null, history), 1);
    var w = 128, h = 34, span = w / (history.length - 1);
    var pts = history.map(function (v, i) {
      return [i * span, h - (v / peak) * (h - 4) - 2];
    });
    var d = pts.map(function (p, i) {
      return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1);
    }).join(' ');
    $('graph-line').setAttribute('d', d);
    $('graph-area').setAttribute('d',
      d + ' L' + pts[pts.length - 1][0].toFixed(1) + ' ' + h + ' L' + pts[0][0].toFixed(1) + ' ' + h + ' Z');
  }

  var booted = false;
  function renderBoot(s) {
    setState(s.phase === 'opening' ? 'opening' : s.phase);
    $('dot').className = 'dot' + (s.phase === 'ready' ? '' : s.phase === 'error' ? ' bad' : ' busy');
    $('boot-sub').textContent = s.message || '';

    var meter = $('total-meter');
    var active = s.phase === 'downloading';

    // A failure has no progress to show.  Left up, the bar reads as a full (and
    // therefore finished) transfer under a message saying it could not start.
    var stats = $('boot').querySelector('.stats');
    if (stats) stats.hidden = s.phase === 'error';
    meter.hidden = s.phase === 'error';
    // The bar goes (there is no progress to show) but the FIGURE stays: how
    // far it got is exactly what the reader wants here, and "nothing already
    // downloaded is lost" is the next sentence on the card.
    if (s.phase === 'error') $('graph').classList.remove('on');

    if (s.total > 0 && (active || s.have > 0)) {
      var pct = (s.have / s.total) * 100;
      meter.classList.remove('idle');
      meter.classList.toggle('live', active);
      meter.firstElementChild.style.width = pct.toFixed(2) + '%';

      $('figure').hidden = false;
      bootDisc.fill(s.have / s.total, active);
      $('pct').innerHTML = pct.toFixed(1) + '<small>%</small>';
      $('of').textContent = bytes(s.have) + ' of ' + bytes(s.total);

      $('stat-left').innerHTML = s.bytesPerSecond
        ? '<b>' + bytes(s.bytesPerSecond) + '/s</b>'
        : '';
      $('stat-right').textContent = s.etaSeconds != null
        ? duration(s.etaSeconds) + ' remaining'
        : '';
      if (active) drawGraph(s.bytesPerSecond);
    }

    if (active) {
      $('boot-title').textContent = 'Downloading the trained memory';
      $('boot-sub').textContent = plural((s.files || []).length, 'file') +
        ' · resumes automatically if interrupted';
    }

    // Opening a store this size is not instant, and the finished download bar
    // would sit at 100% and perfectly still through it, which reads as a hang,
    // so the bar goes back to its travelling ghost while the store opens.
    if (s.phase === 'opening') {
      meter.classList.remove('live');
      meter.classList.add('idle');
    }

    (s.files || []).forEach(function (f) {
      var r = rows[f.name];
      if (!r) {
        r = rows[f.name] = {};
        var box = el('div', 'file'), head = el('div', 'row');
        r.state = el('span', 'state');
        head.appendChild(r.state);
        head.appendChild(el('code', null, f.name));
        var role = fileRole(f.name);
        if (role) head.appendChild(el('span', 'role', role));
        r.val = el('span', 'val');
        head.appendChild(r.val);
        var m = el('div', 'meter');
        r.bar = el('i'); m.appendChild(r.bar);
        r.why = el('div', 'why-note');
        r.box = box;
        box.appendChild(head); box.appendChild(r.why); box.appendChild(m);
        $('files').appendChild(box);
      }
      var running = !f.done && f.have > 0 && active;
      // Begun, but not moving: neither "running" nor "not started".
      var part = !f.done && f.have > 0 && !running;
      r.bar.style.width = (f.total > 0 ? (f.have / f.total) * 100 : 0).toFixed(2) + '%';
      r.box.className = 'file' + (f.done ? ' is-done' : running ? ' is-running' : ' is-idle');
      r.state.className = 'state' + (f.done ? ' done' : running ? ' active' : part ? ' part' : '');
      r.val.textContent = f.done ? 'done' : bytes(f.have) + ' of ' + bytes(f.total);
      r.val.className = 'val' + (f.done ? ' tick' : '');
      // In the present tense, under a transfer that has stopped, beside an
      // error box that already promises the resume: say it once, where it is
      // still true.
      r.why.textContent =
        !f.done && s.phase !== 'error' && REASONS[f.reason] ? REASONS[f.reason] : '';
    });

    var box = $('boot-error');
    if (s.phase === 'error') {
      $('boot-title').textContent = 'Could not prepare the trained memory';
      meter.classList.remove('live');
      if (!box.firstChild) {
        var e = el('div', 'err');
        e.appendChild(el('div', null, s.error || 'Unknown error.'));
        e.appendChild(el('div', null,
          'Nothing already downloaded is lost — retrying resumes where it stopped.'));
        box.appendChild(e);
        var btn = el('button', 'retry', 'Try again');
        btn.onclick = function () {
          btn.disabled = true;
          btn.textContent = 'Retrying…';
          fetch('/api/retry', { method: 'POST' }).then(function (r) {
            if (!r.ok) throw new Error(httpReason(r.status));
            box.innerHTML = '';
          }).catch(function () {
            btn.disabled = false;
            btn.textContent = 'Try again';
          });
        };
        box.appendChild(btn);
      }
    } else if (box.firstChild) {
      box.innerHTML = '';
    }

    // A reconnect re-reads the status and arrives here again; without the
    // guard that appends a SECOND hero and explorer under the conversation.
    if (s.phase === 'ready' && !booted) {
      booted = true;
      $('boot').style.display = 'none';
      $('app').classList.add('on');
      $('reset').classList.add('on');
      welcome();
      resize();
      if (document.fonts) document.fonts.ready.then(resize);
      focusComposer();
    }
  }

  var es = new EventSource('/api/events');
  es.onmessage = function (ev) { renderBoot(JSON.parse(ev.data)); };
  es.onerror = function () {
    // The stream dropped: say so rather than leaving a stale "ready" on screen.
    // EventSource reconnects on its own, and the next message clears this.
    setState('reconnecting');
    $('dot').className = 'dot busy';
    fetch('/api/status').then(function (r) { return r.json(); }).then(renderBoot).catch(function () {
      setState('reconnecting');
      $('dot').className = 'dot busy';
    });
  };

  /* ================= welcome + training-data explorer ================= */

  function welcome() {
    var w = el('div', 'welcome');
    var hero = el('div', 'hero');
    var cv = el('canvas', 'field-disc');
    cv.setAttribute('aria-hidden', 'true');
    hero.appendChild(cv);
    function clear() {
      // The header stands still while the disc scrolls under it, and brings its
      // own ground once it does: it is only in the way at the top.
      var out = lines(Array.from(hero.querySelectorAll('p')));
      if (scroller.scrollTop <= 8) {
        document.querySelectorAll('.status, .tag, .icon-btn').forEach(function (n) {
          out.push(n.getBoundingClientRect());
        });
      }
      // And it sets behind the line the index begins at, as behind a horizon.
      var sea = hero.getBoundingClientRect();
      out.push({ left: -9999, right: 9999, top: sea.bottom + 1, bottom: sea.bottom + 9999 });
      return out;
    }
    clear.title = function () { return lines([h]); };
    var field = disc(cv, clear);
    if (window.matchMedia('(hover: hover)').matches && !STILL.matches) {
      hero.onmousemove = function (e) {
        var b = cv.getBoundingClientRect();
        field.lens(e.clientX - b.left, e.clientY - b.top);
      };
      hero.onmouseleave = function () { field.lens(null, null); };
    }
    var h = el('h2');
    h.appendChild(document.createTextNode('A mind '));
    h.appendChild(el('br'));
    h.appendChild(document.createTextNode('without '));
    h.appendChild(el('i', null, 'weights'));
    hero.appendChild(h);

    var pitch = el('div', 'pitch');
    pitch.appendChild(el('p', null,
      'Sema answers by walking a graph of stored notes and composing a chain of reasoning — ' +
      'never by sampling from a probability distribution. Ask it something, then open ' +
      '“Why this answer?” to see every step it took.'));
    var c = el('p', 'caveat');
    c.appendChild(el('b', null, 'Trained on a limited set of notes. '));
    c.appendChild(document.createTextNode(
      'Not a language model, and no open-world knowledge: when nothing it holds ' +
      'answers you, it stays silent rather than invent — that silence is the point.'));
    pitch.appendChild(c);
    hero.appendChild(pitch);
    var fieldNote = el('p', 'field-note');
    hero.appendChild(fieldNote);
    w.appendChild(hero);

    var box = el('div', 'explorer');
    var side = el('div', 'ex-side'), main = el('div', 'ex-main');
    box.appendChild(side);
    box.appendChild(main);
    side.appendChild(el('h3', null, 'Explore the training data'));
    // A first-time reader has no model of what "a stored note" is, and the
    // rows alone do not supply one. This says the SHAPE of a note, which
    // holds for any corpus this app is pointed at.
    side.appendChild(el('p', 'caption',
      'This is the memory itself. Each line is one note it was given — ' +
      'some text, and what it was taught comes after it. Pick one to ask ' +
      'Sema about.'));

    var f = el('div', 'ex-field');
    f.innerHTML = svg('<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.5-4.5"/>', 17);
    var input = el('input', null);
    input.id = 'exq';
    input.type = 'search';
    input.placeholder = 'Search the training data…';
    input.setAttribute('aria-label', 'Search what Sema was trained on');
    input.autocomplete = 'off';
    var go = el('button', null, 'Search');
    go.id = 'exgo';
    f.appendChild(input);
    f.appendChild(go);
    side.appendChild(f);

    var meta = el('div', 'ex-meta');
    meta.setAttribute('aria-live', 'polite');
    meta.id = 'exmeta';
    side.appendChild(meta);
    var heads = el('div', 'ex-heads');
    heads.setAttribute('aria-hidden', 'true');
    heads.appendChild(el('span', null, 'Given'));
    heads.appendChild(el('span', null, 'It learnt'));
    main.appendChild(heads);
    var list = el('div', 'ex-list');
    list.id = 'exlist';
    main.appendChild(list);
    w.appendChild(box);
    log.appendChild(w);
    document.querySelector('header').classList.add('titled');

    var shuffle = el('button', 'linkbtn ex-more', 'Show other examples');
    main.appendChild(shuffle);

    function load(q) {
      go.disabled = true;
      shuffle.disabled = true;
      meta.innerHTML = '';
      meta.className = 'ex-meta';
      meta.appendChild(el('span', 'spin'));
      meta.appendChild(el('span', null, q
        ? 'Content-addressing the query against the graph…'
        : 'Reading notes from the store…'));
      list.innerHTML = '';
      heads.hidden = true;
      fetch('/api/explore?limit=' + (q ? 8 : 6) + '&q=' + encodeURIComponent(q))
        .then(function (r) { return r.json().then(function (d) {
          // The same words the chat uses for the same status — this path was
          // the one place a bare 'HTTP 503' reached the reader.
          if (!r.ok) throw new Error((d && d.error) || httpReason(r.status)); return d;
        }); })
        .then(function (d) {
          renderPairs(d, list, meta, field);
          heads.hidden = !d.pairs.length;
          if (!cv.isConnected) return;   // the pitch has retired, and its disc
          var per = field.hold(d.totalContexts, d.pairs.map(function (p) { return p.contextId; }));
          fieldNote.textContent = d.pairs.length
            ? (per > 1 ? 'Each point is ' + group(per) + ' of its notes' : 'Each point is one note') +
              ', and the red ones hold those listed below.'
            : '';
        })
        .catch(function (e) {
          meta.textContent = '';
          meta.className = 'ex-meta bad';
          meta.appendChild(el('span', null, 'Search failed'));
          // A failure takes the same shape as an empty result, so the two read
          // as the same kind of outcome rather than as a styling accident.
          var box2 = el('div', 'ex-empty');
          box2.appendChild(el('p', 'ex-empty-title', 'The search did not run'));
          box2.appendChild(el('p', 'ex-empty-msg',
            /Failed to fetch|NetworkError|load failed/i.test(e.message)
              ? 'Could not reach the server. It may have stopped — check the terminal it was started from.'
              : e.message));
          var again = el('button', 'linkbtn', 'Try again');
          again.onclick = function () { load(q); };
          box2.appendChild(again);
          list.appendChild(box2);
        })
        .then(function () { go.disabled = false; shuffle.disabled = false; });
    }

    go.onclick = function () { load(input.value.trim()); };
    shuffle.onclick = function () { input.value = ''; load(''); };
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); load(input.value.trim()); }
    });

    // Open on real notes drawn from the store, so the first thing anyone sees
    // is what this memory actually contains.
    load('');
  }

  function renderPairs(d, list, meta, field) {
    list.innerHTML = '';
    // "stored notes" — the words the rest of the page uses.  "learnt contexts"
    // is Sema's own vocabulary for the same thing, and it was the one place it
    // leaked into the interface.
    var held = group(d.totalContexts) + ' notes held';

    if (!d.pairs.length) {
      meta.textContent = held;
      var empty = el('div', 'ex-empty');
      empty.appendChild(el('p', 'ex-empty-title', 'Nothing matched'));
      empty.appendChild(el(
        'p',
        'ex-empty-msg',
        d.note ||
          'Sema holds a finite set of notes, and nothing sits above the parts of ' +
            'your text it recognised.',
      ));
      list.appendChild(empty);
      return;
    }

    // Two tones: what happened, then how long it took — three facts joined by
    // middots read like a log line, not like a caption.
    meta.innerHTML = '';
    meta.appendChild(el('span', null, d.browsed
      ? 'A few of the ' + held + ', picked at random'
      : d.pairs.length + ' matched · ' + d.resolved + ' parts of your text recognised'));
    meta.appendChild(el('span', 'dim', d.tookMs + ' ms'));

    d.pairs.forEach(function (p, k) {
      // The whole card is a <button>, and a button's content model is PHRASING
      // content — block-level divs inside it are invalid HTML.  Spans with the
      // same classes keep the layout (the CSS lays them out as a grid) and make the markup valid.
      var b = el('button', 'pair');
      var s1 = el('span', 'given');
      var v1 = el('span', 'val', p.context + (p.contextTruncated ? '…' : ''));
      v1.dir = 'auto';
      s1.appendChild(v1);
      b.appendChild(s1);
      var s2 = el('span', 'learnt');
      var v2 = el('span', 'val', p.continuation + (p.continuationTruncated ? '…' : ''));
      v2.dir = 'auto';
      s2.appendChild(v2);
      b.appendChild(s2);
      // Only a search hit has anything to say here; a browsed sample does not,
      // and an empty footer was costing every card a row of its own.
      if (p.matchedBytes) {
        b.appendChild(el('span', 'sc',
          'matched on ' + p.matchedBytes + ' bytes of your text'));
      }
      var go = el('span', 'go');
      go.innerHTML = svg('<path d="M4 12h16M14 6l6 6-6 6"/>', 16);
      b.appendChild(go);
      // The point in the disc that holds this note answers to its line.
      b.onmouseenter = b.onfocus = function () { field.hot(k); };
      b.onmouseleave = b.onblur = function () { field.hot(-1); };
      b.setAttribute('aria-label', 'Ask Sema: ' + p.context);
      b.onclick = function () {
        var draft = $('q').value.trim();
        $('q').value = p.context;
        resize();
        // With something half-written, loading the question and waiting is the
        // only safe reading of a tap: sending would throw the draft away, and
        // a stray tap while scrolling is exactly how that would happen.
        // Mid-turn send() returns in silence, so the one control a reader
        // is most likely to tap twice would answer the second tap with
        // nothing. Load the question and let the composer show it arrived.
        if (draft || busy) { focusComposer(); return; }
        send(spot(v1));
      };
      list.appendChild(b);
    });
  }

  /* ================= explanation ================= */
  var ARROW = '<path d="M4 12h16M14 6l6 6-6 6"/>';

  function plural(n, one, many) {
    return n + ' ' + (n === 1 ? one : (many || one + 's'));
  }

  /** Sentence case for a phrase used as a heading. */
  function upper(t) { return t ? t.charAt(0).toUpperCase() + t.slice(1) : t; }

  /** Loose comparison, so punctuation or spacing differences do not hide a
   *  match that is plainly the same sentence to a reader. */
  function norm(t) {
    return (t || '').toLowerCase().replace(/\s+/g, ' ').replace(/[.,;:!?"'’]/g, '').trim();
  }

  // Sema's provenance names are internal vocabulary. Only the ones that change
  // how you should read the answer are surfaced; the generic "cover" would just
  // be jargon next to a headline that already says what happened — and calling
  // it "built from stored notes" would be wrong for pure arithmetic.
  var PROVENANCE = {
    'cast': 'applied a learnt pattern'
  };

  /** The shape of a trace: where each row's own work ends, what it ran inside,
   *  and how deep the nesting goes. Rows come in order, each before everything
   *  that ran inside it. */
  function shape(t) {
    var at = {}, end = [], up = [], deep = 0;
    t.forEach(function (s, i) { at[s.i] = i; end.push(i + 1); deep = Math.max(deep, s.depth); });
    for (var i = t.length - 1; i >= 0; i--) {
      var p = at[t[i].parent];
      up[i] = p != null && p < i ? p : -1;
      if (up[i] >= 0) end[p] = Math.max(end[p], end[i]);
    }
    return { at: at, end: end, up: up, step: 70 / (deep + 1) };
  }

  /** THE SEAL.  Sema is Greek for a sign, and every answer is signed with one,
   *  engraved from its own trace and from nothing else, clockwise from the top.
   *  A row that ran others inside it is a ring round them, one step further out
   *  for each level; a row that ran nothing is a ray, from its level to the rim.
   *  The same steps engrave the same seal, always. "big" is the same drawing
   *  opened up, one path to a row, with the five families of work told apart. */
  function seal(x, big) {
    var t = x.trace || [], n = t.length, s = shape(t), rings = '', rays = '', each = '';
    function p(r, a) { return (100 + r * Math.sin(a)).toFixed(1) + ' ' + (100 - r * Math.cos(a)).toFixed(1); }
    t.forEach(function (row, i) {
      var unit = 2 * Math.PI / n, r = 18 + s.step * row.depth, d;
      var ring = s.end[i] > i + 1;
      if (ring) {
        var a = i * unit + unit * .3, b = s.end[i] * unit - unit * .3;
        d = 'M' + p(r, a) + 'A' + r + ' ' + r + ' 0 ' + (b - a > Math.PI ? 1 : 0) + ' 1 ' + p(r, b);
        rings += d;
      } else {
        d = 'M' + p(r, (i + .5) * unit) + 'L' + p(88, (i + .5) * unit);
        rays += d;
      }
      if (big) each += '<path class="' + row.family + (ring ? ' ring' : '') + '" d="' + d + '"/>';
    });
    var w = Math.max(big ? .6 : .3, Math.min(big ? 2.4 : 3.2, (big ? 165 : 200) / Math.max(1, n))).toFixed(2);
    return '<span class="seal' + (x.outcome === 'silent' ? ' blank' : '') + (big ? ' big' : '') +
      '" aria-hidden="true"><svg viewBox="' + (big ? '11 11 178 178' : '0 0 200 200') + '" stroke-width="' + w + '">' +
      (big ? each : '<path stroke-width="2.4" d="' + rings + '"/><path d="' + rays + '"/>') +
      '</svg></span>';
  }

  // The five kinds of work a step can be, in the words the panel uses.
  var FAMILY = [['read', 'reading you'], ['recall', 'searching memory'], ['walk', 'reasoning'],
    ['weigh', 'choosing'], ['speak', 'answering']];

  /** The figure at the head of the explanation: the seal opened up, what its
   *  colours are, and, for whichever step is pointed at, what that step was.
   *  "find" takes the reader to the same step in the trace. */
  function figure(x, find) {
    var t = x.trace, n = t.length, s = shape(t);
    var fig = el('div', 'sign');
    fig.innerHTML = seal(x, true);
    var big = fig.firstChild, paths = big.querySelectorAll('path');
    var side = el('div', 'sign-side'), key = el('ul', 'legend'), probe = el('div', 'probe');
    probe.setAttribute('aria-hidden', 'true');   // the trace says all of it, in order
    FAMILY.forEach(function (k) {
      var some = t.filter(function (r) { return r.family === k[0]; }).length;
      if (!some) return;
      var li = el('li');
      li.appendChild(el('i', 'dotf ' + k[0]));
      li.appendChild(el('span', null, k[1]));
      li.appendChild(el('b', null, group(some)));
      li.onmouseenter = function () { light(function (r) { return r.family === k[0] ? 'on' : ''; }); };
      li.onmouseleave = function () { light(null); };
      key.appendChild(li);
    });
    side.appendChild(key);
    side.appendChild(probe);
    fig.appendChild(side);

    function light(how) {
      big.classList.toggle('probing', !!how);
      paths.forEach(function (p, i) {
        p.classList.remove('on', 'in', 'fed');
        var c = how && how(t[i], i);
        if (c) p.classList.add(c);
      });
    }
    /** The row under the pointer: the ray it is on, or the ring round it. */
    function under(e) {
      var b = big.getBoundingClientRect();
      var dx = (e.clientX - b.left) / b.width * 178 - 89, dy = (e.clientY - b.top) / b.height * 178 - 89;
      var r = Math.sqrt(dx * dx + dy * dy), a = Math.atan2(dx, -dy);
      if (r < 10 || r > 96) return -1;
      var i = Math.min(n - 1, Math.floor((a < 0 ? a + 2 * Math.PI : a) / (2 * Math.PI) * n));
      var level = Math.max(0, Math.round((r - 18) / s.step));
      while (t[i].depth > level && s.up[i] >= 0) i = s.up[i];
      return i;
    }
    var shown = -1, pinned = false;
    function show(i) {
      if (i === shown) return;
      shown = i;
      fig.classList.toggle('reading', i >= 0);
      if (i < 0) { light(null); return; }
      var row = t[i], used = (row.from || []).map(function (j) { return s.at[j]; });
      light(function (r, j) {
        return j === i ? 'on' : j > i && j < s.end[i] ? 'in' : used.indexOf(j) >= 0 ? 'fed' : '';
      });
      probe.textContent = '';
      var nm = el('div', 'nm');
      nm.appendChild(el('i', 'dotf ' + row.family));
      nm.appendChild(el('span', null, row.label + (row.repeat > 1 ? ' ×' + row.repeat : '')));
      probe.appendChild(nm);
      if (row.plain) probe.appendChild(el('p', null, row.plain));
      var go = el('button', 'linkbtn', 'Find it in the trace');
      go.type = 'button';
      go.tabIndex = -1;
      go.onclick = function () { find(i); };
      probe.appendChild(go);
    }
    big.onpointermove = function (e) { if (e.pointerType !== 'touch' && !pinned) show(under(e)); };
    big.onpointerleave = function (e) { if (e.pointerType !== 'touch' && !pinned) show(-1); };
    // A click holds a step still, so the words beside it can be read and used;
    // the same step again, or the empty middle, lets go.
    big.onclick = function (e) {
      var i = under(e);
      pinned = i >= 0 && !(pinned && i === shown);
      show(pinned ? i : -1);
      fig.classList.toggle('pinned', pinned);
    };
    return fig;
  }

  /** One act of the explanation: a title, a line of orientation, and then the
   *  concrete material the act is ABOUT. */
  function act(title, lede) {
    var a = el('div', 'act');
    a.appendChild(el('h4', null, title));
    if (lede) a.appendChild(el('p', 'lede', lede));
    return a;
  }

  /** A box in the chain. Its kind is what this place IS — your words, a stored
   *  note, several notes agreeing, the answer — and the box is drawn
   *  differently for each, because they are not the same kind of thing. */
  function fnode(kind, title) {
    var n = el('div', 'fnode ' + kind);
    var h = el('div', 'fhead');
    h.appendChild(el('span', null, title));
    n.appendChild(h);
    return { box: n, head: h };
  }

  /** The connector between two places: the walk's own line carries on down the
   *  left with an arrowhead on it, the move it made is beside it, and one sentence on why that move is the one that carried
   *  the answer. */
  function flink(link, headline) {
    var l = el('div', 'flink');
    var g = el('div', 'glyph');
    g.innerHTML = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" ' +
      'aria-hidden="true"><path d="M1 5l5 6 5-6"/></svg>';
    l.appendChild(g);
    var m = el('div', 'move');
    // The panel's one-line verdict is often this very move, word for word, and
    // printing it again directly beneath is a restatement rather than a second
    // fact. When that happens the arrow carries the REASON in the strong
    // position instead — one line, not two saying the same thing.
    var said = headline && link.label &&
      headline.toLowerCase().indexOf(link.label.toLowerCase()) >= 0;
    var lead = said && link.plain ? null : link.plain;
    m.appendChild(document.createTextNode(
      said && link.plain ? link.plain : upper(link.label)));
    if (link.cost != null) {
      var c = el('span', 'cost', 'cost ' + link.cost);
      c.title = 'What this move cost on the engine\\'s one scale. Lower is cheaper. ' +
        'It is a cost, never a confidence.';
      m.appendChild(c);
    }
    l.appendChild(m);
    if (lead) l.appendChild(el('div', 'lead', lead));
    // The engine's own wording for this hop, kept underneath and shown on
    // request: a plain reading must never cost the reader the auditable one.
    if (link.note) l.appendChild(el('div', 'enote', link.note));
    return l;
  }

  /** How strong a reading is: a stretch that carries the answer outranks one
   *  that is merely known, which outranks one that answers something else. */
  var rank = { aside: 0, known: 1, carried: 2 };

  /** THE CONVERGENCE, as a drawing.  One line per note spread across the top,
   *  all meeting one point at the bottom — the mark for "these many became
   *  this one". It is the only visual event in an answer that rests on
   *  agreement, and a bracket down the side of a list does not show it.
   *
   *  The viewBox is stretched to the element's real width, so the lines fan
   *  across whatever space the group occupies, while a non-scaling stroke keeps
   *  them hairlines as they stretch. No measurement, no layout dependency. */
  function funnel(n) {
    // The viewBox is n units tall and the SVG is stretched over exactly the n
    // rows, so unit i + 0.5 lands on row i's centre whatever the type size or
    // the viewport does. Each line starts at its own row's left edge and ends
    // at one point in the bottom-left corner — the point the next arrow leaves
    // from. No measurement, no layout dependency, and it is the rows that
    // converge rather than a decoration under them.
    var W = 35, paths = '';
    for (var i = 0; i < n; i++) {
      var y = (i + 0.5).toFixed(2);
      paths += '<path d="M' + W + ' ' + y + ' C' + (W * 0.3) + ' ' + y +
        ', 0 ' + ((i + n) / 2).toFixed(2) + ', 0 ' + n + '"' +
        ' vector-effect="non-scaling-stroke"/>';
    }
    var d = el('div', 'fanlines');
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + n + '" preserveAspectRatio="none" ' +
      'fill="none" stroke="currentColor" stroke-width="1">' + paths + '</svg>';
    return d;
  }

  /** The longest stretch the second string shares with the first, as a
   *  [start, end) range into the second.
   *  Used to show a near miss against your own words: what it has in common
   *  solid, what it does not faded. The strings here are one short line each,
   *  so the straightforward table is the right amount of machinery. */
  function sharedRun(a, b) {
    a = (a || '').toUpperCase(); b = (b || '').toUpperCase();
    if (!a || !b) return null;
    var prev = new Array(a.length + 1).fill(0), best = 0, end = 0;
    for (var j = 1; j <= b.length; j++) {
      var cur = new Array(a.length + 1).fill(0);
      for (var i = 1; i <= a.length; i++) {
        if (b[j - 1] === a[i - 1]) {
          cur[i] = prev[i - 1] + 1;
          if (cur[i] > best) { best = cur[i]; end = j; }
        }
      }
      prev = cur;
    }
    return best >= 3 ? [end - best, end] : null;
  }

  function renderExplanation(x) {
    var root = el('div', 'explain');
    var silent = x.outcome === 'silent';

    /* ── the verdict ─────────────────────────────────────────────────── */
    var top = el('div', 'ex-top');
    var trail = null, trailRows = [];
    if (x.trace.length) {
      top.appendChild(figure(x, function (i) {
        trail.open = true;
        trailRows.forEach(function (r, j) { r.classList.toggle('here', j === i); });
        trailRows[i].scrollIntoView({ block: 'center' });
        trailRows[i].focus({ preventScroll: true });
      }));
    }
    top.appendChild(el('p', 'claim', x.headline));

    var tags = el('div', 'tags');
    var hops = x.chain.links.filter(function (l) { return l.move !== 'recognise'; }).length;
    if (!silent && hops) tags.appendChild(el('span', 'tagx', plural(hops, 'move')));
    // The step count used to sit here, where "1 move" beside "159 steps in
    // all" reads as the panel contradicting itself; it now lives on the trace
    // disclosure, next to the thing it counts. The timing stays, but only in
    // the notes layer — it measures the run, not the reasoning.
    if (x.tookMs != null) tags.appendChild(el('span', 'tagx enote', x.tookMs + ' ms'));
    if (x.provenance && PROVENANCE[x.provenance]) {
      tags.appendChild(el('span', 'tagx', PROVENANCE[x.provenance]));
    }
    if (tags.firstChild) top.appendChild(tags);
    if (x.trace.length) {
      top.appendChild(el('p', 'sign-note',
        'The figure is this ' + (silent ? 'silence' : 'answer') + ', engraved from its trace. Clockwise from the top: a ray for ' +
        (x.trace.length === 1 ? 'its one row' : 'each of its ' + group(x.trace.length) + ' rows') +
        ', and a ring around those that ran inside another. ' +
        (window.matchMedia('(hover: none)').matches ? 'Tap' : 'Point at') + ' one to read it.'));
    }

    // Sema's own notes are the auditable record and have to stay reachable, but
    // printed inline they put a cost float on every row. One switch, off by
    // default, for the whole panel.
    var tech = el('button', 'linkbtn quiet techbtn');
    var techOn = false;
    function paintTech() {
      root.classList.toggle('tech', techOn);
      tech.textContent = techOn ? 'Hide Sema\\'s own notes' : 'Show Sema\\'s own notes';
      tech.setAttribute('aria-pressed', techOn ? 'true' : 'false');
    }
    tech.onclick = function () { techOn = !techOn; paintTech(); };
    top.appendChild(tech);
    root.appendChild(top);
    paintTech();

    var acts = el('div', 'acts');
    root.appendChild(acts);

    /* ── the acts ─────────────────────────────────────────────────────── */
    var r = x.reading;

    // THE PAINTED QUESTION.  Built once and placed wherever the story needs
    // it: inside the chain's first box when there is a chain, standing alone
    // when there is not. It used to be printed twice — once as an act of its
    // own and again as the chain's opening box, two hundred pixels apart and
    // identical — which told the reader that reading and walking are two
    // different places. They are one place.
    var cuts = {};
    cuts[0] = 1; cuts[r.text.length] = 1;
    r.pieces.forEach(function (p) { cuts[p.a] = 1; cuts[p.b] = 1; });
    var edges = Object.keys(cuts).map(Number).sort(function (a, b) { return a - b; });
    var pane = el('div', 'pane');
    pane.dir = 'auto';
    for (var i = 0; i < edges.length - 1; i++) {
      var lo = edges[i], hi = edges[i + 1];
      if (hi <= lo) continue;
      var kind = null;
      r.pieces.forEach(function (p) {
        if (p.a <= lo && p.b >= hi && (kind === null || rank[p.kind] > rank[kind])) kind = p.kind;
      });
      var slice = r.text.slice(lo, hi);
      if (kind === null) { pane.appendChild(document.createTextNode(slice)); continue; }
      var mk = el('mark', kind, slice);
      mk.dataset.a = String(lo);
      mk.dataset.b = String(hi);
      pane.appendChild(mk);
    }

    /** Light up every segment of the painted question inside [a, b) — the
     *  relation between a box further down and the words it came from. */
    function flash(a, b, on) {
      pane.querySelectorAll('mark').forEach(function (m) {
        if (Number(m.dataset.a) >= a && Number(m.dataset.b) <= b) {
          m.classList.toggle('flash', on);
        }
      });
      if (on) {
        var first = pane.querySelector('mark.flash');
        if (first && first.scrollIntoView) {
          first.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
      }
    }
    /** Wire a control to the words it stands for. Pointing lights them;
     *  CLICKING pins them, because a phone has no hover and without the pin
     *  the one relation this panel exists to show would be unreachable there. */
    function linkFlash(node, ranges) {
      var pinned = false;
      function set(on) { ranges.forEach(function (rg) { flash(rg[0], rg[1], on); }); }
      node.onmouseenter = function () { if (!pinned) set(true); };
      node.onmouseleave = function () { if (!pinned) set(false); };
      node.onfocus = function () { if (!pinned) set(true); };
      node.onblur = function () { if (!pinned) set(false); };
      node.onclick = function () {
        pinned = !pinned;
        set(pinned);
        node.setAttribute('aria-pressed', pinned ? 'true' : 'false');
      };
      node.setAttribute('aria-pressed', 'false');
    }

    /** The forensic detail about the reading: real, auditable, and not the
     *  derivation. It used to open the panel — ~350px of counts ending in a
     *  sentence admitting the answer came from somewhere else — and readers
     *  stopped there, before any arrow. It is one line away now. */
    function recognitionDetail() {
      var d = el('details', 'inline');
      d.appendChild(el('summary', null, r.covered > 0
        ? 'What it recognised in your text'
        : 'It recognised none of your text'));
      var body = el('div', 'inline-body');
      if (r.covered > 0) {
        var tally = el('p', 'tally');
        tally.innerHTML =
          (r.leaves ? 'It cut your text into <b>' + r.leaves + '</b> pieces and found <b>' +
            r.forms + '</b> of them in memory. ' : '') +
          'Between them they span <b>' + r.covered + '</b> of its <b>' + r.text.length +
          '</b> characters.';
        body.appendChild(tally);
      }
      if (r.fromThread) {
        body.appendChild(el('p', 'note-under',
          'This is more than you just typed: Sema is handed the whole thread, so ' +
          'earlier turns are part of what it read — which is why a long conversation drifts.'));
      }
      if (r.leftoverBytes && r.covered > 0) {
        body.appendChild(el('p', 'note-under',
          'Spanned is not the same as accounted for: going back over your text piece ' +
          'by piece it could not account for ' + plural(r.leftoverBytes, 'byte') +
          ' on their own' + (r.leftover ? ' — “' + r.leftover.join('”, “') + '”' : '') +
          '. They sit inside wording that matched as a whole.'));
      }
      if (r.pieces.length) {
        var byText = {}, order = [];
        r.pieces.forEach(function (p) {
          var t = p.text.trim() || p.text;
          var k = p.kind + '\u0000' + t;
          if (!byText[k]) { byText[k] = { text: t, kind: p.kind, node: p.node, at: [] }; order.push(k); }
          byText[k].at.push([p.a, p.b]);
        });
        var groups = order.map(function (k) { return byText[k]; })
          .sort(function (a, b) {
            return (rank[b.kind] - rank[a.kind]) || (b.text.length - a.text.length);
          });
        var key = el('div', 'key');
        [['carried', 'carried the answer'],
         ['known', 'wording it holds'],
         ['aside', 'holds it, but it answers something else']].forEach(function (k) {
          if (!groups.some(function (g) { return g.kind === k[0]; })) return;
          var sp = el('span');
          sp.appendChild(el('b', k[0]));
          sp.appendChild(document.createTextNode(k[1]));
          key.appendChild(sp);
        });
        body.appendChild(key);
        body.appendChild(el('p', 'caption',
          'Sema cuts your text at its own boundaries, so these overlap — ' +
          (window.matchMedia('(hover: none)').matches ? 'tap' : 'point at') +
          ' one to find it above.'));
        var pieces = el('div', 'pieces');
        groups.slice(0, 14).forEach(function (g) {
          var c = el('button', 'piece ' + g.kind,
            short(g.text) + (g.at.length > 1 ? ' ×' + g.at.length : ''));
          c.type = 'button';
          c.dir = 'auto';
          c.title = g.text + (g.node != null ? '  ·  note #' + g.node : '');
          c.setAttribute('aria-label',
            'Show where “' + g.text + '” appears in your text');
          linkFlash(c, g.at);
          pieces.appendChild(c);
        });
        if (groups.length > 14) {
          pieces.appendChild(el('span', 'piece aside more', '+' + (groups.length - 14) + ' more'));
        }
        body.appendChild(pieces);
      }
      if (r.note) body.appendChild(el('div', 'enote', 'recognise · ' + r.note));
      d.appendChild(body);
      return d;
    }

    /* ── the flow, which leads, because it is what was asked ─────────── */
    if (x.chain.nodes.length) {
      var a2 = act('Where the answer came from',
        'Every point on this line is a real place in its memory, read back word for word; ' +
        'every arrow is a move it actually made. Nothing below was invented — it is all ' +
        'notes Sema was given.');

      var walk = el('div', 'way');
      var nodes = x.chain.nodes, links = x.chain.links;
      // When the stored note is your sentence word for word, "your words" and
      // "the note" are ONE place; two boxes with an arrow between them would
      // spend half the picture on a move that did not happen.
      if (
        nodes.length > 2 && nodes[0].kind === 'asked' && nodes[1].kind === 'note' &&
        nodes[1].exact && links[0] && links[0].move === 'recognise'
      ) {
        nodes = nodes.slice(1);
        links = links.slice(1);
        nodes[0] = Object.assign({}, nodes[0], {
          kind: 'asked',
          title: 'What you asked',
          exact: true,
        });
      }

      if (x.chain.truncated) {
        a2.appendChild(el('p', 'note-under',
          'The walk ran longer than this. What follows starts part-way along it; ' +
          'the complete sequence is in the trace at the foot of this panel.'));
      }

      // THE OVERLAP, DRAWN.  When the answer came by completing a phrase, the
      // whole mechanism is "your text is the opening of that note" — and two
      // unaligned boxes assert it without showing it. Align them on one left
      // edge, keep the shared run solid and ghost the rest, and the relation
      // is the picture rather than the caption under it.
      var overlapAt = -1;
      if (nodes.length >= 2 && nodes[0].kind === 'asked' && nodes[1].kind === 'note') {
        var mine = (nodes[0].text || ''), theirs = (nodes[1].text || '');
        var n = 0;
        while (n < mine.length && n < theirs.length && mine[n] === theirs[n]) n++;
        // Worth drawing only when the shared opening is most of what you typed.
        if (n >= 4 && n >= mine.length * 0.6 && theirs.length > n) overlapAt = n;
      }

      nodes.forEach(function (n, i) {
        // ARITHMETIC IS NOT A WALK.  A computed answer exists in no note at
        // all, and drawing it as box-arrow-box made it identical to an answer
        // that followed a learnt connection — the same silhouette for the two
        // most different things the engine does. It gets an equals sign.
        if (i && links[i - 1].move === 'alu') {
          var eq = el('div', 'equation');
          eq.appendChild(el('span', 'eqsign', '='));
          var eqv = el('div', 'eqval' + (n.text.length > 14 ? ' long' : ''), n.text);
          eqv.dir = 'auto';
          eq.appendChild(eqv);
          walk.classList.add('sum');
          walk.appendChild(eq);
          walk.appendChild(el('p', 'caption',
            'Worked out, not looked up. This answer is in none of its notes, which ' +
            'is why it is exact and why it can be right about a sum it was never taught.'));
          return;
        }
        if (i) {
          walk.appendChild(flink(
            i === 1 && overlapAt > 0
              ? {
                move: links[0].move,
                label: 'your text is how this note begins',
                plain: 'Everything you typed is the opening of the note above, ' +
                  'letter for letter. It finished the note the way it was taught.',
                cost: links[0].cost,
                note: links[0].note,
              }
              : links[i - 1],
            x.headline,
          ));
        }
        var f = fnode(n.kind, n.title);
        if (n.node != null) f.head.appendChild(el('span', 'nid', '#' + n.node));
        if (n.exact) f.head.appendChild(el('span', 'exact', 'word for word'));
        if (n.spans.length && n.kind !== 'asked') {
          var anc = el('button', 'anchor', 'from your text');
          anc.type = 'button';
          anc.title = 'Show which words of yours this came from';
          linkFlash(anc, n.spans);
          f.head.appendChild(anc);
        }
        if (i === 0 && n.kind === 'asked') {
          // The painted question IS the first node. One place, drawn once.
          f.box.appendChild(pane);
          if (r.covered > 0) {
            f.box.appendChild(el('p', 'caption',
              'Underlined: wording it had seen before.'));
          } else {
            f.box.appendChild(el('p', 'caption',
              'None of this wording appears in what it was taught.'));
          }
        } else if (i === 1 && overlapAt > 0) {
          var ov = el('div', 'ftext overlap');
          ov.dir = 'auto';
          ov.appendChild(el('span', 'same', n.text.slice(0, overlapAt)));
          ov.appendChild(el('span', 'rest', n.text.slice(overlapAt)));
          f.box.appendChild(ov);
          f.box.appendChild(el('p', 'caption',
            'Solid: the part that is your text, letter for letter. Faded: what ' +
            'the note goes on to say, which you did not type.'));
        } else if (n.text) {
          var t = el('div', 'ftext', n.text);
          t.dir = 'auto';
          f.box.appendChild(t);
        }
        if (n.voters.length) {
          // THE CONVERGENCE, DRAWN.  "They all agree" is the one visual event
          // in this shape, and a bracket down the side of a list does not show
          // many things becoming one. The rows sit in their own wrapper so the
          // lines can be stretched over exactly them, each starting at its own
          // row and all ending at one point the next arrow leaves from.
          var fan = el('div', 'fan');
          var rows = el('div', 'fanrows');
          n.voters.forEach(function (v) {
            var d = el('div', null, v.text);
            d.dir = 'auto';
            if (v.node != null) d.title = 'note #' + v.node;
            rows.appendChild(d);
          });
          fan.appendChild(funnel(n.voters.length));
          fan.appendChild(rows);
          f.box.appendChild(fan);
          if (n.voterTotal > n.voters.length) {
            f.box.appendChild(el('p', 'fanmore',
              'and ' + (n.voterTotal - n.voters.length) + ' more like them, all agreeing'));
          }
        }
        if (n.support) {
          var sup = el('div', 'support');
          // A tick is reassurance; on an answer recalled backwards there is
          // nothing to tick.
          sup.innerHTML = svg(n.support.used
            ? '<circle cx="12" cy="12" r="9"/><path d="M8.5 12l2.5 2.5L16 9.5"/>'
            : '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', 15);
          var st = el('div');
          st.appendChild(el('b', null,
            (n.support.capped ? 'at least ' : '') + group(n.support.total) +
              (n.support.total === 1 ? ' other way ' : ' other ways ')));
          // An answer recalled backwards, from what the question was taught to
          // follow, used none of these notes: they show it exists in memory,
          // not that it fits your question, and "it does not rest on one note"
          // would be false reassurance.
          st.appendChild(document.createTextNode(n.support.used
            ? 'of asking also ' + (n.support.total === 1 ? 'reaches' : 'reach') +
              ' this same answer, so it does not rest on one note.'
            : 'of asking also ' + (n.support.total === 1 ? 'leads' : 'lead') + ' to this answer in memory. The engine did not use them: ' +
              'they show the answer exists, not that it fits what you asked.'));
          if (n.support.samples.length) {
            var more = el('button', 'linkbtn', 'Show a few');
            var list = null;
            more.onclick = function () {
              if (list) { list.remove(); list = null; more.textContent = 'Show a few'; return; }
              list = el('div', 'voters');
              n.support.samples.forEach(function (sm) {
                var d = el('div', null, sm); d.dir = 'auto'; list.appendChild(d);
              });
              sup.parentNode.insertBefore(list, sup.nextSibling);
              more.textContent = 'Hide them';
            };
            st.appendChild(document.createElement('br'));
            st.appendChild(more);
          }
          sup.appendChild(st);
          f.box.appendChild(sup);
        }
        walk.appendChild(f.box);
      });
      a2.appendChild(walk);
      a2.appendChild(recognitionDetail());
      acts.appendChild(a2);
    } else {
      // NO CHAIN.  The painted question stands on its own, and the near misses
      // carry the story: each one shown against YOUR words, with the stretch
      // they share solid and the rest faded. "Close, but not close enough" is
      // then something you look at rather than a number you take on trust.
      var a1 = act('What it read', null);
      a1.appendChild(pane);
      a1.appendChild(el('p', 'caption', r.covered > 0
        ? 'Underlined: wording it had seen before. Everything else is new to it.'
        : 'None of this wording appears in what it was taught.'));
      a1.appendChild(recognitionDetail());
      acts.appendChild(a1);

      var a2b = act('What it nearly reached',
        'No chain of reasoning got anywhere, so there is none to draw. What there ' +
        'is instead is the closest thing it holds.');
      if (x.nearest.length) {
        var near = el('div', 'near');
        x.nearest.forEach(function (nr) {
          var row = el('div', 'near-row2');
          var t = el('div', 'nt');
          t.dir = 'auto';
          var run = sharedRun(x.question, nr.text);
          if (run) {
            t.appendChild(el('span', 'rest', nr.text.slice(0, run[0])));
            t.appendChild(el('span', 'same', nr.text.slice(run[0], run[1])));
            t.appendChild(el('span', 'rest', nr.text.slice(run[1])));
          } else {
            t.appendChild(el('span', 'rest', nr.text));
          }
          t.title = nr.text + (nr.node != null ? '  ·  note #' + nr.node : '');
          row.appendChild(t);
          row.appendChild(el('div', 'ns', nr.score.toFixed(2)));
          near.appendChild(row);
        });
        a2b.appendChild(near);
        a2b.appendChild(el('p', 'caption',
          'Solid: the words these share with yours. None of them gave it an answer it ' +
          'could stand behind, so it said nothing rather than hand you the nearest.'));
      } else {
        a2b.appendChild(el('p', 'note-under',
          'Nothing in memory was near enough to this text for the engine even to list it.'));
      }
      acts.appendChild(a2b);
    }

    /* ── what it weighed, with the ladder one click below ────────────── */
    var w = x.weighing;
    if (w.routes.length) {
      // MEASURED: this act used to run 754-844px in every case — larger than
      // the chain above it, which is the flow this panel exists to show, and
      // 49% of the whole panel on an answer whose entire story is "it did the
      // sum". It is also the most technical content here (cost, floor, route,
      // grade). So the FACT that routes were weighed stays in one line, where
      // it belongs in the story, and the ladder itself is one click away.
      var a3 = act('What it weighed', null);
      var won = null, empties = 0;
      w.routes.forEach(function (rt) {
        if (rt.state === 'won') won = rt;
        if (rt.state === 'empty') empties++;
      });
      var sum = el('p', 'tally');
      if (silent) {
        sum.innerHTML = 'It had <b>' + w.routes.length +
          '</b> different ways of reaching an answer, and not one of them came back ' +
          'with something it could stand behind. That is the whole reason it said nothing.';
      } else if (won) {
        // A computed answer has two different stories here. When some OTHER
        // route carried the value into the answer, the headline ("it worked
        // the sum out") and this line (a route about covering your sentence)
        // read as the panel contradicting itself, so say how they fit. When
        // the arithmetic IS the winning route, the same split says one fact
        // twice — "the value came from the arithmetic, and of the ways of
        // carrying it, it took the arithmetic".
        var computed = x.chain.links.some(function (l) {
          return l.move === 'alu';
        });
        sum.innerHTML = (computed && won.name !== 'alu'
          ? 'The value itself came from the arithmetic above. Of the <b>' +
            w.routes.length + '</b> ways it weighed for carrying that value into an ' +
            'answer, it took <b>' + won.label + '</b>'
          : computed
          ? 'It weighed <b>' + w.routes.length +
            '</b> different ways of reaching an answer, and the arithmetic above ' +
            'is the one that reached it'
          : 'It weighed <b>' + w.routes.length +
            '</b> different ways of reaching an answer and took this one: <b>' +
            won.label + '</b>') +
          (won.measured && won.grade != null
            ? ', at a cost of <b>' + won.grade + '</b> — the cheapest available.'
            : '.');
      } else {
        sum.innerHTML = 'It weighed <b>' + w.routes.length +
          '</b> different ways of reaching an answer.';
      }
      a3.appendChild(sum);
      var STATE = {
        won: 'took the answer', empty: 'ran, found nothing',
        ran: 'in play', outgunned: 'never run', blocked: 'cannot apply'
      };
      var bouts = el('div', 'bouts');
      Object.keys(STATE).forEach(function (k) {
        var some = w.routes.filter(function (rt) { return rt.state === k; });
        if (!some.length) return;
        var name = el('div', null, STATE[k]);
        name.appendChild(el('span', 'sr', ': ' + some.length));
        bouts.appendChild(name);
        var marks = el('span');
        marks.setAttribute('aria-hidden', 'true');
        some.forEach(function (rt) {
          var m = el('i', k);
          m.title = upper(rt.label);
          marks.appendChild(m);
        });
        bouts.appendChild(marks);
      });
      a3.appendChild(bouts);
      a3.appendChild(el('p', 'caption',
        'Cost is what a route leaves unexplained plus the moves it takes. It is a ' +
        'cost, never a confidence — two routes can cost the same and one be wrong.'));

      var det3 = el('details', 'inline');
      det3.appendChild(el('summary', null,
        'What each of the ' + w.routes.length + ' routes cost'));
      var a3body = el('div', 'inline-body');
      if (w.regimePlain) a3body.appendChild(el('p', 'note-under', w.regimePlain));
      // TWO DIFFERENT NUMBERS, TWO DIFFERENT MARKS.  A route that RAN has a
      // cost; a route that did not has a FLOOR — the cheapest it could ever
      // have come out at. Drawing both as a filled bar on one axis is how the
      // winning route ends up with the longest bar under a heading that says
      // the cheapest wins. So: an evaluated cost is a filled bar, a floor is a
      // tick on an empty track, and the two can never be read as the same claim.
      var ran = { won: 1, empty: 1 };
      var worst = 1;
      w.routes.forEach(function (rt) { if (rt.grade != null && rt.grade > worst) worst = rt.grade; });
      var ladder = el('div', 'ladder');
      w.routes.forEach(function (rt) {
        // A measured cost is a length spent; a floor is only a position on the
        // scale. One is a bar, the other a tick, and never the reverse.
        var evaluated = rt.measured;
        var row = el('div', 'rung ' + rt.state + (evaluated ? ' real' : ' floor'));
        var tp = el('div', 'top');
        var nm = el('span', 'name', upper(rt.label));
        nm.title = 'the engine calls this route “' + rt.name + '”';
        tp.appendChild(nm);
        tp.appendChild(el('span', 'stat', STATE[rt.state] || rt.state));
        tp.appendChild(el('span', 'grade', rt.grade == null
          ? '—'
          : (rt.measured ? 'cost ' : 'at best ') + rt.grade));
        row.appendChild(tp);
        if (rt.grade != null) {
          var bar = el('div', 'gauge');
          var pos = Math.max(3, Math.round(100 * rt.grade / worst));
          if (evaluated) {
            var fl = el('i');
            fl.style.width = pos + '%';
            bar.appendChild(fl);
          } else {
            var tick = el('i', 'tick');
            tick.style.left = 'calc(' + pos + '% - 1px)';
            bar.appendChild(tick);
          }
          row.appendChild(bar);
        }
        if (rt.why) row.appendChild(el('p', 'lead', rt.why));
        ladder.appendChild(row);
      });
      a3body.appendChild(ladder);
      var rules = el('div', 'rules');
      rules.appendChild(el('p', null,
        'A filled bar is what a route actually cost; a tick is only the cheapest ' +
        'it could ever have come out at, for a route that was not run. Shorter is ' +
        'cheaper either way.'));
      (w.rules || []).forEach(function (t) { rules.appendChild(el('p', null, t)); });
      a3body.appendChild(rules);
      det3.appendChild(a3body);
      a3.appendChild(det3);
      acts.appendChild(a3);
    }

    if (w.closeCall) {
      var flag = el('div', 'flag');
      flag.innerHTML = svg('<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6A2 2 0 0 0 22 18L13.7 3.9a2 2 0 0 0-3.4 0z"/>', 14);
      var ft = el('div');
      ft.appendChild(el('b', null, 'Close call. '));
      ft.appendChild(document.createTextNode(
        'A rival line of reasoning came very near to winning (' + w.closeCall +
        '), so one more trained note could tip this the other way.'));
      flag.appendChild(ft);
      root.appendChild(flag);
    }

    /* ── what it tried and dropped ───────────────────────────────────── */
    if (x.rejected && x.rejected.length) {
      var det = el('details', 'more');
      if (silent) det.open = true;
      det.appendChild(el('summary', null,
        (silent ? 'What it tried — ' : 'Roads not taken — ') +
        plural(x.rejected.length, 'approach', 'approaches') + ' it ruled out'));
      var inner = el('div', 'inner');
      inner.appendChild(el('p', null, silent
        ? 'Each of these is a different way of arriving at an answer it could stand ' +
          'behind. All of them came back with nothing, which is precisely why it stayed quiet.'
        : 'Sema reports every approach that came up empty, not only the one that worked. ' +
          'This is what lets it stay silent instead of inventing something.'));
      x.rejected.forEach(function (s) {
        var rw = el('div', 'rej');
        rw.appendChild(el('b', null, s.label));
        rw.appendChild(document.createTextNode(s.plain));
        if (s.note) rw.appendChild(el('div', 'rej-raw', s.note));
        inner.appendChild(rw);
      });
      det.appendChild(inner);
      root.appendChild(det);
    }

    /* ── the complete trace, in the engine's own nesting ─────────────── */
    if (x.trace && x.trace.length) {
      var det2 = trail = el('details', 'more');
      det2.appendChild(el('summary', null,
        (x.traceCapped ? 'The trace — ' : 'The complete trace — ') +
        plural(x.stepCount, 'step') +
        (x.trace.length < x.stepCount ? ', ' + x.trace.length + ' rows' : '')));
      var in2 = el('div', 'inner');
      in2.appendChild(el('p', null,
        'Every step the engine recorded, nothing grouped away. A mechanism is listed ' +
        'before everything it ran inside, with that work indented beneath it — so ' +
        'the first row is the whole response, not the first thing that happened.'));
      var tkey = el('div', 'tree-key');
      FAMILY.forEach(function (k) {
        var s = el('span');
        s.appendChild(el('i', 'dotf ' + k[0]));
        s.appendChild(document.createTextNode(k[1]));
        tkey.appendChild(s);
      });
      var tree = el('div', 'tree');
      tree.appendChild(tkey);
      x.trace.forEach(function (t) {
        var row = el('div', 'trow');
        row.appendChild(el('div', 'ix', String(t.i)));
        var body = el('div', 'body');
        body.style.paddingLeft = Math.min(t.depth, 6) * 11 + 'px';
        var nm = el('div', 'nm');
        nm.appendChild(el('i', 'dotf ' + t.family));
        nm.appendChild(el('span', 'lbl', t.label));
        if (t.repeat > 1) {
          var rp = el('span', 'rep', '×' + t.repeat);
          rp.title = 'ran ' + t.repeat + ' times in a row, over different material';
          nm.appendChild(rp);
        }
        if (t.from && t.from.length) {
          var dp = el('span', 'dep', '←' + t.from.join(','));
          dp.title = 'built on the output of step ' + t.from.join(', ');
          nm.appendChild(dp);
        }
        body.appendChild(nm);
        if (t.plain) body.appendChild(el('div', 'plain', t.plain));
        if (t.io) {
          var io = el('div', 'io');
          var from = el('span', null, short(t.io[0]));
          var to = el('span', 'to', short(t.io[1]));
          from.dir = 'auto'; to.dir = 'auto';
          from.title = t.io[0]; to.title = t.io[1];
          io.appendChild(from);
          io.appendChild(document.createTextNode('→'));
          io.appendChild(to);
          body.appendChild(io);
        }
        if (t.note) body.appendChild(el('div', 'enote', t.note));
        row.appendChild(body);
        row.tabIndex = -1;
        trailRows.push(row);
        tree.appendChild(row);
      });
      in2.appendChild(tree);
      var folded = x.trace.some(function (t) { return t.repeat > 1; });
      if (folded || x.traceCapped) {
        in2.appendChild(el('p', 'note-under',
          (folded
            ? 'A run of identical steps in the same place is shown once, with the number ' +
              'of times it ran. '
            : '') +
          (x.traceCapped
            ? 'The trace stops after ' + group(x.trace.length) + ' rows; the engine ' +
              'emitted ' + group(x.stepCount) + ' steps in all.'
            : '')));
      }
      det2.appendChild(in2);
      root.appendChild(det2);
    }

    return root;
  }

  /* ================= chat ================= */
  var log = $('log'), scroller = $('scroll'), busy = false;

  /* How wide a classic scrollbar is here — 0 where they overlay. The three
     bands of the page reserve exactly this much so they share one centre. */
  (function scrollbarWidth() {
    var probe = document.createElement('div');
    probe.style.cssText =
      'position:absolute;top:-9999px;width:100px;height:100px;overflow:scroll;scrollbar-width:thin';
    document.body.appendChild(probe);
    var w = probe.offsetWidth - probe.clientWidth;
    probe.remove();
    if (w > 0) document.documentElement.style.setProperty('--sbw', w + 'px');
  })();
  /** Ready to type, without yanking the view: a plain focus() scrolls the
   *  focused element into view, which on arrival pulls the headline up under
   *  the header. */
  function focusComposer() {
    var q = $('q');
    try { q.focus({ preventScroll: true }); } catch (e) { q.focus(); }
  }
  scroller.addEventListener('scroll', function () {
    document.querySelector('header').classList.toggle('over', scroller.scrollTop > 8);
  }, { passive: true });
  function toBottom() { scroller.scrollTop = scroller.scrollHeight; }

  // Reasoning over a multi-gigabyte store is not instant, so the header says
  // so too — the dots alone are easy to miss on a long page.
  function working(on) {
    setState(on ? 'thinking' : 'ready');
    $('dot').className = 'dot' + (on ? ' busy' : '');
  }

  /** The first question retires the pitch, not the tool. The hero and the
   *  caveat have been read by then; the explorer has not necessarily been
   *  finished with, and it holds whatever you typed into it. It stays, at the
   *  head of the scrollback, one scroll up. */
  function retireWelcome() {
    var w = log.querySelector('.welcome');
    if (!w || w.classList.contains('retired')) return;
    w.classList.add('retired');
    w.querySelector('.hero').remove();
    document.querySelector('header').classList.remove('titled');
  }

  /** How large a reply is set: as large as its own length allows. A bare
   *  number fills the page; a paragraph is a paragraph. Scripts that stack
   *  marks over and under the line get the leading they need. */
  function setAnswer(b, text) {
    b.textContent = text;
    var n = text.trim().length;
    b.className = 'bubble said ' +
      (/\\n/.test(text.trim()) ? '' : n <= 12 ? 'xl' : n <= 64 ? 'l' : n <= 220 ? 'm' : '') +
      (/[^\\u0000-\\u024f\\u1e00-\\u22ff]/.test(text) ? ' tall' : '');
  }

  function addMessage(role, text) {
    var m = el('div', 'msg ' + (role === 'me' ? 'me' : 'ai'));
    m.appendChild(el('div', 'who sr', role === 'me' ? 'You' : 'Sema'));
    var b = el('div', 'bubble');
    b.dir = 'auto';
    // The ANSWER is the announcement, not the page it lands on. #log holds the
    // whole welcome screen, so a live region there read the hero, the caveat
    // and five example cards at a screen-reader user on arrival and again on
    // every reset. Each reply announces itself instead.
    if (role !== 'me') b.setAttribute('aria-live', 'polite');
    if (text) b.textContent = text;
    m.appendChild(b);
    log.appendChild(m);
    toBottom();
    return { msg: m, bubble: b };
  }

  var whySeq = 0;
  // One explanation is open at a time, and Escape has to close it from anywhere
  // — so the open panel publishes its own closer here.
  var closeOpenSheet = null;
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && closeOpenSheet) closeOpenSheet();
  });

  /** Everything that is not the open sheet, taken out of reach. */
  function inertBehind(on) {
    [document.querySelector('header'), $('app')].forEach(function (n) {
      if (on) n.setAttribute('inert', '');
      else n.removeAttribute('inert');
    });
  }

  // Three places the explanation can open, by the room there is: over the page
  // from the bottom edge, beside it, or in the flow under its own answer.
  var SHEET = window.matchMedia('(max-width: 560px), (max-height: 560px)');
  var SIDE = window.matchMedia('(min-width: 1100px) and (min-height: 561px)');
  var placeOpen = null;
  [SHEET, SIDE].forEach(function (mq) {
    mq.addEventListener('change', function () { if (placeOpen) placeOpen(); });
  });

  function attachWhy(msg, x) {
    var btn = el('button', 'why');
    btn.setAttribute('aria-expanded', 'false');
    // Tie the button to the panel it opens, and NAME the panel, so a screen
    // reader can move between them and knows what it landed in.
    var panelId = 'why-' + (++whySeq);
    btn.setAttribute('aria-controls', panelId);
    btn.innerHTML = seal(x) +
      '<span class="lab">' + (x.answer ? 'Why this answer?' : 'Why the silence?') + '</span>' +
      svg(ARROW, 17, 'arrow');
    var panel = null, scrim = null, mode = '';

    function close() {
      if (!panel) return;
      if (scrim) { scrim.remove(); scrim = null; inertBehind(false); }
      var had = mode !== 'inline' || panel.contains(document.activeElement);
      panel.remove(); panel = null; mode = '';
      scroller.removeEventListener('scroll', ground);
      closeOpenSheet = placeOpen = null;
      document.body.classList.remove('split', 'inlay');
      btn.setAttribute('aria-expanded', 'false');
      // It took the focus with it when it opened; give it back.
      if (had) { try { btn.focus({ preventScroll: true }); } catch (e) { btn.focus(); } }
    }

    /** Put the panel where there is room for it. Called again if a window
     *  crosses a boundary while the panel is open, so it is never stranded in
     *  a shape the new size does not have. A sheet and a side panel live on
     *  the BODY: inside the conversation they would sit under the very
     *  "inert" that keeps focus out of what is behind them. */
    function place() {
      var next = SHEET.matches ? 'sheet' : SIDE.matches ? 'side' : 'inline';
      if (next === mode) return;
      mode = next;
      var held = panel.contains(document.activeElement) ? document.activeElement : null;
      panel.classList.remove('sheet', 'side', 'inline-panel');
      panel.classList.add(mode === 'inline' ? 'inline-panel' : mode);
      (mode === 'inline' ? msg : document.body).appendChild(panel);
      document.body.classList.toggle('split', mode === 'side');
      document.body.classList.toggle('inlay', mode === 'inline');
      if (mode === 'sheet') {
        // The scrim makes it modal to the eye; these make it modal to everyone
        // else.
        scrim = el('div', 'scrim');
        scrim.onclick = close;
        document.body.insertBefore(scrim, panel);
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('aria-modal', 'true');
      } else {
        if (scrim) { scrim.remove(); scrim = null; }
        panel.setAttribute('role', 'region');
        panel.removeAttribute('aria-modal');
      }
      inertBehind(mode === 'sheet');
      if (held) held.focus({ preventScroll: true });   // moving it dropped the focus
    }

    /** The panel's header takes a ground of its own once words pass under it. */
    function ground() {
      if (panel) panel.classList.toggle('over', mode === 'inline'
        ? panel.getBoundingClientRect().top < scroller.getBoundingClientRect().top
        : panel.scrollTop > 8);
    }

    var opening = false;
    btn.onclick = function () {
      if (panel) { close(); return; }
      if (opening) return;
      if (!document.startViewTransition || !SIDE.matches || STILL.matches) { open(); return; }
      // The seal is one thing in two sizes, so it travels: the small one goes
      // over the fold and opens up.
      var mark = btn.querySelector('.seal'), far = null;
      opening = true;
      mark.style.viewTransitionName = 'seal';
      document.startViewTransition(function () {
        opening = false;
        mark.style.viewTransitionName = '';
        if (!btn.isConnected) return;
        open();
        far = panel.querySelector('.seal.big');
        if (far) { far.classList.add('whole'); far.style.viewTransitionName = 'seal'; }
      }).finished.finally(function () { if (far) far.style.viewTransitionName = ''; });
    };
    function open() {
      if (closeOpenSheet) closeOpenSheet();   // one open at a time
      panel = renderExplanation(x);
      panel.id = panelId;
      panel.setAttribute('aria-label', x.answer
        ? 'Why Sema gave this answer'
        : 'Why Sema stayed silent');
      var bar = el('div', 'sheet-bar');
      var closer = el('button', 'sheet-close');
      closer.type = 'button';
      closer.setAttribute('aria-label', 'Close the explanation');
      closer.innerHTML = svg('<path d="M6 6l12 12M18 6L6 18"/>', 18);
      closer.onclick = close;
      var barIn = el('div', 'bar-in');
      barIn.appendChild(el('h3', null, x.outcome === 'silent' ? 'Why Sema stayed silent' : 'How Sema reached this answer'));
      barIn.appendChild(closer);
      bar.appendChild(barIn);
      panel.insertBefore(bar, panel.firstChild);
      place();
      panel.onscroll = ground;
      scroller.addEventListener('scroll', ground, { passive: true });
      btn.setAttribute('aria-expanded', 'true');
      closeOpenSheet = close;
      placeOpen = place;
      if (mode === 'inline') {
        // Bring the panel's top into view rather than jumping to the bottom of
        // a tall explanation — the reader wants to start at step one.
        panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      } else {
        var head = panel.querySelector('h3');
        head.tabIndex = -1;
        try { head.focus({ preventScroll: true }); } catch (e) { head.focus(); }
        // The page beside it has just been set narrower: keep the answer this
        // is about where the reader can see it.
        if (mode === 'side') msg.scrollIntoView({ block: 'center' });
      }
    }
    msg.appendChild(btn);
  }

  /** What the server says its state is, for the paths that must not guess. */
  function refreshState() {
    fetch('/api/status').then(function (r) { return r.json(); }).then(renderBoot)
      .catch(function () { setState('unavailable'); $('dot').className = 'dot bad'; });
  }

  /** Words keep their identity when they change place: what was in the box, or
   *  on a line of the index, is what now stands in the conversation. */
  function fly(node, from) {
    if (!from || STILL.matches || !node.animate) return;
    var to = node.getBoundingClientRect();
    var k = from.size / parseFloat(getComputedStyle(node).fontSize);
    node.animate([{
      transformOrigin: '0 0',
      transform: 'translate(' + (from.x - to.left) + 'px,' + (from.y - to.top) + 'px) scale(' + k + ')'
    }, { transformOrigin: '0 0', transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.2, .7, .1, 1)' });
  }
  function spot(node) {
    var b = node.getBoundingClientRect(), cs = getComputedStyle(node);
    return { x: b.left, y: b.top + parseFloat(cs.paddingTop), size: parseFloat(cs.fontSize) };
  }

  function send(from) {
    var text = $('q').value.trim();
    if (!text || busy) return;
    var failed = false;
    busy = true;
    // The panel beside the page belongs to the answer it explains.
    if (closeOpenSheet && SIDE.matches) closeOpenSheet();
    // A reset while this turn is in flight makes its answer STALE: the epoch
    // guard below drops it instead of pasting it onto a fresh thread.
    var mine = epoch;
    syncSend();
    working(true);
    from = from && from.size ? from : spot($('q'));
    $('q').value = '';
    resize();

    retireWelcome();

    var mineMsg = addMessage('me', text);
    turns++;
    paintThread();
    var pending = addMessage('ai', null);
    var ring = el('div', 'working');
    ring.appendChild(el('i'));
    pending.msg.classList.add('busy');
    pending.msg.appendChild(ring);
    toBottom();
    fly(mineMsg.bubble, from);

    function rest() { ring.remove(); pending.msg.classList.remove('busy'); }

    fetch('/api/chat', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ session: session, message: text })
    })
      // A failing route answers in text, not JSON, so parsing first turns a
      // plain 404 into "Unexpected token 'N'" in front of the reader.
      .then(function (r) { return r.text().then(function (body) {
        var d = null;
        try { d = JSON.parse(body); } catch (e) { d = null; }
        if (!r.ok) throw new Error((d && d.error) || httpReason(r.status));
        if (!d) throw new Error('The server replied with something unreadable.');
        return d;
      }); })
      .then(function (d) {
        if (mine !== epoch) return;   // the thread was reset under this turn
        rest();
        if (d.answer) {
          setAnswer(pending.bubble, d.answer);
        } else {
          pending.bubble.className = 'bubble silent said m';
          pending.bubble.textContent =
            'Nothing I hold bears on that. I was trained on a limited set of notes, so ' +
            'rather than invent an answer, I say nothing.';
        }
        if (d.explanation) attachWhy(pending.msg, d.explanation);
      })
      .catch(function (err) {
        if (mine !== epoch) return;   // stale: its bubble went with the reset
        rest();
        pending.bubble.className = 'bubble silent err-bubble';
        pending.bubble.textContent = '';
        pending.bubble.appendChild(el('p', 'err-line',
          /Failed to fetch|NetworkError|load failed/i.test(err.message)
            ? 'Could not reach the server. It may have stopped — check the terminal it was started from.'
            : err.message));
        failed = true;
        // A failed turn must not be a dead end: offer the same question again.
        var again = el('button', 'linkbtn again on-error', 'Try again');
        again.onclick = function () {
          pending.msg.remove();
          // The composer is focused after a failure, so there may well be a
          // new question in it by now. Retrying the old one must not eat it.
          var draft = $('q').value;
          $('q').value = text; resize(); send();
          if (draft.trim()) { $('q').value = draft; resize(); }
        };
        pending.bubble.appendChild(again);
      })
      .then(function () {
        busy = false; syncSend();
        // Only a turn that SUCCEEDED proves the memory is ready. A 503 whose
        // whole message is "not open yet" used to be followed by the header
        // writing "ready" over it; ask the server instead of asserting.
        if (failed) { $('dot').className = 'dot'; refreshState(); } else working(false);
        focusComposer(); toBottom();
      });
  }

  // Sema is given the whole thread, not just the latest message, so an earlier
  // turn can still shape a later answer. Stating the turn count makes an
  // otherwise baffling drift legible, and puts the cure next to the diagnosis.
  var turns = 0;
  // Bumped on every successful reset: anything still in flight belongs to the
  // thread the reader just cleared.
  var epoch = 0;
  function paintThread() {
    var bar = $('thread');
    // From the first answer on, because that is when the training data goes
    // out of reach. The drift sentence only applies from the second.
    if (turns < 1) { bar.hidden = true; return; }
    bar.hidden = false;
    // Three wrapped lines of 11px beside a 44px button, on the screen with the
    // least room to spare. The narrow phrasing says the same thing.
    var narrow = window.matchMedia('(max-width: 560px)').matches;
    $('thread-txt').textContent = turns < 2 ? '' : narrow
      ? 'Reading ' + plural(turns - 1, 'earlier turn') + ' \u2014 answers can drift.'
      : 'Sema is also reading the ' + (turns === 2 ? 'earlier turn' : plural(turns - 1, 'earlier turn')) +
        ' in this thread, so answers can drift.';
    // Starting a new conversation is the HEADER's job and says so there; the
    // bar carried a second, differently-named button for the same action.
    // What was genuinely unreachable once a conversation had started is the
    // training data, scrolled far above every turn — so the bar offers that.
    var ex = $('thread-explore');
    ex.hidden = !log.querySelector('.explorer');
    ex.textContent = narrow ? 'Training data' : 'Browse the training data';
  }

  // Status codes, in words. The number alone tells a reader nothing.
  function httpReason(code) {
    if (code === 404) return 'That part of the server is missing (404). It may be a different version than this page.';
    if (code === 429) return 'Too many questions at once — give it a moment and try again.';
    if (code === 503) return 'The trained memory is not open yet. Give it a moment.';
    if (code >= 500) return 'The server hit an error while answering (' + code + ').';
    return 'The server refused that request (' + code + ').';
  }

  /** The one place that decides whether Send is live: an empty field is the
   *  state the app OPENS in, and a full-accent button that answers a click
   *  with nothing is a lie about what the app is waiting for. */
  function syncSend() {
    $('send').disabled = busy || !$('q').value.trim();
  }
  function resize() {
    syncSend();
    var q = $('q');
    q.style.height = 'auto';
    // scrollHeight is an integer and the line box is fractional (15.5 x 1.4),
    // so three lines want 85.1px and the clamp hands back 85 — the last line
    // disappears with no scrollbar and the caret off-screen. One px of slack.
    q.style.height = Math.min(q.scrollHeight + 1, maxField()) + 'px';
  }
  /** The field may never take so much of a short viewport that what you are
   *  typing is pushed off the bottom edge. */
  function maxField() {
    // In rem, like the CSS cap it mirrors, so a reader who has set larger
    // text gets a proportionally taller field rather than the same box.
    var rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    return Math.max(rem * 4.75, Math.min(rem * 10, Math.round(viewportH() * 0.28)));
  }
  function viewportH() {
    return (window.visualViewport && window.visualViewport.height) ||
      window.innerHeight || 600;
  }
  /** Keep the app exactly as tall as the space the browser is really giving it.
   *  This is the one thing that puts the composer above an on-screen keyboard
   *  on iOS, where the viewport meta hint is ignored. */
  (function trackViewport() {
    var vv = window.visualViewport;
    if (!vv) return;
    var tick = null, was = vv.height;
    function apply() {
      tick = null;
      document.documentElement.style.setProperty('--vvh', vv.height + 'px');
      resize();
      // ONLY when the viewport actually SHRANK, which is the keyboard opening.
      // Firing on every event scrolled the welcome screen to its own foot the
      // moment the composer took focus, hiding the headline above it.
      var shrank = vv.height < was - 80;
      was = vv.height;
      if (shrank && document.activeElement === $('q') && log.querySelector('.msg')) {
        toBottom();
      }
    }
    function schedule() { if (!tick) tick = requestAnimationFrame(apply); }
    vv.addEventListener('resize', schedule);
    vv.addEventListener('scroll', schedule);
    apply();
  })();

  function resetThread() {
    fetch('/api/reset', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ session: session })
    }).then(function (r) {
      // A reset that FAILED must not clear the thread — that would lie about
      // the session state — and saying nothing would leave a dead button.
      if (!r.ok) throw new Error(httpReason(r.status));
      epoch++;   // any answer still in flight belongs to the old thread
      // A sheet lives outside the log (it has a scrim on the body), so a reset
      // has to take it down before it clears the conversation under it.
      if (closeOpenSheet) closeOpenSheet();
      log.innerHTML = ''; turns = 0; paintThread(); welcome(); focusComposer();
    }).catch(function (err) {
      var m = addMessage('ai', null);
      m.bubble.className = 'bubble silent err-bubble';
      m.bubble.textContent = '';
      m.bubble.appendChild(el('p', 'err-line', 'Could not start a new conversation (' +
        err.message + '). Your thread is still here — nothing was lost.'));
      // The same remedy a failed TURN offers: the reader should not have to go
      // hunting for the button that just failed.
      var again = el('button', 'linkbtn again on-error', 'Try again');
      again.onclick = function () { m.msg.remove(); resetThread(); };
      m.bubble.appendChild(again);
    });
  }
  $('reset').onclick = resetThread;
  $('thread-explore').onclick = function () {
    var ex = log.querySelector('.explorer');
    if (!ex) return;
    // Scroll it to, and not past: the eyebrow that names it has to come with
    // it or the reader lands in a list of cards with no heading.
    ex.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  $('send').onclick = function () { send(); };
  $('q').addEventListener('input', resize);
  syncSend();   // the app opens on an empty field
  var hardKeyboard = window.matchMedia('(pointer: fine)').matches;
  $('q').addEventListener('keydown', function (e) {
    if (!hardKeyboard) return;   // on touch, Enter is a newline
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  });
})();
</script>
</body>
</html>`;
