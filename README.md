# Monitor de Volume MEXC

Aplicação web mobile-first para consultar dados públicos de contratos perpétuos USDT da MEXC, sem gráficos.

## Configuração
- Contrato padrão: **BTCUSDT.P** (símbolo da API: `BTC_USDT`).
- Velas de 1 minuto e histórico dos últimos 5 dias.
- Busca de outros contratos perpétuos USDT.
- Destaques do maior volume em velas positivas e negativas.
- Aviso de volume anormal comparado à média das 60 velas anteriores.
- O app não solicita chave API e não envia ordens.

## Proxy gratuito (Cloudflare Workers)
A API da MEXC pode bloquear chamadas feitas diretamente pelo navegador por CORS. O arquivo `cloudflare-worker.js` contém um proxy restrito aos dois endpoints públicos usados pelo monitor e ao domínio deste GitHub Pages.

1. Crie uma conta gratuita no Cloudflare.
2. No painel, abra **Workers & Pages** e escolha **Create application** / **Create Worker**.
3. Dê um nome ao Worker e crie-o.
4. Abra **Edit code** e substitua o código de exemplo pelo conteúdo completo de `cloudflare-worker.js` deste repositório.
5. Clique em **Deploy**. O Cloudflare mostrará um endereço terminado em `.workers.dev`.
6. Abra `config.js` neste repositório e substitua o valor vazio por esse endereço, acrescentando `/api/v1/contract`. Exemplo de formato: `https://nome-do-seu-worker.seu-identificador.workers.dev/api/v1/contract`.
7. Salve a alteração. Aguarde o GitHub Pages publicar e recarregue o monitor.

**Importante:** não coloque senhas, tokens ou chaves API no código. Este proxy usa somente dados públicos e aceita requisições GET do domínio do aplicativo. O endereço do Worker é público, mas os endpoints permitidos são limitados.

## Gratuito
O plano Workers Free oferece atualmente até 100.000 requisições por dia e 10 ms de CPU por requisição. O monitor consulta os dados em pequenos blocos e atualiza uma vez por minuto. Os limites são compartilhados com outros Workers da mesma conta; se forem excedidos, o serviço pode parar até a cota diária reiniciar. Consulte os limites atuais antes de usar: https://developers.cloudflare.com/workers/platform/limits/

## Interpretação dos dados
“Vela positiva” e “vela negativa” indicam apenas se o fechamento ficou acima ou abaixo da abertura. Isso não identifica diretamente quem iniciou as negociações. Os dados são informativos e não constituem sinais de compra ou venda.

## Limitações
- Alertas do navegador funcionam enquanto a página/app está aberto e as permissões estão concedidas.
- Alertas confiáveis com o app totalmente fechado exigem outro serviço de monitoramento e notificações push.
- Este projeto é uma aplicação web/PWA, não um APK Android.

## Arquivos
- `index.html`: interface.
- `styles.css`: visual responsivo.
- `app.js`: consulta, histórico, cálculos e alertas.
- `config.js`: endereço do proxy.
- `cloudflare-worker.js`: proxy Cloudflare gratuito.
- `manifest.webmanifest` e `sw.js`: base PWA/offline.
- `docs/LOGICA.md`: regras de cálculo.
