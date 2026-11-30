// P1/P8: varal de bandeirinhas em SVG (decorativo), nas cores do site.
// Cada bandeirinha balança sozinha (só transform, no CSS).
const CORES = ["var(--mostarda)", "var(--musgo)", "var(--terracota)", "var(--salvia)", "var(--terracota-escura)"];

export function Bandeirinhas({ quantidade = 18, className = "" }: { quantidade?: number; className?: string }) {
  const largura = 100 / quantidade;
  return (
    <div className={`bandeirinhas ${className}`.trim()} aria-hidden="true">
      <svg className="bandeirinhas-fio" viewBox="0 0 100 10" preserveAspectRatio="none">
        <path d="M0 1 Q50 9 100 1" fill="none" stroke="var(--cacau-suave)" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
      </svg>
      {Array.from({ length: quantidade }, (_, i) => {
        // Acompanha a curva do fio: y = 1 + 16·t·(1 − t), num viewBox de altura 10.
        const x = (i + 0.5) * largura;
        const t = x / 100;
        const y = 10 * (1 + 16 * t * (1 - t));
        return (
          <svg
            key={i}
            className="bandeirinha"
            viewBox="0 0 20 26"
            style={{ left: `${x}%`, top: `${y.toFixed(2)}%`, ["--d" as string]: `${-(i % 5) * 0.6}s` }}
          >
            <path d="M0 0h20v26l-10-7-10 7Z" fill={CORES[i % CORES.length]} />
          </svg>
        );
      })}
    </div>
  );
}
