// ===========================================================================
// Case studies — shown at #case/<id> on /vision/.
//
// Written to be skimmed: the title asks the research question, `short` answers
// it, then how we studied it and at most three findings. Full methods and
// statistics stay in the papers. Comments note where each block came from;
// "ORIGINAL PORTFOLIO" is src/portfolio/data/projects.ts.
// ===========================================================================

const thumb = (f: string) => `/thumbnails/${encodeURIComponent(f)}`;

export interface CaseFigure {
  src: string;
  alt: string;
  caption: string;
}

export interface CaseFinding {
  /** The takeaway, readable on its own. */
  title: string;
  text: string;
  figure?: CaseFigure;
}

export interface CaseStudy {
  id: string;
  /** The research question. */
  title: string;
  /** The answer, in one or two sentences. */
  short: string;
  /** Paper title(s). */
  papers: string[];
  meta: { label: string; value: string }[];
  method: { label: string; value: string }[];
  methodFigure?: CaseFigure;
  /** At most three. */
  findings: CaseFinding[];
  links: { label: string; href: string }[];
}

// Same order as `works` in data.ts.
export const cases: CaseStudy[] = [
  // ------------------------------------------------------------ AIED + ICLS
  {
    id: "ai-ethics-games",
    title: "Can Games Open Up Debate on AI Ethics?",
    // SoP
    short:
      "Yes, as a starting point. Structured dialogue games brought diverse viewpoints to the table, yet many groups agreed too early, without examining the value tensions underneath.",
    papers: [
      "Dilemmas in AI Ethics: A Digital Game for Moral Reasoning and Collective Decision-Making (AIED 2025)",
      "FLIP: Tabletop Role-Play Game for AI Ethics Education through Cognitive Dissonance (ICLS 2025)",
    ],
    meta: [
      // SoP + CV
      { label: "Role", value: "Designed the FLIP cards; built the digital game" },
      { label: "With", value: "Sung-Eun Kim, Jeanhee Lee, Yeji Ko, Yue Wang, Hyo-Jeong So" },
    ],
    method: [
      // AIED 3, FLIP
      { label: "The Desk", value: "A digital game where three players, as a newspaper editorial team, choose which of two articles about killer robots to publish" },
      { label: "FLIP", value: "A tabletop role-play game where a committee with assigned roles and nationalities decides the global future of killer robots" },
      // AIED 4, FLIP
      { label: "Participants", value: "The Desk: 9 players in three groups. FLIP: 15 undergraduates in three groups" },
    ],
    findings: [
      {
        title: "The Desk drew out a wide range of moral values",
        // AIED 4–5
        text: "Its dilemmas engaged all six moral foundations, most often Care and Purity. Supporters and opponents drew on different ones.",
        figure: {
          src: thumb("pic.C.Dilemmas in.png"),
          alt: "Screens of The Desk: Dilemmas in AI Ethics.",
          caption: "The Desk: Dilemmas in AI Ethics (AIED 2025).",
        },
      },
      {
        title: "FLIP made players question their own positions",
        // FLIP
        text: "Cognitive dissonance occurred over twenty times, triggered by new information, reminders of other players’ roles, and conflicts within a player’s own role.",
        figure: {
          src: thumb("pic.C.FLIP.png"),
          alt: "Overview of FLIP, a tabletop role-play game for AI ethics education.",
          caption: "FLIP: Tabletop role-play game for AI ethics education (ICLS 2025).",
        },
      },
    ],
    links: [
      { label: "AIED paper", href: "https://doi.org/10.1007/978-3-031-98417-4_31" },
      { label: "ICLS paper", href: "https://doi.org/10.22318/icls2025.945127" },
    ],
  },

  // ---------------------------------------------------------- UIST Adjunct
  {
    id: "your-thoughtful-opponent",
    title: "Can an AI Peer Spark Productive Disagreement?",
    // UIST 2.1, 3 — a design with a four-person test, so no claim of effect
    short:
      "We designed a peer agent that introduces tension when players agree and backs the less confident side when they don’t. In a preliminary test, four participants saw it as a capable partner with views of its own.",
    papers: ["Your Thoughtful Opponent: Embracing Cognitive Conflict with Peer Agent (UIST 2025 Adjunct)"],
    meta: [
      // ORIGINAL PORTFOLIO + publication list
      { label: "Role", value: "First author" },
      { label: "With", value: "Jaeryeong Hwang, Younseo Lee, Jeanhee Lee, Sung-Eun Kim, Hyo-Jeong So" },
    ],
    method: [
      // UIST 2.1
      { label: "Setting", value: "A voice-based game where two players and one AI peer deliberate AI ethics dilemmas" },
      { label: "Taking a side", value: "If both players agree, the agent takes the opposing position. If they disagree, it joins the player with the weaker opinion" },
      // UIST 2.2
      { label: "Speaking up", value: "It follows the players’ values and confidence, forms its own thoughts, and voices the ones most worth saying" },
      // UIST 3
      { label: "Test", value: "A preliminary study of a single-party prototype with four participants" },
    ],
    methodFigure: {
      src: thumb("pic.P.Your Thoughtful.png"),
      alt: "System diagram: player input flows through a context interpreter into the agent’s thought formation, thought evaluation and rule-based logic, producing its response.",
      caption: "Overview of the peer agent system (UIST 2025 Adjunct).",
    },
    findings: [
      // UIST 3
      {
        title: "Participants saw an equal who thinks differently",
        text: "They perceived the agent’s competence as comparable to their own while recognizing that it expressed different viewpoints.",
      },
      {
        title: "Changing its mind needs nuance",
        text: "A sudden shift in the agent’s opinion disrupted the flow of the conversation.",
      },
      {
        title: "Disagreement needs solid grounds",
        text: "Some responses lacked sufficient support, pointing to the need for an external knowledge base.",
      },
    ],
    links: [{ label: "UIST paper (ACM DL)", href: "https://doi.org/10.1145/3746058.3758410" }],
  },

  // --------------------------------------------------------------- thesis
  {
    id: "agent-roles-in-deliberation",
    title: "Should AI Take a Side in Group Decisions?",
    // SoP + ORIGINAL PORTFOLIO
    short:
      "It can help. Groups with an AI teammate that shared its own perspective explored more ideas and made more integrative decisions. An AI that only supported the process did not significantly improve on human-only groups.",
    papers: [
      "Examining the Effects of LLM-Based Conversational Agent Participation and Role in Decision-Making on Controversial Issues (M.A. thesis; KAEIM 2026)",
    ],
    meta: [
      // CV
      { label: "Role", value: "First author; led the study end to end" },
      { label: "Recognition", value: "Best Paper Award, KAEIM 2026" },
      { label: "With", value: "Hyo-Jeong So; A. Samadi and Nia Nixon (UC Irvine)" },
      { label: "Status", value: "Journal manuscript under review" },
    ],
    method: [
      // SoP, ORIGINAL PORTFOLIO
      { label: "Participants", value: "49 graduate students in 21 groups, discussing AI ethics dilemmas" },
      { label: "Compared", value: "An AI teammate with its own position, an AI supporter that summarized and coordinated, and human-only groups" },
      { label: "Measured", value: "Perspective diversity, integrative complexity of the joint decision, perceived quality, and team satisfaction" },
      { label: "Analysis", value: "Linear mixed-effects models, Ordered Network Analysis, and interviews" },
    ],
    findings: [
      {
        title: "An AI with its own view broadened the discussion",
        // SoP
        text: "By introducing viewpoints participants might not have encountered on their own, it significantly widened the range of ideas and led to more integrative group decisions than the human-only baseline.",
        figure: {
          src: thumb("pic.C.논쟁문제 의사결정.png"),
          alt: "Box plots comparing discussion and decision measures across a human-only group, a supporter-agent group and a peer-agent group.",
          caption: "Discussion and decision measures across three conditions: humans only, a supporter agent and a peer agent.",
        },
      },
      {
        title: "Neutral support was not enough",
        // ORIGINAL PORTFOLIO
        text: "The process-supporting agent showed no significant improvement over human-only groups on the measured variables.",
      },
      {
        title: "Better decisions did not feel better",
        // ORIGINAL PORTFOLIO
        text: "Human-only groups reported the highest average perceived quality, and groups with the supporting agent were significantly less satisfied with their team than human-only groups.",
      },
    ],
    links: [],
  },

  // ------------------------------------------------------------- LAK + ICALT
  {
    id: "productive-discussion-moves",
    title: "What Makes Ethical Discussions Productive?",
    // LAK 4.2, 5
    short:
      "Not reasoning alone. Discussions were stronger when groups shared emotions and experiences, acknowledged ambiguity, and connected those experiences to evidence.",
    papers: [
      "Productive Discussion Moves in Groups Addressing Controversial Issues (LAK 2026)",
      "Understanding Productive Dialogue in Value-Laden Contexts through Hidden Markov Models (IEEE ICALT 2026)",
    ],
    meta: [
      { label: "Role", value: "First author on both papers" },
      { label: "Recognition", value: "IEEE TCLT Best Student Paper Nominee & Student Award (ICALT 2026)" },
      { label: "With", value: "Jeanhee Lee, Sung-Eun Kim, Hyo-Jeong So" },
    ],
    method: [
      // LAK 3.1
      { label: "Participants", value: "51 undergraduates in 17 groups of three" },
      { label: "Task", value: "Reach a consensus on five AI ethics dilemmas about household robots, face to face" },
      // LAK 3, ICALT II
      { label: "Analysis", value: "Expert coding and language models identified 14 discussion moves; network analysis and Hidden Markov Models traced how they unfolded" },
      { label: "Quality", value: "Integrative complexity: how well a group weighs and connects different views" },
    ],
    findings: [
      {
        title: "Emotion and doubt predicted better discussions",
        // LAK 4.2 / Table 3
        text: "Emotional or experience-based arguments and openly acknowledging ambiguity were both positively associated with discussion quality.",
      },
      {
        title: "Strong groups linked experience to evidence",
        // LAK 5
        text: "They returned to emotional and experiential arguments and connected them to evidence. Weaker groups were more likely to move on to managing the task.",
        figure: {
          src: thumb("pic.C.Productive Discussion.png"),
          alt: "Ordered networks of discussion moves for high-quality and low-quality discussion groups.",
          caption: "Ordered network of discussion moves in different discussion quality groups (LAK 2026, Fig. 2).",
        },
      },
      {
        title: "Feeling and reasoning worked best together",
        // ICALT III
        text: "Sessions where affective and deliberative dialogue coexisted had significantly higher quality. Groups rarely jumped straight between the two; conversational mediation bridged them.",
        figure: {
          src: thumb("pic.C.Understanding Productive.png"),
          alt: "Three hidden states with their emission profiles and transition probabilities.",
          caption: "Transition pathways between dialogue modes (ICALT 2026, Fig. 1).",
        },
      },
    ],
    links: [
      { label: "LAK paper (ACM DL)", href: "https://doi.org/10.1145/3785022.3785111" },
      { label: "Code", href: "https://github.com/kyuw0nkim/LAK26-methodology" },
      { label: "ICALT paper (IEEE)", href: "https://doi.org/10.1109/ICALT68022.2026.00046" },
    ],
  },
];

export const getCase = (id: string | null) => cases.find((c) => c.id === id);
