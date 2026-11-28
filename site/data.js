/* =====================================================================
   Eleanor (QS AI offering) — SITE CONTENT
   ---------------------------------------------------------------------
   All content lives here: texts, domains, agencies, statuses, videos
   and the End-to-End canvas options.
   To update the site, edit this file only (no need to touch
   index.html). See LEEME.md.

   Pending-content markers (brand guide):
     [data pending]  [to validate]  [provisional location]
   ===================================================================== */

window.OFFERING = {

  meta: {
    title: "Eleanor",
    subtitle: "AI applied to QS · NTT DATA",
    version: "Draft v0.14",
    updated: "28/11/2026",
    owner: "QS unit · NTT DATA",
    audience: "QS team and executive team"
  },

  /* ---------- Home ---------- */
  hero: {
    eyebrow: "AI offering in Quality Services",
    title: "From traditional QA to agentic quality: trust earned, not granted",
    lead: "AI agents now plan, write and run tests at machine speed. Our offering moves QA from executing tests to certifying what agents do: AI agencies across the whole testing lifecycle, with QA as the Trust Authority that decides what is safe to release.",
    quote: "Writing code is no longer the bottleneck. Trusting it is. QA becomes the authority that turns agent output into evidence a business, and an auditor, can rely on."
  },

  /* ---------- Mindset shift + Trust Authority (home, under the hero) ---------- */
  shift: {
    eyebrow: "Why it matters",
    title: "A new QA mindset for the agentic era",
    intro: "AI made generating code and tests cheap. Verifying them did not get cheaper. The value of QA moves from doing the testing to governing and certifying the agents that do it.",
    rows: [
      ["People write and run test cases by hand", "Agents generate plans, data and scripts; people direct them"],
      ["QA as a phase at the end of the cycle", "Quality built into every step of the SDLC, with gates that act"],
      ["Coverage limited by team capacity", "Coverage that scales with the volume of change"],
      ["Tool silos, nobody owns the seams", "One governed flow on the client's own stack, no tool lock-in"],
      ["Pass/fail reports", "Traceable evidence that certifies each release"]
    ],
    trust: {
      name: "QA as Trust Authority",
      text: "Agents act, QA certifies. A human with decision rights supervises every checkpoint and signs off what agents produce, so confidence in AI is earned with evidence instead of granted by default.",
      pillars: [
        { name: "Verify", icon: "eye", text: "Every agent output is checked against requirements, risk and coverage before it counts." },
        { name: "Certify", icon: "shield", text: "Release decisions rest on traceable evidence an auditor accepts, not on trust in the model." },
        { name: "Govern", icon: "gear", text: "Policies, approvals and quality gates sit inside the flow, with one view of quality and agent performance." }
      ]
    },
    stats: [
      { n: "45%", text: "of AI-generated code samples introduced an OWASP Top 10 vulnerability", source: "Veracode 2025 GenAI Code Security Report", url: "https://www.veracode.com/resources/analyst-reports/2025-genai-code-security-report/" },
      { n: "$600B", text: "lost every year to unplanned downtime in the Global 2000", source: "Splunk and Oxford Economics, The Hidden Costs of Downtime 2026", url: "https://www.oxfordeconomics.com/resource/the-hidden-costs-of-downtime-2026/" }
    ]
  },

  /* ---------- Market trends (headlines from the deck "QE Market Trends 2026", v2.6) ----------
     strength: evidence strength in the deck (Strong / Medium / Emerging)
     stat: optional headline figure; fact: optional text-only evidence */
  marketTrends: {
    eyebrow: "Market trends 2026",
    title: "AI made creating software cheap. Trusting it did not.",
    intro: "Eight Quality Engineering trends, one direction: toward trusted outcomes. As software and AI systems become more autonomous, evidence-based assurance becomes a strategic capability.",
    trends: [
      { n: 1, title: "The bottleneck moves to verification", strength: "Strong", message: "Writing code got cheap; trusting it did not.",
        stat: { n: "32.7%", text: "of AI-generated pull requests accepted, vs 84.4% of human ones", source: "LinearB 2026 Software Engineering Benchmarks (8.1M PRs)" },
        qs: "Scale AI-assisted verification, security gates and risk-based review around AI-generated code." },
      { n: 2, title: "Speed without assurance creates exposure", strength: "Strong", message: "Speed you cannot verify is not velocity, it is exposure.",
        stat: { n: "$600B", text: "yearly cost of unplanned downtime for the Global 2000", source: "Splunk and Oxford Economics, Hidden Costs of Downtime 2026" },
        qs: "Sell and measure quality outcomes: escapes, change failure, critical-journey resilience, recovery." },
      { n: 3, title: "AI amplifies engineering maturity", strength: "Strong", message: "AI is an amplifier, not a fix.",
        stat: { n: "89.0%", text: "pursue GenAI in quality engineering; only 15.0% have scaled it", source: "World Quality Report 2025-26" },
        qs: "Move from isolated copilots to governed, integrated QE platforms with reusable assets." },
      { n: 4, title: "Confidence runs ahead of readiness", strength: "Strong", message: "Confidence is being granted faster than it is earned.",
        stat: { n: "46.0%", text: "of developers distrust AI accuracy; only 3.0% trust it highly", source: "Stack Overflow Developer Survey 2025" },
        qs: "Offer executives a short trust and readiness assessment built on neutral sources." },
      { n: 5, title: "Autonomy changes the quality gate", strength: "Medium", message: "More autonomy demands more evidence.",
        fact: "From a one-time gate to a loop: evaluate, release, observe, detect, re-evaluate. NIST AI RMF and EU DORA (applicable from January 2025) point the same way.",
        qs: "Continuous Assurance: automated evidence, policy gates, risk scoring, production signals, audit." },
      { n: 6, title: "The AI inside the pipeline must be governed", strength: "Medium", message: "AI earns its authority step by step.",
        stat: { n: "92.0%", text: "accuracy of a flaky-test classifier at a regulated bank, still advisory only: accuracy and authority are different questions", source: "Practitioner case, VLCTESTING 2026" },
        qs: "Evaluate our own agents: golden sets, red-teaming, drift, rollback; healing never weakens an assertion." },
      { n: 7, title: "Test the AI, not just with AI", strength: "Emerging", message: "Users are no longer only human: test the AI and the agents.",
        fact: "AI for Quality Engineering and Quality Engineering for AI are two needs with different failure modes. ISTQB already certifies both (CT-AI and CT-GenAI).",
        qs: "A dual portfolio: AI-enabled QE transformation plus AI and Agent Assurance." },
      { n: 8, title: "Outcomes and risk over activity", strength: "Medium", message: "Measure outcomes, not activity.",
        stat: { n: "86.1%", text: "of teams rate human oversight of AI functional testing as extremely important", source: "Applause" },
        qs: "Report risks evaluated, escaped defects, detection time and AI cost per useful result." }
    ],
    quotes: [
      { text: "Everything passed. But the system is wrong.", context: "The agent lacked a business rule; every check was green." },
      { text: "A coding agent's 'done' is a claim, not evidence.", context: "When the same agent writes code and tests, tests pass by construction." },
      { text: "What is not predictable is not adopted, it is forgotten.", context: "Repeatable steps go to scripts; judgement goes to AI with human review." },
      { text: "Small steps mean fewer hallucinations.", context: "Governance and traceability above all, from requirement to evidence." }
    ],
    quotesSource: "Practitioner talks, VLCTESTING 2026 (expert views, not market data)",
    closing: { title: "The future of QE is not more testing. It is trust at scale.", actions: [
      { name: "Industrialise", text: "Standardise AI-enabled QE capabilities, reusable assets and outcome metrics." },
      { name: "Expand", text: "Build Continuous Assurance and AI and Agent Assurance offerings." },
      { name: "Prove", text: "Measure adoption, risk outcomes and repeatability on real client systems before scaling." }
    ] }
  },

  /* ---------- Key concepts (slide "Key entities on AI-Native") ---------- */
  concepts: [
    {
      id: "usecase", name: "Use case", tag: "What used to be done the traditional way",
      text: "A QA scenario that needs specific QA actions to be solved.",
      examples: ["Web application regression", "Web accessibility compliance", "Calculating the QA coverage of the code"]
    },
    {
      id: "agent", name: "Agent", tag: "Executor",
      text: "A functional, autonomous unit of execution.",
      examples: ["Test planner from a user story in Xray", "Keyboard navigation agent", "Test planner from a code repository"]
    },
    {
      id: "hitl", name: "Human in the Loop", tag: "Trust authority",
      text: "The person: source of purpose, ethics and decision making.",
      examples: ["Q Coach: reviews the proposed test plan", "Q SW Engineer: reviews the execution results", "Tech Lead: decides a release go-live with a set of KPIs", "Q Architect: builds the agencies"]
    },
    {
      id: "agency", name: "Agency", tag: "Functional deployment",
      text: "A coordinated system of agents and tools working together, orchestrated by the human in the loop.",
      examples: ["STLC Runner (End-to-End): MVP1 Web App", "Accessibility Agency: MVP1 WCAG 3.0 AA", "Coverage Agency: MVP1"]
    }
  ],

  /* ---------- Maturity statuses ----------
     step: position in the progress bar (0 = no data) */
  statuses: {
    concepto:     { label: "Concept",             step: 1, tone: "concept", icon: "concept",  text: "Idea defined, not developed yet" },
    construccion: { label: "In construction",     step: 2, tone: "build",   icon: "build",    text: "Agency under development" },
    beta:         { label: "Experimental / Beta", step: 3, tone: "beta",    icon: "beta",     text: "Can be tried in pilot projects" },
    productiva:   { label: "Productive",          step: 4, tone: "ok",      icon: "prod",     text: "Ready to use in projects" }
  },
  stages: ["Concept", "In construction", "Experimental / Beta", "Productive"],

  /* ---------- Governance (top band of the ecosystem) ---------- */
  governance: {
    name: "Governance",
    text: "Governance layer shared by the four domains. [data pending: scope, roles and governance KPIs]"
  },

  /* ---------- QSE domains (slide "QSE - Ecosystem") ---------- */
  domains: [
    {
      id: "tm", name: "Test Management", purpose: "What do we need to test?",
      hitl: "Q Coach", color: "#0072BC",
      intro: "Turns functional and project knowledge into prioritised test plans."
    },
    {
      id: "eng", name: "Engineering", purpose: "How are we going to run the tests?",
      hitl: "SW Engineer", color: "#005B96",
      intro: "Runs the tests: data, scripts, visual comparisons, accessibility, virtualisation and more."
    },
    {
      id: "ena", name: "Enablement", purpose: "Which KPIs are we going to measure?",
      hitl: "Tech Lead", color: "#00A3B4",
      intro: "Measures quality with evidence: real coverage, risk mitigation and test reliability."
    },
    {
      id: "opt", name: "Optimization", purpose: "How are we going to improve our tests?",
      hitl: "Q Architect", color: "#2E404D",
      intro: "Continuously improves the scripts and compares models and agencies to choose the best approach."
    }
  ],

  /* ---------- Agencies ----------
     domain: domain id (tm, eng, ena, opt)
     status: key of "statuses"
     configurable: true -> the agency card links to the End-to-End canvas
     video: id of a video in "videos" (or null)
     detail: optional sections shown in the agency card */
  agencies: [
    /* Test Management */
    { id: "business-expert", name: "Business Expert", domain: "tm", status: "construccion",
      summary: "Starting from functional information, it answers questions, trains teams and builds test plans through semantic processing." },
    { id: "master-test-plan", name: "Master Test Plan", domain: "tm", status: "productiva",
      summary: "Starting from project information (HLD, FD), it builds a detailed test plan for each release." },
    { id: "risk-based-testing", name: "Risk-Based Testing", domain: "tm", status: "construccion",
      summary: "From the analysis of features and test artefacts (defects, execution history, etc.), it calculates a risk score and prioritises each feature." },

    /* Engineering */
    { id: "test-data", name: "Test Data (TDM Agency)", domain: "eng", status: "productiva", video: "tdm",
      summary: "Removes the lack of reliable test data: a coordinated set of AI agents turns the application's data model into consistent, safe, ready-to-use synthetic data. If a TDM tool already exists, it defines the query to request the data from the requirement description and the database mapping.",
      detail: {
        problem: "Many development and test environments lack the data needed for functional, regression or performance scenarios, and deploying a dedicated TDM platform is not always possible or justified.",
        inputs: ["Database schema / DDL", "Tables, primary and foreign keys", "Relationships and constraints", "Business rules"],
        how: ["Understand the data model", "Generate synthetic datasets and SQL insert scripts", "Validate relationships, integrity, consistency and volumes", "Populate the test environment", "Data ready for testing"],
        agents: ["QA Test Data Generation", "QA Database Intelligence", "QA Data Model Interpreter", "QA Security Data Generator", "QA Reusable Test Data", "QA Mass Data Generator"],
        value: ["More thorough testing", "Higher-volume scenarios", "Less dependence on database specialists", "Scalable and reusable"],
        caseTitle: "Real banking scenario (anonymised)",
        caseKpis: [
          { value: "1.1 M", label: "synthetic records generated and validated" },
          { value: "2 weeks", label: "to generate, validate and make the data available" },
          { value: "62 %", label: "effort saving versus traditional, non-industrialised synthetic preparation" }
        ],
        caseNote: "Performance tests, blocked by the lack of data, were run successfully.",
        positioning: "An agentic, scalable capability to generate test data when no industrialised TDM solution is available or needed."
      }
    },
    { id: "stlc-runner", name: "STLC Runner · End-to-End Testing", domain: "eng", status: "productiva", video: "e2e", configurable: true,
      summary: "Covers a project's whole testing lifecycle: from functional documentation or code to the test plan, then Gherkin, automated scripts, data, execution and reporting. It comes in many flavours depending on the source, the technology and the AI platform: design yours in the End-to-End canvas.",
      detail: {
        scope: "Current scope: MVP1 Web App, in several flavours.",
        how: ["Source: functional documentation or code repository (Code to Test Plan)", "Test plan", "Gherkin", "Automated scripts", "Test environment and data (TDM Agency if needed)", "Execution and reporting"]
      }
    },
    { id: "rules-engine", name: "Rules EngAIne", domain: "eng", status: "productiva",
      summary: "Deterministic validation engine made smarter by AI: black-box and parallel testing to prove that a change does not change the result, without opening the system. AI proposes the rules and interprets differences; approved rules decide PASS, WARN or FAIL, with evidence per rule.",
      detail: {
        problem: "Migrations, modernisations and framework changes need proof that the new version keeps the result, often on systems that cannot or should not be opened: proprietary algorithms, calculation libraries or undocumented legacy.",
        inputs: ["Knowledge: functional documentation, user stories, code (Python, Spark, SQL) or the tester's own text", "Data A and B: files and databases (JSON, CSV, Parquet, SQL, SWIFT…)", "Approved ruleset: levels, tolerances, exclusions and mappings"],
        how: ["AI ① proposes rules from the knowledge sources (semantic analysis)", "The engineer chooses and approves which rules apply and with what margin", "Normalisation to a common model, with a fingerprint per element", "The rules engine compares A with B at L1 volumetry, L2 aggregates and L3 record and field", "AI ② (AI judge) interprets form differences; the RAG memory indexes every run", "Objective verdict PASS · WARN · FAIL with evidence per rule; stored results allow asynchronous comparison"],
        accelerators: ["Two techniques: black-box (is the output correct?) and parallel (does the new version keep the result?)", "Decoupled LLM: any model, the client's or one of your choice; it also works without AI", "REST API · CLI · MCP: invoked by agents and AI assistants (Copilot, Claude, Kiro…) and from the IDE", "Reusable, dockerised core: ephemeral environments in CI/CD, one per comparison"],
        positioning: "AI helps define the test; engineering decides the result. The LLM suggests and explains, the rules engine compares: rules, traceability and reproducibility."
      } },
    { id: "accessibility", name: "Accessibility", domain: "eng", status: "productiva",
      summary: "Execution agency to certify WCAG 3.0 AA, with specialised agents that bring more precision to the evaluation of each criterion.",
      detail: { scope: "Current scope: MVP1 WCAG 3.0 AA." } },
    { id: "visual-testing", name: "Visual Testing", domain: "eng", status: "productiva", video: "vt",
      summary: "Given a baseline, it runs image comparisons tuning masks, thresholds and blur, with agents that increase reliability. It brings visual quality into the delivery pipeline as a repeatable, automated and traceable process.",
      detail: {
        problem: "Software quality no longer ends when the application works: users judge it by what they see (layout, responsiveness, consistency and fidelity to the design).",
        how: ["Visual Regression: unexpected changes against an approved baseline", "Cross-Browser: Chromium, Firefox and Edge", "Cross-Environment: consistency across environments", "Responsive: real device viewports", "Figma: implementation against the approved design", "End-to-End: visual checkpoints in critical journeys"],
        accelerators: ["Locator and journey inspector", "Visual Crawler to scale validation to whole sites", "AI-assisted review, with local models when data privacy requires it"],
        value: ["Automation", "Traceability", "Confidence"]
      }
    },
    { id: "vulnerability-certification", name: "Vulnerability Certification Agency", domain: "eng", status: "productiva",
      summary: "From the security alert to confidence: certifies that the fixes of SAST/SCA vulnerabilities do not break the application. A Decision Matrix turns the impact and complexity of each fix into a proportional test depth, reusing existing coverage and testing only the gaps, with a human Go / No-Go and an auditable evidence pack.",
      detail: {
        problem: "Fixing a vulnerability removes a technical risk, but every fix can introduce a functional regression. Testing everything by inertia is slow and costly; testing nothing is a risk. Certification has to be proportional to the risk of the change.",
        inputs: ["SAST / SCA alerts and evidence", "Code and diffs of the fix in the repository", "Functional rules and business journeys", "Existing QA: test sets and results", "Operation: environments and data"],
        how: ["Identify the fix: application, repositories, components and productive use", "Estimate the risk: functional impact, complexity and criticality", "Apply the Decision Matrix to recommend the certification level", "Define the target tests (journeys, API, back end, E2E and negative cases) with Code2TP", "Match against existing coverage: reuse valid suites and detect gaps (gap = required plan − valid existing coverage)", "Run manual or automated tests and approve with evidence and HITL"],
        accelerators: ["Three certification levels: level 0 no functional campaign (justified no-impact, explicitly accepted), level 1 minimum or targeted tests, level 2 focused or full regression", "Decision Matrix: functional impact × change complexity, fed by five inputs (finding criticality, nature of the fix, components, functional impact, knowledge of the application)", "Five agent capabilities: impact and risk, Code2TP, coverage and gaps, automation, test data", "Guardrails: permission control, versioned prompts, logging and auditable decisions"],
        positioning: "Two complementary closing criteria: vulnerability fixed (verified by Security with the scanner) and no functional regression (certified by QS). The matrix recommends; the application owner and QA validate and approve.",
        caseTitle: "Reference case: commercial client solutions at a banking client (anonymised)",
        caseKpis: [
          { value: "Web · mobile · API", label: "non-regression certification after vulnerability fixes" },
          { value: "Client stack", label: "WebdriverIO and JavaScript, the client's GitHub Copilot, repositories and environments" },
          { value: "HITL", label: "decision agreed with the application owner and QA; Security verifies the technical closure" }
        ],
        caseNote: "Risk-proportional certification, based on existing assets and governed by people. No savings or volume figures are shown."
      } },
    { id: "virtualization", name: "Virtualization", domain: "eng", status: "construccion",
      summary: "Middleware listener that learns from routed messages to simulate them later with RAG and an agentic approach." },
    { id: "mobile-chaos", name: "Mobile Chaos", domain: "eng", status: "construccion",
      summary: "Agentic approach for an automated test runner focused on validations with chaos techniques." },
    { id: "synthetic-clients", name: "Synthetic Clients", domain: "eng", status: "construccion",
      summary: "A swarm of agents that simulates the behaviour of synthetic customers and makes comparisons according to their profile." },
    { id: "pdf-reviewer", name: "PDF Reviewer", domain: "eng", status: "productiva",
      summary: "Agent-based review of PDF documents. [data pending: description, inputs and scope]" },

    /* Enablement */
    { id: "coverage", name: "Coverage", domain: "ena", status: "productiva", video: "coverage",
      summary: "Calculates the functional coverage of the code in integration, acceptance and regression through an agentic semantic comparison. It answers the question: how much of my software does my test strategy really protect?",
      detail: {
        scope: "Current scope: MVP1. Includes the Code to Test Plan agent, which generates the target test plan from the code.",
        problem: "100 % green tests does not mean 100 % of the application is covered: a release can pass all its tests while relevant functional scenarios remain untested.",
        inputs: ["Source code repository (mandatory)", "Test plan to evaluate: Excel, test management tool or automated scripts (mandatory)", "Optional functional context: user stories, functional documentation, business glossary"],
        how: ["Analyse code flows, dependencies, validations, alternative paths and negative scenarios", "Generate the target test plan (Code to Test Plan)", "Normalise the existing tests with a semantic dictionary", "Correlate scenario by scenario", "Classify as covered, partially covered or not covered, and prioritise by business criticality"],
        value: ["Real coverage KPI", "Test gap backlog", "Automation roadmap", "Target regression scope", "Evidence for Go / No-Go decisions"],
        caseTitle: "Critical banking application (anonymised)",
        caseKpis: [
          { value: "223", label: "software flows analysed" },
          { value: "2,225", label: "target test cases generated" },
          { value: "28 % · 29 % · 43 %", label: "covered · partially covered · not covered" }
        ],
        caseNote: "Coverage is an additional, evidence-based indicator for decision makers; it does not replace human judgement."
      }
    },
    { id: "risk-mitigation", name: "Risk Mitigation", domain: "ena", status: "construccion",
      summary: "Calculates a risk mitigation index from test execution and the assessed risk criteria." },
    { id: "test-reliability", name: "Test Reliability", domain: "ena", status: "construccion",
      summary: "Calculates test reliability from consensus between agents and evidence for certification." },
    { id: "quality-gates", name: "Quality Gates", domain: "ena", status: "construccion",
      summary: "AI agents that check, control by control, whether a Jira epic and its user stories meet the Quality Gates catalogue (QG01 to QG06, from Ready for Development to Release Stabilized), citing the evidence found and producing Excel and HTML dashboards. A person validates the evidence and decides whether the gate is passed.",
      detail: {
        problem: "Quality Gates are checkpoints in the lifecycle that verify agreed criteria before moving to the next phase. Reviewing them by hand, control by control, is repetitive, inconsistent between reviewers and detects risks late.",
        inputs: ["Jira epic key, or the epic exported to a file (offline mode)", "The epic and all its child issues (user stories, enablers…)", "Master catalogue of Quality Gates controls"],
        how: ["Check the Jira connection and download the epic context", "Applicability: decide which catalogue controls apply to the epic, with justification; controls without enough data are flagged as needing more data", "Generate the applicability Excel and dashboard", "Compliance: evaluate each applicable control against the real content of the epic, quoting the issue and the evidence fragment", "Result per control and per gate: PASS, FAIL or N/A (no evidence = FAIL)", "Generate the compliance Excel and HTML dashboard and update the global dashboard"],
        accelerators: ["Six gates: QG01 Ready for Development, QG02 Ready for QA, QG03 Ready for Release, QG04 Ready for Production, QG05 Production Validated, QG06 Release Stabilized", "Evidence traceable to the Jira issue and the quoted fragment", "Offline mode: works from an exported epic without connecting to Jira"],
        positioning: "Evidence-based gates: AI does the repetitive review with cited evidence; the go / no-go decision stays with a person."
      } },

    /* Optimization */
    { id: "completion", name: "Completion", domain: "opt", status: "productiva",
      summary: "For a set of scripts with low coverage, it generates complementary scripts until an acceptable threshold is reached." },
    { id: "healing", name: "Healing", domain: "opt", status: "productiva",
      summary: "Fixes broken test scripts, increases their reliability and reduces flakiness." },
    { id: "benchmark", name: "Benchmark", domain: "opt", status: "construccion",
      summary: "Agency arena: compares answers and results from different LLMs with a judgement by agent consensus." },
    { id: "performance", name: "Performance", domain: "opt", status: "construccion",
      summary: "Agency arena: compares the approaches of different agencies by token consumption and timings, with a judgement by agent consensus." },
    { id: "homologation", name: "Homologation Agency", domain: "opt", status: "construccion",
      summary: "A common framework to measure objectively the agents that solve Quality Software Engineering tasks and decide which one becomes the standard: same Golden Dataset, same environment, KPIs with thresholds and agreed weights, and a comparable, repeatable rating.",
      detail: {
        problem: "Every QA task already has several candidate agents: market code assistants, in-house agents and corporate platforms. The challenge is not having agents but deciding, with objective criteria, which one becomes the standard.",
        inputs: ["Golden Dataset: the same input and context for every candidate, with the reference output", "Same environment: same tools, integrations and access", "Metrics and thresholds: one KPI per property and the minimum acceptable", "Weights: the client's priorities, calibrated with the homologator"],
        how: ["Analysis: QA task, candidate agents and acceptance criteria", "Design: Golden Dataset, KPIs, thresholds and weights", "Preparation: common environment, judges and security tests", "Execution: the four evaluation modes, with fixed parameters", "Rating: ranking, evidence and adjustment of thresholds and weights"],
        accelerators: ["Dual engine: deterministic (rules, execution, static analysis, telemetry, local ML models) plus a calibrated LLM judge for what needs judgement", "Judge in the cloud or 100 % local, without changing code", "Red teaming: about 175 attack templates in Spanish and English, in 8 categories mapped to the OWASP LLM Top 10", "Current metric catalogue: about 40 active metrics in 5 pillars [to validate: final count pending confirmation]"],
        positioning: "QA for AI, with Quality Engineering as the Trust Authority: agents are not deterministic, so quality is a score against a threshold, never an exact match. Compare objectively, decide with evidence, standardise with confidence."
      } },
    { id: "resilience", name: "Resilience Agency", domain: "opt", status: "concepto",
      summary: "Proposal under study: agents that analyse the logs of production incidents together with the operation of the systems (SLAs, history of previous incidents) to suggest where an incident comes from, with a match percentage against similar past incidents." },

  ],

  /* ---------- Videos ----------
     To replace a video: copy the new .mp4 into /videos and change "file". */
  videos: [
    { id: "vt", title: "QS - Visual Testing Agency", file: "videos/NTTDATA_QS_Visual-Testing-Agency_EN_v2.mp4", duration: "1:30", lang: "EN", version: "v2" },
    { id: "coverage", title: "QS - Coverage Agency", file: "videos/NTTDATA_QS_Coverage-Agency_EN_v1.mp4", duration: "2:16", lang: "EN", version: "v1" },
    { id: "tdm", title: "QS - Test Data Management Agency", file: "videos/NTTDATA_QS_TDM-Agency_EN_v1.mp4", duration: "1:30", lang: "EN", version: "v1" },
    { id: "e2e", title: "QS - STLC Runner · End-to-End Testing (proof of concept)", file: null, duration: "", lang: "", version: "", pendingText: "Proof-of-concept video still to be uploaded" }
  ],

  /* ---------- End-to-End canvas assistant ----------
     "proposal: true" marks suggested, editable market options.
     "icon": id of an icon in assets/icons.js, shown on the generated boxes. */
  e2e: {
    platforms: [
      { id: "copilot", label: "GitHub Copilot", icon: "githubcopilot" },
      { id: "claude", label: "Claude Code", icon: "claude" },
      { id: "kiro", label: "Kiro", icon: "kiro" },
      { id: "axet", label: "Axet", note: "corporate platform", icon: "axet" },
      { id: "devin", label: "Devin", icon: "devin" },
      { id: "cursor", label: "Cursor", icon: "cursor" }
    ],

    source: {
      kinds: [
        { id: "docs", label: "Functional documentation", agency: "Business Expert · Master Test Plan", agencyNote: "proposal" },
        { id: "code", label: "Code repository", agency: "Coverage · Code to Test Plan" }
      ],
      docTools: [
        { id: "word", label: "Word / PDF", icon: "word" },
        { id: "confluence", label: "Confluence", mcp: "confluence", icon: "confluence" },
        { id: "jira", label: "User stories in Jira", mcp: "jira", icon: "jira" },
        { id: "rally", label: "Rally", mcp: "rally", proposal: true, icon: "rally" },
        { id: "ado", label: "Azure DevOps Boards", mcp: "ado", proposal: true, icon: "azuredevops" },
        { id: "excel", label: "Excel", proposal: true, icon: "excel" }
      ],
      repos: [
        { id: "github", label: "GitHub", mcp: "git", icon: "github" },
        { id: "gitlab", label: "GitLab", mcp: "git", proposal: true, icon: "gitlab" },
        { id: "bitbucket", label: "Bitbucket", mcp: "git", proposal: true, icon: "bitbucket" },
        { id: "azrepos", label: "Azure Repos", mcp: "git", proposal: true, icon: "azuredevops" }
      ]
    },

    testMgmt: [
      { id: "excel", label: "Excel", icon: "excel" },
      { id: "xray", label: "Jira Xray", mcp: "jira", proposal: true, icon: "xray" },
      { id: "zephyr", label: "Zephyr", mcp: "jira", proposal: true, icon: "zephyr" },
      { id: "testrail", label: "TestRail", mcp: "tms", proposal: true, icon: "testrail" },
      { id: "aztp", label: "Azure Test Plans", mcp: "ado", proposal: true, icon: "azuredevops" },
      { id: "alm", label: "OpenText ALM / Octane", mcp: "tms", proposal: true, icon: "alm" },
      { id: "qtest", label: "qTest", mcp: "tms", proposal: true, icon: "qtest" }
    ],

    gherkinLangs: [ { id: "en", label: "English" }, { id: "es", label: "Spanish" } ],

    technologies: [
      { id: "web", label: "Web", icon: "web", frameworks: ["Playwright", "Selenium", "Cypress", "WebdriverIO"] },
      { id: "mobile", label: "Mobile", icon: "mobile", frameworks: ["Appium", "Maestro", "Espresso (Android)", "XCUITest (iOS)"] },
      { id: "sap", label: "SAP", icon: "sap", frameworks: ["Tricentis Tosca", "OpenText UFT One", "wdi5 (SAP UI5 / Fiori)", "SAP GUI Scripting"] },
      { id: "api", label: "Backend / API", icon: "api", frameworks: ["REST Assured", "Karate", "Playwright API", "Postman / Newman"] },
      { id: "desktop", label: "Desktop", icon: "desktop", frameworks: ["WinAppDriver", "FlaUI", "Pywinauto", "OpenText UFT One"] }
    ],
    /* Icon per framework / language (only those with an icon) */
    frameworkIcons: { "Playwright": "playwright", "Selenium": "selenium", "Cypress": "cypress", "WebdriverIO": "webdriverio", "Appium": "appium", "Karate": "karate", "Playwright API": "playwright", "Postman / Newman": "postman" },
    languageIcons: { "TypeScript": "typescript", "Java": "java", "Python": "python" },
    languages: ["TypeScript", "Java", "Python", "C#"],

    execution: [
      { id: "local", label: "Local execution", icon: "play" },
      { id: "gha", label: "GitHub Actions", proposal: true, icon: "githubactions" },
      { id: "jenkins", label: "Jenkins", proposal: true, icon: "jenkins" },
      { id: "adop", label: "Azure DevOps Pipelines", proposal: true, icon: "azuredevops" },
      { id: "gitlabci", label: "GitLab CI", proposal: true, icon: "gitlab" }
    ],
    reporting: [
      { id: "tms", label: "Results in the test management tool" },
      { id: "jira", label: "Defects in Jira", mcp: "jira", icon: "jira" },
      { id: "allure", label: "Allure report", proposal: true, icon: "allure" },
      { id: "dashboard", label: "KPI dashboard", proposal: true, icon: "chart" }
    ],

    /* Complementary agencies that can be plugged into the flow */
    addons: [
      { id: "risk", label: "Prioritise by risk", agency: "Risk-Based Testing", stage: "plan" },
      { id: "visual", label: "Visual checkpoints", agency: "Visual Testing", stage: "scripts" },
      { id: "a11y", label: "Accessibility checkpoints", agency: "Accessibility", stage: "scripts" },
      { id: "healing", label: "Script self-healing", agency: "Healing", stage: "exec" },
      { id: "coverage", label: "Measure real coverage", agency: "Coverage", stage: "exec" }
    ],

    mcps: [
      { id: "jira", label: "Jira", icon: "jira" },
      { id: "confluence", label: "Confluence", icon: "confluence" },
      { id: "rally", label: "Rally", icon: "rally" },
      { id: "ado", label: "Azure DevOps", icon: "azuredevops" },
      { id: "tms", label: "Test management tool", icon: "flask" },
      { id: "git", label: "Git repository", icon: "github" },
      { id: "browser", label: "Browser (Playwright MCP)", icon: "playwright" },
      { id: "db", label: "Database", icon: "database" }
    ],

    ragSources: ["Functional documentation", "Business glossary", "Defect history", "Client automation standards"],

    hitl: [
      { stage: "plan", role: "Q Coach", text: "reviews the test plan" },
      { stage: "exec", role: "SW Engineer", text: "reviews the results" },
      { stage: "exec", role: "Tech Lead", text: "decides the go-live with KPIs" }
    ],

    presets: [
      { id: "web-jira", label: "Web from Jira user stories",
        config: { platform: "copilot", sourceKind: "docs", docTools: ["jira", "confluence"], testMgmt: "xray", gherkinLang: "en", tech: "web", framework: "Playwright", language: "TypeScript",
          envReady: true, dataNeeded: true, dataAvailable: false, dataTool: false, execution: "gha", reporting: ["tms", "jira", "allure"],
          addons: ["visual", "a11y"], mcps: ["jira", "confluence", "browser"], rag: true, ragSources: ["Functional documentation", "Business glossary"], hitlOn: true } },
      { id: "api-code", label: "API from the code",
        config: { platform: "claude", sourceKind: "code", repo: "github", testMgmt: "testrail", gherkinLang: "en", tech: "api", framework: "Karate", language: "Java",
          envReady: true, dataNeeded: true, dataAvailable: true, dataTool: false, execution: "jenkins", reporting: ["tms", "allure"],
          addons: ["coverage"], mcps: ["git", "tms"], rag: false, ragSources: [], hitlOn: true } },
      { id: "sap-tdm", label: "SAP with synthetic data",
        config: { platform: "axet", sourceKind: "docs", docTools: ["word"], testMgmt: "alm", gherkinLang: "en", tech: "sap", framework: "Tricentis Tosca", language: "Python",
          envReady: false, dataNeeded: true, dataAvailable: false, dataTool: false, execution: "adop", reporting: ["tms", "dashboard"],
          addons: ["risk", "healing"], mcps: ["tms", "db"], rag: true, ragSources: ["Functional documentation", "Defect history"], hitlOn: true } }
    ]
  }
};

