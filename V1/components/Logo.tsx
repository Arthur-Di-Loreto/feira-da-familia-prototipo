// Marca da feira: três "frutas" sobrepostas, igual ao site oficial.
export function MarcaFeira({ tamanho = 38 }: { tamanho?: number }) {
  return (
    <svg className="marca-feira" width={tamanho} height={tamanho} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d="M17 6c7 0 12 5 12 12s-5 13-12 13S4 25 4 18 10 6 17 6z" fill="var(--mostarda)" />
      <path d="M32 12c7 0 12 6 12 13s-6 12-13 12-11-6-11-13 5-12 12-12z" fill="var(--terracota)" opacity="0.9" />
      <path d="M22 24c7 0 12 5 12 11s-5 10-12 10-12-4-12-10 5-11 12-11z" fill="var(--musgo)" opacity="0.92" />
    </svg>
  );
}
