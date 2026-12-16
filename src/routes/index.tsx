import { Fragment, useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import proofRafaela from "@/assets/proof-rafaela.jpg";
import proofTatiane from "@/assets/proof-tatiane.jpg";
import proofFelipe from "@/assets/proof-felipe.jpg";
import proofJuliana from "@/assets/proof-juliana.jpg";
import amb1 from "@/assets/amb-1.jpg";
import proofGroupAmanda from "@/assets/proof-group-amanda.webp";
import proofGroupRicardo from "@/assets/proof-group-ricardo.webp";
import proofGroupJacqueline from "@/assets/proof-group-jacqueline.webp";
import proofGroupLucas from "@/assets/proof-group-lucas.webp";
import proofGroupMarcos from "@/assets/proof-group-marcos.webp";
import roboPrime from "@/assets/robo-prime.webp";
import roboPlus from "@/assets/robo-plus.webp";
import roboUltra from "@/assets/robo-ultra.webp";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  Check, Search, Megaphone,
  Send, Menu,
  Play, Users, Home, Settings, Link2, Volume2, Maximize2,
  Ticket, Star,
  Instagram, Plus,
  Minus, ChevronRight,
  ListChecks, AtSign, FilePenLine,
  ShoppingBag, Zap, Copy, Download, MousePointerClick, ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import logoLightSrc from "@/assets/vupia-logo-light.webp";
const logoLight = { url: logoLightSrc };
import logoDarkSrc from "@/assets/vupia-logo-dark.webp";
const logoDark = { url: logoDarkSrc };
import mercadoLivreLogo from "@/assets/mercado-livre-transparent.png";
import shopeeLogo from "@/assets/lojas/shopee.png";
import aliexpressLogo from "@/assets/lojas/aliexpress.png";
import temuLogo from "@/assets/lojas/temu.png";
import amazonLogo from "@/assets/lojas/amazon.png";
import { vupiaConfig } from "@/lib/vupia-config";
import { canonical, organizationSchema, websiteSchema, softwareAppSchema } from "@/lib/seo";
import cover from "@/assets/video-cover.jpg";
import vslAirfryer from "@/assets/vsl-airfryer.png";
import airfryerStep from "@/assets/vsl-airfryer-2.png";
import vslHeadphone from "@/assets/vsl-headphone.png";
import vslWatch from "@/assets/vsl-watch.png";
import vslSneaker from "@/assets/vsl-sneaker.png";
import { siTiktok, siPinterest, siFacebook, siInstagram } from "simple-icons";

function BrandIcon({ icon }: { icon: { path: string; hex: string; title: string } }) {
  return <svg viewBox="0 0 24 24" className="h-5 w-5" role="img" aria-label={icon.title} fill={`#${icon.hex}`}><path d={icon.path} /></svg>;
}

function useCycle(n: number, ms: number) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), ms);
    return () => clearInterval(t);
  }, [n, ms]);
  return i;
}

const statusSlides = [
  { img: airfryerStep, label: "Air Fryer 4L" },
  { img: vslHeadphone, label: "Headphone Bluetooth" },
  { img: vslWatch, label: "Smartwatch" },
  { img: vslSneaker, label: "Tênis esportivo" },
];

function StatusArt() {
  const i = useCycle(statusSlides.length, 2500);
  return (
    <div className="flex h-full items-end justify-center overflow-hidden rounded-2xl bg-rec-mint px-6 pt-4">
      <div className="h-[150px] w-[170px] rounded-t-[22px] border-[5px] border-b-0 border-rec-ink bg-rec-status p-2.5">
        <div className="flex gap-1">{statusSlides.map((_, k) => (
          <span key={k} className="h-0.5 flex-1 overflow-hidden rounded bg-rec-card/40">
            <span key={k === i ? `a${i}` : "s"} className={cn("block h-full bg-rec-card", k < i ? "w-full" : k === i ? "status-fill" : "w-0")} />
          </span>
        ))}</div>
        <p className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-rec-card"><WhatsAppIcon className="h-3.5 w-3.5" />{statusSlides[i]?.label}</p>
        <img key={i} src={statusSlides[i]?.img} alt="" width="90" height="90" loading="lazy" className="status-in mx-auto mt-1 h-[90px] w-[90px] object-contain" />
      </div>
    </div>
  );
}

