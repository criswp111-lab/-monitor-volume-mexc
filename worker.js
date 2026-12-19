// Proxy somente-leitura para dados PÚBLICOS de futuros da MEXC. Sem chaves, sem ordens.
const UPSTREAM = 'https://api.mexc.com/api/v1/contract';
const ORIGINS = ['https://criswp111-lab.github.io', 'https://localhost', 'capacitor://localhost', 'http://localhost', 'http://localhost:8000'];

// Lista fechada de rotas: [padrão, cache em segundos]
const ROUTES = [
  [/^\/detail(\/country)?$/, 3600],
  [/^\/ticker$/, 5],
  [/^\/kline\/[A-Z0-9_]{3,30}$/, 10],
];

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');
    const cors = { 'Vary': 'Origin' };
    if (ORIGINS.includes(origin)) cors['Access-Control-Allow-Origin'] = origin;
    const reply = (body, status = 200) =>
      new Response(JSON.stringify(body), {
        status,
        headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      });

    if (request.method === 'OPTIONS')
      return new Response(null, { status: 204, headers: { ...cors, 'Access-Control-Allow-Methods': 'GET' } });
    if (request.method !== 'GET') return reply({ error: 'Método não permitido' }, 405);
    if (origin && !ORIGINS.includes(origin)) return reply({ error: 'Origem não permitida' }, 403);
    if (url.pathname === '/health') return reply({ ok: true });

    const route = ROUTES.find(([re]) => re.test(url.pathname));
    if (!route) return reply({ error: 'Rota desconhecida' }, 404);

    const query = new URLSearchParams();
    for (const key of ['interval', 'start', 'end']) {
      const value = url.searchParams.get(key);
      if (value && /^[A-Za-z0-9]{1,13}$/.test(value)) query.set(key, value);
    }
    const target = UPSTREAM + url.pathname + (query.size ? `?${query}` : '');

    try {
      const res = await fetch(target, {
        signal: AbortSignal.timeout(8000),
        cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': route[1], '300-599': 0 } },
      });
      const text = await res.text();
      let data;
      try { data = JSON.parse(text); }
      catch { return reply({ error: 'MEXC não devolveu JSON', status: res.status }, 502); }
      if (!res.ok || data.success === false)
        return reply({ error: 'Erro da MEXC', status: res.status, code: data.code }, res.status === 429 ? 429 : 502);
      return reply(data);
    } catch (e) {
      return reply({ error: 'Falha ao acessar a MEXC', detail: e.name }, 504);
    }
  },
};
