"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { formatCOP } from "@/lib/products";

type AppliedCoupon = { code: string; discount: number; total: number };

// ----- Widget de Wompi (pago embebido, sin salir de la página) -----
type WidgetResult = { transaction?: { id?: string; status?: string } };
type WidgetConfig = {
  currency: string;
  amountInCents: number;
  reference: string;
  publicKey: string;
  signature: { integrity: string };
  redirectUrl?: string;
  customerData?: Record<string, string>;
  shippingAddress?: Record<string, string>;
};
declare global {
  interface Window {
    WidgetCheckout?: new (config: WidgetConfig) => {
      open: (cb: (result: WidgetResult) => void) => void;
    };
  }
}

const WIDGET_SRC = "https://checkout.wompi.co/widget.js";

function loadWidgetScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    if (window.WidgetCheckout) return resolve(true);
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${WIDGET_SRC}"]`,
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(!!window.WidgetCheckout));
      existing.addEventListener("error", () => resolve(false));
      return;
    }
    const s = document.createElement("script");
    s.src = WIDGET_SRC;
    s.async = true;
    s.onload = () => resolve(!!window.WidgetCheckout);
    s.onerror = () => resolve(false);
    document.head.appendChild(s);
  });
}

type Form = {
  nombre: string;
  cedula: string;
  telefono: string;
  email: string;
  direccion: string;
  ciudad: string;
  departamento: string;
  transportadora: string;
};

const EMPTY: Form = {
  nombre: "",
  cedula: "",
  telefono: "",
  email: "",
  direccion: "",
  ciudad: "",
  departamento: "",
  transportadora: "",
};

const TRANSPORTADORAS = ["Coordinadora", "Interrapidísimo", "Servientrega"];

function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  className = "",
}: {
  label: string;
  name: keyof Form;
  value: string;
  onChange: (name: keyof Form, value: string) => void;
  type?: string;
  placeholder?: string;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="font-body text-sm font-semibold text-ink/70">{label}</span>
      <input
        type={type}
        required
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(name, e.target.value)}
        className="mt-1.5 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-honey-400"
      />
    </label>
  );
}

