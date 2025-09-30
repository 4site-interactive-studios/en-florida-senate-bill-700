(() => {
  /**
   * =========================
   * Settings
   * =========================
   */
  const REDIRECT_URL = "https://google.com";            // Where to send blocked visitors
  const BLOCKED_COUNTRIES = ["CN", "RU", "IR", "KP", "CU", "VE", "SY"]; // ISO 3166-1 alpha-2
  const TRACE_PATH = "/cdn-cgi/trace";                  // Cloudflare trace endpoint
  const TIMEOUT_MS = 1500;                              // Abort fetch after this many ms

  /**
   * =========================
   * Helpers
   * =========================
   */
  // Build a case-insensitive URLSearchParams map
  const params = new URLSearchParams(location.search);
  const qs = new Map();
  for (const [k, v] of params) qs.set(k.toLowerCase(), String(v || "").toLowerCase());

  // Enable logs if ?debug=true or ?mode=DEMO (case-insensitive)
  const DEBUG = qs.get("debug") === "true" || qs.get("mode") === "demo";
  const log = (...args) => { if (DEBUG) console.log("[CF Geo Redirect]", ...args); };

  if (typeof window === "undefined" || !("fetch" in window)) return;

  const traceURL = `${location.origin}${TRACE_PATH}`;
  const BLOCKED = new Set(BLOCKED_COUNTRIES.map(c => c.toUpperCase()));

  const withTimeout = (ms, run) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ms);
    return run(controller.signal).finally(() => clearTimeout(timer));
  };

  const fetchTrace = (signal) =>
    fetch(traceURL, { cache: "no-store", signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Trace fetch failed: ${res.status}`);
        return res.text();
      });

  const parseTrace = (text) => {
    const data = Object.create(null);
    for (const line of text.split("\n")) {
      const i = line.indexOf("=");
      if (i > -1) {
        const key = line.slice(0, i).trim();
        const val = line.slice(i + 1).trim();
        if (key) data[key] = val;
      }
    }
    return data;
  };

  withTimeout(TIMEOUT_MS, (signal) => fetchTrace(signal))
    .then((txt) => {
      const trace = parseTrace(txt);
      const country = String(trace.loc || "").trim().toUpperCase();
      log("loc:", country, "trace:", trace);

      if (BLOCKED.has(country)) {
        log(`Blocked country detected (${country}). Redirecting to ${REDIRECT_URL}`);
        window.location.replace(REDIRECT_URL); // use replace to avoid back-button loop
      } else {
        log(`Country allowed (${country}). No redirect.`);
      }
    })
    .catch((err) => {
      // Fail open on any error
      log("Trace check skipped due to error:", err && err.message ? err.message : err);
    });
})();
