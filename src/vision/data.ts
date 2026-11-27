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

export type AnchorId = "games" | "moves" | "modes" | "agent" | "next";
export type Mode = "tracing" | "shaping" | "next";

export interface Evidence {
  id: AnchorId;
  tag: string;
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
  next: {
    id: "next",
    tag: "Next",
    mode: "next",
    venue: "Doctoral research",
    title: "What computational measures can capture pivotal moments in a group’s deliberation?",
    // SoP, "Scaffolding" + "Future Directions"
    finding:
      "Because the agents triggered interventions via prompt-based heuristics, their timing was disconnected from systematic evidence of how the group’s conversation was actually evolving. I aim to identify and validate linguistic indicators that capture pivotal moments in a discussion, and translate these measures into AI agents that adapt their support to real-time discourse states.",
    stats: [],
    details: [
      {
        label: "Hypothesis",
        value: "The emergence of subjective uncertainty makes space for participants to reconsider their assumptions and explore alternative views.",
      },
    ],
    links: [],
  },
};

export const anchorOrder: AnchorId[] = ["games", "moves", "modes", "agent", "next"];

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

/** The uncertain turn — the pivotal moment the agent notices before speaking. */
export const PIVOT_INDEX = 2;

// SoP: "My goal as a researcher is to design AI-supported learning environments
// helping people engage in constructive dialogue. Specifically, I aim to ground
// AI design in empirical discourse research, examining how group discussions
// unfold to inform when and how systems support them."
export const vision =
  "I aim to design AI-supported learning environments that help people engage in constructive dialogue — grounding AI design in empirical discourse research that examines how group discussions unfold, to inform when and how systems support them.";

// ---------------------------------------------------------------- works ----

export interface Work {
  id: string;
  title: string;
  venue: string;
  /** What I did on the project, shown on the card. */
  role: string;
  line: string;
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
    id: "productive-discussion-moves",
    title: "Productive Discussion Moves",
    venue: "LAK ’26, IEEE ICALT ’26",
    role: "First author · built the coding scheme, NLP pipeline, and statistical models",
    // LAK abstract
    line: "Productive ethical discussion is grounded not only in reasoning and justification but also in the constructive integration of emotional expression.",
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
  },
  {
    id: "agent-roles-in-deliberation",
    title: "AI in Deliberation",
    venue: "M.A. thesis, KAEIM ’26 Best Paper, UIST ’25 Adjunct",
    role: "First author · designed the study and built the LLM agents",
    // SoP
    line: "What role generative AI agents should play in deliberation to foster constructive dialogue.",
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
    id: "ai-ethics-games",
    title: "AI Ethics Through Play",
    venue: "AIED ’25, ICLS ’25",
    role: "Designed the tabletop game cards · built the digital game",
    // AIED + ICLS abstracts
    line: "A digital game and a tabletop role-playing game that engage players in moral reasoning and collective decision-making about killer robots.",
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
];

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

// ---------------------------------------------------------------- about ----

export const identity = {
  name: "Kyuwon Kim",
  photo: "/casual_profile.jpg",
  line: "Learning sciences & HCI researcher · M.A., Ewha Womans University",
};

export const about = {
  bio: [
    "I’m Kyuwon, a researcher who studies how people think together and designs the tools that help them do it. I earned my M.A. in Educational Technology at Ewha Womans University, where I worked in the Interaction Design for Learning Lab with Prof. Hyo-Jeong So. My undergraduate degrees in educational technology and software engineering let me move between studying learners and building for them.",
    "My work looks at how thinking unfolds—and sometimes breaks down—when groups talk through contested issues. I analyse those conversations closely, then turn what I find into games, LLM agents, and learning environments that keep the dialogue going.",
    "Outside research, I enjoy listening to people’s stories, tinkering with design, and watching Let’s Play videos.",
  ],
  now: [
    "Applying to Ph.D. programs for Fall 2027",
    "Museum educator, Seoul Robot & AI Museum",
  ],
  skills: [
    {
      label: "Research",
      items: ["Discourse & learning analytics", "Mixed-effects models, HMMs, ONA", "NLP: Sentence-BERT, BERTopic", "User studies & experiments"],
    },
    {
      label: "Design",
      items: ["Dialogic & serious game design", "Learning experience design", "Conversational agent design", "Figma"],
    },
    {
      label: "Build",
      items: ["Python, R, MySQL", "LLM agents with LangChain", "React & TypeScript", "Machine learning"],
    },
  ],
  education: [
    { degree: "M.A. in Educational Technology", place: "Ewha Womans University", period: "2025–2026" },
    { degree: "B.A. in Educational Technology & B.E. in Software", place: "Ewha Womans University", period: "2021–2025" },
  ],
  honors: [
    { title: "Best Student Paper Nominee & IEEE TCLT Student Award", place: "ICALT 2026" },
    { title: "Best Paper Award", place: "KAEIM 2026" },
    { title: "Best Poster Design Award", place: "ICCE 2024" },
  ],
};
