# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Regras atuais do site
- Vídeo da seção "Como funciona": player HostVSL (id vid-09999797-a7ca-4058-99bc-5ea26b163861), carregado só após o clique no play. Os domínios do site precisam estar liberados no painel HostVSL.

- **WhatsApp (todos os botões do site):** número +55 71 98463-1170, definido em `src/lib/vupia-config.ts`. Mensagem pré-preenchida diz que o contato veio pelo site; na página de afiliados, a mensagem cita o contexto.

- **Planos (#oferta):** abas "Mensal" / "Anual com desconto" (selo "Economize 18%") e três cards — Plus, Prime e Ultra ("Mais escolhido"), cada um com preço e limites fixos, sem seletor de capacidade. Cada card traz o CTA "Assinar agora" com link próprio do plano/período, "7 dias de garantia • Cancele quando quiser" a seção Integrações de afiliado e uma lista única de capacidade e recursos (sem títulos de seção). Anual: 18% off parcelado em 12×, Pix 17% off do total parcelado. Valores e links ficam em `essencial`, `business`, `pro` e `featureItems` em `src/routes/index.tsx`.
- **Itens não incluídos:** recurso que o plano não tem aparece com círculo de traço (menos) e texto `text-muted-foreground` — na capacidade, marcando `monitoring: 0`; nas listas de recursos, `notBasic: true` somado a `basic: true` no plano. Preço não inteiro sai com vírgula e 2 casas (`priceLabel`), preço inteiro sem casas.
- **Altura dos cards de plano:** espaçamento interno compacto (divisores `my-3`, listas `space-y-2`/`space-y-1.5`, ícones a `gap-2.5`, CTA `mt-5`); ao adicionar itens, manter esses valores para o card não crescer demais.
- **Faixa de promoção no card de preço:** "Promoção válida até hoje, {data}" — a data é sempre o dia da visita, calculada no fuso America/Sao_Paulo; não há data fixa nem persistência de primeiro acesso.
- **Navegação do header:** o item "Indique e ganhe" (antes "Vale Bônus") leva à seção "Programa de parceiros" (`#reconhecimento`), no desktop e no menu móvel.
- **Login da plataforma:** o botão "Entrar" (header desktop e menu móvel) abre `https://app.vupia.com.br/` em nova guia. A URL fica em `loginUrl` em `src/lib/vupia-config.ts`.
- **Imagem das placas (`#reconhecimento`):** usa o arquivo real `src/assets/vupia-placas-3d.png` (placas 100K/1M/500K em 3D, fundo transparente). Não usar ponteiro `.asset.json` do CDN Lovable aqui: o caminho `/__l5e/...` não existe no deploy da Vercel e a imagem quebra. Para trocar, substitua o PNG mantendo o fundo transparente.
- **Instagram:** link oficial `https://www.instagram.com/vupia.br/`, definido em `instagramUrl` em `src/lib/vupia-config.ts` e usado no rodapé da home e na página de afiliados.

- **Programa de Afiliados:** comissão de **20% recorrente** (paga todo mês enquanto o cliente indicado continuar assinante), divulgada em `/programa-de-afiliados`, `/programas`, no FAQ da home e no simulador (`src/components/CommissionSimulator.tsx`, que calcula sobre os planos atuais Plus/Prime/Ultra). **Não existe mais Programa de Embaixadores**: a rota, o link do rodapé, a entrada do sitemap e o modo "embaixador" do simulador foram removidos.

- **Ordem das seções da home:** depois dos planos (#oferta) vêm as avaliações do Google (prova social) e só então o "Programa de parceiros" com as placas (#reconhecimento), antes das dúvidas frequentes.

### Planos (atualizado)
Seção #oferta: abas Mensal / Anual com desconto e três cards, sem seletor de capacidade. **Plus R$ 14,90/mês** — 1 conexão de WhatsApp, 15 grupos de envio, 1 automação de ofertas 24h, **sem** Modo Copiador, envio automático de cupons **incluído**. **Prime R$ 29,90/mês** — 1 conexão de WhatsApp, 25 grupos de envio, 2 automações de ofertas 24h, 1 Modo Copiador. **Ultra R$ 69,90/mês** ("Mais escolhido") — 2 conexões de WhatsApp, 35 grupos de envio, 5 automações de ofertas 24h, 3 Modo Copiador. O item que se chamava "monitoramento de ofertas" agora é **"Modo Copiador"** em todos os cards (nome exato, sem plural). "Preview de links" não aparece em nenhum card (recurso ainda não existe). Os títulos de seção "Capacidade do plano" e "Envios e automação" foram removidos — capacidade e recursos formam uma lista única em cada card (sem "Personalização e links", sem "Suporte e aprendizado" e sem a linha de logos de integrações). A lista inclui Templates editáveis e Baixar vídeos em todos os planos; Enquetes, Análise de membros e Métricas Shopee só em Prime e Ultra — no Plus os 4 itens não incluídos (Modo Copiador, Enquetes, Análise de membros, Métricas Shopee) aparecem agrupados logo abaixo da automação. Entre "7 dias de garantia" e a lista de recursos todos os cards trazem a seção **"Integrações de afiliado"** (título em cinza-escuro `text-offer-sub`, 13 px semibold, sem faixa e sem etiquetas rosas): Plus traz a linha em negrito "Somente Shopee" + apoio "Conecte sua API de afiliado da Shopee."; Prime e Ultra trazem "5 marketplaces disponíveis" + apoio "Shopee, Mercado Livre, Amazon, AliExpress e Temu." Linha em negrito 15 px, texto de apoio 13 px. O card Ultra usa `outline-2` em vez de `border-2` e `lg:pt-9` no corpo para compensar o `lg:-mt-3`.

- Oferta: logo + título "Automatize suas ofertas" acima das abas e dos cards; preço em tom escuro neutro (não rosa), CTA rosa cheio no card em destaque e contornado nos demais, linha de garantias abaixo do botão.
