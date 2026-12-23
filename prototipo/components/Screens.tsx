"use client";
import { useState } from "react";
import Icon from "./Icon";
import type { Ctx } from "./AppShell";
import { brl, clientes, cores, cortes, Item, linhas, m2, materiais, novoItem, Orc, orcs, perfilMetros, tipologias, valorItem, vidros } from "@/lib/data";

const Head = ({ t, s }: { t: string; s: string }) => (
  <>
    <h2>{t}</h2>
    <p className="sub">{s}</p>
  </>
);

const OrcRow = ({ o, go }: { o: Orc; go: Ctx["go"] }) => (
  <div className="row" onClick={() => go(o.st === "Aprovado" ? "rel" : "novo")}>
    <div className="grow">
      <div className="t">{o.n} · {o.c}</div>
      <div className="d">{o.d}</div>
    </div>
    <div style={{ textAlign: "right" }}>
      <div className="v">{brl(o.v)}</div>
      <span className={`pill p-${o.s}`}>{o.st}</span>
    </div>
  </div>
);

export function Home({ go }: Ctx) {
  return (
    <>
      <Head t="Olá, Ramon 👋" s="Resumo da Arte Vidros hoje" />
      <div className="kpis">
        <div className="kpi hl"><small>Aprovado no mês</small><b>R$ 38.450</b></div>
        <div className="kpi"><small>Orçamentos abertos</small><b>9</b></div>
        <div className="kpi"><small>A receber</small><b>R$ 11.200</b></div>
        <div className="kpi"><small>Obras em andamento</small><b>4</b></div>
      </div>
      <div className="shortcuts">
        <button onClick={() => go("novo")}><Icon name="plus" />Orçamento</button>
        <button onClick={() => go("calc")}><Icon name="calc" />Calculadora</button>
        <button onClick={() => go("cli")}><Icon name="users" />Cliente</button>
        <button onClick={() => go("agenda")}><Icon name="cal" />Agenda</button>
      </div>
      <div className="two">
        <div className="card">
          <h3>Últimos orçamentos</h3>
          {orcs.slice(0, 4).map((o) => <OrcRow key={o.n} o={o} go={go} />)}
        </div>
        <div className="col2">
          <div className="card">
            <h3>Próximas medições / instalações</h3>
            <div className="agenda"><b>Hoje · 14:00</b><div>Medição: Maria Fernandes (Box)</div></div>
            <div className="agenda"><b>Amanhã · 08:30</b><div>Instalação: Construtora Alfa</div></div>
            <div className="agenda"><b>Sex · 10:00</b><div>Medição: Ana Paula Lima</div></div>
          </div>
        </div>
      </div>
    </>
  );
}

export function Orcamentos({ go }: Ctx) {
  const [f, setF] = useState("Todos");
  const lista = orcs.filter((o) => f === "Todos" || o.st === f);
  return (
    <>
      <Head t="Orçamentos" s="Crie, envie e acompanhe" />
      <input className="search" placeholder="Buscar por cliente ou número…" />
      <div className="chips">
        {["Todos", "Rascunho", "Enviado", "Aprovado", "Recusado"].map((c) => (
          <button key={c} className={c === f ? "on" : ""} onClick={() => setF(c)}>{c}</button>
        ))}
      </div>
      <div className="card">
        {lista.length ? lista.map((o) => <OrcRow key={o.n} o={o} go={go} />) : <p className="sub">Nada por aqui.</p>}
      </div>
    </>
  );
}

export function Clientes({ toast }: Ctx) {
  return (
    <>
      <Head t="Clientes" s="Cadastro seguro de clientes" />
      <input className="search" placeholder="Buscar cliente…" />
      <div className="card">
        {clientes.map((c) => (
          <div className="row" key={c[0]}>
            <div className="grow">
              <div className="t">{c[0]}</div>
              <div className="d">{c[1]} · {c[2]}</div>
            </div>
            <button className="btn ghost" style={{ padding: "8px 12px" }} onClick={() => toast("Abrindo WhatsApp…")}>
              <Icon name="wa" />
            </button>
          </div>
        ))}
      </div>
      <button className="btn block" onClick={() => toast("Novo cliente (protótipo)")}>+ Novo cliente</button>
    </>
  );
}

export function Materiais() {
  return (
    <>
      <Head t="Materiais" s="Preços usados nos orçamentos" />
      <input className="search" placeholder="Buscar material…" />
      <div className="card">
        {materiais.map((m) => (
          <div className="row" key={m[0]}>
            <div className="grow"><div className="t">{m[0]}</div><div className="d">Unidade: {m[1]}</div></div>
            <div className="v">{brl(m[2])}</div>
          </div>
        ))}
      </div>
      <div className="card">
        <h3>Fornecedores</h3>
        <div className="row"><div className="grow"><div className="t">Vidros BH Têmpera</div><div className="d">Prazo médio 5 dias</div></div></div>
        <div className="row"><div className="grow"><div className="t">Alumínios Minas</div><div className="d">Perfis e acessórios</div></div></div>
      </div>
    </>
  );
}

