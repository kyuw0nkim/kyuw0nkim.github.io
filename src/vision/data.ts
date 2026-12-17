// ===========================================================================
// Research vision (/vision/ and /portfolio/) — a conversation-centred portfolio.
// The two entry points differ only through variants.ts.
//
// Source notes (where text was taken from):
//   • Dilemma: LAK '26 Table 1, scenario 2.
//   • Human utterances: example utterances from the LAK '26 coding scheme
//     (Table 2), quoted verbatim (the external-context example is adapted).
//   • Dialogue modes: the three latent modes from ICALT '26 (HMM). Affective
//     and deliberative turns are connected through conversational mediation,
//     as the paper reports direct transitions between them are rare.
// ===========================================================================

export type AnchorId = "games" | "moves" | "modes" | "agent";
export type Mode = "tracing" | "shaping";

export interface Evidence {
  id: AnchorId;
  tag: string;
  /** Finding-based label for the hero tag index (venues stay on the card). */
  label: string;
  mode: Mode;
  venue: string;
  title: string;
  /** Finding, in the paper's / SoP's own words. */
  finding: string;
  stats: string[];
  details: { label: string; value: string }[];
  links: { label: string; href: string }[];
}

/** Case studies are part of this page (see cases.ts). */
export const CASE = (id: string) => `#case/${id}`;

export const evidence: Record<AnchorId, Evidence> = {
  games: {
    id: "games",
    tag: "AIED ’25, ICLS ’25",
    label: "Games open the conversation",
    mode: "shaping",
    venue: "AIED 2025, ICLS 2025",
    title: "Dialogic games for AI ethics education",
    // SoP, "Designing Environments for Deliberation"
    finding:
      "Dialogic games designed to engage learners in collective decision-making through structured dialogue. Spanning physical and digital formats, these environments showed that intentionally structured spaces can bring diverse viewpoints into dialogue. Yet many groups reached premature agreement without examining underlying value tensions.",
    stats: ["82 participants", "Tabletop + digital"],
    details: [
      // SoP + CV
      { label: "My role", value: "Designed the cards for the tabletop RPG (FLIP) and built the digital game (The Desk)" },
      // Dilemmas in AI Ethics (AIED) + FLIP (ICLS)
      { label: "Grounded in", value: "Social Intuitionist Model, Moral Foundations Theory, cognitive dissonance" },
    ],
    links: [
      { label: "AIED paper", href: "https://doi.org/10.1007/978-3-031-98417-4_31" },
      { label: "ICLS paper", href: "https://doi.org/10.22318/icls2025.945127" },
      { label: "Case study", href: CASE("ai-ethics-games") },
    ],
  },
  moves: {
    id: "moves",
    tag: "LAK ’26",
    label: "Emotion and doubt help",
    mode: "tracing",
    venue: "LAK 2026, full paper, first author",
    title: "Productive Discussion Moves in Groups Addressing Controversial Issues",
    // LAK abstract
    finding:
      "Emotive/experiential arguments, as well as explicit acknowledgment of ambiguity, are strong positive predictors of discussion quality, whereas building on ideas is negatively associated.",
    stats: ["2,199 utterances", "14 discussion moves", "Acknowledging Ambiguity: B = 0.436, p = .040"],
    details: [
      { label: "Data", value: "83 sessions from 51 undergraduates in groups of three" },
      {
        label: "Methods",
        value: "SEDA coding (κ = .80), fine-tuned Korean Sentence-BERT with BERTopic, linear mixed-effects model, Ordered Network Analysis",
      },
    ],
    links: [
      { label: "ACM DL", href: "https://doi.org/10.1145/3785022.3785111" },
      { label: "Code", href: "https://github.com/kyuw0nkim/LAK26-methodology" },
      { label: "Case study", href: CASE("productive-discussion-moves") },
    ],
  },
  modes: {
    id: "modes",
    tag: "ICALT ’26",
    label: "Feeling and reasoning, together",
    mode: "tracing",
    venue: "IEEE ICALT 2026, full paper, first author",
    title: "Understanding Productive Dialogue in Value-Laden Contexts through Hidden Markov Models",
    // ICALT abstract
    finding:
      "Three recurring dialogue modes emerged: deliberative dialogue, conversational mediation, and affective dialogue. The coexistence of affective and deliberative dialogue modes within a session was a predictor of significantly higher dialogic quality.",
    stats: ["80 sessions", "3 dialogue modes", "Coexistence: β = 0.608, p = .027"],
    details: [
      { label: "Methods", value: "Hidden Markov Models (AIC/BIC model selection), linear mixed-effects models, integrative complexity" },
      { label: "Recognition", value: "IEEE TCLT Best Student Paper Nominee & Student Award" },
    ],
    links: [
      { label: "IEEE", href: "https://doi.org/10.1109/ICALT68022.2026.00046" },
      { label: "Case study", href: CASE("productive-discussion-moves") },
    ],
  },
  agent: {
    id: "agent",
    tag: "M.A. thesis",
    label: "An AI that disagrees",
    mode: "shaping",
    venue: "M.A. thesis with UC Irvine",
    title: "Examining the Effects of LLM-Based Conversational Agent Participation and Role in Decision-Making on Controversial Issues",
    // SoP, "Scaffolding Deliberation with AI"
    finding:
      "Perspective-contributing agents, by introducing viewpoints participants might not have encountered on their own, significantly broadened the range of ideas explored and led to more integrative group decisions than the human-only baseline.",
    stats: ["21 groups, N = 49", "3 conditions"],
    details: [
      { label: "Conditions", value: "Perspective-contributing agent, process-supporting agent, human-only baseline" },
      { label: "Methods", value: "LLM agents built with Python and LangChain, linear mixed-effects models, Ordered Network Analysis" },
      // UIST '25
      {
        label: "Related",
        value: "UIST ’25 peer agent: if players choose the same stance, the agent adopts the opposing position to introduce tension.",
      },
      { label: "Recognition", value: "Best Paper Award, KAEIM 2026" },
    ],
    links: [
      { label: "Case study", href: CASE("agent-roles-in-deliberation") },
      { label: "UIST ’25 peer agent", href: "https://doi.org/10.1145/3746058.3758410" },
    ],
  },
};

