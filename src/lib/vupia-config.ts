// ============= Full file contents =============

// Links e mídias configuráveis da página de vendas.

import { useEffect, useState } from "react";

const whatsappNumber = "5571984631170"; // +55 71 98463-1170

// Mensagens pré-preenchidas no wa.me (por contexto).
const siteMessage = "Ola! Quero mais informacoes da Vupia. Vi no site da Vupia.";
const afiliadosMessage = "Ola! Quero mais informacoes do programa de afiliados da Vupia. Vi no site da Vupia.";


const buildWaUrl = (message: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

export const vupiaConfig = {
  videoPoster: "", // URL opcional da capa; vazio usa a capa padrão.
  checkoutUrl: "https://go.vupia.store/PPU38CQGJPS", // Link do checkout.
  termsUrl: "/termos",
  privacyUrl: "/privacidade",
  instagramUrl: "https://www.instagram.com/vupia.br/",
  loginUrl: "https://app.vupia.com.br/", // Login/app da plataforma.
  whatsappTeamUrl: buildWaUrl(siteMessage),
  whatsappChatUrl: buildWaUrl(siteMessage),
  whatsappPartnerUrl: buildWaUrl(siteMessage),
  whatsappAfiliadosUrl: buildWaUrl(afiliadosMessage),
};

// No subdomínio lb.vupia.com.br (Vercel), o checkout usa um link próprio.
const lbSubdomain = "lb.vupia.com.br";
const lbCheckoutUrl = "https://go.vupia.store/PPU38CQH6LT";

// Resolve no cliente após a hidratação para não quebrar o SSR.
export function useCheckoutUrl(): string {
  const [url, setUrl] = useState(vupiaConfig.checkoutUrl);
  useEffect(() => {
    if (window.location.hostname === lbSubdomain) setUrl(lbCheckoutUrl);
  }, []);
  return url;
}
