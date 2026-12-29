// ===========================================================================
// Case studies — shown at #case/<id> on /vision/.
//
// Written to be skimmed: the title asks the research question, `short` answers
// it, then each study gets its own method and at most three findings. Full methods and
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

/** One paper's study. */
export interface Study {
  /** Shown above the question when a case holds several studies. */
  label: string;
  /** What this study asked; used when a case holds several studies. */
  question?: string;
  /** Paper title and venue. */
  paper: string;
  method: { label: string; value: string }[];
  methodFigure?: CaseFigure;
  /** At most three. */
  findings: CaseFinding[];
  links: { label: string; href: string }[];
}

export interface CaseStudy {
  id: string;
  /** The research question. */
  title: string;
  /** The answer, in one or two sentences. */
  short: string;
  /** One entry per paper, each with its own method and findings. */
  studies: Study[];
  meta: { label: string; value: string }[];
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
    meta: [
      // SoP + CV
      { label: "Role", value: "Designed the FLIP cards; built the digital game" },
      { label: "With", value: "Sung-Eun Kim, Jeanhee Lee, Yeji Ko, Yue Wang, Hyo-Jeong So" },
    ],
    studies: [
      {
        label: "The Desk · AIED 2025",
        question: "Which moral values does a digital dilemma game bring out?",
        paper: "Dilemmas in AI Ethics: A Digital Game for Moral Reasoning and Collective Decision-Making",
        method: [
          // AIED 3
          { label: "Game", value: "Three players, as a newspaper editorial team, choose which of two articles about killer robots to publish" },
          { label: "Design", value: "Dilemmas built on conflicting moral foundations, with separate spaces for individual and group decisions" },
          // AIED 4
          { label: "Participants", value: "9 players in three groups" },
        ],
        // AIED 4–5
        findings: [
          {
            title: "The dilemmas engaged all six moral foundations",
            text: "Players referred most often to Care (26%) and Purity (24%).",
            figure: {
              src: thumb("pic.C.Dilemmas in.png"),
              alt: "Screens of The Desk: Dilemmas in AI Ethics.",
              caption: "The Desk: Dilemmas in AI Ethics (AIED 2025).",
            },
          },
          {
            title: "Each side argued from different values",
            text: "Opposing and supporting positions drew on different moral foundations.",
          },
        ],
        links: [{ label: "AIED paper", href: "https://doi.org/10.1007/978-3-031-98417-4_31" }],
      },
      {
        label: "FLIP · ICLS 2025",
        question: "Can role-play make players question their own positions?",
        paper: "FLIP: Tabletop Role-Play Game for AI Ethics Education through Cognitive Dissonance",
        method: [
          // FLIP
          { label: "Game", value: "Players join an imaginary committee deciding the global future of killer robots, with randomly assigned roles and nationalities" },
          { label: "Design", value: "Dialogue, Scenario and Ending Cards move play through four phases" },
          { label: "Participants", value: "15 undergraduates in three groups of five" },
        ],
        findings: [
          {
            title: "Players ran into cognitive dissonance over twenty times",
            // FLIP
            text: "It was triggered by new information, reminders of other players’ roles, and conflicts within a player’s own role.",
            figure: {
              src: thumb("pic.C.FLIP.png"),
              alt: "Overview of FLIP, a tabletop role-play game for AI ethics education.",
              caption: "FLIP: Tabletop role-play game for AI ethics education (ICLS 2025).",
            },
          },
        ],
        links: [{ label: "ICLS paper", href: "https://doi.org/10.22318/icls2025.945127" }],
      },
    ],
  },

  // ---------------------------------------------------------- UIST Adjunct
  {
    id: "your-thoughtful-opponent",
    title: "Can an AI Peer Spark Productive Disagreement?",
    // UIST 2.1, 3 — a design with a four-person test, so no claim of effect
    short:
      "We designed a peer agent that introduces tension when players agree and backs the less confident side when they don’t. In a preliminary test, four participants saw it as a capable partner with views of its own.",
    meta: [
      // ORIGINAL PORTFOLIO + publication list
      { label: "Role", value: "First author" },
      { label: "With", value: "Jaeryeong Hwang, Younseo Lee, Jeanhee Lee, Sung-Eun Kim, Hyo-Jeong So" },
    ],
    studies: [
      {
        label: "UIST 2025 Adjunct",
        paper: "Your Thoughtful Opponent: Embracing Cognitive Conflict with Peer Agent (UIST 2025 Adjunct)",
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
    ],
  },

  // --------------------------------------------------------------- thesis
  {
    id: "agent-roles-in-deliberation",
    title: "Should AI Take a Side in Group Decisions?",
    // SoP + ORIGINAL PORTFOLIO
    short:
      "It can help. Groups with an AI teammate that shared its own perspective explored more ideas and made more integrative decisions. An AI that only supported the process did not significantly improve on human-only groups.",
    meta: [
      // CV
      { label: "Role", value: "First author; led the study end to end" },
      { label: "Recognition", value: "Best Paper Award, KAEIM 2026" },
      { label: "With", value: "Hyo-Jeong So; A. Samadi and Nia Nixon (UC Irvine)" },
      { label: "Status", value: "Journal manuscript under review" },
    ],
    studies: [
      {
        label: "M.A. thesis",
        paper: "Examining the Effects of LLM-Based Conversational Agent Participation and Role in Decision-Making on Controversial Issues (M.A. thesis; KAEIM 2026)",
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
    ],
  },

  // ------------------------------------------------------------- LAK + ICALT
  {
    id: "productive-discussion-moves",
    title: "What Makes Ethical Discussions Productive?",
    // LAK 4.2 + ICALT III
    short:
      "Not reasoning alone. Discussions were stronger when groups shared emotions and experiences, acknowledged ambiguity, and brought feeling and reasoning together.",
    meta: [
      { label: "Role", value: "First author on both papers" },
      { label: "Recognition", value: "IEEE TCLT Best Student Paper Nominee & Student Award (ICALT 2026)" },
      { label: "With", value: "Jeanhee Lee, Sung-Eun Kim, Hyo-Jeong So" },
    ],
    studies: [
      {
        label: "LAK 2026",
        question: "Which discussion moves go with better discussions?",
        paper: "Productive Discussion Moves in Groups Addressing Controversial Issues",
        method: [
          // LAK 3.1
          { label: "Data", value: "83 face-to-face discussions on AI ethics dilemmas, from 51 undergraduates in groups of three" },
          // LAK 3
          { label: "Analysis", value: "Expert coding and language models identified 14 discussion moves; Ordered Network Analysis compared how they connect in high- and low-quality groups" },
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
        ],
        links: [
          { label: "LAK paper (ACM DL)", href: "https://doi.org/10.1145/3785022.3785111" },
          { label: "Code", href: "https://github.com/kyuw0nkim/LAK26-methodology" },
        ],
      },
      {
        label: "IEEE ICALT 2026",
        question: "How do groups move between feeling and reasoning?",
        paper: "Understanding Productive Dialogue in Value-Laden Contexts through Hidden Markov Models",
        method: [
          // LAK 3.1 / ICALT II
          { label: "Data", value: "80 discussions from the same groups" },
          { label: "Analysis", value: "Hidden Markov Models uncovered the dialogue modes behind the moves; mixed-effects models related them to quality" },
        ],
        // ICALT III
        findings: [
          {
            title: "Conversation bridges feeling and reasoning",
            text: "Three modes emerged: deliberative dialogue, affective dialogue, and conversational mediation. Groups rarely moved directly between the first two; mediation came in between.",
            figure: {
              src: thumb("pic.C.Understanding Productive.png"),
              alt: "Three hidden states with their emission profiles and transition probabilities.",
              caption: "Transition pathways between dialogue modes (ICALT 2026, Fig. 1).",
            },
          },
          {
            title: "Feeling and reasoning worked best together",
            text: "Sessions where affective and deliberative dialogue coexisted had significantly higher dialogic quality.",
          },
        ],
        links: [{ label: "ICALT paper (IEEE)", href: "https://doi.org/10.1109/ICALT68022.2026.00046" }],
      },
    ],
  },
];

export const getCase = (id: string | null) => cases.find((c) => c.id === id);

// ---------------------------------------------------------------- museum ----
// Text and figure captions are Kyuwon's own wording (Dec 2026).

export interface MuseumCase {
  id: string;
  title: string;
  short: string;
  problem: string;
  /** Paragraphs, with figures placed between them. */
  approach: (string | CaseFigure)[];
  meta: { label: string; value: string }[];
  demo: string;
}

// Same order as `museumWorks` in data.ts.
export const museumCases: MuseumCase[] = [
  {
    id: "imagination-on-the-road",
    title: "Imagination on the Road",
    short:
      "Imagination on the Road is an augmented reality experience where children color a paper car and watch it drive itself right in front of them. By bridging physical drawing with AR, the exhibit transforms autonomous driving from a distant technology to observe into something children actively make and bring to life.",
    problem:
      "In many science museums, younger visitors have surprisingly few opportunities to engage hands-on. Even when digital exhibits are built with children in mind, the interaction often stops at the screen—watching animations or tapping buttons without ever creating something of their own. The design challenge was to break past passive screen time and give children a genuine sense of authorship over what they see.",
    approach: [
      "Rather than starting with a tablet, the experience begins with paper and coloring tools. Children draw and color their own car by hand, then scan the sheet into the app. A simple three-step flow guides them through scanning, checking their creation, and launching it onto the road—keeping the interface intuitive enough that the technology stays in the background while their drawing remains the focus.",
      {
        src: "/museum/mobility-ar-start.jpg",
        alt: "Start screen with three steps: scan your drawing, check your car, drive it on the road.",
        caption: "The start screen walks children through three clear steps: scan the drawing, check the car, and drive it on the road.",
      },
      "Once scanned, the flat drawing transforms into a 3D vehicle that navigates the road in front of them in AR. Watching their own colors and patterns move autonomously turns an abstract technical concept into a personal moment of discovery.",
      "To keep that sense of pride going beyond a single turn, every finished car joins a shared parade. On a museum display, children’s vehicles drive together past a digital version of the dome-shaped museum, each carrying its creator’s handwritten name tag. Families can also open the parade on their phones at home—extending the experience past the museum walls and turning individual drawings into a collective, living showcase.",
      {
        src: "/museum/mobility-ar.jpg",
        alt: "Children’s hand-colored cars, each with a handwritten name tag, driving past the dome-shaped museum.",
        caption: "Children’s hand-colored cars, each with a handwritten name tag, drive together past the dome-shaped museum.",
      },
    ],
    meta: [
      { label: "Format", value: "AR tablet web app" },
      { label: "Where", value: "Seoul Robot & AI Museum" },
    ],
    demo: "https://mobility-ar.vercel.app/show.html",
  },
  {
    id: "autonomous-mobility-tour",
    title: "Autonomous Mobility Tour",
    short:
      "Autonomous Mobility Tour is a bilingual, self-guided experience designed to help museum visitors engage deeply with autonomous driving exhibits without a human docent. Built around the idea of micro-scaffolding, the app breaks open-ended exhibition exploration into small, manageable moments—giving visitors just enough structure to stay curious, while keeping hints tucked away until they actually want them.",
    problem:
      "In a busy science museum, complex exhibits are surprisingly easy to walk past. Without a guide to frame what is happening, visitors often glance at a moving vehicle or a detailed mural, miss the underlying mechanics, and move on. Traditional wall labels and audio guides often swing too far in the other direction, front-loading explanations before visitors have even had a chance to look closely. The core design challenge was finding a middle ground: how to guide attention without taking over the experience.",
    approach: [
      "To create a rhythm that feels intuitive across different kinds of exhibits, every stop in the tour follows the same five-step sequence: Approach, Engage, Experience, Reflect, and Next. Rather than presenting information all at once, this recurring structure lowers cognitive load and gently shifts visitors from simply noticing an exhibit to actively questioning how it works.",
      "A central principle behind the interaction design is offering help only when visitors ask for it. Instead of leading with facts, each step opens with a single, focused question—such as “Can you find the sensors?”—and keeps the hint hidden behind a button. That small bit of friction is intentional: it protects the moment of discovery, giving visitors space to observe and hypothesize on their own before reaching for a nudge.",
      {
        src: "/museum/tour-hint.jpg",
        alt: "Engage step for the driving diorama, asking visitors to find the sensors, with a Show Hint button.",
        caption: "The Engage step for the driving diorama opens with a single question, keeping the hint hidden until requested.",
      },
      "Equally important was making sure the screen never competed with the physical space. Every prompt is written to send visitors’ eyes back to the real exhibit—inviting them to walk up to the diorama, watch how the car reacts, or spot specific details painted into the wall mural. In this way, the app acts less like a digital textbook and more like a quiet companion pointing at what is right in front of them.",
      {
        src: "/museum/tour-mural.jpg",
        alt: "Experience step for the mural, with rings marking details to find on the real wall.",
        caption: "The Experience step for the mural uses visual markers to guide visitors toward details on the real wall. Artwork by Jisoo Choi.",
      },
    ],
    meta: [
      { label: "Format", value: "Self-guided tour web app, Korean and English" },
      { label: "Where", value: "Seoul Robot & AI Museum" },
    ],
    demo: "https://raim-mobility-tour.vercel.app/",
  },
];

export const getMuseumCase = (id: string | null) => museumCases.find((c) => c.id === id);
