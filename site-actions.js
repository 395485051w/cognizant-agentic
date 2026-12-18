// Registers Funding & Basis Agent read actions with the agent runtime.
import "./runtime.js";
const A = globalThis.FundingBasisAgent;
function def(name, description, properties, required, execute) {
  return { name, description, effect: "read",
    inputSchema: { type: "object", properties, additionalProperties: false, ...(required ? { required } : {}) },
    execute };
}
export function registerActions(actions) {
  actions.register(def("get_market_state",
    "Read all symbols (BTC, ETH, SOL, BNB, XRP) with price, basis %, funding %/8h and open interest. Call before overview answers.",
    {}, null, async () => ({ ok: true, rows: A.data })));
  actions.register(def("get_symbol",
    "Read one symbol by ticker with crowding summary.",
    { symbol: { type: "string", enum: ["BTC","ETH","SOL","BNB","XRP"], description: "Ticker" } },
    ["symbol"],
    async ({ symbol } = {}) => {
      const r = A.data.find(x => x.symbol === String(symbol || "").toUpperCase());
      return r ? { ok: true, row: r, summary: A.ask(r.symbol) }
               : { ok: false, reason: "Unknown symbol. Known: BTC, ETH, SOL, BNB, XRP." };
    }));
  actions.register(def("get_alerts",
    "Read crowding and funding/basis divergence alerts.",
    {}, null, async () => ({ ok: true, summary: A.ask("Show crowding alerts") })));
  actions.register(def("most_crowded",
    "Read the most crowded long or short.",
    { side: { type: "string", enum: ["long","short"], description: "Side" } },
    ["side"],
    async ({ side } = {}) => ({ ok: true, summary: A.ask(side === "short" ? "Most crowded short?" : "Most crowded long?") })));
}
export default registerActions;
