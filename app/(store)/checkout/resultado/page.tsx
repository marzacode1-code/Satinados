"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/lib/cart";
import { waLink } from "@/lib/site";
import { formatCOP } from "@/lib/products";

type TxState = {
  status: string;
  reference: string | null;
  amountInCents: number | null;
};

function Resultado() {
  const params = useSearchParams();
  const id = params.get("id");
  const { clear } = useCart();
  const [tx, setTx] = useState<TxState | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    fetch(`/api/wompi/transaction?id=${encodeURIComponent(id)}`)
      .then((r) => r.json())
      .then((data: TxState) => {
        setTx(data);
        if (data.status === "APPROVED") clear();
      })
      .catch(() => setTx({ status: "ERROR", reference: null, amountInCents: null }))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) return <Centered title="Verificando tu pago…" subtitle="Un momento, por favor." />;

  const status = tx?.status ?? "UNKNOWN";

  if (status === "APPROVED") {
    return (
      <Centered
        emoji="✅"
        title="¡Pago aprobado!"
        subtitle={`Gracias por tu compra.${
          tx?.amountInCents ? ` Total: ${formatCOP(tx.amountInCents / 100)}.` : ""
        } Te enviamos la confirmación y el seguimiento a tu correo.`}
      >
        {tx?.reference ? (
          <Link href={`/pedido/${encodeURIComponent(tx.reference)}`} className="btn-honey">
            Seguir mi pedido →
          </Link>
        ) : (
          <HomeButton />
        )}
      </Centered>
    );
  }

  if (status === "PENDING") {
    return (
      <Centered
        emoji="⏳"
        title="Pago pendiente"
        subtitle="Tu pago se está procesando (algunos métodos como PSE pueden tardar). Te avisaremos apenas se confirme."
      >
        <HomeButton />
      </Centered>
    );
  }

  if (status === "NOT_CONFIGURED" || status === "UNKNOWN") {
    return (
      <Centered
        title="No pudimos verificar el pago"
        subtitle="Si crees que se realizó, escríbenos por WhatsApp y lo revisamos."
      >
        <a
          href={waLink("¡Hola! Tengo una duda con un pago en la tienda.")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-honey"
        >
          Escríbenos por WhatsApp
        </a>
      </Centered>
    );
  }

  return (
    <Centered
      emoji="❌"
      title="El pago no se completó"
      subtitle="Tu pago fue rechazado o cancelado. Puedes intentarlo de nuevo."
    >
      <Link href="/checkout" className="btn-honey">
        Intentar de nuevo
      </Link>
    </Centered>
  );
}

function Centered({
  emoji,
  title,
  subtitle,
  children,
}: {
  emoji?: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-5 pb-32 pt-28 text-center sm:px-8">
      {emoji && <div className="text-5xl">{emoji}</div>}
      <h1 className="mt-5 font-display text-4xl tracking-wide text-ink md:text-5xl">
        {title}
      </h1>
      {subtitle && <p className="mt-4 max-w-md font-body text-ink/65">{subtitle}</p>}
      {children && <div className="mt-8">{children}</div>}
    </section>
  );
}

function HomeButton() {
  return (
    <Link href="/" className="btn-honey">
      Volver al inicio
    </Link>
  );
}

export default function ResultadoPage() {
  return (
    <Suspense fallback={<Centered title="Cargando…" />}>
      <Resultado />
    </Suspense>
  );
}
