import { useState } from "react";

/**
 * Número editable a mano. Mientras escribes guarda el texto tal cual, así se puede borrar todo
 * y poner "70" o "0.5" sin que el campo se regrese al valor anterior; solo avisa con números mayores a 0.
 */
export default function CampoNumero({ valor, onCambio, etiqueta, className }: {
  valor: number; onCambio: (n: number) => void; etiqueta: string; className: string;
}) {
  const [texto, setTexto] = useState<string | null>(null);
  return (
    <input inputMode="decimal" aria-label={etiqueta} className={className} value={texto ?? String(valor)}
      onFocus={(e) => e.currentTarget.select()}
      onChange={(e) => {
        const t = e.target.value.replace(",", ".");
        if (!/^\d{0,4}(\.\d{0,2})?$/.test(t)) return;
        setTexto(t);
        const n = Number(t);
        if (n > 0) onCambio(n);
      }}
      onBlur={() => setTexto(null)} />
  );
}

/** Campo chico de gramos para las listas de ingredientes. */
export function CampoGramos({ g, onCambio, nombre }: { g: number; onCambio: (g: number) => void; nombre: string }) {
  return (
    <label className="flex shrink-0 items-center gap-0.5 text-muted">
      <CampoNumero valor={Math.round(g)} onCambio={onCambio} etiqueta={`Gramos de ${nombre}`}
        className="num w-12 rounded-[8px] border border-line bg-transparent px-1 py-0.5 text-right text-base text-ink" />
      <span className="num">g</span>
    </label>
  );
}
