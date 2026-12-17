# Monitor de Volume MEXC

Aplicação web mobile-first para acompanhar contratos perpétuos USDT da MEXC, sem gráficos.

## Configuração inicial
- Contrato padrão na interface: **BTCUSDT.P** (símbolo da API: `BTC_USDT`).
- Mercado: MEXC Futures, contratos perpétuos liquidados em USDT.
- Intervalo: velas de 1 minuto.
- Janela histórica: últimos 5 dias (até 7.200 velas).
- Pesquisa de outros contratos pela lupa/campo de busca.
- Destaques: maior vela positiva e maior vela negativa por volume.
- Alerta de volume anormal: vela fechada com pelo menos 2x a média das 60 velas anteriores.

## Executar
Abra `index.html` por um servidor HTTPS/localhost (não pelo protocolo `file://`). O projeto é uma PWA inicial; publique os arquivos estáticos em um host HTTPS para testar instalação e notificações no navegador.

## Dados e interpretação
A aplicação usa somente endpoints públicos de dados de mercado da MEXC Futures. Não solicita chave API e não envia ordens. O rótulo “positiva/negativa” é determinado pela relação entre abertura e fechamento da vela; isso não é o mesmo que medir o fluxo agressor real de compras e vendas.

A API limita o retorno de candles por chamada; por isso o histórico de cinco dias é solicitado em blocos. Consulte a documentação oficial da MEXC Futures para os endpoints e limites atuais:
- [Documentação MEXC Futures](https://www.mexc.io/api-docs/futures/integration-guide)
- [Dados de candles](https://www.mexc.io/api-docs/futures/market-endpoints/get-candlestick-data)
- [Informações de contratos](https://www.mexc.io/api-docs/futures/market-endpoints/get-contract-info)

## Limitações desta primeira etapa
- Atualização automática ocorre enquanto a página/app está aberta.
- Notificações do navegador dependem de permissão e do suporte do dispositivo.
- Monitoramento e notificações confiáveis com o app totalmente encerrado exigem backend sempre ativo e push notifications; isso ainda não está implementado.
- O acesso direto à API pelo navegador pode depender de CORS e das políticas atuais da MEXC; precisa ser testado no ambiente publicado.
- Ainda não é um APK Android.

## Arquivos
- `index.html`: interface sem gráfico.
- `styles.css`: tema escuro responsivo.
- `app.js`: busca de contratos, histórico, cálculos e alertas enquanto aberto.
- `manifest.webmanifest` e `sw.js`: base PWA/offline.
- `docs/LOGICA.md`: regras de cálculo e limitações.
