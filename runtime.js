// Funding & Basis Agent — browser runtime (Cognizant Open Agentic Web)
// Exposes a discoverable agent that answers funding/basis/crowding queries.
// Data: embedded snapshot derived from the Funding & Basis Monitor sample
// schema; swap SNAPSHOT for a live /api payload with the same shape.
(function (global) {
  "use strict";
  var SNAPSHOT = [
    { symbol: "BTC", venue: "Binance", price: 44281, basisPct: 0.08, fundingPct: 0.010, oiUsd: 8200000000, vol24h: 31000000000 },
    { symbol: "ETH", venue: "Binance", price: 1352, basisPct: -0.04, fundingPct: -0.012, oiUsd: 4100000000, vol24h: 14000000000 },
    { symbol: "SOL", venue: "Binance", price: 53.8, basisPct: 0.21, fundingPct: 0.062, oiUsd: 690000000, vol24h: 2100000000 },
    { symbol: "BNB", venue: "Binance", price: 426, basisPct: 0.02, fundingPct: 0.004, oiUsd: 480000000, vol24h: 900000000 },
    { symbol: "XRP", venue: "OKX", price: 0.62, basisPct: -0.18, fundingPct: -0.045, oiUsd: 310000000, vol24h: 1100000000 }
  ];
  function annualized(f) { return f * 3 * 365; } // 8h funding periods
  function crowd(r) {
    if (r.fundingPct > 0.05) return "crowded long (extreme positive funding)";
    if (r.fundingPct < -0.05) return "crowded short (extreme negative funding)";
    if (Math.sign(r.fundingPct) !== Math.sign(r.basisPct) && r.basisPct !== 0)
      return "funding/basis divergence — watch for a squeeze";
    return "balanced";
  }
  function fmt(n) { return n >= 1e9 ? "$" + (n / 1e9).toFixed(1) + "B" : "$" + Math.round(n / 1e6) + "M"; }
  function describe(r) {
    return r.symbol + " (" + r.venue + "): price $" + r.price + ", basis " + r.basisPct.toFixed(2) +
      "%, funding " + r.fundingPct.toFixed(3) + "%/8h (" + annualized(r.fundingPct).toFixed(1) +
      "% annualized), open interest " + fmt(r.oiUsd) + " — " + crowd(r) + ".";
  }
  var agent = {
    id: "funding-basis-agent",
    capabilities: ["funding-rate lookup", "basis lookup", "crowding alerts", "most crowded long/short"],
    ask: function (query) {
      var q = String(query || "").toLowerCase();
      var hit = SNAPSHOT.filter(function (r) { return q.indexOf(r.symbol.toLowerCase()) >= 0; });
      if (hit.length) return hit.map(describe).join(" ");
      if (q.indexOf("crowd") >= 0 || q.indexOf("alert") >= 0) {
        var flagged = SNAPSHOT.filter(function (r) { return crowd(r) !== "balanced"; });
        return flagged.length ? flagged.map(describe).join(" ") : "No crowding alerts in the current snapshot.";
      }
      if (q.indexOf("long") >= 0) {
        var top = SNAPSHOT.slice().sort(function (a, b) { return b.fundingPct - a.fundingPct; })[0];
        return "Most crowded long: " + describe(top);
      }
      if (q.indexOf("short") >= 0) {
        var bot = SNAPSHOT.slice().sort(function (a, b) { return a.fundingPct - b.fundingPct; })[0];
        return "Most crowded short: " + describe(bot);
      }
      return "Ask me about a symbol (BTC, ETH, SOL, BNB, XRP), crowding alerts, " +
        "or the most crowded long/short. Example: \"Is SOL crowded?\"";
    },
    data: SNAPSHOT
  };
  global.FundingBasisAgent = agent;
  if (typeof module !== "undefined" && module.exports) module.exports = agent;
})(typeof window !== "undefined" ? window : globalThis);