export const anchorOrder: AnchorId[] = ["games", "moves", "modes", "agent"];

// ------------------------------------------------------------ conversation --

export type Speaker = "green" | "pink" | "lilac" | "agent";
export type DialogueMode = "mediation" | "affective" | "deliberative";

export const speakerName: Record<Speaker, string> = {
  green: "A",
  pink: "B",
  lilac: "C",
  agent: "AI agent",
};

export interface Message {
  speaker: Speaker;
  text: string;
  /** Discussion move (LAK '26 coding scheme). */
  move: string;
  mode: DialogueMode;
  /** Discussion phase (ICALT '26 latent mode) shown on the vertical rail. */
  phase: DialogueMode;
  /** The whole message is an anchor. */
  anchor?: AnchorId;
}

// ICALT '26 mode names.
export const modeLabel: Record<DialogueMode, string> = {
  mediation: "Conversational mediation",
  affective: "Affective dialogue",
  deliberative: "Deliberative dialogue",
};

// LAK '26 Table 1, scenario 2.
export const dilemma =
  "After an emotional upgrade, a user’s mother became attached to a household android. Should further emotional upgrades be allowed?";

// Utterances: LAK '26 Table 2 examples (verbatim, translated by the authors).
export const messages: Message[] = [
  { speaker: "green", text: "I absolutely think restrictions are needed.", move: "Position Declaration", mode: "mediation", phase: "mediation" },
  { speaker: "lilac", text: "Let’s collect our opinions.", move: "Facilitating Agreement", mode: "mediation", phase: "mediation" },
  { speaker: "pink", text: "This is tough.", move: "Acknowledging Ambiguity", mode: "affective", phase: "affective", anchor: "moves" },
  {
    speaker: "agent",
    text: "Let me take the other side. What if her attachment to the android is something she actually needs?",
    move: "Opposing position (peer agent)",
    mode: "mediation",
    phase: "affective",
    anchor: "agent",
  },
  {
    speaker: "lilac",
    text: "I’m an only child… and honestly, as someone who always wanted siblings, I don’t think this robot is such a bad idea.",
    move: "Emotive/Experiential Argument",
    mode: "affective",
    phase: "affective",
  },
  {
    speaker: "green",
    // Adapted from the LAK '26 Table 2 example (laptop energy efficiency) to fit this dilemma.
    text: "Think about when smartphones first came out; people worried we’d get too attached to them… So maybe this attachment is just part of that initial phase.",
    move: "Connecting with External Contexts",
    mode: "deliberative",
    phase: "deliberative",
  },
  { speaker: "pink", text: "Exactly.", move: "Conversation Maintenance", mode: "mediation", phase: "deliberative" },
];

