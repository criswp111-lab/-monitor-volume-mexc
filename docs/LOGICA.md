# Regras do monitor

- Fonte: endpoints públicos de mercado da MEXC Futures.
- Universo: contratos perpétuos liquidados em USDT, ativos e não ocultos.
- Padrão visual: BTCUSDT.P; símbolo da API: BTC_USDT.
- Intervalo: Min1.
- Histórico: cinco dias corridos (7.200 minutos).
- A API limita cada consulta a 2.000 pontos; o cliente divide o período em blocos menores.
- Maior vela positiva: maior campo `vol` entre velas fechadas com fechamento >= abertura.
- Maior vela negativa: maior campo `vol` entre velas fechadas com fechamento < abertura.
- Volume anormal: volume da vela fechada >= 2 vezes a média das 60 velas fechadas anteriores.
- O rótulo positiva/negativa é inferido pela direção da vela (open/close). Não representa o fluxo agressor real de ordens compradoras/vendedoras.
- A API documenta `vol` como volume em contratos e `amount` como valor negociado; a interface prioriza amount quando disponível.

## Limitações da primeira versão

A atualização periódica acontece enquanto a página/app está em execução. Notificações Web dependem da permissão do navegador e não garantem monitoramento com o app totalmente encerrado. Para isso, será necessário adicionar um serviço backend sempre ativo e integrar notificações push.