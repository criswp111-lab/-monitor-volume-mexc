# Como publicar a correção
1. Cloudflare: crie o Worker `monitor-volume-proxy`, cole `worker.js` e publique.
2. Abra `https://SEU-WORKER.workers.dev/detail/country`. Deve aparecer JSON.
3. Em `app.js`, na linha `const API`, coloque o endereço do Worker.
4. No GitHub, envie (Add file > Upload files): app.js, sw.js, manifest.webmanifest, icon-192.png, icon-512.png.
5. Espere o GitHub Pages publicar, abra o site no Chrome do Android, recarregue e use o menu > "Instalar app".

## Teste (opcional, Node 18+)
`node teste.mjs https://SEU-WORKER.workers.dev`

## Manutenção
- Mudou o endereço do site? Atualize `ORIGINS` no `worker.js`.
- Ao adicionar um arquivo ao app, inclua em `FILES` no `sw.js`.