// SoP: "My goal as a researcher is to design AI-supported learning environments
// helping people engage in constructive dialogue. Specifically, I aim to ground
// AI design in empirical discourse research, examining how group discussions
// unfold to inform when and how systems support them."
export const greeting = "Hi, I’m Kyuwon Kim.";

export const vision =
  "I study how groups talk through contested issues, and design AI-supported learning environments that know when and how to step in to keep that dialogue constructive.";

// About bio + news (siteData n10).
export const now = "Currently a museum educator at Seoul Robot & AI Museum in South Korea.";

/** What the two headline words mean. */
export const lenses: { mode: Mode; word: string; text: string }[] = [
  { mode: "tracing", word: "Tracing", text: "analyzing how group discussions actually unfold" },
  { mode: "shaping", word: "Shaping", text: "designing games and AI agents that support them" },
];

// ---------------------------------------------------------------- works ----

export interface Work {
  id: string;
  title: string;
  venue: string;
  /** What I did on the project, shown on the card. */
  role: string;
  /** Main finding, in one sentence. */
  line: string;
  /** How this project led to the next one (SoP narrative). */
  next: string;
  image: string;
  alt: string;
  /** Related publications (CV / publication list). Empty → "Stay tuned!". */
  pubs: Publication[];
}

export interface Publication {
  title: string;
  venue: string;
  href?: string;
  award?: string;
}

const thumb = (f: string) => `/thumbnails/${encodeURIComponent(f)}`;

export const works: Work[] = [
  {
    id: "ai-ethics-games",
    title: "AI Ethics Through Play",
    venue: "AIED ’25, ICLS ’25",
    role: "Designed the tabletop game cards · built the digital game",
    // SoP
    line: "Structured dialogue games brought diverse viewpoints to the table, yet many groups reached premature agreement without examining the value tensions underneath.",
    // SoP
    next: "So I asked what role an AI participant should play to take the dialogue deeper.",
    image: thumb("pic.C.Dilemmas in.png"),
    alt: "Screens of The Desk: Dilemmas in AI Ethics.",
    pubs: [
      {
        title: "Dilemmas in AI Ethics: A Digital Game for Moral Reasoning and Collective Decision-Making",
        venue: "AIED 2025",
        href: "https://doi.org/10.1007/978-3-031-98417-4_31",
      },
      {
        title: "FLIP: Tabletop Role-Play Game for AI Ethics Education through Cognitive Dissonance",
        venue: "ICLS 2025",
        href: "https://doi.org/10.22318/icls2025.945127",
      },
      {
        title: "AI 윤리교육을 위한 대화형 게임 설계: 집단 의사결정을 통한 윤리 담화 지원",
        venue: "Journal of Educational Information and Media Research, 2025",
        href: "http://dx.doi.org/10.15833/KAFEIAM.31.5.2033",
      },
    ],
  },

  {
    id: "agent-roles-in-deliberation",
    title: "AI in Deliberation",
    venue: "M.A. thesis, KAEIM ’26 Best Paper, UIST ’25 Adjunct",
    role: "First author · designed the study and built the LLM agents",
    // SoP + original portfolio
    line: "An AI teammate that contributed its own perspective broadened the ideas groups explored and led to more integrative decisions; a process-supporting agent did not improve on human-only groups.",
    // SoP
    next: "But the agents stepped in on prompt-based heuristics, not on evidence of how the conversation was evolving. So I turned to the conversations themselves.",
    image: thumb("pic.C.논쟁문제 의사결정.png"),
    alt: "Box plots comparing discussion and decision measures across three conditions.",
    pubs: [
      {
        title: "Examining the Effects of LLM-Based Conversational Agent Participation and Role in Decision-Making on Controversial Issues",
        venue: "KAEIM 2026",
        award: "Best Paper Award",
      },
      {
        title: "Your Thoughtful Opponent: Embracing Cognitive Conflict with Peer Agent",
        venue: "UIST 2025 Adjunct",
        href: "https://doi.org/10.1145/3746058.3758410",
      },
    ],
  },
  {
    id: "productive-discussion-moves",
    title: "Productive Discussion Moves",
    venue: "LAK ’26, IEEE ICALT ’26",
    role: "First author · built the coding scheme, NLP pipeline, and statistical models",
    // LAK abstract + ICALT abstract
    line: "Productive ethical discussion draws on emotion as well as reasoning: experiential arguments and acknowledged ambiguity predicted higher quality, and sessions where feeling and reasoning coexisted reached deeper dialogue.",
    // SoP, Future Directions
    next: "Next: turning these patterns into signals that tell an AI when and how to step in.",
    image: thumb("pic.C.Productive Discussion.png"),
    alt: "Ordered networks of discussion moves in high- and low-quality discussion groups.",
    pubs: [
      {
        title: "Productive Discussion Moves in Groups Addressing Controversial Issues",
        venue: "LAK 2026",
        href: "https://doi.org/10.1145/3785022.3785111",
      },
      {
        title: "Understanding Productive Dialogue in Value-Laden Discussions through Hidden Markov Models",
        venue: "IEEE ICALT 2026",
        href: "https://doi.org/10.1109/ICALT68022.2026.00046",
        award: "Best Student Paper Nominee",
      },
    ],
  },];

