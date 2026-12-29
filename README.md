# Sema demo

A self-contained, cross-platform chat application for
[`@hviana/sema`](https://www.npmjs.com/package/@hviana/sema) — a non-parametric,
instance-based reasoning system that answers by walking a graph of stored notes
rather than by sampling from trained weights.

The whole app is one binary: server, UI, and bootstrap. `npm:@hviana/sema` is
the only dependency.

## Run

```bash
deno task start      # http://127.0.0.1:8000
deno task dev        # same, with --watch
deno task update     # re-resolve @hviana/sema to the newest published release
```

On start it **opens your browser at that address** and prints where to go anyway
— all progress is shown in the browser, live:

```
  ┌──────────────────────────────────────────────────────────┐
  │  SEMA · a mind without weights                           │
  └──────────────────────────────────────────────────────────┘

  Open this in your browser:

      http://127.0.0.1:8000/

  Data directory  /path/to/data
  Stop the server Ctrl+C

  Trained memory  downloading — follow the progress at http://127.0.0.1:8000/
```

Opening the browser is strictly best-effort, via `xdg-open` / `open` / `start`.
If it fails for any reason — no launcher installed, a headless server, no
permission to spawn a process — the failure is swallowed and the banner above is
the fallback, exactly as before. Set `SEMA_NO_OPEN=1` to turn it off; the `dev`
task already does, so `--watch` restarts do not pile up browser tabs.

This matters most on Linux, where double-clicking a binary attaches no terminal
at all: the banner is invisible there, so without this the app looks like it did
nothing. Windows allocates a console for the compiled `.exe` and macOS opens the
binary in Terminal, so on those two the banner is visible either way.

The dependency is **pinned** (`npm:@hviana/sema@2.0.9`) and the lockfile is
disabled: which engine this app runs is written down where it can be read. Every
`compile:*` task re-resolves it too, so a binary you ship is never built against
a stale cached copy.

### What moved in 2.0.1

The conversation API, the `Store` probes, the corpus search, the store's file
names, the step shapes (`RationaleStep`, `RationaleItem`) and the structured
payloads this app reads are as they were. What changed is how the engine
decides, and with it what the rationale says:

| In the engine                                                                                                                                                 | Here                                                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Recall is licensed: it answers with what a stored note the question **asks for** leads to (`heldForm`), and no longer falls back to echoing the nearest one   | That note is drawn as a hop of the chain; the `recall-echo` provenance and its warning are gone                                                    |
| A lone precedent never answers; agreement takes at least two                                                                                                  | The "lent one note's answer" shape is gone                                                                                                         |
| What an answer leaves unexplained is asked again on its own, by a whole `think` nested inside `fuseAttention`                                                 | The ladder, the near misses and the refusals are read off the decision on the whole question; the nested ones stay in the trace                    |
| One route can put forward several candidates, and a candidate can be a **premise** — where the question starts from, not an answer (`decideGrounding`'s data) | A route's row speaks for the best of its candidates, and a premise is never described as an answer                                                 |
| Every candidate is judged before it is weighed                                                                                                                | `anchorNotAsked`, `notNamed`, `unexplained` and `unaskedAnswer` have a label and their reason in words, and the names they replaced were taken out |

### What moved since, up to 2.0.9

Again no step changed shape. The engine no longer concludes anything from where
its content cut fell, so what only told of the cut is no longer said: the
`split` move, and the `parent-fan-out` and `lateral-cone-limit` stops in the
data of `climbConsensus`. A `pivotStep` may now start from several notes, one
for each thing the answer names side by side, and its sentence says so.

A trained memory made before 2.0.9 opens and answers, but what it holds of the
company things keep was signed another way: train it again, and never go on
training it with this version.

## Build binaries

```bash
deno task compile            # quick local build → dist/sema-demo
deno task compile:all        # the release set: wipes dist/, then builds all five

deno task compile:linux-x64      # → dist/sema-demo-linux-x64
deno task compile:linux-arm64    # → dist/sema-demo-linux-arm64
deno task compile:macos-x64      # → dist/sema-demo-macos-x64
deno task compile:macos-arm64    # → dist/sema-demo-macos-arm64
deno task compile:windows-x64    # → dist/sema-demo-windows-x64.exe
```

`compile` is the unlabelled convenience build for the machine you are on — the
same bytes as that machine's labelled target, just named `dist/sema-demo`. It is
**not** part of `compile:all`, which clears `dist/` first so a release directory
holds exactly the five named binaries and never a stale sixth left over from an
earlier `compile`.

## The trained memory

Sema keeps its knowledge _as knowledge_ — a content-addressed graph on disk, not
weights. This demo uses the pre-trained store published at
[`hviana/sema-trained-v1`](https://huggingface.co/buckets/hviana/sema-trained-v1)
(~12 GB): a `.sqlite` file holding the content-addressed DAG, plus
`.content.vec` (node gists) and `.halo.vec` (the distributional halo index). The
store is **layered**: everything re-derivable from the nodes, edges, wholes and
halos lives in a second file, `.derived.sqlite`, beside the base, and it is
published current. `SQliteStore` derives them all from one **stem** path, so
they sit together and keep their published names.

### How it is validated

Nothing about the data is hardcoded — not the file names, not their sizes, not
how many there are. The bucket's own listing is the source of truth on every
start, and the stem is discovered from whichever `.sqlite` file it publishes —
the **base** one: a layered store publishes two names ending in `.sqlite`, and
taking `sema.derived.sqlite` for the stem would send the store looking for a
`sema.derived.content.vec` that nobody published.

What was downloaded is recorded in `manifest.json` beside the data (name, size,
content hash, and whether the transfer finished). Comparing that manifest to the
live listing tells the four cases apart:

| On disk                                    | Result                                                                 |
| ------------------------------------------ | ---------------------------------------------------------------------- |
| Manifest matches the listing, size agrees  | used as-is, no download                                                |
| Transfer never finished                    | **resumed** via HTTP range request                                     |
| Bucket republished the file (hash changed) | re-fetched **from zero** — resuming would splice two versions together |
| Files with no manifest                     | trusted only if the size matches exactly, else re-fetched              |

A session writes nothing to the memory: opened, questioned, browsed, searched
and closed, all four files come back byte for byte as they were — so the size
test holds on every later start.

If the bucket is unreachable, a fully-validated local copy still starts offline;
an incomplete one fails loudly rather than opening a truncated store.

The server binds its port _before_ downloading, so the browser is the place you
watch the transfer rather than a dead port. The download screen shows the
percentage, bytes, a live throughput graph, speed and ETA, plus a row per file
with its own state — queued, in flight, or done — and, when a file is being
fetched again, _why_ (republished upstream, unverified, or resuming). If it
fails, the error card keeps the progress on screen and offers **Try again**,
which resumes rather than restarting.

Data lives next to the executable for a compiled binary, and in `./data` when
running from source.

### Environment

| Variable             | Effect                                              |
| -------------------- | --------------------------------------------------- |
| `PORT` / `HOST`      | listen address (default `127.0.0.1:8000`)           |
| `SEMA_DATA_DIR`      | where the trained memory lives                      |
| `SEMA_SKIP_DOWNLOAD` | trust whatever is on disk; never contact the bucket |
| `SEMA_NO_OPEN`       | do not open a browser on start                      |

`SEMA_SKIP_DOWNLOAD` is for developing against a small store you trained
yourself — point `SEMA_DATA_DIR` at it and the bootstrap is bypassed entirely.

## What the UI does

- **Every answer is signed.** _Sema_ is Greek for a sign, so each answer carries
  a seal, engraved from its own trace and from nothing else, clockwise from the
  top: a ray for each row of the trace, and a ring around the rows that ran
  inside another, one step further out for each level. The same steps engrave
  the same seal, always, and two different answers do not look alike. An answer
  is stamped in solid vermilion; a silence leaves the outline and no ink. While
  the engine works, the rays of the seal to come go round in its place.

- **The seal opens into an instrument.** At the head of the explanation it is
  the same drawing with the five kinds of work told apart and counted. Point at
  a ray or a ring (tap, on a phone) and the words beside it say what that step
  was, while the steps whose output it used stay lit; hold it with a click and
  it leads to the same step in the trace. On a wide screen the small seal
  travels over the fold and becomes the large one, because they are one thing.

- **The memory is drawn at its real size.** The disc on the welcome screen is a
  stated number of notes per point ("each point is 50 of its notes"), packed by
  the golden angle, and the red points stand for the notes listed under it —
  point at a line and its point answers. The disc makes way for text: no black
  point is drawn where a line of words runs, the letters of the title keep a
  halo of paper, and it sets behind the line the index begins at. Which way up
  it is means nothing, so it turns like a dial until the red points stand clear
  of the words, and turns again when other examples are shown. During the first
  download it is the progress figure, filling outward, with the points arriving
  now in vermilion at its edge. It draws only when something changes, because
  the engine is reasoning on the same CPU.

- **Words keep their identity when they move.** The question you send rises out
  of the box, or off the line of the index you picked, into its place in the
  conversation. It is the same text in the same face, so it is shown to be.

- **The typeface says who is speaking.** Serif is verbatim: what you typed (it
  leans), what Sema answered, what a stored note says (they stand upright). Sans
  is the interface talking about those words. Monospace is kept for the engine's
  own raw records. There are no bubbles, and a reply is set as large as its own
  length allows: a bare number fills the page, a paragraph is a paragraph. It
  arrives whole and is never typed out, because it was never sampled a token at
  a time. Newsreader and Instrument Sans travel inside the binary
  (`src/fonts.ts`, served from `/fonts/`), so the page is set the same offline
  and on every machine; other scripts use the reader's own fonts, upright, never
  with a faked slant.

- **Two sides: paper is what was said, night is what happened inside.** The
  explanation is dark in both themes. Every colour is a `light-dark()` pair, so
  the panel changes sides with `color-scheme: dark` and nothing else. It opens
  where there is room: beside the conversation from 1100px, in the flow under
  its answer below that, and as a sheet from the bottom edge on a phone. A
  window that crosses a boundary while it is open takes the panel with it, focus
  included. Its own header, with what it is and the way to close it, stays in
  reach all the way down the trace. One is open at a time, and Escape closes it.

- **One accent, and it means one thing.** Vermilion marks what the engine did. A
  failure is never drawn in it: an error is the page turned over, paper letters
  on ink. The status mark in the header is a disc, a ring or a cross, so it does
  not rest on hue either.

- **The scale is in `rem`, so the interface belongs to the reader.** Type, space
  and the 44px touch minimum are all expressed against the root font size, so a
  reader who has raised their default gets a larger _interface_ rather than
  larger text in boxes built for smaller text. Checked at a 20px root from 320
  to 1440px wide, with the explanation open.

- **One left edge and one right edge.** Header, welcome, explorer, conversation
  and composer share one `.wrap`; the words of the conversation start one margin
  in, and the seal stands in that margin. Prose keeps its own cap in `ch` or
  `em`. Because the conversation scrolls and the two bands around it do not, a
  classic scrollbar takes its width out of exactly one of the three; the
  scroller reserves that gutter always, and the others reserve the same width
  from a `--sbw` measured at startup, 0 where scrollbars overlay. The short
  dimension counts as much as the wide one: **a phone in landscape is 740×360 —
  wider than any phone breakpoint and shorter than any of them account for** —
  so the sheet, the header, the hero and the composer key off height too.

- **The keyboard is not the viewport.** `interactive-widget=resizes-content` is
  Android-only and `100dvh` tracks retracting browser chrome, not the on-screen
  keyboard — so on iOS the composer went under it, with nothing able to scroll
  it back: the page does not scroll, and the composer is a _sibling_ of the
  scroller rather than inside it. A `visualViewport` listener writes the real
  height into `--vvh`, and the field caps itself at a share of that height so
  what you are typing can never be pushed off the bottom edge.

- **Multi-turn chat.** Each browser session gets its own `Conversation`, so
  follow-up turns are answered in context. Because Sema is given the _whole_
  thread, an earlier turn can still shape a later answer — ask `137*24`, then
  ask something it holds nothing about, and the arithmetic path answers over the
  accumulated context instead of staying silent. From the second turn on, the
  composer says so plainly ("Sema is also reading the 2 earlier turns in this
  thread, so answers can drift"). Starting over is the header's job and is
  labelled there, once — the bar used to carry a second, differently-named
  button for the same action. What is genuinely out of reach once a conversation
  has started is the training data, scrolled above every turn, so that is what
  the bar offers instead.
- **Any script, either direction.** This store is heavily multilingual, so every
  element holding stored or typed text carries `dir="auto"` — Arabic, Sindhi and
  N'Ko lay out right-to-left while their Latin siblings do not. Counts are
  grouped with `toLocaleString("en-US")` rather than the browser's locale, so
  325,615 never renders as "325.615" inside an English sentence.
- **Explore the training data.** Search the store for the experience pairs it
  actually holds — see [below](#exploring-the-training-data). Clicking a result
  asks Sema that very context, so the examples on offer are always real ones
  drawn from this store rather than hardcoded guesses.
- **"Why this answer?"** — the structure, drawn. Sema reports a _rationale_ of
  every mechanism it ran (238 steps is ordinary), and that rationale is a
  **graph**: each step carries the mechanism it ran _inside_ (`parent`) and the
  earlier steps whose output it consumed (`dependsOn`). Bucketing all of it
  under five headings — which is what this panel used to do — is short and says
  nothing, because a bucket is a category, not a step: the reader never sees
  what led to what. The structure _is_ the explanation, so the panel draws it.

  The test the panel is held to: **delete every sentence from it and the picture
  must still read.** A relation that is only asserted in prose is a relation the
  design failed to show.

  **Where the answer came from.** The flow leads, because it is what was asked.
  One unbroken line runs from your words to the answer, with a point on it for
  each real place in the graph, read back verbatim. The first is your own text
  with every piece the store recognised painted onto it _in place_, at the real
  byte offsets the engine reported, in three states: the stretch that **carried
  the answer**, wording it merely **holds**, and wording it holds whose
  continuation **answers a different question**. Reading and walking are one
  place, so they are drawn as one; printing the question twice, two hundred
  pixels apart, told the reader they were two.

  **Each mechanism gets its own silhouette**, because they are not the same
  thing happening:

  | the engine did                 | the picture does                                                                                                                                          |
  | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | followed a learnt connection   | point → arrow → point, the arrow carrying the move and its cost                                                                                           |
  | derived through a second fact  | the same, one point per hop                                                                                                                               |
  | completed a phrase it had seen | both strings on one left edge, the shared opening **solid** and the rest of the note **faded** — you see your text _being_ the start of that note         |
  | answered from agreement        | one drawn line per stored note, each starting at its own row and all meeting the single point the next arrow leaves from                                  |
  | voted by precedent             | the same funnel, over the stored notes most like your question that carry the answer — titled "_9 of 11_" when some carried another one and lost the vote |
  | worked out a sum               | an `=` and a value, and no line to follow — a shape that cannot be mistaken for a walk between two notes, because it is not one                           |
  | said nothing                   | no chain at all, and the near misses shown against your own words with the stretch they share **solid**                                                   |

  Blur the text out and those seven are still distinguishable. That is the
  point.

  The precedent shape is drawn from the notes the engine itself names as the
  voters (`bindPrecedent`), and only when the answer came by the route that lets
  them vote: a precedent that ran on a losing route stays in the trace and out
  of the chain. The count of _other ways of asking that reach this answer_
  changes what it claims with the route: on most answers it shows the answer
  does not rest on one note; on one recalled backwards — from what the question
  was taught to follow — none of those notes took part, so it says only that the
  answer exists in memory, without the reassuring tick.

  **What it weighed.** One line: how many ways of answering it had, which one it
  took, and what that cost, with one mark for each route under it, sorted by how
  it came out. The engine's full cost ladder — read from its own
  `decideGrounding` payload rather than scraped out of prose — is one click
  below, because it is the most technical content in the panel and it measured
  38–49% of the panel's height when it was an act of its own. Two different
  numbers live on that ladder and get two different marks: a route that actually
  ran has a **cost**, drawn as a filled length; a route that did not has a
  **floor** — the cheapest it could ever have come out at — drawn as a tick
  across an empty line. Plotting both as filled bars is how a panel ends up
  showing the winning route with the longest bar directly under a heading saying
  the cheapest wins. A cost, never a confidence — and when only one route
  reached an answer at all, the panel says no contest was recorded, because an
  uncontested win is not a wide one. A **close call** is flagged only when the
  runner-up answered something _else_: one that reached the same answer by
  another route, at almost the same cost, corroborates the answer rather than
  threatening it.

  **Below that, on demand:** what it recognised in your text (the counts, and a
  chip per piece that lights that exact range when you point at it — tap, on a
  phone, because a relation that only exists on hover does not exist where most
  people read); the approaches it ruled out; and **the complete trace** — every
  step, indented by the mechanism it ran inside, in the engine's own order, with
  a mark for the kind of work and `←12` for the step whose output it consumed.
  Nothing is grouped away; a run of identical steps in the same place is shown
  once with its count, and the panel says when it is.

  Every step gets a plain sentence saying what it contributed, whether it
  succeeded or gave up. A route that found a candidate and **refused** it — the
  closest note being another case of the same kind, a precedent nothing
  licenses, an answer to a question you did not ask — is never told as "produced
  nothing": its sentence is the reason the engine noted, which on a silent turn
  is the whole explanation. Sema's exact note and the spans each step consumed
  are the auditable record and are always in the page, but they sit behind one
  **"Show Sema's own notes"** switch — printed inline they put a cost float on
  every row, and the sentence above already says what happened. Turn it on and
  `pool independent regions' evidence for a shared anchor (sum, not shortest
  path) (cost 0.0388)`
  appears one line under its plain reading, _"Separate parts of your question
  pointed at the same note, so it added their evidence together rather than
  trusting any one of them"_.

  A sentence never merely restates its own label — where the label names the
  action, the sentence says why that action mattered. Where the note carries
  real numbers they are carried through: _"6 of the 12 parts of your question
  pointed at the same stored note"_, _"111 different continuations could have
  followed here"_.

  No label in the panel borrows Sema's vocabulary — no _grounding_, _resonance_,
  _schema_, _extraction_, _derivation_. `castSchema` reads "Applying a pattern
  it learnt", `liftAnswer` reads "Separating the answer from how you asked",
  `roleRefused` reads "Rejecting a familiar word in an unfamiliar place".
  Nothing has to be learnt to follow the story, and the exact terms stay one
  line below it. **Every** step name the engine can emit has one: the table is
  checked against the names in the installed engine rather than against the ones
  that happened to come up, so a step nobody has seen yet still arrives in
  words. All ninety-two of them: the 76 the engine writes as literals, the two
  names composition enters under (`cover` with nothing in hand, `compose` with
  pieces already), the two a response is entered under, the refusal the graph
  search reports by hand, and the thirteen **moves** — `axiom`, `follow-edge`,
  `concept-hop`, `voice`, `splice-connector`, `split`, `fuse`, `recompose`,
  `derive-through`, `bridge`, `pool-vote`, `ground`, `step` — which a chain's
  own steps are named after, and which no list of literals contains.

  The reading of the rationale lives in its own file, `src/explain.ts`, apart
  from the inference in `src/mind.ts`: what the engine did and what we say about
  it are two different jobs, and keeping them apart is what stops the
  explanation from quietly becoming a second opinion about the answer.

### Failure and recovery

A failed turn is never a dead end. The chat parses the response as text before
JSON, so a plain 404 reads as _"That part of the server is missing (404)"_
rather than _"Unexpected token 'N'"_; an unreachable server says so and points
at the terminal. The explorer speaks the same language for the same status — a
bare `HTTP 503` reached the reader there until it was pointed at the same
translation the chat uses. Every failed turn carries **Try again**, which
removes the dead turn and re-asks the same question — and puts back whatever you
had typed into the composer in the meantime, since the composer is focused after
every failure.

A turn that failed does not end by saying the memory is ready. Every turn used
to finish by writing `ready` into the header, including the one whose whole
error message was _"The trained memory is not open yet"_; now a failure asks the
server what its state is instead of asserting one.

**Send is lit only when there is something to send.** The field is empty when
the app opens, with the caret already in it, and a full-accent button that
answers a click with nothing is a lie about what the app is waiting for.

Motion respects `prefers-reduced-motion`: every entrance is dropped, along with
the disc's bloom and its answer to the pointer, while the marks that say work is
in flight stay and breathe in place — they are the only signal of it.

### Accessibility

Colours are not chosen by eye. Every text node in the running page — welcome,
conversation, and a fully expanded explanation, about 1,100 in all — is measured
against its ground and checked at WCAG AA (4.5:1, or 3:1 for large text), in
both themes. Vermilion therefore comes in two: `--accent` for marks,
`--accent-ink`, a step deeper, for the few words set in it.

What announces itself is what changed: each reply is its own live region, along
with the download card and the explorer's result line. The log as a whole is not
one — it holds the entire welcome screen, which would have been read out on
arrival and again after every reset. Every control takes a visible 2px focus
ring under keyboard focus — verified by dispatching real Tab presses and reading
the ring off `document.activeElement`, since a programmatic `.focus()` never
triggers `:focus-visible`. A skip link, first in the tab order, jumps past the
explorer and one disclosure per answered turn straight to the question box.

On a phone the explanation is a sheet over a scrim, so it says so: `role`
`dialog`, `aria-modal`, and everything behind it — the conversation, the header,
the composer — marked `inert` while it is open, released when it closes. The
sheet itself hangs from the body, because inside the conversation it would
inherit that same `inert` and nothing in it could be tapped. A scrim that is
modal only to the eye lets Tab walk out of the sheet into controls nobody can
see. The boot card is no longer one live region either: what is announced is the
phase, not the figure, the meter, the counters and the file list being rewritten
several times a second for the length of a multi-gigabyte download.

**A finger is not a mouse, and that is a fact about the pointer, not about how
wide the window is.** The 44px minimum is relaxed by `@media (pointer: fine)`
rather than by a width, so it still holds on a tablet and on a phone in
landscape — and it is relaxed on the **token**, not as an exception on one
control, so every control relaxes together and the rule is true rather than
merely stated. No affordance exists only on hover. For the same reason **Enter
sends only where there is a key to hold with it** — a soft keyboard has no
Shift+Enter, so on touch Enter opens a new line, the send button sends, and the
line explaining the keyboard is hidden by the same pointer query that governs
the behaviour, not by a width that disagrees with it.

**Nothing you have typed is ever discarded.** Tapping a note in the explorer
asks Sema about it — unless the composer already holds a draft, in which case it
loads the question and waits, because on a phone the whole row is what you drag
past while scrolling. The explorer survives the first question too: the pitch
above it retires, the instrument does not.

## Exploring the training data

A trained "experience pair" is literally one continuation edge in the DAG: the
`src` node is the context that was deposited, the `dst` node is what Sema learnt
follows it. `GET /api/explore?q=…&limit=…` reads them back.

It builds **no index of its own**, and it keeps no search of its own either: the
search is the engine's — `searchCorpus`, and `searchCorpusText` for the text
case — and it makes the same move `recognise()` makes, over the store's own
structure and the indexes already in it. It perceives the query into a
content-defined tree, content-addresses those chunks against the store's
content-address index, and climbs to the edge-bearing contexts above them.
Contexts are weighted by how much query content reached them, so a whole clause
outranks a stray character.

Cost is set by how much of the _query_ resolves, never by the size of the store.
Every stage is bounded:

| Bound            | Value                                                         |
| ---------------- | ------------------------------------------------------------- |
| Results          | `limit`, hard-capped at 24                                    |
| Preview per side | 220 bytes via `bytesPrefix`, so one huge node cannot dominate |

The search's own limits are the engine's, and live with it.

**What this is and is not.** It is exact content addressing, not fuzzy keyword
search. A query returns pairs when it shares genuinely chunk-aligned content
with a stored note; an arbitrary mid-word fragment often resolves to nothing,
and the honest answer there is "nothing matched". That is why the field also
**browses**: a browse reads real pairs out of the store, striding the id space
from a caller's own offset, and that is what the welcome screen shows on load.

Searches run through the same serialisation queue as chat, because the perceive
and the climb must not interleave with an inference in flight. The store is only
ever read — the explorer never writes or trains.

Measured on the published store (15.7M nodes, 325,615 learnt contexts, 2.5 GB
SQLite): searches return in **1–5 ms**, browsing in ~4 ms, at ~140 MB RSS.

## A note on scope

Sema here is trained on a **limited, finite set of notes** — it has no broad,
open-world knowledge. When nothing it holds bears on your question it returns
nothing, and the UI says so plainly. That is the design: it never fills a gap by
guessing.

One caveat worth knowing: Sema carries the entire thread as conversation
context. On a sparsely trained store, long threads can bleed earlier answers
into later ones; "Start a new conversation" resets the context.

## Licence

`@hviana/sema` is released under the PolyForm Noncommercial License 1.0.0.
Commercial use requires a separate paid licence — see the package's
`COMMERCIAL-LICENSE.md`.

The typefaces embedded in `src/fonts.ts`, Newsreader and Instrument Sans, are
licensed under the SIL Open Font License 1.1; their copyright notices are at the
head of that file.
