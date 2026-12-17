# Monitor de Volume — Demonstração

Versão de teste da interface PWA. **Todos os números são fictícios e gerados localmente no navegador.** Este projeto não consulta corretoras, APIs de mercado, ativos financeiros nem envia ordens.

## Testar no Android
1. Abra o endereço do GitHub Pages no Chrome.
2. Aguarde a página carregar e abra o menu do Chrome.
3. Escolha **Instalar app** ou **Adicionar à tela inicial** (o texto pode variar).
4. Abra o aplicativo instalado.
5. Toque em **Ativar notificações** e permita, se quiser testar avisos do Android.
6. Use a busca para alternar entre Canal A, Canal B e Canal C.
7. Use **Testar aviso de falha** para conferir o aviso de demonstração.

## O que esta versão testa
- Layout responsivo para celular.
- Instalação PWA e ícones.
- Cache dos arquivos básicos para abertura offline.
- Notificações locais enquanto o navegador/app está em execução.
- Som, seleção de canais e atualização de dados fictícios.

## Arquivos
- `index.html`: interface.
- `styles.css`: aparência.
- `app.js`: simulador local e interações.
- `manifest.webmanifest`: configuração instalável.
- `sw.js`: cache offline e clique nas notificações.
- `icon-192.png` e `icon-512.png`: ícones PWA.

## Limitações
O simulador não mede desempenho de notificações com o app encerrado e não representa dados reais. A publicação pelo GitHub Pages pode levar alguns minutos para atualizar. Se o celular mostrar a versão antiga, feche o app, atualize o site e abra novamente.