function TemplatesArt() {
  const sel = useCycle(3, 3000);
  const models = [
    { title: "📡 CAIU NO RADAR!", product: "Headphone Bluetooth", img: vslHeadphone, slug: "fone", detail: "Som sem fios para curtir suas músicas.", cta: "🛒 Confira a oferta:" },
    { title: "🔥 PROMOÇÃO DO DIA", product: "Air Fryer 4L", img: airfryerStep, slug: "airfryer", detail: "Mais praticidade para suas receitas.", cta: "👉 Veja os detalhes:" },
    { title: "💎 ACHADINHO ESPECIAL", product: "Tênis esportivo", img: vslSneaker, slug: "tenis", detail: "Conforto para acompanhar sua rotina.", cta: "🔗 Aproveite o achadinho:" },
  ];
  const model = models[sel] ?? models[0];
  return (
    <div className="flex h-full min-h-[220px] flex-col gap-2 rounded-2xl border border-rec-rose-border bg-rec-rose p-2.5" data-templates-demo={sel}>
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[10px] font-semibold text-rec-ink"><span className="flex h-3.5 w-6 items-center justify-end rounded-full bg-rec-pink p-0.5"><span className="h-2.5 w-2.5 rounded-full bg-rec-card" /></span>Rotação ativa</span>
        <span className="text-[9px] text-rec-desc">Mensagem {sel + 1} de 3</span>
      </div>
      <div className="flex flex-1 flex-col justify-center rounded-lg bg-rec-chat p-2">
        <div key={sel} className="status-in ml-auto w-[96%] rounded-lg rounded-tr-none bg-rec-wa p-2">
          <p className="text-[11px] font-extrabold leading-tight text-rec-ink">{model?.title}</p>
          <div className="mt-1.5 flex items-center gap-2 rounded-md bg-rec-card p-1.5">
            <img src={model?.img} alt="" width="48" height="48" loading="lazy" className="h-12 w-12 shrink-0 rounded bg-rec-panel object-contain" />
            <div className="min-w-0"><p className="text-[11px] font-bold text-rec-ink">{model?.product}</p><p className="mt-0.5 text-[10px] leading-tight text-rec-desc">{model?.detail}</p></div>
          </div>
          <p className="mt-1.5 text-[10px] leading-tight text-rec-ink">{model?.cta}</p>
          <p className="break-all text-[9px] text-rec-blue-ink underline">app.vupia.com.br/s/{model?.slug}</p>
          <p className="mt-1 flex items-center justify-end gap-1 text-[9px] text-rec-desc">09:12 <span className="flex -space-x-1.5 text-rec-blue-ink"><Check className="h-3 w-3" /><Check className="h-3 w-3" /></span></p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {[0, 1, 2].map((k) => (
          <div key={k} className={cn("rounded-md border px-1.5 py-1.5 transition-colors duration-500 motion-reduce:transition-none", k === sel ? "border-rec-pink bg-rec-pink-soft" : "border-rec-border bg-rec-card")}>
            <p className="flex items-center justify-between gap-1 whitespace-nowrap text-[10px] font-bold text-rec-ink">Modelo {k + 1}
              {k === sel ? <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-rec-pink"><Check className="h-2.5 w-2.5 text-rec-card" strokeWidth={3} /></span> : <span className="h-3.5 w-3.5 rounded-full border border-rec-desc" />}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function useStepCycle(cycle: number, ms: number) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTick(cycle - 1);
      return;
    }
    const t = setInterval(() => setTick((v) => v + 1), ms);
    return () => clearInterval(t);
  }, [cycle, ms]);
  return tick;
}

const PRODUCT_LINK = "https://shopee.com.br/Air-Fryer-4L-Analogica-1500W-i.1829403.21003948571";
const AFF_OUT = "https://s.shopee.com.br/8kQ2mZ?af_id=1829403";
const CONV_STEPS = 18;
const CONV_CYCLE = CONV_STEPS + 5;

function ConversionArt() {
  const tick = useStepCycle(CONV_CYCLE, 95);
  const step = tick % CONV_CYCLE;
  const typing = step < CONV_STEPS;
  const converting = step === CONV_STEPS;
  const settled = !typing && !converting;
  const shown = PRODUCT_LINK.slice(0, Math.max(4, Math.round((step / CONV_STEPS) * PRODUCT_LINK.length)));
  const cut = AFF_OUT.indexOf("af_id");
  const base = AFF_OUT.slice(0, cut).replace("https://", "");
  const ref = AFF_OUT.slice(cut);

  return (
    <div className="flex h-full flex-col justify-between gap-1 rounded-2xl bg-rec-blue p-2.5">
      <div>
        <p className="flex items-center gap-1.5 text-[11px] font-semibold text-rec-ink">
          <img src={shopeeLogo} alt="" width="12" height="12" loading="lazy" className="h-3 w-3 object-contain" />
          Link do produto
        </p>
        <div className="mt-1 h-[42px] overflow-hidden rounded-lg border border-rec-border bg-rec-card px-2 py-1.5">
          <p className="break-all font-mono text-[10px] leading-[1.4] text-rec-desc">
            {shown}
            {typing && <span className="ml-0.5 inline-block h-[10px] w-[1.5px] animate-pulse bg-rec-pink align-middle" />}
          </p>
        </div>
      </div>

      <p className={cn("flex items-center justify-center gap-1 text-[10px] font-semibold transition-colors", converting ? "text-rec-pink" : "text-rec-blue-ink")}>
        <ArrowRight className={cn("h-3.5 w-3.5 rotate-90", converting && "animate-bounce")} />
        {converting ? "Convertendo…" : settled ? "Convertido" : "Cole o link"}
      </p>

      <div>
        <p className="text-[11px] font-semibold text-rec-ink">Link de afiliado</p>
        <div className={cn("mt-1 flex items-center gap-1.5 rounded-lg border bg-rec-card px-2 py-1.5 transition-all duration-300", settled ? "border-rec-pink" : "border-rec-border opacity-60")}>
          <Link2 className={cn("h-3.5 w-3.5 shrink-0", settled ? "text-rec-pink" : "text-rec-desc")} />
          <span className="min-w-0 flex-1 truncate font-mono text-[9px] text-rec-desc">{settled ? base : "s.shopee.com.br/…"}</span>
          <span className={cn("shrink-0 rounded px-1 font-mono text-[9px] font-bold transition-colors", settled ? "bg-rec-pink-soft text-rec-pink" : "bg-rec-slate text-rec-desc")}>{settled ? ref : "?af_id=…"}</span>
          <Copy className={cn("h-3.5 w-3.5 shrink-0", settled ? "text-rec-pink" : "text-rec-desc")} />
        </div>
      </div>
    </div>
  );
}

const AFF_LINK = "https://s.shopee.com.br/8kQ2mZ?af_id=1829403&utm_source=affiliate&utm_medium=cps&mp=1";
const SHORT_CODES = ["9fK2Ld", "7pQ8mZ", "3xR5vB"];
const TYPE_STEPS = 20;
const SHORT_CYCLE = TYPE_STEPS + 5;

function ShortLinkArt() {
  const tick = useStepCycle(SHORT_CYCLE, 90);
  const step = tick % SHORT_CYCLE;
  const codeIdx = Math.floor(tick / SHORT_CYCLE) % SHORT_CODES.length;
  const typing = step < TYPE_STEPS;
  const converting = step === TYPE_STEPS;
  const settled = !typing && !converting;
  const shown = AFF_LINK.slice(0, Math.max(4, Math.round((step / TYPE_STEPS) * AFF_LINK.length)));
  const clicks = 1284 + Math.floor(tick / 8);
  const slow = Math.floor(tick / 7);
  const bars = Array.from({ length: 11 }, (_, i) => ((slow + i * 3) % 5) + 1);

  return (
    <div className="flex h-full flex-col justify-between gap-1 rounded-2xl border border-rec-teal-border bg-rec-teal p-2.5">
      <div>
        <p className="flex items-center gap-1.5 text-[11px] font-semibold text-rec-ink">
          <img src={shopeeLogo} alt="" width="12" height="12" loading="lazy" className="h-3 w-3 object-contain" />
          Link de afiliado
        </p>
        <div className="mt-1 h-[42px] overflow-hidden rounded-lg border border-rec-border bg-rec-card px-2 py-1.5">
          <p className="break-all font-mono text-[10px] leading-[1.4] text-rec-desc">
            {shown}
            {typing && <span className="ml-0.5 inline-block h-[10px] w-[1.5px] animate-pulse bg-rec-pink align-middle" />}
          </p>
        </div>
      </div>

      <p className={cn("flex items-center justify-center gap-1 text-[10px] font-semibold transition-colors", converting ? "text-rec-pink" : "text-rec-teal-ink")}>
        <ArrowRight className={cn("h-3.5 w-3.5 rotate-90", converting && "animate-bounce")} />
        {converting ? "Encurtando…" : settled ? "Encurtado" : "Cole o link"}
      </p>

      <div className={cn("flex items-center gap-2 rounded-lg border bg-rec-card px-2.5 py-1.5 transition-all duration-300", settled ? "border-rec-pink bg-rec-pink-soft" : "border-rec-border opacity-60")}>
        <Link2 className={cn("h-4 w-4 shrink-0", settled ? "text-rec-pink" : "text-rec-desc")} />
        <span className="truncate font-mono text-[12px] font-bold text-rec-ink">
          {settled ? `app.vupia.com.br/${SHORT_CODES[codeIdx]}` : "app.vupia.com.br/…"}
        </span>
        <Copy className={cn("ml-auto h-3.5 w-3.5 shrink-0", settled ? "text-rec-pink" : "text-rec-desc")} />
      </div>

      <div className="rounded-lg border border-rec-teal-border bg-rec-card px-2.5 py-1">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold text-rec-ink">
            <MousePointerClick className="h-3.5 w-3.5 text-rec-teal-ink" />
            Cliques
          </span>
          <span className="font-mono text-[15px] font-extrabold tabular-nums text-rec-teal-ink">{clicks.toLocaleString("pt-BR")}</span>
        </div>
        <div className="mt-1 flex h-3 items-end gap-1">
          {bars.map((b, i) => (
            <span key={i} className={cn("flex-1 rounded-sm transition-all duration-500", i === bars.length - 1 ? "bg-rec-pink" : "bg-rec-teal-ink/25")} style={{ height: `${b * 20}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

const downloadSlides = [
  { platform: "Shopee Video", url: "https://shopee.com.br/video/21003948571", img: airfryerStep },
  { platform: "TikTok", url: "https://www.tiktok.com/@achadinhos/video/7438129045", img: vslHeadphone },
  { platform: "Instagram", url: "https://www.instagram.com/reel/DC8kQ2mZxLp/", img: vslWatch },
  { platform: "Pinterest", url: "https://www.pinterest.com/pin/1829403210039/", img: vslSneaker },
  { platform: "Facebook", url: "https://www.facebook.com/reel/21003948571", img: airfryerStep },
];

function DownloadArt() {
  const tick = useStepCycle(36, 180);
  const step = tick % 36;
  const slide = downloadSlides[Math.floor(tick / 36) % downloadSlides.length] ?? downloadSlides[0];
  if (!slide) return null;
  const typing = step < 12;
  const generating = step >= 15 && step < 19;
  const ready = step >= 19;
  const downloaded = step >= 28;
  const generateClick = step >= 13 && step < 15;
  const downloadClick = step >= 26 && step < 28;
  const url = typing ? slide.url.slice(0, Math.round(((step + 1) / 12) * slide.url.length)) : slide.url;

  return (
    <div data-download-demo data-platform={slide.platform} data-phase={typing ? "typing" : generating ? "generating" : downloaded ? "downloaded" : ready ? "ready" : "generate"} className="pointer-events-none relative flex h-[190px] flex-col justify-between gap-2">
      <div className="flex h-11 items-center gap-1.5 rounded-lg border border-rec-border bg-rec-card p-1.5">
        <Link2 className="h-3.5 w-3.5 shrink-0 text-rec-desc" />
        <span className="min-w-0 flex-1 break-all font-mono text-[9px] leading-tight text-rec-desc">{url}{typing && <span className="inline-block h-2.5 w-px animate-pulse bg-rec-pink align-middle" />}</span>
        <Button tabIndex={-1} size="sm" className={cn("h-7 shrink-0 rounded-md bg-rec-pink px-2 text-[10px] text-rec-card transition-transform", generateClick && "scale-95")}>
          {generating ? "Gerando…" : "Gerar"}
        </Button>
      </div>
      <div className="grid h-[83px] grid-cols-2 items-center gap-2">
        <div className={cn("relative grid h-full place-items-center overflow-hidden rounded-lg border bg-rec-slate transition-opacity", ready ? "border-rec-pink opacity-100" : "border-rec-border opacity-60")}>
          {ready ? <>
            <img src={slide.img} alt="" width="70" height="70" className={cn("h-[70px] w-[70px] object-contain transition-transform duration-1000 motion-reduce:transition-none", step % 6 < 3 ? "scale-100" : "scale-110")} />
            <span className="absolute bottom-1 left-1 flex items-center gap-1 rounded bg-rec-ink px-1 py-0.5 text-[8px] text-rec-card"><Play className="h-2.5 w-2.5 fill-current" />00:12</span>
          </> : <Play className={cn("h-6 w-6 text-rec-desc", generating && "animate-pulse")} />}
        </div>
        <div className="min-w-0">
          <p className="mb-1.5 truncate text-[10px] font-semibold text-rec-ink">{slide.platform}</p>
          <Button tabIndex={-1} size="sm" className={cn("h-8 w-full gap-1 rounded-lg px-1 text-[11px] transition-all", downloaded ? "bg-rec-green-soft text-rec-wa-ink" : "bg-rec-pink text-rec-card", !ready && "opacity-40", downloadClick && "scale-95")}>
            {downloaded ? <Check className="h-3.5 w-3.5" /> : <Download className="h-3.5 w-3.5" />}{downloaded ? "Vídeo baixado" : "Baixar vídeo"}
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-1 text-center text-[9px] text-rec-ink">
        {["Instagram", "TikTok", "Pinterest", "Facebook", "Shopee Video"].map((name) => (
          <span key={name} className={cn("flex flex-col items-center gap-1 rounded-md py-1 transition-colors", name === slide.platform && "bg-rec-pink-soft")}>
            {name === "Shopee Video" ? <img src={shopeeLogo} alt="" width="20" height="20" className="h-5 w-5 object-contain" /> : <BrandIcon icon={name === "Instagram" ? siInstagram : name === "TikTok" ? siTiktok : name === "Pinterest" ? siPinterest : siFacebook} />}
            {name}
          </span>
        ))}
      </div>
      {step >= 12 && step < 28 && <MousePointerClick className={cn("absolute z-10 h-6 w-6 fill-rec-card text-rec-ink transition-all duration-500 motion-reduce:transition-none", step < 19 ? "right-2 top-7" : "right-7 top-[112px]", (generateClick || downloadClick) && "scale-75 text-rec-pink")} />}
    </div>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vupia — Mais ofertas nos seus grupos, mais tempo para você" },
      { name: "description", content: "Encontre ofertas das suas lojas favoritas, organize e programe os envios para seus grupos de WhatsApp com a Vupia." },
      { property: "og:title", content: "Vupia — Oferta boa a gente compartilha" },
      { property: "og:description", content: "Encontre, organize e programe ofertas para seus grupos de WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonical("/")],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(organizationSchema()) },
      { type: "application/ld+json", children: JSON.stringify(websiteSchema()) },
      { type: "application/ld+json", children: JSON.stringify(softwareAppSchema()) },
    ],
  }),
  component: Index,
});

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110 shadow-glow";
const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-full border border-ink-border px-6 py-3 text-sm font-semibold text-ink-foreground transition hover:bg-ink-surface";
const eyebrow = "text-xs font-bold uppercase tracking-[0.18em] text-primary";


function Logo({ variant = "dark", className = "h-8 w-auto" }: { variant?: "dark" | "light"; className?: string }) {
  return (
    <img
      src={variant === "light" ? logoLight.url : logoDark.url}
      alt="Vupia"
      width={360}
      height={variant === "light" ? 120 : 153}
      className={`block h-8 w-auto ${className}`}
    />
  );
}

function Header() {
  return (
    <header className="relative z-30 border-b border-border bg-card">
      <div className="mx-auto flex h-[62px] w-full max-w-[1108px] items-center justify-between gap-4 px-4 sm:px-9 md:h-[72px]">
        <a href="#topo" className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4" aria-label="Vupia — início"><Logo /></a>
        <nav className="hidden items-center gap-7 whitespace-nowrap text-[15px] font-medium xl:gap-8 lg:flex" aria-label="Navegação principal">
          <Link to="/como-funciona" className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4">Como funciona</Link>
          <a href="#beneficios" className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4">Recursos</a>
          <a href="#oferta" className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4">Planos</a>
        </nav>
        <nav className="hidden items-center gap-5 whitespace-nowrap text-[15px] font-medium md:flex lg:hidden" aria-label="Navegação principal (tablet)">
          <Link to="/como-funciona" className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4">Como funciona</Link>
          <a href="#oferta" className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4">Planos</a>
        </nav>
        <div className="hidden shrink-0 items-center gap-3 sm:flex">
          <Button asChild variant="ghost" className="h-10 rounded-full px-4 hover:bg-muted">
            <a href={vupiaConfig.loginUrl} target="_blank" rel="noopener noreferrer">Entrar</a>
          </Button>
          <Button asChild className="h-12 rounded-full px-7 font-semibold shadow-none">
            <a href="#oferta">Começar agora</a>
          </Button>
        </div>
        <details className="group relative sm:hidden">
          <summary className="grid h-10 w-10 cursor-pointer list-none place-items-center rounded-full border border-border text-foreground focus-visible:outline-2 focus-visible:outline-offset-2" aria-label="Abrir menu"><Menu className="h-5 w-5" /></summary>
          <nav className="absolute right-0 top-12 grid w-56 gap-1 rounded-2xl border border-border bg-card p-3 shadow-soft" aria-label="Navegação móvel">
            <Link to="/como-funciona" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted">Como funciona</Link>
            <a href="#beneficios" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted">Recursos</a>
            <a href="#oferta" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted">Planos</a>
            <a href={vupiaConfig.loginUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted">Entrar</a>
            <a href="#oferta" className="mt-1 rounded-lg bg-primary px-3 py-2 text-center text-sm font-semibold text-primary-foreground">Começar agora</a>
          </nav>
        </details>
      </div>
    </header>
  );
}

function Hero() {
  const avatars = [proofRafaela, proofFelipe, proofTatiane, proofJuliana, amb1];
  return (
    <section id="topo" className="relative bg-background text-foreground">
      <Header />
      <div className="container-v flex flex-col items-center px-[18px] pb-14 pt-8 text-center md:pb-20 md:pt-12">
        <p className="mb-5 inline-flex items-center rounded-full bg-[color-mix(in_oklab,var(--primary)_10%,transparent)] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-primary md:text-xs">
          Simples, rápido e automático
        </p>
        <h1 className="max-w-[1240px] text-balance text-[clamp(1.75rem,8.8vw,2.5rem)] font-extrabold leading-[1.05] tracking-[-0.04em] md:text-[clamp(2rem,4.3vw,3.4rem)] md:font-bold md:leading-[1.08]">
          O Robô Que Divulga Achadinhos
          <br />
          <span className="text-primary">no WhatsApp e Gera Comissões 24h</span>
        </h1>
        <p className="mt-5 max-w-[700px] text-pretty text-[17px] leading-[1.5] text-muted-foreground md:text-lg">
          Ative uma vez o robô: ele monitora grupos de ofertas, converte os links automaticamente e dispara nos seus grupos de WhatsApp no piloto automático.
        </p>
        <div className="mt-8 hidden items-center gap-4 md:flex">
          <Button asChild className="h-[56px] rounded-full px-8 text-base font-semibold shadow-soft">
            <a href="#oferta">Ative por R$ 14,90 <ChevronRight className="ml-1 h-4 w-4" /></a>
          </Button>
          <Button asChild variant="outline" className="h-[56px] rounded-full border-2 border-primary px-8 text-base font-semibold text-primary hover:bg-[color-mix(in_oklab,var(--primary)_6%,transparent)] hover:text-primary">
            <a href="#video-hero"><Play className="mr-1 h-4 w-4 fill-current" /> Assistir vídeo</a>
          </Button>
        </div>
        <div className="order-last mt-6 flex flex-col items-center gap-2 md:order-none md:mt-7 md:flex-row md:gap-3">
          <div className="flex -space-x-2">
            {avatars.map((src, i) => (
              <img key={i} src={src} alt="" width="36" height="36" className="h-9 w-9 rounded-full border-2 border-background object-cover" />
            ))}
          </div>
          <p className="text-sm text-muted-foreground">Mais de <strong className="font-bold text-foreground">2000 afiliados</strong> já usam a Vupia</p>
        </div>
        <a href="#oferta" data-origin="hero_mobile_cta" className="order-last mt-4 inline-flex min-h-[52px] w-full max-w-[340px] items-center justify-center gap-1 rounded-full bg-primary px-8 text-[16px] font-semibold text-primary-foreground shadow-glow transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:hidden">
          Ativar oferta de R$ 14,90 <ChevronRight className="h-4 w-4" />
        </a>
        <div id="video-hero" className="mt-8 w-full max-w-[980px] scroll-mt-24 overflow-hidden rounded-[18px] border border-border shadow-[0_30px_80px_-30px_color-mix(in_oklab,var(--primary)_45%,transparent)] md:mt-10 md:rounded-[24px]">
          <YoutubeVslPlayer videoId="OxTVbiKqox0" />
        </div>
      </div>
    </section>
  );
}

const platformStores = [
  { name: "Shopee", src: shopeeLogo, caption: "API oficial integrada" },
  { name: "Mercado Livre", src: mercadoLivreLogo, caption: "Catálogo completo" },
  { name: "AliExpress", src: aliexpressLogo, caption: "Achadinhos importados" },
  { name: "Temu", src: temuLogo, caption: "Preços baixos" },
  { name: "Amazon", src: amazonLogo, caption: "API oficial integrada" },
];

function PlatformIntegrations() {
  return (
    <section id="integracoes" aria-labelledby="integracoes-title" className="bg-background px-4 py-12 sm:px-6 md:py-16">
      <div className="mx-auto max-w-[1200px] text-center">
        <p className="text-xs font-semibold uppercase text-platforms-pink">Integrações</p>
        <h2 id="integracoes-title" className="mt-3 text-[28px] font-extrabold leading-tight text-platforms-title md:text-[40px]">Plataformas disponíveis</h2>
        <p className="mx-auto mt-4 max-w-[640px] text-base leading-relaxed text-platforms-desc">O seu robô garimpa as melhores comissões nestas lojas e envia nos seus grupos sem você fazer tudo na mão.</p>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {platformStores.map(({ name, src, caption }) => (
            <li key={name} className="flex min-w-0 flex-col items-center rounded-lg border border-platforms-dashed-border bg-platforms-card px-3 py-5 last:col-span-2 sm:last:col-span-1">
              <div className="flex h-16 w-full items-center justify-center">
                <img src={src} alt={name} width="140" height="64" loading="lazy" className="h-full w-full max-w-[140px] object-contain" />
              </div>
              <h3 className="mt-4 text-base font-bold text-platforms-title">{name}</h3>
              <p className="mt-1 text-sm leading-snug text-platforms-desc">{caption}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const QR_SIZE = 25;
const QR_PATH = (() => {
  let seed = 0x9e3779b9;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const finderOn = (x: number, y: number, ox: number, oy: number) => {
    const dx = x - ox;
    const dy = y - oy;
    if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return false;
    const ring = Math.max(Math.abs(dx - 3), Math.abs(dy - 3));
    return ring === 3 || ring <= 1;
  };
  const inFinderZone = (x: number, y: number) =>
    (x < 8 && y < 8) || (x >= QR_SIZE - 8 && y < 8) || (x < 8 && y >= QR_SIZE - 8);
  const inAlign = (x: number, y: number) => x >= 16 && x <= 20 && y >= 16 && y <= 20;
  const inLogo = (x: number, y: number) => x >= 9 && x <= 15 && y >= 9 && y <= 15;
  const cells: string[] = [];
  for (let y = 0; y < QR_SIZE; y++) {
    for (let x = 0; x < QR_SIZE; x++) {
      let on = false;
      if (inFinderZone(x, y)) {
        on = finderOn(x, y, 0, 0) || finderOn(x, y, QR_SIZE - 7, 0) || finderOn(x, y, 0, QR_SIZE - 7);
      } else if (inLogo(x, y)) {
        on = false;
      } else if (inAlign(x, y)) {
        const ring = Math.max(Math.abs(x - 18), Math.abs(y - 18));
        on = ring === 2 || ring === 0;
      } else if (x === 6 || y === 6) {
        on = (x + y) % 2 === 0;
      } else {
        on = rnd() < 0.46;
      }
      if (on) cells.push(`M${x} ${y}h1v1h-1z`);
    }
  }
  return cells.join("");
})();

function QrMock({ className }: { className?: string }) {
  return (
    <svg viewBox="-1.5 -1.5 28 28" className={className} role="img" aria-label="QR Code de conexão do WhatsApp" shapeRendering="crispEdges">
      <rect x={-1.5} y={-1.5} width={28} height={28} fill="var(--platforms-card)" />
      <path d={QR_PATH} fill="currentColor" />
    </svg>
  );
}

function MiniCheck({ on }: { on: boolean }) {
  return (
    <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border ${on ? "border-steps3-pink bg-steps3-pink text-primary-foreground" : "border-steps3-border bg-platforms-card"}`}>
      {on && <Check className="h-3 w-3" strokeWidth={3} />}
    </span>
  );
}

function Platforms() {
  const tick = useStepCycle(18, 650);
  const phase = tick % 18;
  const connected = phase >= 4;
  const selected = phase >= 7;
  const configured = phase >= 9;
  const sent = phase >= 13;
  const steps = [
    { n: "01", title: "Conecte seu WhatsApp", desc: "Escolha a conta e os grupos que vão receber suas ofertas." },
    { n: "02", title: "Configure suas ofertas", desc: "Defina as lojas, os produtos e as regras de divulgação." },
    { n: "03", title: "Ative seu robô", desc: "O robô prepara as mensagens e envia conforme suas regras." },
  ];
  const art = [
    <div key="a" data-step-demo="connect" data-phase={connected ? "connected" : "scanning"} className="flex h-full flex-col overflow-hidden rounded-2xl border border-steps3-connect-border bg-steps3-connect-bg shadow-platforms">
      <div className="flex min-h-10 items-center gap-3 bg-steps3-connect-header px-3 py-2 text-steps3-panel-foreground">
        <div className="flex gap-1"><span className="h-1.5 w-1.5 rounded-full bg-steps3-panel-foreground" /><span className="h-1.5 w-1.5 rounded-full bg-steps3-panel-foreground/70" /><span className="h-1.5 w-1.5 rounded-full bg-steps3-panel-foreground/50" /></div>
        <Logo className="h-5 w-auto brightness-0 invert" />
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-between gap-1 p-2.5">
        <div className="flex items-center gap-2 rounded-xl border border-steps3-connect-border bg-steps3-connect-status-bg px-2 py-2 text-[11px] font-semibold text-steps3-connect-status-ink">
          <Send className="h-4 w-4" /> {connected ? "WhatsApp conectado" : "Conectando WhatsApp…"} {connected && <Check className="ml-auto h-4 w-4" strokeWidth={3} />}
        </div>
      {!connected ? (
        <div className="flex h-[154px] flex-col items-center justify-center gap-2 rounded-xl bg-platforms-card p-2">
          <div className="relative overflow-hidden rounded-lg border border-steps3-connect-border bg-platforms-card p-1.5">
            <QrMock className="h-[108px] w-[108px] text-platforms-title" />
            <span className="absolute left-1/2 top-1/2 grid h-[24px] w-[24px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-steps3-wa-badge ring-[3px] ring-platforms-card">
              <WhatsAppIcon className="h-[14px] w-[14px] text-primary-foreground" />
            </span>
            <span className="steps-qr-scan absolute inset-x-1.5 h-0.5 rounded-full bg-steps3-send-status-ink" />
          </div>
          <p className="text-[10px] font-semibold text-steps3-send-status-ink">Escaneando QR Code…</p>
        </div>
      ) : <div className="status-in rounded-xl bg-platforms-card p-2">
        <p className="text-[11px] font-semibold text-platforms-title">Grupos que vão receber as ofertas</p>
        <ul className="mt-2 divide-y divide-steps3-connect-divider rounded-xl border border-steps3-connect-divider">
          {[["Promoções do Dia", true], ["Achadinhos da Vupia", true], ["Ofertas Imperdíveis", false]].map(([g, on]) => (
            <li key={g as string} className="flex items-center gap-2 px-2 py-2 text-[11px] text-platforms-title">
              <Users className="h-4 w-4 text-steps3-pink" /> {g as string} <span className="ml-auto"><MiniCheck on={phase >= 5 + ["Promoções do Dia", "Achadinhos da Vupia", "Ofertas Imperdíveis"].indexOf(g as string) && (on as boolean || phase >= 7)} /></span>
            </li>
          ))}
        </ul>
      </div>}
      <p className="text-center text-[10px] text-steps3-connect-status-ink">{phase < 4 ? "Aguardando conexão…" : phase < 7 ? "Selecionando seus grupos…" : "Grupos conectados"}</p>
      </div>
    </div>,
    <div key="b" data-step-demo="configure" data-phase={configured ? "saved" : selected ? "selected" : "selecting"} className="flex h-full flex-col overflow-hidden rounded-2xl border border-steps3-config-border bg-steps3-config-bg shadow-platforms">
      <div className="flex min-h-10 items-center gap-2 bg-steps3-config-header px-3 py-2 text-[11px] font-semibold text-steps3-panel-foreground"><span className="h-2 w-2 shrink-0 rounded-full bg-steps3-pink" />Configuração de ofertas</div>
      <div className="flex min-h-0 flex-1 flex-col justify-between gap-1 p-2.5">
      <div className="grid grid-cols-2 gap-2">
        <div className={cn("flex items-center justify-between rounded-xl border px-3 py-2 transition-colors motion-reduce:transition-none", selected ? "border-steps3-pink bg-steps3-pink-soft" : "border-steps3-config-border bg-platforms-card")}><img src={shopeeLogo} alt="" className="h-8 w-auto" /><MiniCheck on={selected} /></div>
        <div className="flex items-center justify-between rounded-xl border border-steps3-config-border bg-platforms-card px-3 py-2"><img src={amazonLogo} alt="" className="h-5 w-auto" /><MiniCheck on={false} /></div>
      </div>
      <div className={cn("flex items-center gap-3 rounded-xl border bg-platforms-card p-2 transition-colors motion-reduce:transition-none", phase >= 8 ? "border-steps3-pink" : "border-steps3-config-border")}>
        <img src={airfryerStep} alt="" width="72" height="72" loading="lazy" className="h-[56px] w-[56px] rounded-lg bg-steps3-pink-soft object-cover" />
        <div className="flex-1"><p className="text-[13px] font-bold text-platforms-title">Air Fryer 4L</p><p className="mt-1 text-[10px] text-steps3-desc">{phase >= 8 ? "Produto selecionado" : "Escolha sua oferta"}</p></div>
        <MiniCheck on={phase >= 8} />
      </div>
      <div className="grid grid-cols-2 gap-2 text-[10px]">
        {[["Categoria", "Casa e Cozinha"], ["Intervalo", "Diário"]].map(([l, v]) => (
          <div key={l}><p className="mb-1 text-steps3-desc">{l}</p><div className="flex items-center justify-between rounded-lg border border-steps3-config-border bg-platforms-card px-2 py-1.5 text-platforms-title">{configured ? v : "Selecionar"}<ChevronRight className="h-3 w-3 rotate-90" /></div></div>
        ))}
      </div>
      <p className="rounded-lg bg-steps3-pink-soft py-1 text-center text-[10px] text-steps3-pink">{phase < 7 ? "Escolhendo a loja…" : phase < 9 ? "Selecionando a oferta…" : phase < 11 ? "Salvando configuração…" : "Configuração salva"}</p>
      </div>
    </div>,
    <div key="c" data-step-demo="send" data-phase={sent ? "sent" : "activating"} className="flex h-full flex-col overflow-hidden rounded-2xl border border-steps3-send-border bg-steps3-send-bg shadow-platforms">
      <div className="flex h-11 shrink-0 items-center gap-2 bg-steps3-send-header px-3 text-steps3-panel-foreground">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-steps3-panel-foreground/15"><WhatsAppIcon className="h-4 w-4" /></span>
        <div className="min-w-0"><p className="truncate text-[11px] font-bold">ACHADINHOS NO RADAR</p><p className="text-[10px] text-steps3-panel-foreground/80">Grupo de ofertas · WhatsApp</p></div>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-1.5 p-2">
        {!sent ? <div className="flex flex-1 flex-col items-center justify-center gap-3 text-steps3-send-status-ink">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-platforms-card"><Zap className="h-6 w-6 motion-safe:animate-pulse" /></span>
          <p className="text-[12px] font-semibold">{phase < 10 ? "Aguardando configuração…" : "Ativando seu robô…"}</p>
          <div className="flex gap-1.5 rounded-lg bg-platforms-card p-3">{[0, 1, 2].map((dot) => <span key={dot} className={cn("h-1.5 w-1.5 rounded-full", phase % 3 === dot ? "bg-steps3-send-status-ink" : "bg-steps3-pink-soft")} />)}</div>
        </div> : <div className="status-in w-full min-w-0 rounded-lg rounded-tl-none bg-platforms-card p-2 shadow-platforms">
          <p className="mb-1 text-[10px] font-bold text-steps3-send-status-ink">Vupia · Oferta do dia</p>
          <div className="relative overflow-hidden rounded-md bg-steps3-chat">
            <img src={airfryerStep} alt="" width="160" height="74" loading="lazy" className="h-[74px] w-full object-contain" />
            <span className="absolute right-1.5 top-1.5 rounded bg-steps3-pink px-1.5 py-0.5 text-[9px] font-bold text-primary-foreground">OFERTA 🔥</span>
          </div>
          <p className="mt-1.5 text-[12px] font-bold leading-tight text-platforms-title">Air Fryer 4L · Sua cozinha merece!</p>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-2 text-[11px] leading-tight"><span className="text-platforms-desc line-through">De R$ 447,61</span><strong className="text-[13px] text-steps3-send-status-ink">🔥 Por R$ 299,90</strong></div>
          <p className="mt-1.5 text-[11px] font-semibold leading-tight text-platforms-title">🛒 Compre aqui na Shopee:</p>
          <p className="mt-0.5 break-all text-[11px] leading-tight text-steps3-send-status-ink underline">https://s.shopee.com.br/8kQ2mZ</p>
          <p className="mt-1.5 flex items-center justify-between text-[9px] leading-tight text-platforms-desc"><span>Link de afiliado · Exemplo de oferta</span><span className="flex items-center gap-1">09:41 <Check className="h-3 w-3" /></span></p>
        </div>}
        <span className="mt-auto inline-flex w-fit items-center gap-1 text-[10px] font-semibold text-steps3-send-status-ink">{sent && <Check className="h-3 w-3" strokeWidth={3} />} {sent ? "Enviada automaticamente no grupo" : phase < 10 ? "Preparando automação…" : "Automação iniciando…"}</span>
      </div>
    </div>,
  ];
  return (
    <section id="plataformas" aria-labelledby="passos-title" className="scroll-mt-24 bg-[linear-gradient(180deg,var(--steps3-lavender)_0%,var(--steps3-blush)_100%)] px-1 py-10 text-platforms-title md:bg-[linear-gradient(160deg,var(--platforms-card)_0%,var(--steps3-lavender)_50%,var(--steps3-blush)_100%)] md:py-20">
      <div className="container-v max-w-[1200px] text-center">
        <p className="text-[11px] font-bold uppercase tracking-[2px] text-steps3-pink sm:text-xs">Configure uma vez. Automatize sua rotina.</p>
        <h2 id="passos-title" className="mx-auto mt-4 text-balance text-[clamp(1.9rem,7vw,2.15rem)] font-extrabold leading-[1.1] tracking-[-0.035em] md:text-[clamp(2.4rem,4.2vw,3.25rem)]">
          Seu robô trabalhando <br className="hidden md:block" /><span className="text-steps3-pink">em 3 passos.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[640px] text-balance text-[16px] leading-[1.55] text-steps3-desc md:text-[18px]">
          Conecte seu WhatsApp, escolha suas ofertas e ative os envios automáticos.
        </p>
        <ol className="mt-9 grid gap-5 text-left md:mt-12 lg:grid-cols-3 lg:gap-6">
          {steps.map((s, i) => (
            <li key={s.n} className="flex flex-col gap-5 rounded-[26px] border border-steps3-border bg-platforms-card/80 p-5 shadow-platforms md:p-7">
              <div className="flex gap-3 sm:gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-steps3-pink-soft text-[17px] font-extrabold text-steps3-pink sm:h-11 sm:w-12 sm:text-[20px]">{s.n}</span>
                <div className="min-w-0">
                  <h3 className="whitespace-nowrap text-[14px] font-extrabold leading-tight sm:text-[16px] lg:text-[13px] xl:text-[16px]">{s.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-[1.5] text-steps3-desc lg:text-[16px]">{s.desc}</p>
                </div>
              </div>
              <div aria-hidden="true" className="mt-auto h-[296px] w-full select-none">{art[i]}</div>
            </li>
          ))}
        </ol>
        <a href="#oferta" data-origin="segunda_dobra_3_passos" className="mt-8 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-steps3-pink px-10 text-[17px] font-bold text-primary-foreground shadow-platforms transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-steps3-pink sm:w-auto">
          Quero ativar meu robô <ArrowRight className="h-5 w-5" />
        </a>
      </div>
    </section>
  );
}

type FunctionTab = {
  id: string;
  label: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  videoId: string;
  title: string;
  desc: string;
  items: string[];
};

const functionTabs: [FunctionTab, ...FunctionTab[]] = [
  {
    id: "shopee",
    label: "Ofertas Shopee",
    icon: ShoppingBag,
    videoId: "07923ed8-9a36-4ed4-9054-7298d3414319",
    title: "As maiores comissões no automático",
    desc: "Via API oficial da Shopee, o robô garimpa as ofertas que pagam mais e dispara nos seus grupos automaticamente.",
    items: [
      "API oficial da Shopee integrada sem gambiarra",
      "Filtro diário das ofertas com maiores comissões",
      "Robô dispara direto nos seus grupos com seu link",
    ],
  },
  {
    id: "automaticas",
    label: "Ofertas automáticas",
    icon: Zap,
    videoId: "3f42d62d-8d31-4e1f-953e-63dd10dfea23",
    title: "Disparo no piloto automático 24h",
    desc: "O robô filtra as maiores comissões da Shopee, Mercado Livre e Amazon, escolhe os horários e dispara sozinho em todos os seus grupos, mesmo com você offline.",
    items: [
      "Filtro automático das maiores comissões (Shopee, Mercado Livre e Amazon)",
      "Disparos agendados e rodando 24h no piloto automático",
      "Envio simultâneo para todos os seus grupos pré-definidos",
    ],
  },
  {
    id: "copiador",
    label: "Copiador de ofertas",
    icon: Copy,
    videoId: "c45e3187-dd47-48f3-8acc-255792e6b348",
    title: "Copie ofertas com seu link",
    desc: "O robô lê outros grupos de ofertas, filtra por palavras-chave e plataformas que você escolher e envia no seu grupo já com o seu link de afiliado, sem você copiar nada.",
    items: [
      "Filtro por palavras-chave e plataformas escolhidas",
      "Troca automática para o seu link de afiliado",
      "Robô copia e envia sozinho no seu grupo",
    ],
  },
  {
    id: "cupons",
    label: "Cupons",
    icon: Ticket,
    videoId: "9b47da28-78d7-4197-93c1-05bd2de87220",
    title: "Cupons que destravam vendas",
    desc: "Cadastre seus links de cupons de afiliado e o robô dispara sozinho nos seus grupos e nas suas ofertas.",
    items: [
      "Cupons por código ou link prontos",
      "Disparo direto nas ofertas dos grupos",
      "Mais clique e conversão sem trabalho manual",
    ],
  },
  {
    id: "analise",
    label: "Análise de grupos",
    icon: Users,
    videoId: "d1ef067d-58b9-4d34-8d5e-60caf81083e3",
    title: "Raio-X de quem tá no grupo",
    desc: "O robô monitora novos membros, quem tá ativo e o ritmo de cada grupo sem você ficar conferindo um por um na mão.",
    items: [
      "Entrada de novos membros rastreada",
      "Quem tá ativo e interagindo nos grupos",
      "Comparativo rápido do movimento de cada grupo",
    ],
  },
  {
    id: "enquetes",
    label: "Enquetes",
    icon: ListChecks,
    videoId: "c211dddb-6054-4f55-8add-d1980368507b",
    title: "Puxe o que o grupo quer comprar",
    desc: "O robô dispara enquetes nos grupos para você descobrir o que o pessoal pede e mandar as ofertas certas sem perder tempo.",
    items: [
      "Enquetes prontas com opções nos grupos",
      "Disparo rápido para movimentar o WhatsApp",
      "Votos na tela para acertar as ofertas",
    ],
  },
];

function MainFunctions() {
  const [activeId, setActiveId] = useState(functionTabs[0].id);
  const stripRef = useRef<HTMLDivElement>(null);
  const activeTab = functionTabs.find((tab) => tab.id === activeId) ?? functionTabs[0];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const currentIndex = functionTabs.findIndex((tab) => tab.id === activeId);
      const nextTab = functionTabs[(currentIndex + 1) % functionTabs.length];
      if (nextTab) setActiveId(nextTab.id);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [activeId]);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip || strip.scrollWidth <= strip.clientWidth) return;
    const tab = strip.querySelector<HTMLElement>(`[data-tab="${activeId}"]`);
    if (!tab) return;
    strip.scrollTo({
      left: Math.max(0, tab.offsetLeft - strip.clientWidth / 2 + tab.clientWidth / 2),
      behavior: "smooth",
    });
  }, [activeId]);

  return (
    <section id="principais-funcoes" className="scroll-mt-24 bg-functions-bg px-5 py-12 text-functions-title md:px-6 md:py-20 lg:px-8">
      <div className="mx-auto w-full max-w-[1200px]">
        <p className="text-center text-[10px] font-semibold uppercase tracking-[1.5px] text-functions-accent sm:text-xs sm:tracking-[2px]">
          Principais funções
        </p>
        <h2 className="mx-auto mt-4 max-w-[900px] text-balance text-center text-[clamp(1.75rem,7vw,2rem)] font-extrabold leading-[1.08] tracking-[-0.035em] md:text-4xl md:font-bold md:leading-[1.1] lg:text-5xl">
          Venda mais com <span className="text-functions-accent">achadinhos</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[800px] text-balance text-center text-[15px] leading-[1.55] text-functions-desc md:text-[17px]">
          Encontre ofertas, automatize envios e acompanhe vendas.
        </p>

        <div
          ref={stripRef}
          role="tablist"
          aria-label="Principais funções da Vupia"
          className="no-scrollbar mt-8 flex w-full flex-nowrap gap-2 overflow-x-auto pb-1 md:mt-10 lg:mx-auto lg:justify-center"
        >
          {functionTabs.map((tab) => {
            const isActive = tab.id === activeId;
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`feature-tab-${tab.id}`}
                data-tab={tab.id}
                aria-selected={isActive}
                aria-controls="feature-panel"
                onClick={() => setActiveId(tab.id)}
                className={cn(
                  "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-[14px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-[0_10px_24px_-12px_color-mix(in_oklab,var(--primary)_70%,transparent)]"
                    : "border-functions-card-border bg-functions-card text-functions-title hover:border-functions-accent hover:text-functions-accent",
                )}
              >
                <TabIcon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          id="feature-panel"
          role="tabpanel"
          aria-labelledby={`feature-tab-${activeTab.id}`}
          className="mt-6 grid gap-6 rounded-[28px] border-2 border-functions-panel-line bg-functions-card p-4 shadow-functions-card md:p-6 lg:grid-cols-[1fr_1.35fr] lg:gap-10 lg:p-8"
        >
          <div className="order-first lg:order-none lg:col-start-2 lg:row-start-1">
            <div className="overflow-hidden rounded-[22px] bg-functions-video-bg">
              <HostVslPlayer videoId={activeTab.videoId} />
            </div>
          </div>
          <div className="grid lg:col-start-1 lg:row-start-1">
            {functionTabs.map((tab) => {
              const isActive = tab.id === activeId;
              return (
                <div
                  key={tab.id}
                  className={cn("col-start-1 row-start-1 self-center", isActive ? "" : "invisible")}
                  aria-hidden={isActive ? undefined : true}
                >
                  <h3 className="text-[22px] font-extrabold leading-[1.15] tracking-[-0.025em] text-functions-title lg:text-[clamp(18px,1.65vw,22px)]">
                    {tab.title}
                  </h3>
                  <p className="mt-3 max-w-[560px] text-[15px] leading-[1.55] text-functions-desc md:text-base">
                    {tab.desc}
                  </p>
                  <ul className="mt-4 space-y-3">
                    {tab.items.map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/12" aria-hidden="true">
                          <Check className="h-3.5 w-3.5 text-primary" strokeWidth={3} />
                        </span>
                        <span className="text-[14px] font-semibold leading-snug text-functions-title md:text-[15px]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}


const vslRows = [
  { img: vslAirfryer, name: "Air Fryer Digital 4L", store: "Shopee · WhatsApp", when: "09:15" },
  { img: vslHeadphone, name: "Fone Bluetooth sem fio", store: "Amazon · WhatsApp", when: "16:30" },
  { img: vslAirfryer, name: "Tênis esportivo casual", store: "Mercado Livre · WhatsApp", when: "19:00" },
];
const vslTabs = ["Visão geral", "Envios", "Lojas", "WhatsApp"];
const vslNav = [[Home, "Início"], [Search, "Explorar ofertas"], [Settings, "Automações"], [Users, "Meus grupos"], [Link2, "Integrações"]];

const YOUTUBE_VSL_ID = "OxTVbiKqox0";

function YoutubeVslPlayer({
  videoId = YOUTUBE_VSL_ID,
  title = "Vupia — como funciona",
}: {
  videoId?: string;
  title?: string;
}) {
  return (
    <div className="aspect-video w-full overflow-hidden bg-black">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1`}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="h-full w-full border-0"
      />
    </div>
  );
}

function HostVslPlayer({ videoId = "16ce43d8-d8ff-442f-89fc-7c5eeaebd26f" }: { videoId?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const player = document.createElement("hostvsl-player");
    player.setAttribute("id", `vid-${videoId}`);
    player.setAttribute(
      "data-video",
      `https://prod-hostvsl.b-cdn.net/bf740540-7398-4153-9db7-a41a6866c02d/${videoId}/videoInformations.js?VIDEO_ORIGIN=ORIGINAL`,
    );
    el.appendChild(player);
    if (!document.querySelector('script[src="https://script-prod.b-cdn.net/V0.700/hostvsl-player.js"]')) {
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://script-prod.b-cdn.net/V0.700/hostvsl-player.js";
      document.body.appendChild(script);
    }
    return () => {
      player.remove();
    };
  }, [videoId]);
  return <div ref={ref} className="aspect-video w-full" />;
}


function RecLine({ w = "w-full", c = "bg-rec-line" }: { w?: string; c?: string }) {
  return <span className={cn("block h-2 rounded-full", w, c)} />;
}

const recArt: ReactNode[] = [
  // 1 Ofertas automáticas
  <div className="rounded-2xl bg-rec-card p-3">
    <div className="flex items-center justify-between gap-2 border-b border-rec-border pb-2">
      <span className="text-[13px] font-bold text-rec-ink">Automação de ofertas</span>
      <span className="inline-flex items-center gap-1 rounded-full bg-rec-wa px-2 py-0.5 text-[11px] font-semibold text-rec-wa-ink"><span className="h-1.5 w-1.5 rounded-full bg-rec-wa-ink" />Automação ativa</span>
    </div>
    <div className="mt-3 grid grid-cols-[1.2fr_1fr] gap-3">
      <div className="rounded-xl bg-rec-wa p-2">
        <p className="flex items-center gap-1 text-[11px] font-semibold text-rec-ink"><WhatsAppIcon className="h-3.5 w-3.5 text-rec-wa-ink" />Oferta no WhatsApp</p>
        <div className="mt-2 flex gap-2 rounded-lg bg-rec-card p-1.5">
          <img src={airfryerStep} alt="" width="48" height="48" loading="lazy" className="h-12 w-12 rounded-md object-contain" />
          <div className="flex flex-1 flex-col justify-center gap-1.5"><RecLine /><RecLine w="w-3/4" /></div>
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-[11px] font-semibold text-rec-ink">Enviar para</p>
        {["Grupos", "Comunidades"].map((t) => (
          <span key={t} className="flex items-center gap-1.5 rounded-lg border border-rec-rose-border px-2 py-1.5 text-[11px] font-semibold text-rec-ink">
            <span className="grid h-3.5 w-3.5 place-items-center rounded bg-rec-pink"><Check className="h-2.5 w-2.5 text-rec-card" strokeWidth={3} /></span>
            <Users className="h-3 w-3" />{t}
          </span>
        ))}
      </div>
    </div>
  </div>,
  // 2 Métricas
  <div className="h-full rounded-2xl bg-rec-peach p-3">
    <div className="flex items-end justify-between gap-2">
      <span className="flex items-center gap-1.5 text-[15px] font-bold text-rec-ink"><img src={shopeeLogo} alt="" width="22" height="22" loading="lazy" className="h-[22px] w-[22px] object-contain" />Shopee</span>
      <span className="text-[11px] text-rec-ink">Período
        <span className="mt-0.5 flex w-28 items-center justify-between rounded-md border border-rec-border bg-rec-card px-2 py-1"><span>30 dias</span><ChevronRight className="h-3 w-3 rotate-90" /></span>
      </span>
    </div>
    <div className="rec-metrics mt-3 grid grid-cols-2 gap-2">
      {[["Faturamento", "R$ 10.530,25", ShoppingBag], ["Cliques", "5.000", MousePointerClick]].map(([t, v, I]) => {
        const Ic = I as typeof ShoppingBag;
        return (
          <div key={t as string} className="rounded-xl bg-rec-peach-2 p-2.5 sm:p-3">
            <p className="flex items-center gap-1.5 text-[12px] font-semibold text-rec-ink"><Ic className="h-4 w-4 text-rec-peach-ink" />{t as string}</p>
            <p className="rec-metric-value mt-2 whitespace-nowrap font-extrabold text-rec-ink">{v as string}</p>
          </div>
        );
      })}
    </div>
  </div>,
  // 3 Status
  <StatusArt key="status" />,
  // 4 Prévia de link
  <div className="flex h-full min-h-[190px] flex-col justify-between gap-2 overflow-hidden rounded-2xl bg-rec-chat p-2.5">
    <div className="flex items-center gap-2 border-b border-rec-border pb-1.5">
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-rec-group"><Users className="h-3.5 w-3.5 text-rec-card" /></span>
      <span className="min-w-0 flex-1 text-[11px] font-bold text-rec-ink">Garimpo Diário 🔥</span>
      <WhatsAppIcon className="h-4 w-4 shrink-0 text-rec-wa-ink" />
    </div>
    <div className="ml-auto w-[96%] rounded-lg rounded-tr-none bg-rec-wa p-1.5">
      <div className="flex items-center gap-2 overflow-hidden rounded-md border border-rec-wa-ink/10 bg-rec-card p-1.5">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded bg-rec-panel">
          <img src={airfryerStep} alt="" width="64" height="64" loading="lazy" className="h-16 w-16 object-contain" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[12px] font-bold leading-tight text-rec-ink">Air Fryer 4L</p>
          <p className="mt-1 text-[10px] leading-tight text-rec-desc">Confira a oferta e os detalhes do produto</p>
          <p className="mt-1.5 flex items-center gap-1 text-[9px] text-rec-blue-ink"><Link2 className="h-2.5 w-2.5 shrink-0" />app.vupia.com.br</p>
        </div>
      </div>
      <p className="mt-1.5 break-all text-[10px] leading-tight text-rec-blue-ink underline underline-offset-2">https://app.vupia.com.br/s/9YVaHbQ</p>
      <div className="mt-1 flex items-center justify-between gap-1">
        <span className="text-[9px] text-rec-wa-ink">Oferta garimpada pela Vupia</span>
        <span className="flex items-center gap-0.5 text-[9px] text-rec-desc">09:11 <span className="flex -space-x-1.5 text-rec-blue-ink"><Check className="h-3 w-3" /><Check className="h-3 w-3" /></span></span>
      </div>
    </div>
    <div className="flex items-center gap-1.5"><Plus className="h-3.5 w-3.5 shrink-0 text-rec-desc" /><span className="flex h-6 min-w-0 flex-1 items-center rounded-full border border-rec-border bg-rec-card px-2 text-[9px] text-rec-desc">Digite uma mensagem</span><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-rec-wa-ink"><Send className="h-3 w-3 text-rec-card" /></span></div>
  </div>,
  // 5 Templates
  <TemplatesArt key="templates" />,
  // 6 Marque todos
  <div className="flex h-full min-h-[220px] flex-col justify-between gap-2 rounded-2xl bg-rec-green-soft p-2.5">
    <div className="flex items-center gap-2 border-b border-rec-border pb-1.5"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-rec-group"><Users className="h-3.5 w-3.5 text-rec-card" /></span><span className="flex-1 text-[11px] font-bold text-rec-ink">Achadinhos no Radar</span><WhatsAppIcon className="h-4 w-4 text-rec-wa-ink" /></div>
    <div className="ml-auto w-[96%] rounded-lg rounded-tr-none bg-rec-wa p-2">
      <p className="text-[10px] leading-relaxed text-rec-ink"><span className="mr-1 rounded bg-rec-pink px-1.5 py-0.5 font-bold text-rec-card">@todos</span>Olha esse achadinho! 🔥</p>
      <div className="mt-2 flex items-center gap-2 rounded-md bg-rec-card p-1.5">
        <img src={vslWatch} alt="" width="56" height="56" loading="lazy" className="h-14 w-14 shrink-0 rounded bg-rec-panel object-contain" />
        <div className="min-w-0"><p className="text-[12px] font-bold text-rec-ink">Smartwatch</p><p className="mt-0.5 text-[10px] leading-tight text-rec-desc">Um toque de tecnologia no seu dia.</p><p className="mt-1 flex items-center gap-1 text-[9px] text-rec-blue-ink"><Link2 className="h-2.5 w-2.5" />app.vupia.com.br</p></div>
      </div>
      <p className="mt-1.5 break-all text-[10px] text-rec-blue-ink underline">app.vupia.com.br/s/relogio</p>
      <div className="mt-1 flex items-center justify-between gap-1"><span className="text-[9px] text-rec-wa-ink">Oferta garimpada pela Vupia</span><span className="flex items-center gap-1 text-[9px] text-rec-desc">09:13 <span className="flex -space-x-1.5 text-rec-blue-ink"><Check className="h-3 w-3" /><Check className="h-3 w-3" /></span></span></div>
    </div>
    <div className="flex items-center gap-1.5"><Plus className="h-3.5 w-3.5 text-rec-desc" /><span className="flex h-6 flex-1 items-center rounded-full border border-rec-border bg-rec-card px-2 text-[9px] text-rec-desc">Digite uma mensagem</span><span className="grid h-6 w-6 place-items-center rounded-full bg-rec-wa-ink"><Send className="h-3 w-3 text-rec-card" /></span></div>
  </div>,
  // 7 Download
  <DownloadArt key="download" />,
  // 8 Conversão
  <ConversionArt />,
  // 9 Links curtos
  <ShortLinkArt />,
];

const featureCards: { icon: ComponentType<{ className?: string; strokeWidth?: number }>; title: string; desc: string; iconBg: string; iconInk: string }[] = [
  { icon: Zap, title: "Ofertas automáticas", desc: "Divulgue em grupos e comunidades.", iconBg: "bg-rec-pink-soft", iconInk: "text-rec-pink" },
  { icon: ListChecks, title: "Métricas da Shopee", desc: "Acompanhe faturamento e cliques.", iconBg: "bg-rec-peach", iconInk: "text-rec-peach-ink" },
  { icon: WhatsAppIcon, title: "Ofertas nos Status", desc: "Mais um espaço para divulgar.", iconBg: "bg-rec-mint", iconInk: "text-rec-wa-ink" },
  { icon: Link2, title: "Prévia de link", desc: "Veja a oferta sem baixar imagem.", iconBg: "bg-rec-green-soft", iconInk: "text-rec-wa-ink" },
  { icon: FilePenLine, title: "Templates com rotação", desc: "Alterne seus modelos a cada envio.", iconBg: "bg-rec-rose", iconInk: "text-rec-pink" },
  { icon: AtSign, title: "Marque todos", desc: "Chame a atenção para sua oferta.", iconBg: "bg-rec-rose", iconInk: "text-rec-pink" },
  { icon: Download, title: "Download de vídeos", desc: "Baixe vídeos para sua divulgação.", iconBg: "bg-rec-slate", iconInk: "text-rec-ink" },
  { icon: Zap, title: "Conversão de links", desc: "Gere seu link de afiliado.", iconBg: "bg-rec-rose", iconInk: "text-rec-pink" },
  { icon: MousePointerClick, title: "Links curtos e cliques", desc: "Encurte e acompanhe seus links.", iconBg: "bg-rec-rose", iconInk: "text-rec-pink" },
];

function Features() {
  return (
    <section id="beneficios" className="bg-rec-bg px-4 py-12 text-rec-ink sm:px-6 md:py-16 lg:py-[72px]">
      <div className="mx-auto w-full max-w-[1280px]">
        <h2 className="text-balance text-center text-[clamp(28px,8vw,34px)] font-extrabold leading-[1.1] tracking-[-0.025em] md:text-[40px] lg:text-[46px]">
          Mais recursos para divulgar.<br className="hidden md:block" />{" "}
          <span className="text-rec-pink">Mais controle da sua operação.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[640px] text-center text-base text-rec-desc lg:text-lg">Conheça o que a Vupia reúne para facilitar sua rotina.</p>
        <div className="mt-8 grid grid-cols-1 gap-4 md:mt-10 md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6">
          {featureCards.map(({ icon: Icon, title, desc, iconBg, iconInk }, i) => {
            const dark = i === 0;
            return (
              <article key={title} className={cn("flex h-full min-w-0 flex-col rounded-[22px] border p-5 shadow-rec sm:p-6", dark ? "border-rec-dark bg-rec-dark" : "border-rec-border bg-rec-card")}>
                <div className="flex min-w-0 items-start gap-3.5">
                  <span className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-[14px]", iconBg)}>
                    <Icon className={cn("h-[23px] w-[23px]", iconInk)} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className={cn("text-[20px] font-bold leading-tight lg:text-[22px]", dark ? "text-rec-card" : "text-rec-ink")}>{title}</h3>
                    <p className={cn("mt-1 text-[15px] leading-snug", dark ? "text-rec-dark-desc" : "text-rec-desc")}>{desc}</p>
                  </div>
                </div>
                <div className="mt-5 flex-1 lg:min-h-[190px]" aria-hidden="true">{recArt[i]}</div>
              </article>
            );
          })}
        </div>
        <div className="mt-10 flex justify-center">
          <a href="#oferta" className="inline-flex min-h-[56px] w-full max-w-[480px] items-center justify-center gap-2 rounded-full bg-rec-pink px-8 text-[17px] font-bold text-rec-card shadow-rec transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rec-pink">
            Quero meu robô de achadinhos <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}

const comparisonPairs: [string, string][] = [
  ["Perder horas caçando oferta boa todo dia", "Garimpo diário das ofertas com melhores comissões"],
  ["Copiar, colar e converter link um por um", "Links de afiliado prontos sem converter na mão"],
  ["Ficar preso no celular postando de grupo em grupo", "Disparos automáticos nos seus grupos no WhatsApp"],
  ["Grupos parados quando você não tem tempo", "Configura uma vez e o robô toca o fluxo sozinho"],
  ["Cansaço e risco de desistir por falta de rotina", "Mais constância nos grupos sem depender do seu tempo"],
];

function Comparison() {
  return (
    <section className="bg-steps-background py-14 text-steps-foreground md:py-[72px]">
      <div className="mx-auto w-full max-w-[1200px] px-4 text-center sm:px-6 md:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[2px] text-steps-rose sm:text-xs">
          Trabalho manual vs. robô
        </p>
        <h2 className="mx-auto mt-4 max-w-[340px] text-balance text-[clamp(1.5rem,6.6vw,1.75rem)] font-extrabold leading-[1.15] tracking-[-0.03em] md:max-w-none md:text-[clamp(1.75rem,4.2vw,3.5rem)] md:leading-[1.12]">
          <span className="text-steps-foreground md:block">Chega de perder tempo com link</span>{" "}
          <span className="text-steps-rose md:block">deixe o Robô rodar sozinho</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[560px] text-balance text-[15px] leading-[1.55] text-steps-body md:text-lg">
          Configure uma vez e deixe o robô caçar as melhores comissões enquanto você não encosta em link.
        </p>

        {/* Desktop: dois cards lado a lado */}
        <div className="mx-auto mt-10 hidden gap-6 md:grid md:grid-cols-2">
          <div className="rounded-[20px] border border-steps-manual-border/60 bg-steps-card-dark p-7 text-left lg:p-8">
            <h3 className="text-lg font-bold text-steps-manual-ink">Fazendo na mão</h3>
            <ul className="mt-5 divide-y divide-steps-manual-border/50">
              {comparisonPairs.map(([manual]) => (
                <li key={manual} className="flex min-h-[52px] items-center gap-3 py-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-steps-manual-border/40 text-steps-manual-muted">
                    <Minus className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-base text-steps-manual-muted lg:whitespace-nowrap">{manual}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[20px] border border-primary/60 bg-card p-7 text-left shadow-soft lg:p-8">
            <h3 className="inline-flex rounded-full bg-stores-bg px-4 py-1.5 text-lg font-bold text-primary">Com o Robô da Vupia</h3>
            <ul className="mt-5 divide-y divide-stores-border/70">
              {comparisonPairs.map(([, vupia]) => (
                <li key={vupia} className="flex min-h-[52px] items-center gap-3 py-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span className="text-base font-medium text-stores-title lg:whitespace-nowrap">{vupia}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mobile/tablet: comparação por pares */}
        <div className="mx-auto mt-8 space-y-4 md:hidden">
          {comparisonPairs.map(([manual, vupia]) => (
            <div key={manual} className="overflow-hidden rounded-[20px] border border-steps-border bg-steps-card-dark text-left">
              <div className="flex items-start gap-3 border-b border-steps-manual-border/50 px-5 py-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-steps-manual-border/40 text-steps-manual-muted">
                  <Minus className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[1.5px] text-steps-manual-muted/80">Fazendo na mão</p>
                  <p className="mt-1 text-[15px] leading-snug text-steps-manual-muted">{manual}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-card px-5 py-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[1.5px] text-primary">Com o Robô da Vupia</p>
                  <p className="mt-1 text-[15px] font-medium leading-snug text-stores-title">{vupia}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Button asChild className="mt-9 h-[54px] w-full rounded-full px-[30px] text-base font-semibold shadow-soft sm:w-auto">
          <a href="#oferta">Ativar meu robô por R$ 14,90</a>
        </Button>
      </div>
    </section>
  );
}

function Offer() {
  // Planos: Plus, Prime e Ultra. Anual = 18% off parcelado; Pix = 17% off do total parcelado.
  type Cap = { whatsapp: number; groups: number | "ilimitados"; automations: number; monitoring: number; interval: number };
  type Tier = { label: string; name: string; robotName: string; benefit: string; price: number; cap: Cap; urls: { monthly: string; annual: string }; basic?: boolean; robot: string };
  const business: Tier = { label: "", name: "Prime", robotName: "Robô Prime", benefit: "Expanda sua divulgação para mais lojas", price: 29.9, cap: { whatsapp: 1, groups: 25, automations: 2, monitoring: 1, interval: 15 }, urls: { monthly: "https://pay.cakto.com.br/ay524br", annual: "https://pay.cakto.com.br/cc4y74p" }, robot: roboPrime };
  const essencial: Tier = { label: "", name: "Plus", robotName: "Robô Plus", benefit: "Comece pela Shopee no automático", price: 14.9, cap: { whatsapp: 1, groups: 15, automations: 1, monitoring: 0, interval: 30 }, urls: { monthly: "https://pay.cakto.com.br/6przjkj_1347699", annual: "https://pay.cakto.com.br/vjy2xom" }, basic: true, robot: roboPlus };
  const pro: Tier = { label: "", name: "Ultra", robotName: "Robô Ultra", benefit: "Mais capacidade para seus grupos", price: 69.9, cap: { whatsapp: 2, groups: 35, automations: 5, monitoring: 3, interval: 10 }, urls: { monthly: "https://pay.cakto.com.br/aq9f5of", annual: "https://pay.cakto.com.br/38y2jds" }, robot: roboUltra };
  const featureItems: Array<[string, boolean]> = [["Enquetes", true], ["Análise de membros", true], ["Métricas Shopee", true], ["Envio manual", false], ["Disparo em massa", false], ["Menção a todos os participantes", false], ["Agendamento de horários", false], ["Envio automático de cupons", false], ["Templates editáveis", false], ["Baixar vídeos", false]];

  const [annual, setAnnual] = useState(false);
  const brl = (n: number) => n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const priceLabel = (n: number) => (Number.isInteger(n) ? String(n) : brl(n));

  const CheckBadge = () => (
    <span className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full bg-offer-rose">
      <Check className="h-3 w-3 text-primary-foreground" strokeWidth={3.5} />
    </span>
  );
  const Card = ({ tier, featured = false }: { tier: Tier; featured?: boolean }) => {
    const installment = Math.round(tier.price * 0.82 * 100) / 100;
    const total = Math.round(installment * 12 * 100) / 100;
    const pix = Math.round(total * 0.83 * 100) / 100;
    const capItems: Array<[string | number | null, string, string?]> = [
      [tier.cap.whatsapp, tier.cap.whatsapp > 1 ? "conexões de WhatsApp" : "conexão de WhatsApp"],
      tier.cap.groups === "ilimitados" ? [null, "Grupos de envio ilimitados"] : [tier.cap.groups, "grupos de envio"],
      [null, "Ofertas nos grupos a cada", `${tier.cap.interval} min`],
      [tier.cap.automations, tier.cap.automations > 1 ? "robôs de ofertas rodando 24h" : "robô de ofertas rodando 24h"],
      [tier.cap.monitoring, "Modo Copiador"],
    ];
    return (
      <div className={`relative flex flex-col overflow-hidden rounded-[20px] border bg-card ${featured ? "border-2 border-offer-rose shadow-[0_30px_80px_rgb(36_27_35/18%)] lg:-mt-3" : "border-offer-rose/20 shadow-[0_20px_60px_rgb(36_27_35/8%)]"}`}>
        <div className={`flex flex-col justify-center px-6 pb-5 pt-8 text-center lg:min-h-[288px] ${featured ? "bg-ink text-ink-foreground" : ""}`}>
          <div className="relative mx-auto mb-3">
            {featured && <div aria-hidden className="absolute left-1/2 top-1/2 h-[150%] w-[140%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(217_29_99/45%),transparent)] blur-xl" />}
            <img src={tier.robot} alt={`Robô do plano ${tier.name}`} width="160" height="160" loading="lazy" decoding="async" className="relative mx-auto h-[120px] w-auto object-contain lg:h-36" />
          </div>
          {annual ? (
            <>
              <p className={`text-[13px] font-bold uppercase tracking-[0.16em] ${featured ? "text-steps-rose" : "text-offer-rose"}`}>{tier.robotName}</p>
              <h3 className="mt-1 font-display text-[24px] font-extrabold leading-[1.05] tracking-[-0.02em]">Plano anual parcelado</h3>
            </>
          ) : (
            <h3 className="font-display text-[27px] font-bold tracking-[-0.02em] lg:text-[30px]">{tier.robotName}</h3>
          )}
          <p className={`mx-auto mt-2 min-h-[40px] max-w-[260px] text-[14px] leading-[20px] ${featured ? "text-ink-foreground/75" : "text-muted-foreground"}`}>{tier.benefit}</p>
        </div>
        <div className="flex flex-1 flex-col px-6 pb-7 pt-4">
          <div className="text-center">
            {annual ? (
              <>
                <p className="text-[15px] font-semibold text-muted-foreground line-through">R$ {priceLabel(tier.price)}/mês</p>
                <p className="mt-1 whitespace-nowrap font-display font-extrabold leading-none tracking-[-0.03em]"><span className="text-[20px]">12× de R$ </span><span className="text-[clamp(2.4rem,4vw,3.25rem)]">{brl(installment)}</span></p>
                <p className="mt-2 text-[14px] text-muted-foreground">ou R$ {brl(pix)} à vista no Pix</p>
                <p className="mt-1 text-[12.5px] text-muted-foreground">Plano anual · Acesso por 12 meses<br />Total parcelado: R$ {brl(total)}</p>
              </>
            ) : (
              <>
                <p className="flex items-baseline justify-center whitespace-nowrap font-display font-extrabold leading-none tracking-[-0.03em]"><span className="text-[18px]">R$&nbsp;</span><span className="text-[46px] lg:text-[52px]">{priceLabel(tier.price)}</span><span className="text-[14px] font-medium text-muted-foreground">&nbsp;/mês</span></p>
                <p className="mt-2 text-[12.5px] text-muted-foreground">Cobrança mensal</p>
              </>
            )}
          </div>

          <div className={featured ? "cta-flow mt-5" : "mt-5"}>
            <a
              href={annual ? tier.urls.annual : tier.urls.monthly}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex h-12 w-full items-center justify-center rounded-full text-base font-semibold transition hover:brightness-95 ${featured ? "bg-offer-rose text-primary-foreground" : "border border-offer-rose/50 bg-secondary text-offer-headline"}`}
            >
              Ativar meu robô
            </a>
          </div>
          <p className="mt-3 text-center text-[12.5px] text-muted-foreground">7 dias de garantia • Cancele quando quiser</p>

          <div className="my-5 h-px bg-border" />
          <p className="text-[13px] font-semibold text-offer-sub">Integrações de afiliado</p>
          <p className="mt-2 text-[15px] font-bold text-offer-headline">{tier.basic ? "Foco total na Shopee" : "5 marketplaces disponíveis"}</p>
          <p className="mt-1 text-[13px] text-muted-foreground">{tier.basic ? "Integração com afiliado Shopee." : "Shopee, Mercado Livre, Amazon, AliExpress e Temu."}</p>

          <div className="my-5 h-px bg-border" />
          <ul className="space-y-2.5">
            {capItems.map(([n, t, trail]) => n === 0 ? (
              <li key={t} className="flex items-center gap-2.5 text-[15px] text-muted-foreground">
                <span aria-hidden className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full border border-border"><Minus className="h-3 w-3" /></span>{t}
              </li>
            ) : (
              <li key={t} className="flex items-center gap-2.5 text-[15px]"><CheckBadge /><span>{n !== null && <strong className="mr-1 font-extrabold">{n}</strong>}{t}{trail && <strong className="ml-1 font-extrabold">{trail}</strong>}</span></li>
            ))}
            {featureItems.map(([t, notBasic]) => notBasic && tier.basic ? (
              <li key={t} className="flex items-center gap-2.5 text-[15px] text-muted-foreground">
                <span aria-hidden className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full border border-border"><Minus className="h-3 w-3" /></span>{t}
              </li>
            ) : (
              <li key={t} className="flex items-center gap-2.5 text-[15px]"><CheckBadge />{t}</li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  const tab = "relative flex h-11 flex-1 whitespace-nowrap items-center justify-center gap-1.5 rounded-full px-5 text-[15px] font-semibold transition";
  return (
    <section id="oferta" className="relative scroll-mt-16 bg-[linear-gradient(180deg,var(--offer-bg)_0%,var(--offer-bg-deep)_100%)] pb-20 pt-12 text-offer-headline md:pb-24 md:pt-16">
      <div className="container-v">
        <div className="text-center">
          <Logo className="mx-auto h-9 md:h-10" />
          <h2 className="mt-4 font-display text-[clamp(2rem,5vw,3.25rem)] font-extrabold leading-[1.05] tracking-[-0.035em]">Escolha seu Robô de Achadinhos</h2>
          <p className="mt-3 text-[17px] text-muted-foreground">Deixe a divulgação trabalhar por você.</p>
        </div>
        <div className="mx-auto mt-8 flex max-w-[460px] rounded-full border border-border bg-card p-1 shadow-sm">
          <button type="button" onClick={() => setAnnual(false)} className={`${tab} ${!annual ? "bg-offer-rose text-primary-foreground" : "text-muted-foreground"}`}>Mensal</button>
          <button type="button" onClick={() => setAnnual(true)} className={`${tab} ${annual ? "bg-offer-rose text-primary-foreground" : "text-muted-foreground"}`}>
            Anual com desconto
            <span className="absolute -top-3 right-2 rounded-full border-2 border-card bg-success px-2 py-px text-[10.5px] font-bold text-success-foreground">Economize 18%</span>
          </button>
        </div>
        <div className="mx-auto mt-12 grid max-w-[1120px] items-start gap-6 lg:grid-cols-3">
          <Card tier={essencial} />
          <div className="relative">
            <span className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-offer-rose px-4 py-1 text-[12px] font-bold uppercase tracking-[0.08em] text-primary-foreground lg:-top-6">Melhor custo-benefício</span>
            <Card tier={business} featured />
          </div>
          <Card tier={pro} />
        </div>
      </div>
    </section>
  );
}

type ProofCard = { name: string; initials: string; time: string; quote: string; photo?: string };

const proofReviews: ProofCard[] = [
  { name: "Rafaela Almeida", initials: "RA", photo: proofRafaela, time: "há 3 dias", quote: "A Vupia mudou minha rotina! Consigo organizar todas as ofertas em um só lugar e compartilhar com minha família. Muito prática e fácil de usar!" },
  { name: "Achadinhos da Amanda", initials: "AA", photo: proofGroupAmanda, time: "há 5 dias", quote: "A automação dos grupos é o que mais nos ajuda. Antes perdíamos horas enviando ofertas, agora a Vupia faz isso por nós. Ganhamos tempo para focar em outras coisas." },
  { name: "Tatiane Pereira", initials: "TP", photo: proofTatiane, time: "há 4 dias", quote: "Muito fácil de usar, mesmo pra quem não tem muita afinidade com tecnologia. A Vupia deixa tudo organizado e ainda me ajuda a economizar tempo todos os dias." },
  { name: "Ofertas do Ricardo", initials: "OR", photo: proofGroupRicardo, time: "há 1 semana", quote: "Ferramenta completa e confiável. Automatizei os grupos e hoje economizo muito tempo. Recomendo para quem trabalha com ofertas!" },
  { name: "Felipe Nascimento", initials: "FN", photo: proofFelipe, time: "há 1 semana", quote: "Suporte excelente! Tive uma dúvida e fui atendido super rápido. A equipe realmente se importa com o cliente." },
  { name: "Achadinhos da Família", initials: "AF", photo: proofGroupJacqueline, time: "há 1 semana", quote: "Estamos gostando muito! Conseguimos salvar as ofertas favoritas e compartilhar com os grupos da família. Tudo em um só lugar, de forma simples." },
  { name: "Juliana Martins", initials: "JM", photo: proofJuliana, time: "há 3 semanas", quote: "Interface simples e intuitiva. Em poucos minutos já estava organizando minhas ofertas. Parabéns pelo trabalho!" },
  { name: "Promoções do Lucas", initials: "PL", photo: proofGroupLucas, time: "há 2 semanas", quote: "Uso a Vupia para organizar as promoções da minha loja e tem sido incrível. Tudo fica mais organizado e visual, e meus clientes amam!" },
  { name: "Cupons do Marcos", initials: "CM", photo: proofGroupMarcos, time: "há 3 semanas", quote: "A Vupia realmente facilita. Uso no meu celular o tempo todo e funciona super bem. Já indiquei para vários amigos!" },
];

function ProofStars({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <span className="flex gap-0.5" aria-label="5 de 5 estrelas">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} fill-proof-star text-proof-star`} />
      ))}
    </span>
  );
}

function ProofCardItem({ card }: { card: ProofCard }) {
  return (
    <article className="rounded-[20px] border border-proof-border bg-proof-card p-[22px] shadow-[0_10px_35px_rgb(36_27_35/4%)] transition-shadow hover:shadow-[0_14px_40px_rgb(36_27_35/9%)]">
      <div className="flex items-start gap-5">
        {card.photo ? (
          <img src={card.photo} alt={card.name} width={60} height={60} loading="lazy" className="h-[60px] w-[60px] shrink-0 rounded-full object-cover" />
        ) : (
          <span className="grid h-[60px] w-[60px] shrink-0 place-items-center rounded-full bg-proof-avatar-bg text-lg font-semibold text-proof-rose">
            {card.initials}
          </span>
        )}
        <div className="min-w-0 pb-4">
          <p className="truncate text-[15px] font-bold text-proof-title">{card.name}</p>
          <div className="mt-1 flex items-center gap-2">
            <ProofStars className="h-[18px] w-[18px]" />
            <span className="ml-4 text-sm text-proof-desc">{card.time}</span>
          </div>
        </div>
      </div>
      <p className="-mt-2 pl-[80px] text-base leading-[1.5] text-proof-title/90">“{card.quote}”</p>
    </article>
  );
}

function ProofColumn({ cards, variant, className = "" }: { cards: ProofCard[]; variant: "up" | "down"; className?: string }) {
  return (
    <div className={`h-full overflow-hidden ${className}`}>
      <div className={`${variant === "up" ? "proof-col" : "proof-col-reverse"} flex flex-col gap-4 pb-4`}>
        {[...cards, ...cards].map((c, i) => <ProofCardItem key={`${c.name}-${i}`} card={c} />)}
      </div>
    </div>
  );
}

function SocialProof() {
  const colA = proofReviews.filter((_, i) => i % 3 === 0);
  const colB = proofReviews.filter((_, i) => i % 3 === 1);
  const colC = proofReviews.filter((_, i) => i % 3 === 2);
  return (
    <section className="overflow-hidden bg-proof-bg" aria-label="Prova social">
      <div className="mx-auto w-full max-w-[1180px] px-6 py-16 md:py-[90px]">
          <div className="mx-auto text-center">
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <p className="text-[64px] font-semibold leading-none md:text-[76px]" aria-label="Google">
                <span className="text-google-blue">G</span><span className="text-google-red">o</span><span className="text-google-yellow">o</span><span className="text-google-blue">g</span><span className="text-google-green">l</span><span className="text-google-red">e</span>
              </p>
              <p className="text-[72px] font-extrabold leading-none tracking-tight text-proof-title md:text-[86px]">4,9</p>
            </div>
            <div className="mt-4 flex items-center justify-center gap-3">
              <p className="text-[26px] font-bold leading-none text-proof-title">Reviews</p>
              <ProofStars className="h-7 w-7" />
            </div>
          </div>

        <div className="proof-fade-bottom mx-auto mt-[50px] grid h-[600px] max-w-[1060px] gap-[16px] sm:grid-cols-2 lg:h-[560px] lg:grid-cols-3">
          <ProofColumn cards={[...colA, ...colC]} variant="up" className="sm:hidden" />
          <ProofColumn cards={colA} variant="up" className="hidden sm:block" />
          <ProofColumn cards={colB} variant="down" className="hidden sm:block" />
          <ProofColumn cards={colC} variant="up" className="hidden lg:block" />
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const faqs = [
    { question: "Preciso configurar todo dia ou o robô roda sozinho?", answer: "Você configura uma vez e o robô assume a rotina sozinho, garimpando ofertas e enviando nos seus grupos sem você precisar fazer tudo na mão." },
    { question: "O robô ajuda a pegar ofertas com boas comissões?", answer: "Sim. Ele garimpa diariamente as ofertas e gera os links de afiliado para você rodar seus grupos com muito mais agilidade." },
    { question: "Preciso saber mexer com automação ou sistema complexo?", answer: "Não. É simples e direto: você ativa, conecta seus grupos e deixa o robô trabalhar por você." },
    { question: "O plano de R$ 14,90 já coloca o robô para rodar nos meus grupos?", answer: "Sim. O Robô Plus já envia ofertas da Shopee com o seu link de afiliado nos seus grupos, 24h por dia, sem você precisar fazer nada na mão." },
    { question: "O que o robô já faz em cada plano?", answer: "Todos os planos incluem o robô de ofertas rodando 24h com cupom automático. O Plus foca na Shopee; o Prime e o Ultra adicionam Mercado Livre, Amazon, AliExpress e Temu, com mais capacidade de grupos e o Modo Copiador." },
    { question: "Consigo ativar e acompanhar meu robô pelo celular?", answer: "Sim. A plataforma funciona bem no celular, tablet e computador: você ativa, configura e acompanha seu robô de onde estiver." },
    { question: "Quantos números de WhatsApp posso conectar?", answer: "O Plus e o Prime conectam 1 número de WhatsApp cada, e o Ultra conecta 2. Se precisar de mais, você pode adicionar números extras." },
    { question: "Por quanto tempo o acesso é válido?", answer: "No plano mensal, o acesso vale enquanto a assinatura estiver ativa. No plano anual, são 12 meses de acesso com todos os recursos contratados e atualizações liberadas durante esse período." },
    { question: "Existe garantia?", answer: "Sim. Você tem 7 dias de garantia após a compra. Se dentro desse período você achar que a Vupia não é para você, basta entrar em contato com o nosso suporte via WhatsApp para solicitar o reembolso." },
    { question: "Como funciona o suporte?", answer: "Você terá suporte via WhatsApp para dúvidas e orientações relacionadas ao uso da plataforma." },
    { question: "Posso ganhar indicando a Vupia?", answer: "Sim. O Programa de Afiliados paga comissão de 20% recorrente por cada venda feita pelo seu link: você recebe todo mês enquanto o cliente indicado continuar assinante." },
  ];
  return (
    <section id="faq" className="relative isolate overflow-hidden border-t border-faq-border bg-faq-bg py-16 md:py-24">
      <div className="faq-wash" aria-hidden />
      <div className="container-v relative z-10">
        <div className="mx-auto max-w-[720px] text-center">
          <div className="flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            <span className="h-px w-10 bg-primary/50" aria-hidden />
            Ajuda & Suporte
            <span className="h-px w-10 bg-primary/50" aria-hidden />
          </div>
          <h2 className="mt-4 text-[clamp(2.2rem,3.4vw,3rem)] font-extrabold leading-[1.05] text-faq-title">
            Dúvidas frequentes.
          </h2>
        </div>

        <div className="mx-auto mt-10 w-full max-w-[760px] lg:mt-14">
          <Accordion type="single" collapsible className="grid w-full gap-2.5">
            {faqs.map(({ question, answer }, index) => (
              <AccordionItem key={question} value={`faq-${index}`} className="overflow-hidden rounded-[12px] border border-faq-border bg-faq-card px-5 shadow-faq-item transition-colors hover:border-faq-hover data-[state=open]:border-primary/60">
                <AccordionTrigger className="min-h-[66px] gap-4 py-3 text-left text-[15px] font-semibold leading-[1.35] text-faq-title hover:no-underline sm:text-[16px] [&>svg]:text-faq-title data-[state=open]:[&>svg]:text-primary">
                  <span>{question}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pr-8 text-[15px] leading-[1.55] text-faq-muted">{answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-10 flex justify-center lg:mt-12">
          <a
            href="#oferta"
            className="inline-flex h-12 items-center justify-center rounded-full bg-offer-rose px-8 text-base font-semibold text-primary-foreground transition hover:brightness-95"
          >
            Ativar meu robô agora
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative bg-footer-bg text-footer-foreground">
      <div className="footer-glow" aria-hidden />
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 pb-7 pt-10 sm:px-8 md:pb-10 md:pt-12">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)] lg:gap-14">
          <div className="flex flex-col items-center gap-5 text-center sm:items-start sm:gap-6 sm:text-left">
            <div>
              <Logo variant="light" className="mx-auto h-10 w-auto sm:mx-0" />
              <p className="mt-3 text-[14px] text-footer-muted">Oferta boa a gente compartilha.</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
              <a
                href={vupiaConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Vupia"
                className="inline-flex items-center gap-2 rounded-full border border-footer-border bg-white/5 py-2.5 pl-3 pr-4 text-[13px] font-semibold text-footer-foreground transition hover:border-primary/50 hover:bg-primary/10"
              >
                <Instagram className="h-[18px] w-[18px] text-primary" aria-hidden />
                Instagram
              </a>
              <a
                href={vupiaConfig.whatsappTeamUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da Vupia"
                className="inline-flex items-center gap-2 rounded-full border border-footer-border bg-white/5 py-2.5 pl-3 pr-4 text-[13px] font-semibold text-footer-foreground transition hover:border-faq-whatsapp/50 hover:bg-faq-whatsapp/10"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] text-faq-whatsapp" aria-hidden />
                WhatsApp
              </a>
            </div>
          </div>
          <nav aria-label="Links principais" className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-[13px] text-footer-muted sm:hidden">
            <a href="/como-funciona" className="transition hover:text-footer-foreground">Como funciona</a>
            <a href="/achadinhos" target="_blank" rel="noopener noreferrer" className="transition hover:text-footer-foreground">Achadinhos</a>
            <a href="/programa-de-afiliados" target="_blank" rel="noopener noreferrer" className="transition hover:text-footer-foreground">Programa de Afiliados</a>
          </nav>
          <div className="hidden grid-cols-3 gap-x-6 gap-y-10 sm:grid lg:grid-cols-5">
            <FooterLinks title="Produto" links={[['Como funciona', '/como-funciona'], ['Funcionalidades', '#beneficios']]} />
            <FooterLinks title="Conteúdos" newTab links={[['Achadinhos', '/achadinhos'], ['Guias', '/guias'], ['Vupia x envio manual', '/comparativos/vupia-vs-envio-manual'], ['Sobre a Vupia', '/sobre']]} />
            <FooterLinks title="Ferramentas" newTab links={[['Gerador de mensagem grátis', '/ferramentas/gerador-de-mensagem'], ['Ferramenta para achadinhos', '/ferramenta-para-achadinhos'], ['Automação de grupos', '/funcionalidades/automacao-de-grupos']]} />
            <FooterCommunity newTab />
            <div className="hidden sm:block"><FooterLinks title="Legal" newTab links={[['Termos de uso', vupiaConfig.termsUrl], ['Política de privacidade', vupiaConfig.privacyUrl], ['Cookies', '#']]} /></div>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-footer-border pt-5 text-center text-[11px] text-footer-muted sm:mt-9 sm:text-left sm:flex-row sm:items-center sm:justify-between sm:pt-6">
          <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-4 gap-y-1 sm:hidden">
            <a href={vupiaConfig.termsUrl} target="_blank" rel="noopener noreferrer" className="transition hover:text-footer-foreground">Termos de uso</a>
            <a href={vupiaConfig.privacyUrl} target="_blank" rel="noopener noreferrer" className="transition hover:text-footer-foreground">Privacidade</a>
            <a href="#" className="transition hover:text-footer-foreground">Cookies</a>
          </nav>
          <span>© 2026 Vupia. Todos os direitos reservados.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({ title, links, newTab = false }: { title: string; links: Array<[string, string]>; newTab?: boolean }) {
  return (
    <div>
      <h3 className="text-[13px] font-bold text-footer-foreground">{title}</h3>
      <ul className="mt-3 space-y-2.5 leading-snug">
        {links.map(([label, href]) => (
          <li key={label}>
            {newTab ? (
              <a href={href} target="_blank" rel="noopener noreferrer" className="text-[12px] text-footer-muted transition hover:text-footer-foreground">{label}</a>
            ) : (
              <a href={href} className="text-[12px] text-footer-muted transition hover:text-footer-foreground">{label}</a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterCommunity({ newTab = false }: { newTab?: boolean }) {
  return (
    <div>
      <h3 className="text-[13px] font-bold text-footer-foreground">Comunidade</h3>
      <ul className="mt-3 space-y-2.5 leading-snug">
        <li>
          {newTab ? (
            <a href="/programa-de-afiliados" target="_blank" rel="noopener noreferrer" className="text-[12px] text-footer-muted transition hover:text-footer-foreground">Programa de Afiliados</a>
          ) : (
            <Link to="/programa-de-afiliados" className="text-[12px] text-footer-muted transition hover:text-footer-foreground">Programa de Afiliados</Link>
          )}
        </li>
      </ul>
    </div>
  );
}

function Index() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <Platforms />
      <MainFunctions />
      <Features />
      <PlatformIntegrations />
      <Comparison />
      <Offer />
      <SocialProof />
      <Faq />

      <Footer />
    </main>
  );
}
