import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteData } from "@/data/siteData";
import { initVisitorNetwork, trackLinkClicks, trackPageView } from "@/lib/analytics";
import {
  greeting,
  museumIntro,
  museumWorks,
  now,
  CASE,
  anchorOrder,
  dilemma,
  evidence,
  messages,
  modeLabel,
  speakerName,
  vision as baseVision,
  works as baseWorks,
} from "./data";
import type { AnchorId, DialogueMode, Message, Speaker } from "./data";
import { currentVariant, variantOverrides } from "./variants";
import { cases, getCase, getMuseumCase, museumCases } from "./cases";
import type { CaseFigure, CaseFinding, CaseStudy, MuseumCase, Study } from "./cases";

// Apply the page variant (/vision/ = dialogue, /portfolio/ = STEM).
const overrides = variantOverrides[currentVariant()];
const vision = overrides.vision ?? baseVision;
const works = overrides.worksOrder
  ? overrides.worksOrder.map((id) => baseWorks.find((w) => w.id === id)).filter((w): w is (typeof baseWorks)[number] => !!w)
  : baseWorks;

const EASE = [0.22, 1, 0.36, 1] as const;

function useMediaQuery(query: string) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const on = () => setMatch(mql.matches);
    mql.addEventListener("change", on);
    return () => mql.removeEventListener("change", on);
  }, [query]);
  return match;
}

// ------------------------------------------------------------- playback ---
// Each message is one step. Phones get a shorter conversation.
const phoneMessages = messages.filter((m) => !m.hideOnPhone);
const messageStep = (i: number) => i + 1;

// Short names for the narrow rail; the full ICALT '26 name is the tooltip.
const modeShort: Record<DialogueMode, string> = { mediation: "Mediation", affective: "Affective", deliberative: "Deliberative" };

// Consecutive messages sharing a phase form one block on the vertical mode rail.
const phasesOf = (list: Message[]) => list.reduce<{ mode: DialogueMode; from: number; to: number }[]>((acc, m, i) => {
  const last = acc[acc.length - 1];
  if (last && last.mode === m.phase) last.to = i;
  else acc.push({ mode: m.phase, from: i, to: i });
  return acc;
}, []);

function usePlayback(list: Message[], reduced: boolean, started: boolean) {
  const STEPS = list.length;
  const [step, setStep] = useState(reduced ? STEPS : 0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!started) return;
    if (reduced || step >= STEPS) {
      setTyping(false);
      return;
    }
    setTyping(true);
    // A slightly longer pause before the agent speaks.
    const wait = step === 0 ? 700 : list[step].speaker === "agent" ? 1700 : 1100;
    const id = window.setTimeout(() => setStep((s) => s + 1), wait);
    return () => window.clearTimeout(id);
  }, [step, reduced, started, STEPS, list]);

  // Switching between the full and the phone conversation restarts it cleanly.
  useEffect(() => setStep((s) => Math.min(s, STEPS)), [STEPS]);

  return { step, typing, done: step >= STEPS, replay: () => setStep(0), skip: () => setStep(STEPS) };
}

// --------------------------------------------------------------- pieces ---

function Avatar({ speaker, size = 30 }: { speaker: Speaker; size?: number }) {
  return (
    <span className="av" data-speaker={speaker} style={{ width: size, height: speaker === "agent" ? size * 0.78 : size }} aria-hidden="true">
      {speaker === "agent" ? (
        <span className="av__screen" />
      ) : (
        <>
          <span className="av__eye" />
          <span className="av__eye" />
        </>
      )}
    </span>
  );
}

type Activate = (id: AnchorId, how: "hover" | "press", el?: HTMLElement) => void;

