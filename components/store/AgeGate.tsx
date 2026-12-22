"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const KEY = "skh-age-ok";

/**
 * Portón de edad (+18). Se muestra una sola vez por navegador (localStorage).
 * Es un aviso de responsabilidad, no una verificación legal de identidad.
 */
export function AgeGate() {
  const [show, setShow] = useState(false);
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) !== "1") setShow(true);
    } catch {
      setShow(true);
    }
  }, []);

  if (!show) return null;

  const accept = () => {
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      /* ignora */
    }
    setShow(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 px-5 backdrop-blur">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center">
        <Image
          src="/brand/bee-head.png"
          alt="Satinados Kush House"
          width={1179}
          height={841}
          className="mx-auto h-16 w-auto"
          priority
        />
        <h2 className="mt-5 font-display text-3xl tracking-wide text-ink">
          ¿Eres mayor de edad?
        </h2>
        <p className="mt-3 font-body text-sm text-ink/80">
          Este sitio es solo para mayores de <strong>18 años</strong>. Al entrar
          confirmas que cumples la edad mínima. Consumo responsable.
        </p>

        {denied ? (
          <p className="mt-6 rounded-xl bg-honey-50 px-4 py-3 font-body text-sm text-ink/85">
            Lo sentimos, debes ser mayor de 18 años para acceder.
          </p>
        ) : (
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button onClick={accept} className="btn-honey flex-1">
              Sí, soy mayor de 18
            </button>
            <button
              onClick={() => setDenied(true)}
              className="btn-ghost flex-1"
            >
              No
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
