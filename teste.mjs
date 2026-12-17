// Uso: node teste.mjs https://SEU-WORKER.workers.dev
const base = process.argv[2]?.replace(/\/$/, '');
if (!base) { console.error('Informe a URL do Worker'); process.exit(1); }
const Origin = 'https://criswp111-lab.github.io';
const end = Math.floor(Date.now() / 1000);
for (const path of ['/health', '/detail/country', '/ticker', `/kline/BTC_USDT?interval=Min1&start=${end - 3600}&end=${end}`]) {
  try {
    const r = await fetch(base + path, { headers: { Origin } });
    const cors = r.headers.get('access-control-allow-origin') === Origin;
    console.log(r.ok && cors ? 'OK   ' : 'FALHA', r.status, path, cors ? '' : '(sem CORS)');
    if (!r.ok) console.log('     ', (await r.text()).slice(0, 200));
  } catch (e) { console.log('FALHA', path, e.message); }
}