function Anchor({
  id,
  active,
  onActivate,
  className = "",
  children,
}: {
  id: AnchorId;
  active: AnchorId | null;
  onActivate: Activate;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      className={`anchor ${className}`}
      data-anchor={id}
      data-mode={evidence[id].mode}
      data-active={active === id || undefined}
      aria-pressed={active === id}
      aria-label={`${evidence[id].tag}: ${evidence[id].title}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && onActivate(id, "hover", e.currentTarget)}
      onFocus={(e) => onActivate(id, "hover", e.currentTarget)}
      onClick={(e) => onActivate(id, "press", e.currentTarget)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onActivate(id, "press", e.currentTarget);
        }
      }}
    >
      {children}
    </div>
  );
}

function Tag({ id }: { id: AnchorId }) {
  return (
    <span className="tag" data-mode={evidence[id].mode}>
      {evidence[id].tag}
    </span>
  );
}

function Bubble({ m, active, onActivate }: { m: Message; active: AnchorId | null; onActivate: Activate }) {
  const body = (
    <div className="bubble">
      <p className="bubble__text">
        <span className="sr-only">{speakerName[m.speaker]}: </span>
        {m.text}
      </p>
      <p className="bubble__move" data-tagged={m.anchor ? true : undefined}>
        <span className="bubble__type">{m.move}</span>
        {m.anchor && <Tag id={m.anchor} />}
      </p>
    </div>
  );
  return (
    <motion.li
      className="msg"
      data-speaker={m.speaker}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <Avatar speaker={m.speaker} />
      {m.anchor ? (
        <Anchor id={m.anchor} active={active} onActivate={onActivate} className="anchor--bubble">
          {body}
        </Anchor>
      ) : (
        body
      )}
      <span className="msg__mode" data-mode={m.mode} title={modeLabel[m.mode]} aria-label={modeLabel[m.mode]} />
    </motion.li>
  );
}

function Chat({ active, onActivate, reduced, phone }: { active: AnchorId | null; onActivate: Activate; reduced: boolean; phone: boolean }) {
  const list = phone ? phoneMessages : messages;
  const phases = useMemo(() => phasesOf(list), [list]);
  // Start the conversation once it is on screen (on phones it sits below the intro).
  const chatRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const el = chatRef.current;
    if (!el || started) return;
    if (!("IntersectionObserver" in window)) return setStarted(true);
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && setStarted(true), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [started]);
  const { step, typing, done, replay, skip } = usePlayback(list, reduced, started);
  const nextIdx = !done && typing ? list.findIndex((_, i) => messageStep(i) === step + 1) : -1;
  const nextSpeaker = nextIdx >= 0 ? list[nextIdx].speaker : null;

  return (
    <div className="chat" ref={chatRef} data-dim={active ? true : undefined}>
      <div className="chat__bar">
        <div className="chat__people" aria-hidden="true">
          {(["green", "pink", "lilac", "agent"] as Speaker[]).map((s) => (
            <Avatar key={s} speaker={s} size={22} />
          ))}
        </div>
        <p className="chat__meta">3 participants and an AI agent</p>
        <button type="button" className="chat__ctl" onClick={done ? replay : () => (setStarted(true), skip())}>
          {done ? "Replay" : "Skip"}
        </button>
      </div>

      <Anchor id="games" active={active} onActivate={onActivate} className="anchor--dilemma">
        <div className="dilemma">
          <p className="dilemma__text">{dilemma}</p>
          <Tag id="games" />
        </div>
      </Anchor>

      <Anchor id="modes" active={active} onActivate={onActivate} className="anchor--modes">
        <p className="modes__head">
          Dialogue mode <Tag id="modes" />
        </p>
      </Anchor>

      <ol className="chat__list" aria-label="Conversation">
        {phases.map((p) => {
          if (messageStep(p.from) > step) return null;
          return (
            <li key={p.from} className="phase" data-mode={p.mode}>
              <ol className="phase__msgs">
                {list.slice(p.from, p.to + 1).map((m, j) => {
                  const i = p.from + j;
                  return (
                    <Fragment key={i}>
                      {messageStep(i) <= step && <Bubble m={m} active={active} onActivate={onActivate} />}
                    </Fragment>
                  );
                })}
              </ol>
              <motion.div
                className="phase__rail"
                aria-label={modeLabel[p.mode]}
                title={modeLabel[p.mode]}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, ease: EASE }}
                onClick={(e) => onActivate("modes", "press", e.currentTarget)}
              >
                <span className="phase__label">{modeShort[p.mode]}</span>
              </motion.div>
            </li>
          );
        })}
        <AnimatePresence>
          {nextSpeaker && (
            <motion.li
              key={`typing-${step}`}
              className="msg msg--typing"
              data-speaker={nextSpeaker}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              aria-hidden="true"
            >
              <Avatar speaker={nextSpeaker} />
              <span className="typing">
                <i />
                <i />
                <i />
              </span>
            </motion.li>
          )}
        </AnimatePresence>
      </ol>
    </div>
  );
}

function EvidenceCard({ id }: { id: AnchorId }) {
  const e = evidence[id];
  return (
    <motion.article
      key={id}
      className="ev"
      data-mode={e.mode}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: EASE }}
    >
      <p className="ev__venue">{e.venue}</p>
      <h3 className="ev__title">{e.title}</h3>
      <p className="ev__finding">{e.finding}</p>
      {e.links.length > 0 && (
        <p className="ev__links">
          {e.links.map((l) => {
            const ext = l.href.startsWith("http");
            return (
              <a key={l.href} href={l.href} className="link" {...(ext ? { target: "_blank", rel: "noreferrer" } : {})}>
                {l.label} <span aria-hidden="true">{ext ? "↗" : "›"}</span>
              </a>
            );
          })}
        </p>
      )}
    </motion.article>
  );
}

function TagIndex({ active, onActivate }: { active: AnchorId | null; onActivate: Activate }) {
  const find = (id: AnchorId) => document.querySelector<HTMLElement>(`.chat [data-anchor="${id}"]`) ?? undefined;
  return (
    <ul className="tindex" aria-label="Research behind the conversation">
      {anchorOrder.map((id) => (
        <li key={id}>
          <button
            type="button"
            className="tag tag--button"
            data-mode={evidence[id].mode}
            aria-pressed={active === id}
            onPointerEnter={(e) => e.pointerType === "mouse" && onActivate(id, "hover", find(id))}
            onClick={() => onActivate(id, "press", find(id))}
          >
            {evidence[id].label}
          </button>
        </li>
      ))}
    </ul>
  );
}

/** Vision sentence; *trace* / *shape* get the headline's highlight colours, **word** is bold. */
function VisionText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((part, i) => {
        if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part.startsWith("*")) {
          const word = part.slice(1, -1);
          return (
            <mark key={i} className="hl-word" data-mode={/^trac/i.test(word) ? "tracing" : "shaping"}>
              {word}
            </mark>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

// ------------------------------------------------------------- headline ---

function Headline({ force }: { force: "tracing" | "shaping" | null }) {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [word, setWord] = useState<"tracing" | "shaping">("tracing");
  const [paused, setPaused] = useState(false);
  const shown = force ?? word;

  useEffect(() => {
    if (reduced || paused || force) return;
    const id = window.setInterval(() => setWord((w) => (w === "tracing" ? "shaping" : "tracing")), 3000);
    return () => window.clearInterval(id);
  }, [reduced, paused, force]);

  return (
    <h1 className="hl" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <span className="sr-only">Tracing and shaping how we think together.</span>
      <span aria-hidden="true" className="hl__visual">
        <span className="hl__box" data-word={shown}>
          <span className="hl__sizer">
            <span>Tracing</span>
            <span>Shaping</span>
          </span>
          <AnimatePresence initial={false}>
            <motion.span
              key={shown}
              className="hl__word"
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              exit={{ y: "-105%" }}
              transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
            >
              {shown === "tracing" ? "Tracing" : "Shaping"}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className="hl__tail">how we think together.</span>
      </span>
    </h1>
  );
}

// ----------------------------------------------------------- case study ---

/** Current location hash, kept in sync with navigation. */
function useHash() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const on = () => setHash(window.location.hash);
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return hash;
}

function Figure({ f }: { f: CaseFigure }) {
  return (
    <figure className="case__figure">
      <img src={f.src} alt={f.alt} loading="lazy" />
      <figcaption>{f.caption}</figcaption>
    </figure>
  );
}

/** Numbered takeaways, each with an optional figure. */
function Findings({ list, H = "h3" }: { list: CaseFinding[]; H?: "h3" | "h4" }) {
  return (
    <ol className="case__findings">
      {list.map((f) => (
        <li key={f.title}>
          <H className="case__finding-title">{f.title}</H>
          <p>{f.text}</p>
          {f.figure && <Figure f={f.figure} />}
        </li>
      ))}
    </ol>
  );
}

/** One study: method, findings, paper links. `H` is the section heading level. */
function StudyBody({ s, H }: { s: Study; H: "h2" | "h3" }) {
  return (
    <>
      <section className="case__section">
        <H className="case__heading">Research methods</H>
        <dl className="case__method">
          {s.method.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
        {s.methodFigure && <Figure f={s.methodFigure} />}
      </section>

      <section className="case__section">
        <H className="case__heading">Key findings</H>
        <Findings list={s.findings} H={H === "h2" ? "h3" : "h4"} />
      </section>

      {s.links.length > 0 && (
        <p className="case__links">
          {s.links.map((l) => (
            <a key={l.href} href={l.href} className="btn" target="_blank" rel="noreferrer">
              {l.label} ↗
            </a>
          ))}
        </p>
      )}
    </>
  );
}

interface CaseEntry {
  id: string;
  title: string;
  short: string;
  meta: { label: string; value: string }[];
}

/** Shared frame of a case page: title, overview, body, details, previous/next. */
function CasePage({ entry, all, back, paper, children }: { entry: CaseEntry; all: CaseEntry[]; back: { href: string; label: string }; paper?: string; children: ReactNode }) {
  const i = all.findIndex((c) => c.id === entry.id);
  const prev = all[(i - 1 + all.length) % all.length];
  const next = all[(i + 1) % all.length];

  return (
    <motion.main
      id="top"
      key={entry.id}
      className="case"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      <a href={back.href} className="case__back">
        <span aria-hidden="true">‹</span> {back.label}
      </a>
      <h1 className="case__title">{entry.title}</h1>
      <section className="case__short" aria-labelledby="case-short">
        <h2 id="case-short">Overview</h2>
        <p>{entry.short}</p>
      </section>

      {children}

      <section className="case__about" aria-label="About this project">
        {paper && <p className="case__paper">{paper}</p>}
        <dl className="case__meta">
          {entry.meta.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <nav className="case__nav" aria-label="More case studies">
        {prev.id !== next.id && (
          <a href={CASE(prev.id)}>
            <span className="case__nav-label">Previous</span>
            {prev.title}
          </a>
        )}
        <a href={CASE(next.id)} className="case__nav-next">
          <span className="case__nav-label">Next</span>
          {next.title}
        </a>
      </nav>
    </motion.main>
  );
}

function CaseView({ study }: { study: CaseStudy }) {
  const multi = study.studies.length > 1;
  return (
    <CasePage entry={study} all={cases} back={{ href: "#work", label: "All projects" }} paper={multi ? undefined : study.studies[0].paper}>
      {study.studies.map((s, n) =>
        multi ? (
          <section key={s.label} className="case__study" aria-labelledby={`study-${n + 1}`}>
            <p className="case__study-label">
              Study {n + 1} · {s.label}
            </p>
            <h2 id={`study-${n + 1}`}>{s.question}</h2>
            <p className="case__study-paper">{s.paper}</p>
            <StudyBody s={s} H="h3" />
          </section>
        ) : (
          <StudyBody key={s.label} s={s} H="h2" />
        ),
      )}
    </CasePage>
  );
}

function MuseumCaseView({ item }: { item: MuseumCase }) {
  return (
    <CasePage entry={item} all={museumCases} back={{ href: "#museum", label: "At the museum" }}>
      <section className="case__section case__prose">
        <h2 className="case__heading">The Problem</h2>
        <p>{item.problem}</p>
      </section>
      <section className="case__section case__prose">
        <h2 className="case__heading">Design Approach</h2>
        {item.approach.map((b) => (typeof b === "string" ? <p key={b}>{b}</p> : <Figure key={b.src} f={b} />))}
      </section>
      <p className="case__links">
        <a href={item.demo} className="btn" target="_blank" rel="noreferrer">
          Demo ↗
        </a>
      </p>
    </CasePage>
  );
}

/** A sideways-scrolling row of cards: arrow buttons move it one card at a time. */
function useCardRow(reduced: boolean) {
  const [el, ref] = useState<HTMLUListElement | null>(null);
  const [edge, setEdge] = useState({ atStart: true, atEnd: false });
  useEffect(() => {
    if (!el) return;
    const update = () =>
      setEdge({ atStart: el.scrollLeft <= 4, atEnd: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [el]);
  const move = (dir: 1 | -1) => {
    const [a, b] = el?.children ?? [];
    if (!el || !a || !b) return;
    const step = b.getBoundingClientRect().left - a.getBoundingClientRect().left;
    el.scrollBy({ left: dir * step, behavior: reduced ? "auto" : "smooth" });
  };
  return { ref, move, ...edge };
}

/** Related publications: always open on wider screens, a tap-to-open list on phones. */
function PubsBox({ phone, count, children }: { phone: boolean; count: number; children: ReactNode }) {
  if (phone)
    return (
      <details className="wcard__pubs">
        <summary>
          <h3>Related Publications ({count})</h3>
        </summary>
        {children}
      </details>
    );
  return (
    <div className="wcard__pubs">
      <h3>Related Publications</h3>
      {children}
    </div>
  );
}

// ------------------------------------------------------------------ app ---

export default function App() {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const floating = useMediaQuery("(min-width: 1200px)");
  const touch = useMediaQuery("(hover: none)");
  const phone = useMediaQuery("(max-width: 599px)");
  const row = useCardRow(reduced);
  const [active, setActive] = useState<AnchorId | null>(null);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [cardTop, setCardTop] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  const onActivate = useCallback<Activate>(
    (id, how, el) => {
      setActive(id);
      if (el) setAnchorEl(el);
      if (!floating && how === "press") setSheetOpen(true);
    },
    [floating],
  );

  // Once the mouse has left every study anchor (and the card) for 1 s,
  // clear the focus so the whole conversation is shown undimmed again.
  useEffect(() => {
    if (!active || sheetOpen) return;
    let timer: number | undefined;
    const HOT = ".anchor, .tag--button, .phase__rail, .ev-float";
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const hot = (e.target as Element | null)?.closest?.(HOT);
      if (hot) {
        window.clearTimeout(timer);
        timer = undefined;
      } else if (timer === undefined) {
        timer = window.setTimeout(() => setActive(null), 1000);
      }
    };
    document.addEventListener("pointerover", onOver);
    return () => {
      document.removeEventListener("pointerover", onOver);
      window.clearTimeout(timer);
    };
  }, [active, sheetOpen]);

  // Float the card beside the part of the conversation it explains.
  useLayoutEffect(() => {
    if (!floating || !anchorEl || !stageRef.current) return;
    // Line the card up with the anchor, but keep it inside the visible area.
    const place = () => {
      const s = stageRef.current!.getBoundingClientRect();
      const a = anchorEl.getBoundingClientRect();
      const h = floatRef.current?.offsetHeight ?? 0;
      const want = a.top - s.top - 8;
      const lowest = window.innerHeight - 24 - h - s.top; // card bottom stays on screen
      const highest = 68 - s.top; // below the sticky header
      setCardTop(Math.max(0, Math.max(highest, Math.min(want, lowest))));
    };
    place();
    const ro = floatRef.current ? new ResizeObserver(place) : null;
    if (ro && floatRef.current) ro.observe(floatRef.current);
    window.addEventListener("resize", place);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", place);
    };
  }, [floating, anchorEl, active]);

  useEffect(() => {
    if (!sheetOpen) return;
    sheetRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSheetOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheetOpen]);

  const hash = useHash();
  const caseId = hash.startsWith("#case/") ? hash.slice("#case/".length) : null;
  const study = getCase(caseId);
  const museumCase = getMuseumCase(caseId);

  // Analytics: the page and each case study count as separate pages.
  useEffect(() => {
    void initVisitorNetwork();
    return trackLinkClicks(siteData.cv.cvUrl);
  }, []);
  const openCase = study ?? museumCase;
  useEffect(() => {
    if (openCase) trackPageView(`/vision/case/${openCase.id}`, openCase.title);
    else trackPageView("/vision/");
  }, [openCase]);

  // Opening a case study starts at its top; returning to the home sections
  // (e.g. "#work") scrolls to that section once it has rendered again.
  useEffect(() => {
    if (study || museumCase) {
      window.scrollTo({ top: 0 });
      setSheetOpen(false);
      return;
    }
    if (/^#[a-z]+$/.test(hash)) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    }
  }, [hash, study, museumCase]);

  const mode = active ? evidence[active].mode : null;
  const { profile, cv } = siteData;

  return (
    <>
      <header className="top">
        <a href="#top" className="top__brand">
          Kyuwon Kim
        </a>
        <nav className="top__nav" aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#museum" className="top__extra">Museum</a>
          <a href="/#/publications" target="_blank" rel="noopener">
            Publications
          </a>
          <a href={cv.cvUrl} target="_blank" rel="noreferrer">
            CV
          </a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {study ? (
        <CaseView study={study} />
      ) : museumCase ? (
        <MuseumCaseView item={museumCase} />
      ) : (
      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div id="hero-title">
            <Headline force={mode === "tracing" || mode === "shaping" ? mode : null} />
          </div>
          <p className="hero__vision">
            <span className="hero__hello">{greeting}</span> <VisionText text={vision} /> {now}
          </p>
          <div className="hero__guide">
            <p className="hero__hint">
              {touch ? "Tap a tag or a message to see the study behind it" : "Find the studies behind my research vision"}
            </p>
            <TagIndex active={active} onActivate={onActivate} />
          </div>

          <div className="stage" ref={stageRef}>
            <Chat active={active} onActivate={onActivate} reduced={reduced} phone={phone} />
            {floating && (
              <motion.aside
                ref={floatRef}
                className="ev-float"
                aria-live="polite"
                initial={false}
                animate={{ top: cardTop }}
                transition={{ duration: reduced ? 0 : 0.35, ease: EASE }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {active && <EvidenceCard key={active} id={active} />}
                </AnimatePresence>
              </motion.aside>
            )}
          </div>
        </section>

        <section id="work" className="work" aria-labelledby="work-title">
          <div className="work__head">
            <h2 id="work-title" className="sec-title">
              Selected Projects
            </h2>
            <div className="work__arrows">
              <button type="button" aria-label="Previous projects" disabled={row.atStart} onClick={() => row.move(-1)}>
                <span aria-hidden="true">‹</span>
              </button>
              <button type="button" aria-label="Next projects" disabled={row.atEnd} onClick={() => row.move(1)}>
                <span aria-hidden="true">›</span>
              </button>
            </div>
          </div>
          <ul className="work__grid work__grid--row" ref={row.ref}>
            {works.map((w) => (
              <li key={w.id}>
                <article className="wcard">
                  <a href={CASE(w.id)} className="wcard__main">
                    <span className="wcard__img">
                      <img src={w.image} alt={w.alt} loading="lazy" />
                    </span>
                    <span className="wcard__title">{w.title}</span>
                    <span className="wcard__line">{w.line}</span>
                  </a>
                  <PubsBox phone={phone && w.pubs.length > 0} count={w.pubs.length}>
                    {w.pubs.length ? (
                      <ul>
                        {w.pubs.map((p) => {
                          const inner = (
                            <>
                              <span className="pub__title">{p.title}</span>
                              <span className="pub__venue">
                                {p.venue}
                                {p.award && ` · ${p.award}`}
                              </span>
                            </>
                          );
                          return (
                            <li key={p.title}>
                              {p.href ? (
                                <a href={p.href} target="_blank" rel="noreferrer">
                                  {inner}
                                </a>
                              ) : (
                                <span>{inner}</span>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <p className="wcard__soon">Stay tuned!</p>
                    )}
                  </PubsBox>
                </article>
              </li>
            ))}
          </ul>

          <p className="other">
            <a href="/#/publications" className="btn" target="_blank" rel="noopener">
              More publications <span aria-hidden="true">&nbsp;↗</span>
            </a>
          </p>
        </section>

        <section id="museum" className="work museum" aria-labelledby="museum-title">
          <h2 id="museum-title" className="sec-title">
            At the museum
          </h2>
          <p className="museum__intro">{museumIntro}</p>
          <ul className={phone ? "work__grid work__grid--row" : "work__grid"}>
            {museumWorks.map((m) => (
              <li key={m.id}>
                <article className="wcard">
                  <a href={CASE(m.id)} className="wcard__main">
                    <span className="wcard__img">
                      <img src={m.image} alt={m.alt} loading="lazy" />
                    </span>
                    <span className="wcard__title">{m.title}</span>
                    <span className="wcard__venue">{m.meta}</span>
                    <span className="wcard__line">{m.line}</span>
                  </a>
                  <a href={m.href} className="link" target="_blank" rel="noreferrer" aria-label={`${m.title} demo`}>
                    Demo <span aria-hidden="true">↗</span>
                  </a>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <h2 id="contact-title" className="sec-title">
            Contact
          </h2>
          <p className="contact__links">
            <a href={`mailto:${profile.email}`} className="btn btn--solid">
              {profile.email}
            </a>
            <a href={profile.googleScholar} className="btn" target="_blank" rel="noreferrer">
              Google Scholar ↗
            </a>
            <a href="/" className="btn">
              Academic website
            </a>
          </p>
        </section>
      </main>
      )}

      {!floating && !study && !museumCase && (
        <AnimatePresence>
          {sheetOpen && active && (
            <>
              <motion.div
                className="sheet__scrim"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSheetOpen(false)}
              />
              <motion.div
                ref={sheetRef}
                className="sheet"
                role="dialog"
                aria-modal="true"
                aria-label={evidence[active].title}
                tabIndex={-1}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <button type="button" className="sheet__close" onClick={() => setSheetOpen(false)}>
                  Done
                </button>
                <AnimatePresence mode="wait" initial={false}>
                  <EvidenceCard key={active} id={active} />
                </AnimatePresence>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      )}
    </>
  );
}
