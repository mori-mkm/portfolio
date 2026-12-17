"use client";
import { useState } from "react";
export function Palette({ pt }: { pt: boolean }) {
  const [status, set] = useState("");
  return (
    <>
      <div className="colors">
        {[
          ["#FAF9F6", "Branco quente", "Warm white"],
          ["#151513", "Preto-tinta", "Ink"],
          ["#686862", "Cinza", "Gray"],
          ["#E83924", "Vermelhão", "Vermilion"],
        ].map(([hex, a, b]) => (
          <button
            key={hex}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(hex);
                set(hex + (pt ? " copiado" : " copied"));
              } catch {
                set((pt ? "Copie o código " : "Copy the code ") + hex);
              }
            }}
          >
            <span style={{ background: hex }} />
            {pt ? a : b}
            <small>{hex}</small>
          </button>
        ))}
      </div>
      <p role="status">
        {status ||
          (pt
            ? "Selecione uma cor para copiar o código."
            : "Select a color to copy its code.")}
      </p>
    </>
  );
}