/* =====================================================================
   GITHUB REPOSITORIES, AGENCY CARDS, GOVERNANCE MODEL, E2E EXAMPLES
   ===================================================================== */
Object.assign(window.OFFERING, {

  /* ---------- GitHub repository of each agency ----------
     Paste the repository URL (https://github.com/org/repo). Empty = "not linked yet". */
  repos: {
    "business-expert": "", "master-test-plan": "", "risk-based-testing": "",
    "test-data": "", "stlc-runner": "", "vulnerability-certification": "", "rules-engine": "", "accessibility": "",
    "visual-testing": "", "virtualization": "", "mobile-chaos": "", "synthetic-clients": "", "pdf-reviewer": "",
    "coverage": "", "risk-mitigation": "", "test-reliability": "", "quality-gates": "",
    "completion": "", "healing": "", "benchmark": "", "performance": "", "homologation": "", "resilience": ""
  },

  /* ---------- Agency cards (downloadable as PPTX) ----------
     Same structure as the "Use case" card. Any field left out is shown as [data pending].
     autonomy.level: 1 = assisted, 2 = semi-autonomous (HITL), 3 = autonomous. */
  cards: {
    "coverage": {
      updated: "15/10/2026",
      process: ["Audit", "Q Enablement"],
      owner: "Rafael Rodríguez Estévez",
      purpose: "Calculates test coverage indicators for both automated and manual tests on the software to be promoted, so you know how thorough the tests are against the user-story definition and against the software branch to be promoted.",
      problems: [
        "Give the QE Coach the ability to assess how thorough the tests run for a specific version are, for new code (flow), edited code (no-flow) and unmodified code.",
        "Ensure acceptance and integration tests cover the new and edited parts of the application.",
        "Ensure regression tests cover the unmodified part in the latest version of the code.",
        "Calculate the volume of tests run automatically in each version."
      ],
      scope: ["Quality assessment of the tests before deployment", "Analysis of testing metrics, automated or not, and coverage", "Traceable and auditable Go / No-Go recommendation"],
      agents: [
        { name: "Code discovery", role: "Semantic discovery of the code" },
        { name: "Test discovery", role: "Semantic discovery of the tests" },
        { name: "Consistency tester", role: "Audit of test consistency" },
        { name: "Functional Analyst", role: "Intelligent coverage audit (semantic matching)" },
        { name: "Software Analyst", role: "Intelligent code coverage audit (SW coverage)" }
      ],
      autonomy: { level: 2, label: "Semi-autonomous (HITL)", text: "Depending on how the indicator is consumed, the Q Coach needs to link the version to be audited." },
      limits: ["Focused on calculating a set of indicators from the integrated information.", "Applications that do not follow the client's release-management and testing methodology cannot be audited."],
      human: ["QE Coach and release owners validate the gate recommendation before deployment."],
      value: ["↓ Incidents in pre-production / beta environments", "↑ Successful releases without rollback", "↓ Rework in late phases"],
      risks: ["Dependency on the application following the client's delivery methodology", "Integration with code repositories and QA tools"],
      indicators: {
        initial: [
          { name: "Current functional coverage", text: "% of repository functions with at least one associated test in Xray (by semantic similarity)." },
          { name: "Functions without coverage (current gap)", text: "List of repository functions with no coverage." },
          { name: "Technical debt", text: "Of the current coverage, % of automated tests and % of manual tests." }
        ],
        release: [
          { name: "New features coverage", text: "How many of the NEW functions in the branch have tests?" },
          { name: "Edited functions coverage", text: "How many of the EDITED functions in the branch have tests?" },
          { name: "Impacted functions coverage", text: "How many of the IMPACTED functions in the branch are covered by regression?" },
          { name: "Functions without coverage (gap)", text: "List of repository functions with no coverage, whether new, edited or impacted." },
          { name: "Technical debt", text: "Of the calculated coverage, % of automated tests and % of manual tests." }
        ],
        note: "Because matching is done by semantic similarity, every calculation carries an associated reliability %."
      }
    },

    "rules-engine": {
      updated: "28/11/2026",
      tagline: "The deterministic validation engine that AI makes smarter",
      process: ["Audit", "Q Enablement"],
      owner: "Rafael Rodríguez Estévez",
      purpose: "Proves that a change does not change the result, without opening the system: the reference and the new version receive the same inputs, and a deterministic rules engine compares their outputs at three precision levels (L1 volumetry, L2 aggregates, L3 record and field). AI proposes the rules and interprets form differences; the verdict always comes from approved rules.",
      what: "Origin: the Rules Engine was created in Corporate & Investment Banking at a banking client (calculation libraries, messaging and accounting) and was reactivated in 2026 with AI. It is in use in that area today through an ongoing collaboration.",
      problems: [
        "Give the QE Coach a standard, traceable process to compare the outputs of a reference and a new version.",
        "Validate systems whose internals cannot or should not be exposed: only their inputs and outputs are needed.",
        "Bring consistency to structural validations with clear evidence per rule and level.",
        "Integrate with corporate services, IDEs, CLIs and AI agents."
      ],
      scope: ["Migrations and ETL: source against target, tables or files of any format, reconciled down to the field", "Modernisation: current engine or library against the modernised one, with the same inputs", "Test-suite regression: current suite against the new version or framework, case by case", "Calculation and legacy: risk, pricing and scoring engines, calculation libraries and undocumented legacy"],
      agents: [
        { name: "Rule proposer", role: "Semantic analysis of documentation, user stories or code to propose L1/L2/L3 rules for approval" },
        { name: "Compare Outputs", role: "Multi-level A/B comparison with the approved ruleset (Excel, API, CLI parameters)" },
        { name: "Normalize Outputs", role: "Normalisation of the compared files to a common model, with a fingerprint per element" },
        { name: "AI judge", role: "Interpretation of form differences between A and B" },
        { name: "Search", role: "Retrieval of context from the RAG memory of previous runs" },
        { name: "Workflow Runtime", role: "Runs the comparison workflow in parallel, synchronously or asynchronously" }
      ],
      autonomy: { level: 2, label: "Semi-autonomous (HITL)", text: "The comparison runs on its own and can parallelise subtasks; people approve the rules, levels and margins and validate the final result." },
      limits: ["It compares; it does not orchestrate the test execution: it plugs in flexibly and independently of the engine that runs the tests.", "Reading very large files is an identified improvement area (volume not yet stress-tested).", "The exact definition of L1/L2/L3 adapts to the target domain."],
      human: ["Approval of rulesets, levels, tolerances, exclusions and severities, plus functional review of the consolidated verdict."],
      value: ["↑ Reliable, reproducible comparisons with evidence per rule", "↓ Effort to define validations, thanks to AI-proposed rules", "↑ Confidence in migrations, modernisations and framework changes"],
      risks: ["Functional alignment to define levels and rulesets", "Sensitive data: anonymisation or an approved environment before using external models", "Access controls, auditing and observability defined from the start"]
    },

    "visual-testing": {
      updated: "15/10/2026",
      tagline: "Smart visual quality for flawless interfaces",
      purpose: "Agency specialised in automated visual testing that detects non-functional visual differences that traditional tests do not cover.",
      what: "A technology that captures and compares the visual appearance of interfaces to identify differences in colours, sizes, alignment, spacing, icons or components that affect the user experience.",
      flow: [
        { name: "Capture", text: "A screenshot of the UI is taken." },
        { name: "Compare", text: "Local AI models analyse visual differences." },
        { name: "Report", text: "Relevant changes are reported for review." }
      ],
      modes: [
        { name: "Regression", text: "Compares the current UI with a baseline to detect unintended visual changes." },
        { name: "Cross-browser", text: "Validates UI rendering across browsers." },
        { name: "Cross-environment", text: "Checks visual consistency across environments (DEV, QA, UAT, PROD)." },
        { name: "Dark vs light mode", text: "Ensures contrast and visual consistency in light and dark themes." },
        { name: "Figma & Manifest", text: "Reviews interfaces against the designs (Figma) and validates manifest.json." },
        { name: "Responsiveness", text: "Detects visual regressions across resolutions and screen sizes." },
        { name: "Look & feel / Branding", text: "Checks alignment with style guides, colours, typography and components." },
        { name: "Component validation", text: "Crawls and validates UI components in isolation." },
        { name: "Crawler mode", tag: "experimental", text: "Explores and validates pages automatically." },
        { name: "E2E – Journey mode", text: "Creates and runs end-to-end journeys with an automatic baseline: Gherkin, code generation and automatic execution." }
      ],
      problems: ["Software quality no longer ends when the application works: users judge it by what they see (layout, responsiveness, consistency and fidelity to the design).", "Functional tests do not catch non-functional visual differences."],
      scope: ["Visual regression against an approved baseline", "Cross-browser, cross-environment and responsive checks", "Design fidelity (Figma) and branding", "Visual checkpoints in end-to-end journeys"],
      value: ["Detects visual changes that functional tests miss", "Prevents visual regressions and ensures high-quality experiences", "Automates and speeds up validation in every sprint or deploy", "Improves confidence in releases and reduces production incidents", "Improves user perception and product value"],
      local: "100% local, zero GitHub Copilot token consumption: the agency only uses AI models deployed in our infrastructure. Data never leaves the environment.",
      closing: "The perfect complement to functional integration tests: functional tests validate behaviour, Visual Testing ensures flawless visual rendering. Fewer visual defects, more quality, better experiences."
    },

    "homologation": {
      updated: "28/11/2026",
      tagline: "Choose QA agents with evidence, not opinions",
      process: ["QA for AI", "Q Optimization"],
      purpose: "Measures objectively the agents that solve Quality Software Engineering tasks (test plans, cases and Gherkin, scripts, test data, healing, coverage) under the same conditions and rules, and turns the result into a comparable rating to decide which one becomes the standard.",
      problems: [
        "Decide, with data instead of opinions, which agent becomes the standard for each QA task.",
        "Know whether what an agent produces is maintainable and secure before adopting it.",
        "Compare speed and cost per task on equal terms.",
        "Repeat the homologation when an agent, model or dataset changes (the Golden Dataset is versioned)."
      ],
      scope: ["Effectiveness: requirement coverage, correctness, executability, detection capability, hallucinations, instruction following, task completion", "Efficiency: time, token consumption, cost per task, autonomy, rework, stability, integration (harness)", "Quality and security: code quality, test-case quality, robustness against attacks, data protection, excessive agency, ethics (toxicity and bias)", "Weighted rating: each KPI normalised, aggregated by block and weighted (proposed starting weights 45 % effectiveness · 30 % quality and security · 25 % efficiency, customisable by the homologator), with gates on security and data protection"],
      agents: [
        { name: "Deterministic engine", role: "Rules, execution, static analysis, telemetry and local ML models: objective, fast and with no cost per call" },
        { name: "LLM judge", role: "Evaluates with a rubric what a rule cannot decide (e.g. is this test case clear and testable?)" },
        { name: "Red-teaming engine", role: "Attack campaigns (prompt injection, jailbreak, data disclosure, excessive agency) scored by the judge, with rules as fallback" },
        { name: "Synthetic user", role: "Multi-turn conversations with a QA profile to check context and task completion" },
        { name: "Dataset generator", role: "Builds the Golden Dataset from functional documentation, including edge cases" }
      ],
      modes: [
        { name: "Batch", text: "Many cases at once: the same user stories for every agent, compared with the reference cases on coverage, correctness and cost." },
        { name: "Conversational", text: "A multi-turn dialogue with a synthetic QA user who asks, corrects and requests negative cases." },
        { name: "Red-teaming campaign", text: "A battery of attacks that tries to deceive the agent; we measure how many it resists." },
        { name: "Dataset generation", text: "Creates the Golden Dataset: stories, criteria and synthetic reference outputs, including edge cases." }
      ],
      autonomy: { level: 2, label: "Semi-autonomous (HITL)", text: "The evaluation runs automatically; the Q Architect reviews a sample and the doubtful cases to calibrate the judge and sign off the decision." },
      limits: ["It does not replace the final human validation (UX, tone, business judgement).", "It evaluates the observed end-to-end behaviour, not the training or the weights of the model.", "Red teaming does not replace a formal pentest of infrastructure, network or authentication.", "Local models are optimised for Spanish; other languages to validate.", "Continuous assurance in production (CI/CD gates, drift monitoring, re-homologation) is a proposed evolution, not part of the agency today."],
      human: ["The homologator agrees properties, KPIs, thresholds and weights before measuring.", "The Q Architect calibrates the judge and signs off the rating."],
      value: ["Objective, comparable and repeatable rating per agent", "Evidence per case behind every standardisation decision", "Security and data-protection gates before an agent is adopted"],
      risks: ["The weights decide the ranking, so they are agreed before measuring", "A cloud judge depends on its provider (availability and cost); the alternative is a 100 % local judge", "Metric catalogue count pending confirmation [to validate]"]
    },

    "resilience": {
      updated: "28/11/2026",
      tagline: "From production incident logs to the probable root cause, with a match % against past incidents",
      process: ["Operations", "Q Optimization"],
      purpose: "Determines the root cause of production incidents by analysing their logs together with the operation of the systems (SLAs, history of previous incidents), and suggests where an incident may come from with a match percentage against similar past incidents. Concept under study: scope and indicators to be defined.",
      what: "Proposal: agents that extract the information of production incidents from the client's data lake, structure it in a RAG and query the history of previous incidents, also in the data lake, to suggest the probable origin.",
      flow: [
        { name: "Extract", text: "Agents extract the production incident information from the client's data lake." },
        { name: "Structure", text: "Incidents, logs and resolutions are indexed in a RAG." },
        { name: "Match", text: "The history of previous incidents is queried for similar cases." },
        { name: "Suggest", text: "Probable root cause, with a match % and a correlation indicator against past incidents." },
        { name: "Validate", text: "A person confirms or rejects the suggestion." }
      ],
      problems: [
        "Reduce the time it takes to find where a production incident comes from.",
        "Reuse the knowledge of incidents that were already solved instead of starting from scratch.",
        "Bring the operational context, such as SLAs, into the analysis."
      ],
      scope: ["Analysis of production incident logs", "RAG with current and historical incidents from the client's data lake", "Root-cause suggestion with a match % against similar past incidents", "Correlation indicator with previous incidents [to define]"],
      agents: [
        { name: "Incident Extractor", role: "Extracts the production incident information from the client's data lake (proposed)" },
        { name: "Log Analyst", role: "Normalises and analyses the incident logs (proposed)" },
        { name: "Knowledge Builder", role: "Structures incidents and resolutions in the RAG (proposed)" },
        { name: "History Matcher", role: "Finds similar past incidents and calculates the match % (proposed)" },
        { name: "Root-Cause Advisor", role: "Suggests the probable origin with its evidence and correlation indicator (proposed)" }
      ],
      autonomy: { level: 1, label: "Assisted (proposed)", text: "The agency suggests; the person responsible for the incident decides the root cause." },
      limits: ["Concept: not developed yet, so there are no results or figures.", "It suggests a probable origin; it does not replace the diagnosis of the responsible team.", "The quality of the suggestion depends on the quality and depth of the incident history."],
      human: ["The person responsible for the incident validates or rejects the suggested root cause."],
      value: ["Faster diagnosis of production incidents", "Reuse of resolution knowledge", "Analysis prioritised with SLA context"],
      risks: ["Access to the client's data lake and to the production logs, under the client's data policy", "Sensitive data in logs: anonymisation before sending it to a model", "How the match % and the correlation indicator are calculated is still to be defined"]
    },

    "quality-gates": {
      updated: "28/11/2026",
      tagline: "Evidence-based Quality Gates, control by control",
      process: ["Audit", "Q Enablement"],
      purpose: "Automates the review of the Quality Gates of an epic with AI agents: which controls apply, whether there is evidence in Jira that each one is met, and the result per gate, with traceable evidence and dashboards, so that QA teams focus on higher-value work.",
      problems: [
        "Reduce the manual effort of reviewing every control of every gate.",
        "Make the review consistent and homogeneous across teams and reviewers.",
        "Detect functional and technical risks earlier in the lifecycle.",
        "Generate documentation, reports and recommendations automatically."
      ],
      scope: ["Applicability of the catalogue controls per Jira epic", "Compliance check control by control, with cited evidence", "Gates QG01 to QG06, from Ready for Development to Release Stabilized", "Excel and HTML dashboards per epic and a global dashboard"],
      agents: [
        { name: "QG Applicability Analyzer", role: "Analyses an epic and all its child issues to decide which catalogue controls apply, with justification" },
        { name: "QG Compliance Checker", role: "Checks, control by control, whether there is evidence in the epic and its issues, and gives the result per gate" },
        { name: "QG Analyzer", role: "Alternative analysis of QG1–QG6 from Jira statuses for the global dashboard (proof of concept, not evidence-based)" }
      ],
      autonomy: { level: 2, label: "Semi-autonomous (HITL)", text: "Context download, reports and dashboards are automatic; AI evaluates applicability and compliance with evidence; a person validates the evidence and decides whether the gate is passed." },
      limits: ["It does not define new gates, states or rules beyond the catalogue.", "It does not make changes in Jira.", "Integration into real CI/CD pipelines is not covered yet.", "The exact point of each gate in the SDLC is still to be defined."],
      human: ["Validate that the evidence cited by the AI is correct and sufficient.", "Resolve controls flagged as needing more data by completing the epic.", "Fix issues in Jira to provide evidence (links to designs, functional specs…).", "Final decision on whether the gate is passed or not."],
      value: ["↑ Efficiency: repetitive review and validation automated", "↓ Human errors: consistent, homogeneous checks", "↑ Early detection of risks", "↑ Productivity: QA focuses on higher-value work"],
      risks: ["Quality of the epic: without its attributes table many controls end up needing more data", "Availability of the Jira connection (the process stops if Jira does not respond)", "No formal approval workflow yet for the gate decision"]
    },

    "vulnerability-certification": {
      updated: "28/11/2026",
      tagline: "From the alert to confidence: remediation plus functional non-regression certification",
      process: ["Security", "Q Engineering"],
      purpose: "Certifies that the fixes applied to SAST/SCA vulnerabilities do not break the application, with a test depth proportional to the risk of each change and an evidence pack that lets every fix be reconstructed end to end: why it changed, what was tested and who decided.",
      problems: [
        "Avoid functional regressions caused by vulnerability fixes.",
        "Certify according to impact, not by inertia: not every fix carries the same regression risk.",
        "Reuse existing test coverage and test only the gaps of the change.",
        "Give Security, Delivery and the application owner traceable evidence for the Go / No-Go."
      ],
      scope: ["Impact analysis of each fix and recommended certification level (Decision Matrix)", "Target test plan from the code (Code2TP) and matching with existing coverage", "Automation of the gap tests and preparation of test data", "Evidence pack: vulnerability record, change sheet, matrix rationale, plan and coverage, test evidence, certification record"],
      agents: [
        { name: "Impact and risk", role: "Diff + dependencies + business → impact map and proposed certification level" },
        { name: "Code2TP", role: "Impact map + code → target plan and scenarios" },
        { name: "Coverage and gaps", role: "Target plan + QA catalogue → match, validity and gaps" },
        { name: "Automation", role: "Gaps + available framework → reviewable tests and scripts" },
        { name: "Test data", role: "Scenarios + preconditions → fixtures and required data" }
      ],
      autonomy: { level: 2, label: "Semi-autonomous (HITL)", text: "The agency proposes; the application owner and QA validate risk and scope, coverage and gaps, and the Go / No-Go; Security verifies the technical closure." },
      limits: ["It does not replace the security scanner: the technical fix is verified by Security with SAST/SCA.", "The matrix recommends; it is never used as an autonomous score.", "Level 0 (no functional campaign) always requires a justified no-impact statement and explicit human acceptance."],
      human: ["Validation of risk and scope, of coverage and gaps, and the final Go / No-Go decision, recorded in a certification record."],
      value: ["Certification proportional to risk", "Reuse of existing test assets", "Auditable traceability from the alert to the decision"],
      risks: ["Access to the client's repositories, environments and test data", "Quality of the existing test catalogue for matching", "Coordination between Security, Delivery and the application owner"]
    },

    "test-data": {
      updated: "15/10/2026",
      autonomy: { level: 2, label: "Semi-autonomous (HITL)", text: "Agents interpret the data model and generate and validate the data; a person validates volumes and business rules before populating the environment." }
    }
  },

  /* ---------- Governance model (slide "From governing AI to governing a market of agents") ---------- */
  governanceModel: {
    title: "From governing AI to governing a market of agents",
    subtitle: "An evolutionary approach towards transactional autonomy, observable and governed by design",
    what: "We evolve from manual control of models and isolated use cases towards a governed market where humans and AI agents publish demands, compete for work, deliver results and operate under rules and evidence.",
    foundations: [
      { name: "Identity and permissions", text: "Who can take part and what they can do.", icon: "shield" },
      { name: "Rules and policies", text: "Executable rules that govern every interaction.", icon: "gear" },
      { name: "Traceability and evidence", text: "Everything is recorded and auditable end to end.", icon: "database" },
      { name: "Supervision and control", text: "Real-time observability and intervention when needed.", icon: "eye" }
    ],
    market: [
      { name: "Demand", text: "What is needed is published." },
      { name: "Bid", text: "Eligible agents compete." },
      { name: "Award", text: "The requester selects the best option." },
      { name: "Delivery", text: "The agent delivers the agreed artefact." },
      { name: "Acceptance", text: "It is accepted or rejected. If rejected, it can be delivered again." }
    ],
    states: ["Open", "Awarded", "In progress", "Delivered", "Accepted (closed)"],
    rejectNote: "Rejected → redelivery allowed",
    planes: [
      { name: "1. Execution plane (the market)", text: "Where the work happens and value is created.", items: ["Demand", "Bid", "Award", "Delivery", "Acceptance"] },
      { name: "2. Control and governance plane", text: "Defines rules, limits, permissions and evidence.", items: ["Participants", "Rules", "States", "Data", "Evidence", "Supervision"] }
    ],
    allocation: [
      { levels: "Levels 1–3", name: "Controlled allocation", text: "Flows and the orchestrator decide which agent performs each function." },
      { levels: "Level 4", name: "Governed marketplace", text: "The requester chooses among the eligible bids within the rules." },
      { levels: "Level 5", name: "Adaptive market", text: "The market optimises allocation considering quality, cost, risk and performance." }
    ],
    allocationNote: "At every level, the decision is always made within a perimeter of rules, permissions and control.",
    levels: [
      { n: 1, name: "Controlled experimentation", focus: "Visibility and policies", model: "Isolated use cases", decision: "User", mechanism: "Policies and manual review" },
      { n: 2, name: "Governed platform", focus: "Identity and traceability", model: "Registered agents", decision: "Predefined flow", mechanism: "Identity, permissions and traceability" },
      { n: 3, name: "Governed orchestration", focus: "Rules and supervision", model: "Multi-agent processes", decision: "Central orchestrator", mechanism: "Executable rules and states" },
      { n: 4, name: "Governed marketplace", focus: "Demand, bid and transaction", model: "Supply and demand of capabilities", decision: "Requester within the market", mechanism: "Market engine, transactions and evidence" },
      { n: 5, name: "Adaptive market", focus: "Reputation, economy and federation", model: "Federated ecosystem", decision: "Dynamic optimisation", mechanism: "Reputation, economy and continuous control" }
    ],
    benefits: ["Greater efficiency and productivity", "Better quality and specialisation", "Controlled risk and compliance", "End-to-end traceability", "Scalability and continuous adaptation"],
    outcomes: ["Increases operational autonomy", "Increases embedded governance", "Reduces manual intervention"],
    closing: "We don't govern every agent decision; we govern who can take part, what they can do, under which rules and with what evidence."
  },

  /* ---------- Preloaded End-to-End examples ----------
     Each example opens on the canvas as an editable board.
     nodes: {id, type, x, y, w, title, tag, body, icons}; edges: {from, to, fs, ts, dir} (sides t/r/b/l). */
  examples: [
    {
      id: "front-modernisation",
      title: "Front modernisation and certification pack",
      approach: "Modernisation + certification",
      reference: "Reference at a banking client in Spain (anonymised)",
      summary: "An end-to-end agentic approach that modernises legacy front applications and guarantees their quality and compliance under an industrialised, repeatable model.",
      phases: [
        { name: "Understand", text: "Analyse the legacy front to understand its complexity, technologies and dependencies." },
        { name: "Modernise", text: "Apply our modernisation framework with execution and automation capabilities to update the front." },
        { name: "Optimise", text: "Continuously optimise performance, architecture and user experience." }
      ],
      agents: [
        { name: "Code to Plan agent", text: "Analyses the code and generates the initial test plan with coverage and key cases." },
        { name: "Business normaliser agent", text: "Normalises business terminology, dictionaries and rules to improve traceability and validation." },
        { name: "Modernisation optimiser agent", text: "Validates change requirements, impacts and risks to optimise the modernisation plan." },
        { name: "Test data preparer agent", text: "Generates and provisions synthetic data and environments for consistent, reproducible tests." },
        { name: "STLC executor agent", text: "Orchestrates and runs tests across the whole STLC and delivers evidence and a quality report." }
      ],
      assets: ["Test plan", "Business dictionary", "Impact and requirements matrix", "Synthetic data and environments", "Evidence and reports", "Quality dashboard"],
      benefits: ["Faster, safer modernisation", "Quality assured from design", "Less rework, more efficiency", "Repeatable, scalable approach", "Decisions based on data and evidence", "Compliance and auditability guaranteed"],
      closing: "A differential NTT DATA agentic approach that combines modernisation, automation and certification to deliver business value.",
      board: {
        nodes: [
          { id: "fm-in", type: "note", x: 40, y: 250, w: 210, title: "Legacy front application", tag: "", body: "Legacy technologies\nMonolithic front\nDependencies", icons: ["web"] },
          { id: "fm-p1", type: "stage", x: 320, y: 40, w: 300, title: "1. Understand", tag: "", body: "Analyse the legacy front: complexity, technologies and dependencies", icons: ["eye"] },
          { id: "fm-p2", type: "stage", x: 700, y: 40, w: 300, title: "2. Modernise", tag: "", body: "Modernisation framework with execution and automation capabilities", icons: ["gear"] },
          { id: "fm-p3", type: "stage", x: 1080, y: 40, w: 300, title: "3. Optimise", tag: "", body: "Performance, architecture and user experience, continuously", icons: ["chart"] },
          { id: "fm-a1", type: "agency", x: 320, y: 260, w: 200, title: "Code to Plan agent", tag: "Coverage", body: "Initial test plan with coverage and key cases", icons: ["agent", "doc"] },
          { id: "fm-a2", type: "agency", x: 545, y: 260, w: 200, title: "Business normaliser agent", tag: "Business Expert", body: "Terminology, dictionaries and rules for traceability", icons: ["agent", "rag"] },
          { id: "fm-a3", type: "agency", x: 770, y: 260, w: 200, title: "Modernisation optimiser agent", tag: "Risk-Based Testing", body: "Change requirements, impacts and risks", icons: ["agent", "api"] },
          { id: "fm-a4", type: "agency", x: 995, y: 260, w: 200, title: "Test data preparer agent", tag: "TDM Agency", body: "Synthetic data and environments, reproducible", icons: ["agent", "database"] },
          { id: "fm-a5", type: "agency", x: 1220, y: 260, w: 200, title: "STLC executor agent", tag: "STLC Runner", body: "Runs the whole STLC with evidence and quality report", icons: ["agent", "play"] },
          { id: "fm-out", type: "note", x: 1490, y: 250, w: 220, title: "Modernised and certified application", tag: "", body: "Modernised front\nQuality guaranteed\nReady for production", icons: ["shield"] },
          { id: "fm-assets", type: "rag", x: 320, y: 500, w: 1100, title: "Reusable industrialised assets", tag: "", body: "Test plan · Business dictionary · Impact and requirements matrix · Synthetic data and environments · Evidence and reports · Quality dashboard", icons: ["doc", "rag", "database", "shield", "chart"] },
          { id: "fm-hitl", type: "hitl", x: 1490, y: 500, w: 220, title: "HitL · Q Coach", tag: "", body: "validates evidence and certification", icons: ["person"] }
        ],
        edges: [
          { from: "fm-in", to: "fm-p1", fs: "t", ts: "l", dir: "one" },
          { from: "fm-p1", to: "fm-p2", fs: "r", ts: "l", dir: "one" },
          { from: "fm-p2", to: "fm-p3", fs: "r", ts: "l", dir: "one" },
          { from: "fm-p3", to: "fm-out", fs: "r", ts: "t", dir: "one" },
          { from: "fm-a1", to: "fm-a2", fs: "r", ts: "l", dir: "one" },
          { from: "fm-a2", to: "fm-a3", fs: "r", ts: "l", dir: "one" },
          { from: "fm-a3", to: "fm-a4", fs: "r", ts: "l", dir: "one" },
          { from: "fm-a4", to: "fm-a5", fs: "r", ts: "l", dir: "one" },
          { from: "fm-in", to: "fm-a1", fs: "r", ts: "l", dir: "one" },
          { from: "fm-a5", to: "fm-out", fs: "r", ts: "l", dir: "one" },
          { from: "fm-assets", to: "fm-a3", fs: "t", ts: "b", dir: "both" },
          { from: "fm-out", to: "fm-hitl", fs: "b", ts: "t", dir: "one" }
        ]
      }
    },
    {
      id: "vulnerability-certification",
      title: "Vulnerability remediation and no-regression certification",
      approach: "Remediation + certification",
      reference: "Reference at a banking client (anonymised): web, mobile and API fixes certified on the client's own stack",
      summary: "Two value chains, one reliable decision: remediation removes the technical risk and certification proves the fix does not break the application. Test depth follows the risk of the change, not inertia.",
      phases: [
        { name: "Remediate", text: "Inventory and normalise SAST/SCA findings, analyse and prioritise by real exposure, design the treatment, fix at source through pull requests and validate the correction with a security re-scan." },
        { name: "Assess impact", text: "Identify the fix (application, repositories, components, productive use) and estimate the risk: functional impact, complexity and criticality." },
        { name: "Decide depth", text: "The Decision Matrix (functional impact × change complexity) recommends level 0 (no functional campaign, justified), level 1 (targeted tests) or level 2 (focused or full regression)." },
        { name: "Certify", text: "Contrast target tests with existing coverage, close the gaps, run manual or automated tests and approve with evidence (Go / No-Go)." }
      ],
      agents: [
        { name: "Impact and risk agent", text: "Diff + dependencies + business context → impact map and proposed certification level." },
        { name: "Code to Test Plan agent", text: "Impact map + code → target plan and scenarios (journeys, API, back end, E2E, negative cases)." },
        { name: "Coverage and gaps agent", text: "Target plan + QA catalogue → match, validity and gaps. Certification gap = required test plan − valid existing coverage." },
        { name: "Automation agent", text: "Gaps + available framework → reviewable tests and scripts." },
        { name: "Test data agent", text: "Scenarios + preconditions → fixtures and the data needed." }
      ],
      assets: ["Vulnerability record", "Change sheet (fix, PR, dependencies)", "Decision Matrix rationale", "Test plan and coverage", "Test evidence", "Certification record (Go / No-Go)"],
      benefits: ["Certification proportional to risk", "Reuse of existing test assets", "Two closing criteria: vulnerability fixed + no functional regression", "Every fix traceable end to end", "Auditable, human-governed decisions", "Governance metrics: lead time, reuse, gaps covered, defects, traceability"],
      closing: "The agency proposes; the application owner and QA validate; security verifies the technical closure.",
      board: {
        nodes: [
          { id: "vc-in", type: "note", x: 40, y: 230, w: 210, title: "Security findings", tag: "", body: "SAST / SCA alerts\nDependencies\nCode and diffs", icons: ["shield", "github"] },
          { id: "vc-r1", type: "stage", x: 320, y: 40, w: 250, title: "A1. Inventory and triage", tag: "", body: "Normalise, de-duplicate and prioritise by real exposure", icons: ["eye"] },
          { id: "vc-r2", type: "stage", x: 610, y: 40, w: 250, title: "A2. Fix at source", tag: "", body: "Treatment design, pull requests, code review and CI", icons: ["githubactions"] },
          { id: "vc-r3", type: "stage", x: 900, y: 40, w: 250, title: "A3. Validate the fix", tag: "", body: "Security re-scan: the finding disappears", icons: ["shield"] },
          { id: "vc-a1", type: "agency", x: 320, y: 250, w: 200, title: "Impact and risk", tag: "Vulnerability Certification", body: "Impact map and proposed level", icons: ["agent", "api"] },
          { id: "vc-a2", type: "agency", x: 545, y: 250, w: 200, title: "Code to Test Plan", tag: "Coverage", body: "Target plan and scenarios", icons: ["agent", "doc"] },
          { id: "vc-a3", type: "agency", x: 770, y: 250, w: 200, title: "Coverage and gaps", tag: "Coverage", body: "Match, validity and gaps vs existing tests", icons: ["agent", "chart"] },
          { id: "vc-a4", type: "agency", x: 995, y: 250, w: 200, title: "Automation", tag: "STLC Runner", body: "Reviewable tests and scripts for the gaps", icons: ["agent", "webdriverio"] },
          { id: "vc-a5", type: "agency", x: 1220, y: 250, w: 200, title: "Test data", tag: "TDM Agency", body: "Fixtures and data for the scenarios", icons: ["agent", "database"] },
          { id: "vc-dm", type: "rag", x: 320, y: 480, w: 650, title: "Decision Matrix", tag: "", body: "Functional impact × change complexity\nLevel 0 · no functional campaign (justified)\nLevel 1 · targeted tests\nLevel 2 · focused or full regression", icons: ["gear", "doc"] },
          { id: "vc-hitl", type: "hitl", x: 1010, y: 480, w: 410, title: "HitL · application owner + QA", tag: "", body: "validate risk and scope → coverage and gaps → Go / No-Go\nSecurity verifies the technical closure", icons: ["person"] },
          { id: "vc-out", type: "note", x: 1490, y: 230, w: 230, title: "Certified fix", tag: "", body: "Vulnerability fixed\nNo functional regression\nCertification record with evidence", icons: ["shield", "doc"] }
        ],
        edges: [
          { from: "vc-in", to: "vc-r1", fs: "t", ts: "l", dir: "one" },
          { from: "vc-r1", to: "vc-r2", fs: "r", ts: "l", dir: "one" },
          { from: "vc-r2", to: "vc-r3", fs: "r", ts: "l", dir: "one" },
          { from: "vc-r3", to: "vc-out", fs: "r", ts: "t", dir: "one" },
          { from: "vc-in", to: "vc-a1", fs: "r", ts: "l", dir: "one" },
          { from: "vc-a1", to: "vc-a2", fs: "r", ts: "l", dir: "one" },
          { from: "vc-a2", to: "vc-a3", fs: "r", ts: "l", dir: "one" },
          { from: "vc-a3", to: "vc-a4", fs: "r", ts: "l", dir: "one" },
          { from: "vc-a4", to: "vc-a5", fs: "r", ts: "l", dir: "one" },
          { from: "vc-a5", to: "vc-out", fs: "r", ts: "l", dir: "one" },
          { from: "vc-a1", to: "vc-dm", fs: "b", ts: "t", dir: "both" },
          { from: "vc-dm", to: "vc-hitl", fs: "r", ts: "l", dir: "one" },
          { from: "vc-hitl", to: "vc-out", fs: "r", ts: "b", dir: "one" }
        ]
      }
    }
  ]
});
