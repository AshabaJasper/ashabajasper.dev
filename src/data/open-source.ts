// Independent public demos. Keep these out of the Persmon delivery totals.
export const demoHome = "https://ashabajasper.github.io/AshabaJasper/";

export const demos = [
  {
    "name": "QuorumBench",
    "slug": "quorumbench",
    "copy": "Three classifiers vote on 240 public BANKING77 questions. Raising the cutoff from 0.50 to 0.70 prevents seven routing errors and sends 41 more questions to a reviewer.",
    "stack": "Python · scikit-learn · TypeScript",
    "action": "Compare voting rules"
  },
  {
    "name": "Shelfcast",
    "slug": "shelfcast",
    "copy": "A rolling backtest on UCI retail data compares eight product groups over 24 weeks. Boosting wins in three. Pick a week and see how each forecast would change a stock order.",
    "stack": "Python · Gradient boosting · React",
    "action": "Plan a stock order"
  },
  {
    "name": "TillMatch",
    "slug": "tillmatch",
    "copy": "Reconcile a simulated shop ledger with mobile money payouts. Follow a short payment from the sale to the provider statement, then see how a duplicate receipt affects the totals.",
    "stack": "TypeScript · Node.js · SQLite",
    "action": "Trace a payment"
  },
  {
    "name": "SpanRelay",
    "slug": "spanrelay",
    "copy": "Replay a simulated document pipeline. Two incidents have nearly identical tail latency, yet one fails 46 of 91 requests in 20 seconds. Inspect the individual service calls to find out why.",
    "stack": "OpenTelemetry · TypeScript · React",
    "action": "Replay an incident"
  }
].map((project) => ({
  ...project,
  demo: demoHome + project.slug + "/",
  source: "https://github.com/AshabaJasper/" + project.slug,
}));