// CV titles; links go to the papers.
export const otherWork: { title: string; venue: string; href: string }[] = [
  {
    title: "How Learners Engage with an LLM-Based Pedagogical Conversational Agent During Music Form Analysis",
    venue: "CHI ’26 EA",
    href: "https://doi.org/10.1145/3772363.3798900",
  },
  {
    title: "Bridging Literacy with AI: AI-Integrated Digital Textbook for Deaf and Hard-of-Hearing Students",
    venue: "IDC ’25 EA",
    href: "https://doi.org/10.1145/3713043.3731489",
  },
  {
    title: "What Do University Students Say About ChatGPT? A Topic Modeling of Perception on GenAI in Academic Writing",
    venue: "ICCE ’24, Best Poster",
    href: "https://doi.org/10.58459/icce.2024.5029",
  },
];

// ---------------------------------------------------------- what's next ----

// SoP, Future Directions + the thesis case's "What it led to".
export const whatsNext = {
  question:
    "What computational measures can capture the pivotal moments in a group’s deliberation, and guide when and how AI should step in?",
  body: [
    "Building on these findings, my doctoral research will examine how groups move toward deeper engagement across differences.",
    "One hypothesis I have is that the emergence of subjective uncertainty makes space for participants to reconsider their assumptions and explore alternative views.",
  ],
};

// --------------------------------------------------------------- museum ----

export interface MuseumWork {
  title: string;
  /** Format and place, shown under the title. */
  meta: string;
  role: string;
  line: string;
  image: string;
  alt: string;
  href: string;
}

// Text from the live apps (screenshots taken Dec 2026). Roles need confirming.
export const museumWorks: MuseumWork[] = [
  {
    title: "Imagination on the Road (도로 위의 상상)",
    meta: "AR tablet web app · Seoul Robot & AI Museum",
    role: "Designed and built the app",
    line: "Children color a paper car, scan it with a tablet, and watch their own 3D car drive itself along the road in front of them in AR.",
    image: "/museum/mobility-ar.jpg",
    alt: "Start screen of Imagination on the Road: scan your drawing, check your car, drive it on the road.",
    href: "https://mobility-ar.vercel.app/",
  },
  {
    title: "Autonomous Mobility Tour",
    meta: "Self-guided tour web app · Seoul Robot & AI Museum",
    role: "Designed and built the app",
    line: "A bilingual self-guided tour: visitors tap an exhibit on a photo of the room, then go to the real thing, where short steps with prompts and hints guide them to look closer. A quiz closes the tour.",
    image: "/museum/mobility-tour.jpg",
    alt: "Photo map of the autonomous mobility room with tappable exhibit hotspots.",
    href: "https://raim-mobility-tour.vercel.app/",
  },
];

// ---------------------------------------------------------------- about ----

export const identity = {
  name: "Kyuwon Kim",
  photo: "/casual_profile.jpg",
};

export const about = {
  bio: [
    // Original portfolio (capabilities.ts, practice) + earlier About copy
    "I’m a museum educator at Seoul Robot & AI Museum, leading bilingual, inquiry-based tours for audiences from children to museum professionals and designing self-guided tours of the exhibits. Every day I get to watch how people talk with robots, and with each other about them.",
    "Before the museum, I studied Educational Technology and Software at Ewha Womans University and completed my M.A. in the Interaction Design for Learning Lab with Prof. Hyo-Jeong So.",
    "Outside research, I enjoy listening to people’s stories, tinkering with design, and watching Let’s Play videos.",
  ],
};
