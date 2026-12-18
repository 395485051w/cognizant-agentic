// Reads shared with other agent sites. Public snapshot data only, so callerOrigins "*".
import "../runtime.js";
const A = globalThis.FundingBasisAgent;
function def(name, description, properties, required, execute) {
  return { name, description, effect: "read", availability: "bridge", callerOrigins: ["*"],
    inputSchema: { type: "object", properties, additionalProperties: false, ...(required ? { required } : {}) },
    execute };
}
export function registerActions(actions) {
  actions.register(def("get_market_state",
    "Read all symbols with price, basis %, funding %/8h and open interest.",
    {}, null, async () => ({ ok: true, rows: A.data })));
  actions.register(def("get_symbol",
    "Read one symbol by ticker with crowding summary.",
    { symbol: { type: "string", enum: ["BTC","ETH","SOL","BNB","XRP"] } }, ["symbol"],
    async ({ symbol } = {}) => {
      const r = A.data.find(x => x.symbol === String(symbol || "").toUpperCase());
      return r ? { ok: true, row: r, summary: A.ask(r.symbol) }
               : { ok: false, reason: "Unknown symbol." };
    }));
  actions.register(def("get_alerts", "Read crowding/divergence alerts.",
    {}, null, async () => ({ ok: true, summary: A.ask("Show crowding alerts") })));
  actions.register(def("most_crowded", "Read most crowded long or short.",
    { side: { type: "string", enum: ["long","short"] } }, ["side"],
    async ({ side } = {}) => ({ ok: true, summary: A.ask(side === "short" ? "Most crowded short?" : "Most crowded long?") })));
}
export default registerActions;