export default function CheckoutPage() {
  const { items, total, count } = useCart();
  const [form, setForm] = useState<Form>(EMPTY);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const [couponInput, setCouponInput] = useState("");
  const [applied, setApplied] = useState<AppliedCoupon | null>(null);
  const [showCoupon, setShowCoupon] = useState(false);
  const [couponMsg, setCouponMsg] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);

  useEffect(() => {
    setApplied(null);
    setCouponMsg("");
  }, [count, total]);

  const finalTotal = applied ? applied.total : total;

  const applyCoupon = async () => {
    if (!couponInput.trim()) return;
    setCouponLoading(true);
    setCouponMsg("");
    try {
      const res = await fetch("/api/cupon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ slug: i.slug, quantity: i.quantity })),
          code: couponInput,
        }),
      });
      const data = await res.json();
      if (data.valid) {
        setApplied({ code: data.code, discount: data.discount, total: data.total });
        setCouponMsg("");
      } else {
        setApplied(null);
        setCouponMsg(data.reason || "Cupón no válido.");
      }
    } catch {
      setCouponMsg("No se pudo validar el cupón.");
    } finally {
      setCouponLoading(false);
    }
  };

  const removeCoupon = () => {
    setApplied(null);
    setCouponInput("");
    setCouponMsg("");
    setShowCoupon(false);
  };

  const update = (name: keyof Form, value: string) =>
    setForm((f) => ({ ...f, [name]: value }));

  type WompiData = {
    checkoutUrl: string;
    publicKey: string;
    reference: string;
    signature: string;
    amountInCents: number;
    currency: string;
  };

  const goToWompi = (data: WompiData) => {
    const redirectUrl = `${window.location.origin}/checkout/resultado`;
    const params = new URLSearchParams({
      "public-key": data.publicKey,
      currency: data.currency,
      "amount-in-cents": String(data.amountInCents),
      reference: data.reference,
      "signature:integrity": data.signature,
      "redirect-url": redirectUrl,
      "customer-data:email": form.email,
      "customer-data:full-name": form.nombre,
      "customer-data:phone-number": form.telefono,
      "customer-data:phone-number-prefix": "+57",
      "customer-data:legal-id": form.cedula,
      "customer-data:legal-id-type": "CC",
      "shipping-address:address-line-1": form.direccion,
      "shipping-address:country": "CO",
      "shipping-address:city": form.ciudad,
      "shipping-address:region": form.departamento,
      "shipping-address:phone-number": form.telefono,
    });
    window.location.href = `${data.checkoutUrl}?${params.toString()}`;
  };

  const openWidget = (data: WompiData) => {
    const checkout = new window.WidgetCheckout!({
      currency: data.currency,
      amountInCents: data.amountInCents,
      reference: data.reference,
      publicKey: data.publicKey,
      signature: { integrity: data.signature },
      redirectUrl: `${window.location.origin}/checkout/resultado`,
      customerData: {
        email: form.email,
        fullName: form.nombre,
        phoneNumber: form.telefono,
        phoneNumberPrefix: "+57",
        legalId: form.cedula,
        legalIdType: "CC",
      },
      shippingAddress: {
        addressLine1: form.direccion,
        city: form.ciudad,
        region: form.departamento,
        country: "CO",
        phoneNumber: form.telefono,
      },
    });
    checkout.open((result) => {
      const tx = result?.transaction;
      window.location.href = `/checkout/resultado?id=${encodeURIComponent(
        tx?.id ?? "",
      )}`;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");
    if (!form.transportadora) {
      setError("Por favor elige una transportadora para tu envío.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/wompi/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ slug: i.slug, quantity: i.quantity })),
          customer: form,
          coupon: applied?.code,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "No se pudo iniciar el pago");

      if (data.configured) {
        const ready = await loadWidgetScript();
        if (ready && window.WidgetCheckout) {
          openWidget(data);
          setLoading(false);
        } else {
          goToWompi(data);
        }
      } else {
        setInfo(
          "El pago en línea se está activando. Muy pronto podrás completar tu compra aquí con tarjeta, PSE o Nequi.",
        );
        setLoading(false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocurrió un error");
      setLoading(false);
    }
  };

  if (count === 0) {
    return (
      <section className="mx-auto flex max-w-2xl flex-col items-center px-5 pb-32 pt-24 text-center sm:px-8">
        <h1 className="font-display text-4xl tracking-wide text-ink">
          Tu carrito está vacío
        </h1>
        <Link href="/productos" className="btn-honey mt-8">
          Ver productos
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-5 pb-28 pt-14 sm:px-8">
      <Link
        href="/carrito"
        className="font-body text-sm font-semibold text-ink/60 hover:text-honey-600"
      >
        ← Volver al carrito
      </Link>
      <h1 className="mt-6 font-display text-4xl tracking-wide text-ink md:text-5xl">
        Finalizar compra
      </h1>

      <form onSubmit={handleSubmit} className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="font-body text-sm font-extrabold uppercase tracking-[0.2em] text-honey-600">
            Datos de envío
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field label="Nombre completo" name="nombre" value={form.nombre} onChange={update} className="sm:col-span-2" />
            <Field label="Cédula" name="cedula" value={form.cedula} onChange={update} />
            <Field label="Teléfono" name="telefono" value={form.telefono} onChange={update} type="tel" />
            <Field label="Correo electrónico" name="email" value={form.email} onChange={update} type="email" className="sm:col-span-2" />
            <Field label="Dirección (calle / carrera)" name="direccion" value={form.direccion} onChange={update} className="sm:col-span-2" placeholder="Cra 00 # 00-00, barrio, detalles" />
            <Field label="Ciudad" name="ciudad" value={form.ciudad} onChange={update} />
            <Field label="Departamento" name="departamento" value={form.departamento} onChange={update} />
          </div>

          <div className="mt-8">
            <h2 className="font-body text-sm font-extrabold uppercase tracking-[0.2em] text-honey-600">
              Transportadora de preferencia
            </h2>
            <p className="mt-1.5 font-body text-sm text-ink/55">
              Elige con cuál transportadora quieres recibir tu pedido.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {TRANSPORTADORAS.map((t) => {
                const selected = form.transportadora === t;
                return (
                  <button
                    type="button"
                    key={t}
                    onClick={() => update("transportadora", t)}
                    aria-pressed={selected}
                    className={`rounded-xl border px-4 py-3.5 text-sm font-semibold transition-all ${
                      selected
                        ? "border-honey-400 bg-honey-50 text-ink ring-1 ring-honey-400"
                        : "border-ink/15 bg-white text-ink/70 hover:border-honey-400/60"
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          {error && <p className="mt-5 font-body text-sm text-red-700">{error}</p>}
          {info && (
            <p className="mt-5 rounded-xl bg-honey-50 px-4 py-3 font-body text-sm text-ink">
              {info}
            </p>
          )}
        </div>

        {/* Resumen */}
        <div className="h-fit rounded-3xl bg-honey-50 p-7">
          <h2 className="font-display text-2xl tracking-wide text-ink">Tu pedido</h2>
          <div className="mt-5 space-y-3 border-b border-ink/10 pb-5">
            {items.map((i) => (
              <div key={i.slug} className="flex justify-between font-body text-sm text-ink/75">
                <span>
                  {i.name} <span className="text-ink/45">× {i.quantity}</span>
                </span>
                <span>{formatCOP(i.price * i.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 border-b border-ink/10 pb-5">
            {applied ? (
              <div className="flex items-center justify-between rounded-xl bg-white/70 px-3 py-2.5 text-sm">
                <span className="font-semibold text-ink">
                  Cupón <span className="text-honey-600">{applied.code}</span> aplicado
                </span>
                <button type="button" onClick={removeCoupon} className="text-xs text-ink/50 hover:text-ink">
                  Quitar
                </button>
              </div>
            ) : showCoupon ? (
              <>
                <div className="flex gap-2">
                  <input
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="Código de descuento"
                    autoFocus
                    className="min-w-0 flex-1 rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-sm uppercase text-ink outline-none focus:border-honey-400"
                  />
                  <button
                    type="button"
                    onClick={applyCoupon}
                    disabled={couponLoading || !couponInput.trim()}
                    className="rounded-xl border border-ink/30 px-4 py-2.5 text-sm font-semibold text-ink hover:bg-white disabled:opacity-50"
                  >
                    {couponLoading ? "…" : "Aplicar"}
                  </button>
                </div>
                {couponMsg && <p className="mt-2 text-xs text-red-700">{couponMsg}</p>}
              </>
            ) : (
              <button
                type="button"
                onClick={() => setShowCoupon(true)}
                className="font-body text-sm text-ink/45 transition-colors hover:text-ink"
              >
                ¿Tienes un cupón de descuento?
              </button>
            )}
          </div>

          <div className="mt-5 space-y-2">
            {applied && (
              <>
                <div className="flex items-center justify-between font-body text-sm text-ink/70">
                  <span>Subtotal</span>
                  <span>{formatCOP(total)}</span>
                </div>
                <div className="flex items-center justify-between font-body text-sm text-honey-700">
                  <span>Descuento ({applied.code})</span>
                  <span>−{formatCOP(applied.discount)}</span>
                </div>
              </>
            )}
            <div className="flex items-center justify-between font-body text-sm text-ink/70">
              <span>Envío</span>
              <span className="font-semibold text-ink">Se paga al recibir</span>
            </div>
            <div className="flex items-center justify-between border-t border-ink/10 pt-2 text-lg font-extrabold text-ink">
              <span>Total a pagar ahora</span>
              <span>{formatCOP(finalTotal)}</span>
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-white/70 px-4 py-3 font-body text-xs leading-relaxed text-ink/60">
            Pagas <span className="font-semibold text-ink">solo los productos</span> en
            línea. El valor del envío lo pagas directamente a la transportadora
            cuando recibes tu pedido (contraentrega).
          </div>

          <button type="submit" disabled={loading} className="btn-honey mt-5 w-full disabled:opacity-60">
            {loading ? "Procesando…" : "Ir a pagar →"}
          </button>
          <p className="mt-4 text-center font-body text-xs leading-relaxed text-ink/50">
            Pago seguro con Wompi: tarjeta, PSE, Nequi y más. Recibirás la
            confirmación por correo.
          </p>
        </div>
      </form>
    </section>
  );
}
