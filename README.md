# Gabi Marmitas & Jantinhas · prévia de site + cardápio digital

Prévia gratuita construída em 17/12/2026 para a Gabi (Gabriela Oliveira), Bridgeport, CT.
Stack: React + TypeScript + Vite + styled-components, mesma arquitetura de brazil-plus e espaco-lodan-kids.

## Dados reais usados (fontes)
- Leads: `~/workspace/prospeccao-ef-solutions/leads-eua-whatsapp-60-17-12.md` item 26 e
  `leads-eua-60-frente-nordeste.md` item 13.
- Flyers públicos dela em grupos do Facebook (Brasileiros Em Bridgeport CT, Melhores comida
  brasileira de Connecticut e outros), posts de 27/09 a 16/12/2026, lidos via facebook-cli
  e busca social. Bio: "Sou a Gabi, Jantinhas todos os Dias fresquinhas. Comida Caseira,
  Comida que Abraça!"
- Confirmados: WhatsApp (203) 218-4551, Bridgeport CT, marmita média $15 e grande $18,
  Coca-Cola, Diet e Fanta lata $2, taxa de delivery $3, almoço a partir das 12h, jantinha
  a partir das 18h30, domingo com feijão tropeiro, salpicão e mini bebida grátis, quinta
  com creme de milho, sexta feijoada da casa, açaí pequeno 9 oz $9 e grande 16 oz $15
  (5 complementos grátis, adicional $1.50), vitamina de açaí 16 oz $8, combo marmita
  média + vitamina $20, canjiquinha pote pequeno $9 e grande $15, caldo de feijão com torresmo.
- Cardápio muda todo dia: os 36 itens do site são pratos que já apareceram nos flyers dela,
  com os acompanhamentos anunciados. A copy pede confirmação da opção do dia no WhatsApp.

## Mídia
Fotos recortadas dos flyers publicados por ela (única mídia pública localizada, em 480px),
otimizadas em JPG q82, fonte em `public/media/` e embutidas como data URI em
`src/data/media.ts` (push do GitHub só aceita texto). Nenhuma foto de banco de imagem
ou gerada para fingir ser dela. Ressalva: as fotos de prato dentro dos flyers dela têm
aparência de arte digital; são o material que ela mesma publica. Se ela mandar fotos
reais da cozinha, basta trocar os arquivos em public/media e regenerar o media.ts.

## Lacunas
- Sem Instagram localizado; divulgação só em grupos do Facebook e perfil pessoal.
- Área de entrega além de Bridgeport não confirmada (site fala só Bridgeport).
- Horário de encerramento não confirmado; schema usa 12h às 21h como referência dos
  inícios de delivery anunciados, confirmar com ela antes de publicar.
- Formas de pagamento não anunciadas nos flyers, por isso não entram no site.
- Marca oscila entre "Gabi Marmitas & Jantinhas" e "Gabi Almoços & Jantinhas" nos flyers
  recentes; o site usa Marmitas & Jantinhas, nome do lead e da bio.

## Comandos
- `npm test` · lógica do carrinho e mensagem do WhatsApp (4 testes)
- `npm run build` · tsc + vite build
- Sem push e sem deploy nesta etapa.
