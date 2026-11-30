// Relatório de perfis das barracas (M2.1, M2.2, M2.3).
// Perfil completo = nome próprio + responsável + foto + cardápio (mesma
// regra de isCompleto em lib/feirantes.ts). Uso: npm run perfis
import { readFile } from "node:fs/promises";

type Feirante = {
  codigo: string;
  nome: string;
  nome_e_generico: boolean;
  responsavel: string | null;
  categoria: string;
  telefones: string[];
  foto_capa_no_site: boolean;
  cardapio: unknown[];
};

const dados = JSON.parse(await readFile("data/feirantes.json", "utf8")) as { fonte: string; feirantes: Feirante[] };
const lista = dados.feirantes;

const generico = (f: Feirante) => f.nome_e_generico || /^Banca \d+$/i.test(f.nome.trim());
const temResp = (f: Feirante) => !!f.responsavel && f.responsavel.trim().toLowerCase() !== "a definir";
const completo = (f: Feirante) => !generico(f) && temResp(f) && f.foto_capa_no_site && f.cardapio.length > 0;
const sim = (v: boolean) => (v ? "sim" : " - ");

console.log(`Fonte: ${dados.fonte}\n`);
console.log("Cód  Nome                                Nome próprio  Responsável  Foto  Cardápio  WhatsApp  Completo");
for (const f of lista) {
  console.log(
    [
      f.codigo.padEnd(4),
      f.nome.slice(0, 34).padEnd(35),
      sim(!generico(f)).padEnd(13),
      sim(temResp(f)).padEnd(12),
      sim(f.foto_capa_no_site).padEnd(5),
      sim(f.cardapio.length > 0).padEnd(9),
      sim(f.telefones.length > 0).padEnd(9),
      completo(f) ? "SIM" : " - ",
    ].join(" "),
  );
}

const n = lista.length;
const conta = (p: (f: Feirante) => boolean) => lista.filter(p).length;
const completos = lista.filter(completo).map((f) => f.codigo);
console.log(`
Total de barracas ............................ ${n}
M2.1 Perfis completos ........................ ${completos.length} de ${n} (${completos.join(", ")})
M2.2 Barracas com nome genérico "Banca N" .... ${conta(generico)}
M2.3 Cardápios vazios ........................ ${conta((f) => f.cardapio.length === 0)}
     Responsável "A definir" ................. ${conta((f) => !temResp(f))}
     Sem foto de capa ........................ ${conta((f) => !f.foto_capa_no_site)}
     Sem telefone/WhatsApp ................... ${conta((f) => f.telefones.length === 0)}`);
