export const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const vidros: Record<string, number> = {
  "Temperado incolor 8mm": 380,
  "Temperado incolor 10mm": 450,
  "Temperado fumê 8mm": 420,
  "Laminado 8mm": 520,
  "Espelho 4mm": 240,
  "Comum incolor 4mm": 150,
};

export type Orc = { n: string; c: string; d: string; v: number; s: "ok" | "warn" | "blue" | "bad"; st: string };

export const orcs: Orc[] = [
  { n: "#0148", c: "Maria Fernandes", d: "Box de banheiro 1,20 x 1,90", v: 1850, s: "ok", st: "Aprovado" },
  { n: "#0147", c: "Construtora Alfa", d: "Sacada, 6 envidraçamentos", v: 12400, s: "warn", st: "Enviado" },
  { n: "#0146", c: "João Batista", d: "Espelho de sala 2,00 x 1,20", v: 960, s: "blue", st: "Rascunho" },
  { n: "#0145", c: "Padaria Central", d: "Porta de vidro temperado", v: 2300, s: "bad", st: "Recusado" },
  { n: "#0144", c: "Ana Paula Lima", d: "Janela 4 folhas, alumínio", v: 3150, s: "ok", st: "Aprovado" },
];

export const clientes: [string, string, string][] = [
  ["Maria Fernandes", "(31) 98822-1010", "Belo Horizonte"],
  ["Construtora Alfa", "(31) 3344-5566", "Contagem"],
  ["João Batista", "(31) 99770-2020", "Betim"],
  ["Padaria Central", "(31) 3222-9090", "Belo Horizonte"],
  ["Ana Paula Lima", "(31) 98123-4567", "Nova Lima"],
];

export const materiais: [string, string, number][] = [
  ["Vidro temperado incolor 8mm", "m²", 380],
  ["Vidro temperado fumê 8mm", "m²", 420],
  ["Vidro laminado 8mm", "m²", 520],
  ["Espelho 4mm", "m²", 240],
  ["Roldana p/ box", "un", 28],
  ["Puxador inox 60cm", "un", 95],
  ["Kit box frontal", "kit", 210],
  ["Silicone neutro", "un", 22],
];

// Esquadria de alumínio (valores fictícios do protótipo)
// Cada linha de alumínio define preço do perfil e as folgas/descontos de cada peça
export type LinhaCfg = { preco: number; tresp: number; descA: number }; // preco R$/m; trespasse entre folhas (cm); desconto na altura da folha (cm)
export const linhas: Record<string, LinhaCfg> = {
  "Suprema 25": { preco: 38, tresp: 3, descA: 4 },
  "Gold 30": { preco: 52, tresp: 3.5, descA: 4.5 },
  "Linha 32 Pesada": { preco: 64, tresp: 4, descA: 5 },
};
export const cores = ["Branco", "Preto", "Bronze", "Natural anodizado"];
export const tipologias: Record<string, number> = {
  "Janela 2 folhas": 2, "Janela 4 folhas": 4, "Porta de correr 2 folhas": 2, "Maxim-ar": 1,
}; // valor = nº de folhas

export type Item = {
  kind: "vidro" | "esq";
  t: string; l: number; a: number; q: number;
  tip: string; linha: string; cor: string;
};
export const novoItem = (kind: Item["kind"] = "vidro"): Item => ({
  kind, t: "Temperado incolor 8mm", l: 120, a: 190, q: 1,
  tip: "Janela 2 folhas", linha: "Suprema 25", cor: "Branco",
});

export const m2 = (i: Pick<Item, "l" | "a" | "q">) => (i.l * i.a) / 10000 * i.q;

export type Corte = { peca: string; perfil: string; qtd: number; medida: number; ang: string };

// Lista de corte: marco com MEIA ESQUADRIA (45°) e folhas em corte reto (90°)
export function cortes(i: Item): Corte[] {
  const n = tipologias[i.tip] ?? 2;
  const cfg = linhas[i.linha];
  const folhaL = Math.round((i.l / n + cfg.tresp) * 10) / 10;
  const folhaA = Math.round((i.a - cfg.descA) * 10) / 10;
  return [
    { peca: "Marco superior/inferior", perfil: `Marco ${i.linha}`, qtd: 2, medida: i.l, ang: "45° / 45°" },
    { peca: "Marco lateral", perfil: `Marco ${i.linha}`, qtd: 2, medida: i.a, ang: "45° / 45°" },
    { peca: "Folha travessa", perfil: `Travessa ${i.linha}`, qtd: 2 * n, medida: folhaL, ang: "90° / 90°" },
    { peca: "Folha montante", perfil: `Montante ${i.linha}`, qtd: 2 * n, medida: folhaA, ang: "90° / 90°" },
  ];
}
export const perfilMetros = (i: Item) =>
  (cortes(i).reduce((s, c) => s + c.qtd * c.medida, 0) / 100) * i.q;

export const valorItem = (i: Item) =>
  m2(i) * vidros[i.t] + (i.kind === "esq" ? perfilMetros(i) * linhas[i.linha].preco : 0);

// Plano de corte: agrupa por perfil e encaixa as peças em barras de 6 m (first-fit decrescente)
export const BARRA_CM = 600;
export type Barra = { cortes: { peca: string; medida: number; ang: string }[]; usado: number };
export function planoDeCorte(i: Item): { perfil: string; barras: Barra[] }[] {
  const porPerfil = new Map<string, { peca: string; medida: number; ang: string }[]>();
  cortes(i).forEach((c) => {
    const l = porPerfil.get(c.perfil) ?? [];
    for (let k = 0; k < c.qtd * i.q; k++) l.push({ peca: c.peca, medida: c.medida, ang: c.ang });
    porPerfil.set(c.perfil, l);
  });
  return [...porPerfil].map(([perfil, pecas]) => {
    const barras: Barra[] = [];
    [...pecas].sort((a, b) => b.medida - a.medida).forEach((p) => {
      const b = barras.find((x) => x.usado + p.medida <= BARRA_CM);
      if (b) { b.cortes.push(p); b.usado += p.medida; } else barras.push({ cortes: [p], usado: p.medida });
    });
    return { perfil, barras };
  });
}

export const demoItem: Item = {
  kind: "esq", t: "Temperado incolor 8mm", l: 200, a: 120, q: 1,
  tip: "Janela 4 folhas", linha: "Suprema 25", cor: "Branco",
};
