"use client";

import { useEffect } from "react";

// P4: entradas ao rolar em todos os navegadores (Safari, iPhone e Firefox
// incluídos), com IntersectionObserver no lugar do animation-timeline: view().
// O conteúdo nunca depende deste script para aparecer: a classe .revelar-pronto
// só entra no <html> depois que o React carrega, e o que já está na tela nesse
// momento é marcado como visível na hora (sem piscar).
// P3: os números com data-contar sobem de 0 até o valor quando aparecem.
const ALVOS = [
  ".categorias-grid > li",
  ".historia-fotos",
  ".historia-texto",
  ".motivos-grid > li",
  ".grade-feirantes > *",
  ".galeria > *",
  ".mapa-rolagem",
  ".info-lista li",
  ".mapa-google",
  ".participe-coluna > img",
  ".passos li",
  ".cardapio-item",
  ".footer-grid > *",
  ".section h2",
  ".melhoria-cartao",
  ".medidor",
  ".linha-tempo li",
].join(",");

function contar(el: HTMLElement) {
  const fim = Number(el.dataset.contar);
  const inicio = Number(el.dataset.contarDe ?? 0);
  const duracao = 1200;
  const t0 = performance.now();
  const passo = (t: number) => {
    const p = Math.min(1, (t - t0) / duracao);
    const suave = 1 - Math.pow(1 - p, 3);
    el.textContent = String(Math.round(inicio + (fim - inicio) * suave));
    if (p < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

export function Revelar() {
  useEffect(() => {
    const raiz = document.documentElement;
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const naTela = (el: Element) => {
      const r = el.getBoundingClientRect();
      return r.top < innerHeight && r.bottom > 0;
    };

    const vistos = new WeakSet<Element>();
    const timers = new Set<ReturnType<typeof setTimeout>>();

    // Depois da entrada, tira o atributo: o elemento volta às transições
    // normais (hover dos cartões sem atraso).
    const mostrar = (el: HTMLElement) => {
      el.classList.add("visivel");
      const atraso = 650 + Number(el.style.getPropertyValue("--i") || 0) * 80 + 100;
      const t = setTimeout(() => {
        timers.delete(t);
        el.removeAttribute("data-revelar");
        el.classList.remove("visivel");
        el.style.removeProperty("--i");
      }, atraso);
      timers.add(t);
    };

    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          if (el.dataset.contar) contar(el);
          else mostrar(el);
        }
      },
      // Limiar pequeno: até o que fica colado no fim da página chega a entrar.
      { threshold: 0.12 },
    );

    // Atraso em sequência (80 ms) entre irmãos, limitado para não demorar.
    const preparar = (el: HTMLElement, inicial: boolean) => {
      if (vistos.has(el)) return;
      vistos.add(el);
      if (inicial && naTela(el)) return; // já está na tela: fica como está
      const irmaos = el.parentElement ? [...el.parentElement.children] : [];
      el.style.setProperty("--i", String(Math.min(irmaos.indexOf(el), 5)));
      el.dataset.revelar = "";
      io.observe(el);
    };
    const prepararContador = (el: HTMLElement) => {
      if (vistos.has(el)) return;
      vistos.add(el);
      if (naTela(el)) return; // já visível: mostra o valor final, sem animar
      el.textContent = String(el.dataset.contarDe ?? 0);
      io.observe(el);
    };

    const varrer = (base: ParentNode, inicial: boolean) => {
      base.querySelectorAll<HTMLElement>(ALVOS).forEach((el) => preparar(el, inicial));
      base.querySelectorAll<HTMLElement>("[data-contar]").forEach(prepararContador);
    };

    varrer(document, true);
    raiz.classList.add("revelar-pronto");

    // Cartões que entram depois (filtro de categoria, navegação entre páginas)
    // também são preparados antes de aparecer na tela.
    const mo = new MutationObserver((mudancas) => {
      for (const m of mudancas)
        m.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          if (n.matches(ALVOS)) preparar(n, false);
          varrer(n, false);
        });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
      timers.forEach(clearTimeout);
      raiz.classList.remove("revelar-pronto");
    };
  }, []);

  return null;
}
