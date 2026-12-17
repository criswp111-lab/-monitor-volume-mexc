const ALLOWED_ORIGIN = "https://criswp111-lab.github.io";
const UPSTREAM = "https://api.mexc.com";

function corsHeaders(origin) {
  const headers = new Headers({
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  });
  if (origin === ALLOWED_ORIGIN) headers.set("Access-Control-Allow-Origin", ALLOWED_ORIGIN);
  return headers;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "";

    if (origin !== ALLOWED_ORIGIN) {
      return new Response("Origem não autorizada.", { status: 403 });
    }

    const headers = corsHeaders(origin);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (request.method !== "GET") return new Response("Método não permitido.", { status: 405, headers });

    const isContracts = url.pathname === "/api/v1/contract/detail/country";
    const isKline = /^\/api\/v1\/contract\/kline\/[A-Z0-9_]+$/.test(url.pathname);
    if (!isContracts && !isKline) {
      return new Response(JSON.stringify({ success: false, message: "Endpoint não permitido." }), {
        status: 404, headers: { ...Object.fromEntries(headers), "Content-Type": "application/json; charset=utf-8" }
      });
    }

    if (isKline) {
      const interval = url.searchParams.get("interval");
      const start = Number(url.searchParams.get("start"));
      const end = Number(url.searchParams.get("end"));
      if (interval !== "Min1" || !Number.isFinite(start) || !Number.isFinite(end) || end <= start || end - start > 2000 * 60) {
        return new Response(JSON.stringify({ success: false, message: "Parâmetros de candles inválidos." }), {
          status: 400, headers: { ...Object.fromEntries(headers), "Content-Type": "application/json; charset=utf-8" }
        });
      }
    }

    const upstreamUrl = new URL(url.pathname + url.search, UPSTREAM);
    try {
      const upstream = await fetch(upstreamUrl.toString(), {
        headers: { "Accept": "application/json" },
        cf: { cacheTtl: isContracts ? 300 : 15, cacheEverything: true }
      });
      const responseHeaders = new Headers(headers);
      responseHeaders.set("Content-Type", upstream.headers.get("Content-Type") || "application/json; charset=utf-8");
      responseHeaders.set("Cache-Control", isContracts ? "public, max-age=60" : "public, max-age=10");
      return new Response(upstream.body, { status: upstream.status, headers: responseHeaders });
    } catch (error) {
      return new Response(JSON.stringify({ success: false, message: "Falha ao consultar a API MEXC." }), {
        status: 502, headers: { ...Object.fromEntries(headers), "Content-Type": "application/json; charset=utf-8" }
      });
    }
  }
};
