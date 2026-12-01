import { useMemo, useState } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { Calculator, Crown, Repeat, User } from "lucide-react";

// Comissão do Programa de Afiliados: 20% do valor da assinatura, todo mês.
const COMMISSION_RATE = 0.2;

type Plan = { id: string; name: string; price: number };

// Planos atuais da Vupia (mesmos valores da seção #oferta).
const PLUS: Plan = { id: "plus", name: "Plus", price: 14.9 };
const PRIME: Plan = { id: "prime", name: "Prime", price: 29.9 };
const ULTRA: Plan = { id: "ultra", name: "Ultra", price: 69.9 };
const plans: Plan[] = [PLUS, PRIME, ULTRA];

// Formatação determinística (igual no servidor e em qualquer navegador).
const brl = (value: number) => {
  const cents = Math.round(value * 100);
  const whole = Math.floor(cents / 100)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const frac = (cents % 100).toString().padStart(2, "0");
  return `R$ ${whole},${frac}`;
};

const int = (value: number) =>
  Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");

function SalesField({
  label,
  hint,
  value,
  onChange,
  disabled,
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (v: number) => void;
  disabled?: boolean;
}) {
  return (
    <label className="block rounded-2xl border border-border bg-background p-4">
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-[13px] font-bold">{label}</span>
        <span className="text-[15px] font-extrabold text-offer-rose">{int(value)}</span>
      </span>
      {hint && <span className="mt-0.5 block text-[12px] text-muted-foreground">{hint}</span>}
      <input
        type="range"
        min={0}
        max={500}
        step={5}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.currentTarget.value))}
        onInput={(e) => onChange(Number(e.currentTarget.value))}
        className="mt-3 w-full accent-[#D91D63]"
        aria-label={label}
      />
      <input
        type="number"
        min={0}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Math.max(0, Number(e.currentTarget.value) || 0))}
        className="mt-2 w-full rounded-lg border border-border bg-card px-3 py-2 text-[14px] font-semibold outline-none focus:border-offer-rose/50"
        aria-label={`${label} (digite o valor)`}
      />
    </label>
  );
}

export function CommissionSimulator() {
  // O simulador interativo monta só no navegador, evitando que diferenças
  // entre servidor e navegador deixem a barra "solta" sem atualizar os números.
  return (
    <ClientOnly fallback={<SimulatorView static />}>
      <SimulatorView />
    </ClientOnly>
  );
}

function SimulatorView({ static: isStatic }: { static?: boolean }) {
  const [planId, setPlanId] = useState("prime");
  const [sales, setSales] = useState(50);

  const plan = plans.find((p) => p.id === planId) ?? PRIME;

  const result = useMemo(() => {
    const monthly = sales * plan.price * COMMISSION_RATE;
    return { monthly, yearly: monthly * 12, perSale: plan.price * COMMISSION_RATE };
  }, [plan, sales]);

  return (
    <section className="rounded-[32px] border border-border bg-card p-7 shadow-sm sm:p-12">
      <div className="text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-offer-band-bg px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-offer-rose">
          <Calculator className="h-3.5 w-3.5" aria-hidden /> Simulador
        </p>
        <h2 className="mt-3 text-[clamp(1.5rem,3vw,2rem)] font-bold tracking-tight">Simule suas comissões</h2>
        <p className="mt-2 text-[14px] font-medium text-muted-foreground">
          Arraste ou digite quantos clientes ativos você indicou &nbsp;|&nbsp; Comissão de 20% recorrente
        </p>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {plans.map((p) => {
          const active = p.id === plan.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => !isStatic && setPlanId(p.id)}
              disabled={Boolean(isStatic)}
              aria-pressed={active}
              className={`rounded-2xl border p-4 text-left transition ${
                active
                  ? "border-offer-rose bg-offer-band-bg shadow-sm"
                  : "border-border bg-background hover:border-offer-rose/40"
              }`}
            >
              <span className="block text-[13px] font-bold">{p.name}</span>
              <span className="mt-1 block text-[12px] text-muted-foreground">{brl(p.price)}/mês</span>
              <span className="mt-2 block text-[12px] font-bold text-offer-rose">
                {brl(p.price * COMMISSION_RATE)}/mês por cliente
              </span>
            </button>
          );
        })}
      </div>

      <div className="mx-auto mt-4 max-w-[420px]">
        <SalesField
          label="Clientes ativos indicados"
          hint={`Você recebe ${brl(result.perSale)} por mês, por cliente`}
          value={sales}
          onChange={setSales}
          disabled={Boolean(isStatic)}
        />
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-background p-6">
          <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            <User className="h-4 w-4 text-offer-rose" aria-hidden /> Detalhamento
          </p>
          <div className="mt-4 grid gap-2.5">
            <p className="flex items-baseline justify-between gap-3">
              <span className="text-[13px] text-foreground">
                <strong className="text-offer-rose">20%</strong> do plano {plan.name} por cliente
              </span>
              <span className="text-[14px] font-bold">{brl(result.perSale)}</span>
            </p>
            <p className="flex items-baseline justify-between gap-3">
              <span className="text-[13px] text-foreground">
                <strong className="text-offer-rose">{int(sales)}</strong> clientes ativos
              </span>
              <span className="text-[14px] font-bold">{brl(result.monthly)}/mês</span>
            </p>
            <p className="flex items-baseline justify-between gap-3">
              <span className="text-[13px] text-foreground">
                <strong className="text-offer-rose">12 meses</strong> de recorrência
              </span>
              <span className="text-[14px] font-bold">{brl(result.yearly)}</span>
            </p>
          </div>
          <p className="mt-4 flex items-center gap-2 border-t border-border pt-4 text-[13px] text-muted-foreground">
            <Repeat className="h-4 w-4 shrink-0 text-offer-rose" aria-hidden />
            A comissão é paga todo mês enquanto o cliente permanecer assinante.
          </p>
        </div>

        <div className="rounded-2xl bg-offer-rose p-6 text-white shadow-xl shadow-offer-rose/25">
          <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-white/70">
            <Crown className="h-4 w-4" aria-hidden /> Você recebe por mês
          </p>
          <p className="mt-2 text-[clamp(2rem,4vw,2.75rem)] font-extrabold leading-none">{brl(result.monthly)}</p>
          <p className="mt-2 text-[13px] text-white/80">
            20% do plano {plan.name} sobre {int(sales)} clientes ativos — até {brl(result.yearly)} em 12 meses.
          </p>
        </div>
      </div>

      <p className="mt-6 text-center text-[12px] leading-relaxed text-muted-foreground">
        Simulação ilustrativa com valores de exemplo. Os ganhos reais dependem do volume e da permanência dos
        clientes indicados.
      </p>
    </section>
  );
}