export function Financeiro() {
  const meses: [string, number][] = [["Jul", 40], ["Ago", 55], ["Set", 48], ["Out", 70], ["Nov", 62], ["Dez", 90]];
  const obras: [string, string, string, boolean][] = [
    ["Sacada, Construtora Alfa", "Receita 12.400 · Custo 7.100", "+5.300", true],
    ["Box, Maria Fernandes", "Receita 1.850 · Custo 1.020", "+830", true],
    ["Porta, Padaria Central", "Receita 2.300 · Custo 2.450", "-150", false],
  ];
  return (
    <>
      <Head t="Financeiro" s="Lucro e despesas por obra" />
      <div className="kpis">
        <div className="kpi hl"><small>Receitas</small><b>R$ 38.450</b></div>
        <div className="kpi"><small>Despesas</small><b>R$ 21.900</b></div>
        <div className="kpi"><small>Lucro</small><b style={{ color: "var(--ok)" }}>R$ 16.550</b></div>
        <div className="kpi"><small>Margem</small><b>43%</b></div>
      </div>
      <div className="two">
        <div className="card">
          <h3>Receita dos últimos 6 meses</h3>
          <div className="bars" style={{ marginBottom: 22 }}>
            {meses.map(([m, h]) => <div key={m} style={{ height: `${h}%` }}><span>{m}</span></div>)}
          </div>
        </div>
        <div className="col2">
          <div className="card">
            <h3>Lucro por obra</h3>
            {obras.map(([t, d, v, ok]) => (
              <div className="row" key={t}>
                <div className="grow"><div className="t">{t}</div><div className="d">{d}</div></div>
                <div className="v" style={{ color: ok ? "var(--ok)" : "var(--bad)" }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="card">
        <h3>Saldo pendente das obras</h3>
        <div className="row"><div className="grow"><div className="t">Construtora Alfa</div><div className="d">Sacada, parcela 2 de 3 · vence 05/01</div></div><div className="v">{brl(4130)}</div></div>
        <div className="row"><div className="grow"><div className="t">Ana Paula Lima</div><div className="d">Janela 4 folhas, saldo na entrega</div></div><div className="v">{brl(1500)}</div></div>
      </div>
    </>
  );
}

export function Calc({ go }: Ctx) {
  const [l, setL] = useState(120);
  const [a, setA] = useState(190);
  const [q, setQ] = useState(1);
  const [v, setV] = useState(Object.keys(vidros)[0]);
  const area = m2({ l, a, q });
  const p = vidros[v];
  return (
    <>
      <Head t="Calculadora" s="Medidas e área em segundos" />
      <div className="card">
        <div className="grid3">
          <div><label>Largura (cm)</label><input className="f" type="number" value={l} onChange={(e) => setL(+e.target.value)} /></div>
          <div><label>Altura (cm)</label><input className="f" type="number" value={a} onChange={(e) => setA(+e.target.value)} /></div>
          <div><label>Qtd</label><input className="f" type="number" value={q} onChange={(e) => setQ(+e.target.value)} /></div>
        </div>
        <div style={{ marginTop: 10 }}>
          <label>Vidro</label>
          <select className="f" value={v} onChange={(e) => setV(e.target.value)}>
            {Object.keys(vidros).map((k) => <option key={k}>{k}</option>)}
          </select>
        </div>
      </div>
      <div className="total">
        <div><span>Área total</span><span>{area.toFixed(2).replace(".", ",")} m²</span></div>
        <div><span>Preço por m²</span><span>{brl(p)}</span></div>
        <div className="big"><span>Valor do vidro</span><span>{brl(area * p)}</span></div>
      </div>
      <button className="btn block" onClick={() => go("novo")}>Usar no orçamento</button>
    </>
  );
}

export function Agenda() {
  return (
    <>
      <Head t="Agenda" s="Medições e instalações" />
      <div className="card">
        <div className="agenda"><b>Hoje · 14:00 · Medição</b><div>Maria Fernandes, Box de banheiro<br />Rua das Acácias, 120, BH</div></div>
        <div className="agenda"><b>Amanhã · 08:30 · Instalação</b><div>Construtora Alfa, Sacada (6 vãos)</div></div>
        <div className="agenda"><b>Sexta · 10:00 · Medição</b><div>Ana Paula Lima, Janela 4 folhas</div></div>
      </div>
    </>
  );
}

function Resumo({ itens, toast }: { itens: Item[]; toast: Ctx["toast"] }) {
  const area = itens.reduce((s, i) => s + m2(i), 0);
  const sub = itens.reduce((s, i) => s + valorItem(i), 0);
  const inst = sub * 0.15;
  return (
    <>
      <div className="total">
        <div><span>Área total</span><span>{area.toFixed(2).replace(".", ",")} m²</span></div>
        <div><span>Itens (vidro e esquadria)</span><span>{brl(sub)}</span></div>
        <div><span>Instalação (15%)</span><span>{brl(inst)}</span></div>
        <div className="big"><span>Total</span><span>{brl(sub + inst)}</span></div>
      </div>
      <button className="btn wa block" onClick={() => toast("Orçamento enviado por WhatsApp (PDF com a logo)")}>
        <Icon name="wa" /> Enviar por WhatsApp
      </button>
      <button className="btn ghost block" style={{ marginTop: 8 }} onClick={() => toast("PDF gerado")}>Gerar PDF</button>
    </>
  );
}

export function NovoOrcamento({ toast }: Ctx) {
  const [itens, setItens] = useState<Item[]>([novoItem("vidro")]);
  const set = (k: number, p: Partial<Item>) => setItens((s) => s.map((it, i) => (i === k ? { ...it, ...p } : it)));
  const num = (s: string) => Math.max(0, +s || 0);
  return (
    <>
      <Head t="Novo orçamento" s="Preencha e envie ao cliente" />
      <div className="two">
        <div>
          <div className="card">
            <h3>Cliente</h3>
            <select className="f">{clientes.map((c) => <option key={c[0]}>{c[0]}</option>)}</select>
            <div style={{ marginTop: 10 }}><label>Obra / descrição</label><input className="f" defaultValue="Box de banheiro" /></div>
          </div>
          {itens.map((it, k) => {
            const sc = Math.min(1, 150 / Math.max(it.l, it.a, 1));
            return (
              <div className="item" key={k}>
                <div className="hd">
                  <span>Item {k + 1}</span>
                  {itens.length > 1 && <button onClick={() => setItens((s) => s.filter((_, i) => i !== k))}>Remover</button>}
                </div>
                <div className="draw">
                  <i style={{ width: Math.max(20, it.l * sc * 0.5), height: Math.max(20, it.a * sc * 0.5) }} />
                  <span>{it.l} × {it.a} cm</span>
                </div>
                <div className="chips" style={{ marginBottom: 10 }}>
                  <button className={it.kind === "vidro" ? "on" : ""} onClick={() => set(k, { kind: "vidro" })}>Vidro</button>
                  <button className={it.kind === "esq" ? "on" : ""} onClick={() => set(k, { kind: "esq" })}>Esquadria de alumínio</button>
                </div>
                {it.kind === "esq" && (
                  <>
                    <div className="grid2" style={{ marginBottom: 10 }}>
                      <div><label>Tipologia</label>
                        <select className="f" value={it.tip} onChange={(e) => set(k, { tip: e.target.value })}>
                          {Object.keys(tipologias).map((v) => <option key={v}>{v}</option>)}
                        </select></div>
                      <div><label>Linha do perfil</label>
                        <select className="f" value={it.linha} onChange={(e) => set(k, { linha: e.target.value })}>
                          {Object.keys(linhas).map((v) => <option key={v}>{v}</option>)}
                        </select></div>
                    </div>
                    <div style={{ marginBottom: 10 }}><label>Cor</label>
                      <select className="f" value={it.cor} onChange={(e) => set(k, { cor: e.target.value })}>
                        {cores.map((v) => <option key={v}>{v}</option>)}
                      </select></div>
                  </>
                )}
                <label>Tipo de vidro</label>
                <select className="f" value={it.t} onChange={(e) => set(k, { t: e.target.value })}>
                  {Object.keys(vidros).map((v) => <option key={v}>{v}</option>)}
                </select>
                <div className="grid3" style={{ marginTop: 10 }}>
                  <div><label>Largura (cm)</label><input className="f" type="number" value={it.l} onChange={(e) => set(k, { l: num(e.target.value) })} /></div>
                  <div><label>Altura (cm)</label><input className="f" type="number" value={it.a} onChange={(e) => set(k, { a: num(e.target.value) })} /></div>
                  <div><label>Qtd</label><input className="f" type="number" min={1} value={it.q} onChange={(e) => set(k, { q: num(e.target.value) })} /></div>
                </div>
                {it.kind === "esq" && (
                  <div style={{ marginTop: 12 }}>
                    <label>Lista de corte com meia esquadria (45°)</label>
                    <table className="cut">
                      <thead><tr><th>Peça</th><th>Qtd</th><th>Medida</th><th>Ângulo</th></tr></thead>
                      <tbody>
                        {cortes(it).map((c) => (
                          <tr key={c.peca}>
                            <td>{c.peca}</td><td>{c.qtd * it.q}</td><td>{c.medida} cm</td>
                            <td><span className={`pill ${c.ang.startsWith("45") ? "p-blue" : "p-ok"}`}>{c.ang}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <p className="sub" style={{ margin: "6px 0 0" }}>
                      Perfil total: {perfilMetros(it).toFixed(2).replace(".", ",")} m · {it.linha} · {it.cor}
                    </p>
                  </div>
                )}
                <p className="sub" style={{ margin: "10px 0 0", textAlign: "right" }}>
                  Valor do item: <b style={{ color: "var(--ink)" }}>{brl(valorItem(it))}</b>
                </p>
              </div>
            );
          })}
          <button className="btn ghost block" onClick={() => setItens((s) => [...s, { ...novoItem("vidro"), l: 100, a: 100 }])}>
            + Adicionar item
          </button>
        </div>
        <div className="col2"><Resumo itens={itens} toast={toast} /></div>
      </div>
      <div className="only-m" style={{ marginTop: 12 }}><Resumo itens={itens} toast={toast} /></div>
    </>
  );
}
