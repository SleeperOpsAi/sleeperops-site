// SOURCE OF TRUTH for the three project showcases.
// Copy is verbatim from Adam (2026-11-29). Do not embellish, add metrics,
// or add employer/client specifics. Oracle HCM copy stays capability-level.

export const PROJECTS = [
  {
    key: 'hcm',
    name: 'Oracle HCM AI Assistant',
    kind: 'Enterprise HR knowledge system',
    deck: 'A private RAG assistant spanning the full Oracle Cloud HCM module set.',
    body:
      "Built to compound a decade of Oracle HCM expertise into one system: a retrieval-augmented knowledge base covering all 18 Oracle Cloud HCM domains — Payroll, Compensation, Core HR, Absence, Security, Fast Formula, Extracts, and more — each as its own domain-scoped agent. An ingestion pipeline handles a dozen document formats, and a fetcher pulls Oracle's own public release documentation so the knowledge base stays current every quarter. Around it sits a governance layer most internal tools skip: automated PII filtering, a taxonomy-consistency check, and a retrieval smoke-test gate that requires an agent to prove it actually pulled a real source before it's considered working — all enforced in CI. This is what applied enterprise AI looks like when it's built to be trusted, not just to demo.",
    signals: [
      'RAG across 18 Oracle HCM modules',
      '12-format ingestion pipeline',
      'Auto-fetched quarterly Oracle release updates',
      'CI-enforced governance (PII, taxonomy, retrieval smoke-test)',
    ],
    // Named in the copy above; the remaining 11 are deliberately not listed.
    namedModules: ['Payroll', 'Compensation', 'Core HR', 'Absence', 'Security', 'Fast Formula', 'Extracts'],
  },
  {
    key: 'mythos',
    name: 'MythOS',
    kind: 'Dynasty fantasy football decision system',
    deck: 'A research-first AI system for a 14-team dynasty league.',
    body:
      "Most fantasy tools publish a ranked list and call it authoritative. MythOS was built the opposite way: nothing gets into the system unless it can be grounded in how the field actually works, validated against real data, and tracked as either proven or assumed. The result is a decision system — projection models anchored to market consensus, a league-intelligence layer modeling all 14 teams' roster windows and tendencies, and trade machinery that constructs fair, mutually-beneficial deals — sitting on top of a deterministic core where the models decide and the language model only ever explains. The discipline is the point: an assumptions register keeps every load-bearing decision visible as validated-or-not, so the system can't quietly drift onto a wrong premise. That's the same rigor that separates production AI from a demo.",
    signals: [
      'Consensus-anchored projection models',
      'Full 14-team league-intelligence layer',
      'Deterministic-core + LLM-explains-never-decides architecture',
      'Assumptions register (validated / assumed / false)',
    ],
  },
  {
    key: 'flood',
    name: 'Flood',
    kind: 'NFL prediction & decision-support system',
    deck: "A validated win-probability engine that's honest about its own limits.",
    body:
      "Flood forecasts NFL outcomes across a decade of games — but the interesting part isn't the prediction, it's the validation. Its win-probability model was tested out-of-sample on a walk-forward backfill of 3,100+ games: when it says a team is 75% to win, reality tracks it. Just as important, the system is engineered to tell the truth about where it doesn't have an edge — it flags low-confidence outputs honestly instead of dressing them up, because a decision-support tool that overstates its own certainty is worse than useless. Under the hood: a weekly ETL pipeline, a live odds-API integration, an analytics UI, 1,100+ passing tests, and a six-gate release check every change has to clear before it ships.",
    signals: [
      'Walk-forward out-of-sample calibration',
      '3,100+ games backtested',
      'Weekly ETL + live odds integration',
      '1,100+ tests, six-gate release process',
    ],
  },
];
