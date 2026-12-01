## Roadmap

- [x] Animar os três passos com conexão, configuração e envio sincronizados

- [x] Templates com três mensagens alternadas e modelos compactos no rodapé; Marque todos com oferta realista de outro produto

- [x] Restaurar logo antigo no header
- [x] Trocar copy do título do hero para "O jeito inteligente de lucrar mais com achadinhos"
- [x] Remover a seção "Nossa comunidade"
- [x] Criar a seção de cashback com o mockup transparente do Vale Bônus
- [x] Trocar o título de recursos para "As melhores funcionalidades para aumentar suas vendas"

- [x] Seção Vale Bônus: card de confiança removido; celular agora sobre painel de apoio com chips de marcas parceiras (Natura, Uber, iFood, Magalu)
- [x] Passos do Vale Bônus atualizados (2 Resgate imediato / 3 Resgate no site www.valebonus.com.br)
- [x] Seção de planos (#oferta) clara temporariamente para diferenciar da banda escura

- [x] Trocar "Cancele quando quiser" por "Compra segura site blindado" no card da oferta
- [x] Item "Explore e organize ofertas" -> "Todas funções liberadas" (uma linha)
- [x] Seta da anotação apontando para a faixa do Cashback
- [x] Prova Social: depoimentos sem foto viram grupos de achadinhos com avatar ilustrado
- [x] Prova Social: Google Reviews grande, sem contagem de avaliacoes
- [x] FAQ: aplicar PRD com 8 perguntas, composição em duas colunas e CTA para WhatsApp
- [x] Criar seção “Cresça com a Vupia” e redesenhar o rodapé conforme a referência
- [x] Ajustar a ancoragem da oferta ao novo preço: de R$ 547 por R$ 247 (55% de desconto, mantendo os R$ 300 de desconto)
- [x] Recortar imagens das mulheres (Afiliados/Embaixadores) para preencher os cards, 1:1 com a referência

- [x] Cresça com a Vupia: substituir os cards desenhados pela imagem de referência anexa (CDN), com rolagem lateral no celular
- [x] Unificar Afiliados e Embaixadores em um único bloco com página explicativa própria
- [x] PRD SEO Fase 1 (Fundação): páginas /como-funciona, /achadinhos, /ferramenta-para-achadinhos, /funcionalidades/{automacao-de-grupos,whatsapp-para-afiliados,grupos-de-ofertas}, /programa-de-afiliados(+embaixadores), /sobre; robots.txt + sitemap.xml (vupia.com.br); schema Organization/WebSite/SoftwareApplication/Article/BreadcrumbList/FAQPage; canonicals; menu + rodapé atualizados
- [x] PRD SEO Fase 2: páginas por marketplace (/achadinhos/shopee etc., /afiliados/*)
- [x] PRD SEO Fase 3: guias, ferramenta gratuita (gerador de mensagem), comparativo
- [ ] PRD SEO Fase 4: /dados, CMS interno (precisa Lovable Cloud), IndexNow e Search Console/Bing (precisam domínio publicado e acesso do usuário)
- [x] Hero: nova headline/subheadline do PRD, sem quebras ruins
- [x] Redesenhar /programa-de-afiliados/embaixadores (direção v2): hero exclusivo p/ quem tem audiência, cadeia de comissões 50/40/40 + bônus 10%/1%, simulação R$ (afiliado R$ 78.800 vs embaixador R$ 98.500), FAQ, CTAs WhatsApp (vupiaConfig.whatsappTeamUrl com placeholder — pedir número real)
- [x] Página de afiliados renomeada p/ rota index (pai não rende Outlet); comissão de 40% explicitada nos textos
- [x] Menu do topo em uma única linha (whitespace-nowrap, gap ajustado)
- [x] Redesenhar rodapé da home (layout sem vazio, redes sociais como pílulas com rótulo, Conteúdos/Comunidade/Legal abrem em nova guia)
- [x] Trocar ícones de mensagem (MessageCircle) pelo ícone do WhatsApp em todos os botões
- [x] Oferta mobile: remover ícone do pílula Cashback (só mobile) e destacar texto; remover ícone do CTA e texto em 1 linha
- [x] Hero mobile: encurtar subheadline para reduzir linhas
- [x] Oferta: remover selo "Mais escolhido" de cima do card de preço
- [x] Oferta: fundo rosa mais limpo e texto de apoio mais escuro só no mobile
- [x] Lojas: remover ícone da pílula "Novas lojas sendo integradas constantemente" no mobile
- [x] Vale Bônus: reduzir vão entre passo 03 e imagem do celular e ampliar a imagem no mobile
- [x] Oferta mobile: fundo praticamente branco (brilhos rosa reduzidos) para leitura e conversão

## Pendente
- [x] Remover ponto final da headline "Menos tarefas manuais. Mais tempo para divulgar e vender."
- [x] Recursos: remover cards "Envio manual" e "Comandos pelo WhatsApp" (8 cards, última fileira centralizada)
- [x] Recursos: renomear card para "Divulgador Inteligente"
- [x] Oferta: preço atualizado para 12x de R$ 24,60 / ou R$ 245 à vista (também no FAQ e no simulador de comissões)
- [x] Faixa "Promoção válida até hoje": a data agora é sempre o dia da visita (fuso America/Sao_Paulo), sem persistir a data do primeiro acesso
- [x] Header: item "Vale Bônus" renomeado para "Indique e ganhe", apontando para a seção "Programa de parceiros" (#reconhecimento), no desktop e no menu móvel
- [x] Seção "Programa de parceiros": imagem antiga das placas substituída pela nova versão 3D (100K/1M/500K), sem fundo (PNG transparente via Lovable Assets)
- [x] VSL da seção "Como funciona" trocada do YouTube para o player HostVSL (vid-09999797); domínios do site precisam ser liberados no painel HostVSL
- [x] VSL HostVSL exibida direto, sem capa/mockup na frente
- [x] WhatsApp: número atualizado para +55 71 98463-1170 em todos os botões; mensagem pré-preenchida informa que o contato veio pelo site, e as páginas de afiliados/embaixadores citam o contexto
- [x] Login: botão "Entrar" do header (desktop e menu móvel) agora abre https://app.vupia.com.br/ em nova guia (loginUrl em vupia-config.ts)
- [x] Instagram: URL atualizada para https://www.instagram.com/vupia.br/ em todas as telas (rodapé da home, afiliados e embaixadores)
- [x] Oferta (#oferta): seção passou a ter 3 planos (Starter, Vupia Completa em destaque "Mais escolhido", Profissional); valores e recursos são placeholders no array `plans` em src/routes/index.tsx, a serem ajustados pelo usuário
- [x] Oferta: cards de plano com espaçamento interno reduzido (divisores my-3, listas space-y-2/space-y-1.5, ícones gap-2.5, CTA mt-4) para diminuir a altura
- [x] Oferta: linha "Marketplaces" trocou o texto pelas logos de Shopee, Amazon, Mercado Livre, AliExpress e Temu + "e muito mais"
- [x] Oferta: linha "Marketplaces" dos 3 planos agora usa a faixa única de ícones sem fundo (marketplaces-strip.png no CDN) no lugar das logos separadas
- [x] Ordem das seções: avaliações do Google agora vêm logo depois dos planos e as placas (Programa de parceiros) ficaram no lugar delas, antes das dúvidas frequentes
- [x] Oferta: plano único (Profissional) com De R$ 545 / 55% off, 12x R$ 24,60, R$ 245 à vista; 2 ofertas automáticas e 2 grupos monitorados
- [x] Oferta: card único sem nome/tagline e sem selo "Recomendado"; CTA verde "Comprar agora" movido para logo abaixo dos preços (antes era "Escolher Profissional" rosa no rodapé do card)
- [x] Oferta: linhas "Marketplaces / e muito mais" e "Em breve (monitoramento de grupos / Telegram)" removidas do card
- [x] Oferta: rodapé "Mais integrações" abaixo de "Encurtador de links" com TikTok Shop, AliExpress, Temu, SHEIN e Awin + "e outras chegando" (fora as 5 da faixa de marketplaces); 4 itens "Em breve" na coluna Acesso completo (Cupons, Espelho de grupo, Telegram, Publicação no Instagram)
- [x] Oferta: item "Em breve" renomeado para "Post no Instagram" (não quebra mais linha); as integrações saíram das colunas e viraram um rodapé com divisória de ponta a ponta, em uma única linha no desktop
- [x] Oferta: rodapé de integrações agora mostra as logos oficiais de Shopee, Mercado Livre e Amazon (favicons da faixa removidos) + TikTok, AliExpress, Temu e SHEIN; Awin e o texto "e muito mais" removidos; logos ampliadas e card alargado para 690px no desktop

- [x] Rodapé de integrações do card: no celular as logos ficam de ponta a ponta (sem buraco à direita), com logos um pouco maiores

- [x] Programa de Afiliados: comissão de 40% por venda virou "comissão de 20% recorrente" (página, /programas, FAQ da home e simulador)
- [x] Programa de Embaixadores removido do projeto: rota, link do rodapé, entrada do sitemap, card em /programas e modo "embaixador" do simulador
- [x] Valores antigos removidos: simulador calcula sobre Plus 14,90 / Prime 29,90 / Ultra 69,90; FAQ da home sem "plano de R$ 245"
