"use client";
import { useRef, useState } from "react";
import Icon, { IconName } from "./Icon";
import type { Ctx, View } from "./AppShell";
import { BARRA_CM, brl, demoItem as demo, linhas, m2, perfilMetros, planoDeCorte, valorItem, vidros } from "@/lib/data";

const Head = ({ t, s }: { t: string; s: string }) => (
  <>
    <h2>{t}</h2>
    <p className="sub">{s}</p>
  </>
);

/* ---------- Mais (menu de módulos) ---------- */
export function Mais({ go }: Ctx) {
  const itens: [View, string, string, IconName][] = [
    ["tip", "Tipologias", "Projetos prontos", "grid"],
    ["mat", "Materiais", "Preços e fornecedores", "box"],
    ["est", "Estoque", "Perfis, vidros, acessórios", "list"],
    ["compras", "Lista de compras", "Por fornecedor · Excel", "doc"],
    ["doc", "Contratos e recibos", "Gerar em poucos cliques", "pen"],
    ["usr", "Usuários", "Administradores do sistema", "users"],
    ["calc", "Calculadora", "Medidas na visita", "calc"],
    ["agenda", "Agenda", "Medições e instalações", "cal"],
    ["cli", "Clientes", "Cadastro", "users"],
  ];
  return (
    <>
      <Head t="Mais" s="Todos os módulos do sistema" />
      <div className="mais-grid">
        {itens.map(([v, t, d, ic]) => (
          <button key={v} onClick={() => go(v)}>
            <Icon name={ic} />
            {t}
            <small>{d}</small>
          </button>
        ))}
      </div>
    </>
  );
}

/* ---------- Usuários (perfil único: Administrador) ---------- */
export type Usr = { nome: string; email: string; senha: string; ativo: boolean; trocar: boolean };
export const gerarSenha = () => {
  const c = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 10 }, () => c[Math.floor(Math.random() * c.length)]).join("");
};

export function Usuarios({ toast, me, criados, setCriados }: Ctx & { criados: Usr[]; setCriados: React.Dispatch<React.SetStateAction<Usr[]>> }) {
  const [novo, setNovo] = useState(false);
  const [f, setF] = useState({ nome: "", email: "", senha: "" });
  const [erro, setErro] = useState("");
  const [aviso, setAviso] = useState<{ texto: string; senha: string } | null>(null);

  const salvar = () => {
    setErro("");
    const email = f.email.trim().toLowerCase();
    if (!f.nome.trim()) return setErro("Informe o nome.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setErro("Informe um e-mail válido.");
    if (email === me?.email || criados.some((u) => u.email === email)) return setErro("Já existe um usuário com esse e-mail.");
    if (f.senha.length < 8) return setErro("A senha provisória deve ter pelo menos 8 caracteres.");
    setCriados((l) => [...l, { nome: f.nome.trim(), email, senha: f.senha, ativo: true, trocar: true }]);
    setAviso({ texto: `Administrador ${f.nome.trim()} criado.`, senha: f.senha });
    setF({ nome: "", email: "", senha: "" }); setNovo(false);
  };
  const alternar = (email: string) => setCriados((l) => l.map((u) => (u.email === email ? { ...u, ativo: !u.ativo } : u)));
  const redefinir = (u: Usr) => {
    const nova = gerarSenha();
    setCriados((l) => l.map((x) => (x.email === u.email ? { ...x, senha: nova, trocar: true } : x)));
    setAviso({ texto: `Nova senha provisória de ${u.nome}.`, senha: nova });
  };

  return (
    <>
      <Head t="Usuários" s="Todos têm o perfil Administrador (acesso total)" />
      {aviso && (
        <div className="ok-msg" style={{ marginBottom: 12 }}>
          {aviso.texto} Senha provisória: <b style={{ fontFamily: "monospace" }}>{aviso.senha}</b><br />
          A pessoa deverá trocar a senha no primeiro acesso. Anote agora: ela não será mostrada de novo.
          <div><button className="lnk" onClick={() => setAviso(null)}>Entendi</button></div>
        </div>
      )}
      <div className="card">
        <div className="row" style={{ alignItems: "flex-start" }}>
          <div className="grow">
            <div className="t">{me?.nome ?? "Administrador"} <span style={{ color: "var(--mut)", fontWeight: 500 }}>(você)</span></div>
            <div className="d" style={{ wordBreak: "break-all" }}>{me?.email}</div>
            <div style={{ marginTop: 6, display: "flex", gap: 6, flexWrap: "wrap" }}>
              <span className="pill p-blue">Administrador</span><span className="pill p-ok">Ativo</span>
            </div>
          </div>
          <button className="lnk" onClick={() => toast(`Link para redefinir a senha enviado a ${me?.email}`)}>Redefinir senha</button>
        </div>
        {criados.map((u) => (
          <div className="row" key={u.email} style={{ alignItems: "flex-start", opacity: u.ativo ? 1 : 0.6 }}>
            <div className="grow">
              <div className="t">{u.nome}</div>
              <div className="d" style={{ wordBreak: "break-all" }}>{u.email}</div>
              <div style={{ marginTop: 6, display: "flex", gap: 6, flexWrap: "wrap" }}>
                <span className="pill p-blue">Administrador</span>
                <span className={`pill ${u.ativo ? "p-ok" : "p-bad"}`}>{u.ativo ? "Ativo" : "Desativado"}</span>
                {u.trocar && <span className="pill p-warn">Aguardando 1º acesso</span>}
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-end" }}>
              <button className="lnk" onClick={() => redefinir(u)}>Redefinir senha</button>
              <button className="lnk" style={{ color: u.ativo ? "var(--bad)" : "var(--ok)" }}
                onClick={() => { alternar(u.email); toast(u.ativo ? "Usuário desativado" : "Usuário reativado"); }}>
                {u.ativo ? "Desativar" : "Reativar"}
              </button>
            </div>
          </div>
        ))}
      </div>
      <p className="sub">Você não pode desativar a si mesmo. Usuários desativados não conseguem entrar.</p>

      {novo ? (
        <div className="card">
          <h3>Novo administrador</h3>
          <label>Nome</label>
          <input className="f" value={f.nome} onChange={(e) => setF({ ...f, nome: e.target.value })} />
          <label style={{ marginTop: 10 }}>E-mail</label>
          <input className="f" type="email" inputMode="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
          <label style={{ marginTop: 10 }}>Perfil</label>
          <select className="f" disabled value="Administrador"><option>Administrador</option></select>
          <label style={{ marginTop: 10 }}>Senha provisória</label>
          <div className="pw">
            <input className="f" value={f.senha} onChange={(e) => setF({ ...f, senha: e.target.value })} />
            <button type="button" onClick={() => setF({ ...f, senha: gerarSenha() })}>Gerar</button>
          </div>
          {erro && <div className="erro" role="alert" style={{ marginTop: 12 }}>{erro}</div>}
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <button className="btn ghost" style={{ flex: 1 }} onClick={() => { setNovo(false); setErro(""); }}>Cancelar</button>
            <button className="btn" style={{ flex: 1 }} onClick={salvar}>Criar</button>
          </div>
        </div>
      ) : (
        <button className="btn block" onClick={() => { setNovo(true); setAviso(null); }}>+ Novo administrador</button>
      )}
    </>
  );
}

/* ---------- Biblioteca de tipologias ---------- */
type Tip = { nome: string; cat: "Vidro temperado" | "Vidro comum" | "Alumínio"; folhas: number; kind: "janela" | "porta" | "box" | "fixo"; propria?: boolean; linha?: string; tresp?: number; descA?: number; meia?: boolean };
const tipologias: Tip[] = [
  { nome: "Box frontal 2 folhas", cat: "Vidro temperado", folhas: 2, kind: "box" },
  { nome: "Box de canto", cat: "Vidro temperado", folhas: 3, kind: "box" },
  { nome: "Porta pivotante", cat: "Vidro temperado", folhas: 1, kind: "porta" },
  { nome: "Porta de correr 2 folhas", cat: "Vidro temperado", folhas: 2, kind: "porta" },
  { nome: "Sacada 6 folhas", cat: "Vidro temperado", folhas: 6, kind: "janela" },
  { nome: "Guarda-corpo", cat: "Vidro temperado", folhas: 3, kind: "fixo" },
  { nome: "Espelho lapidado", cat: "Vidro comum", folhas: 1, kind: "fixo" },
  { nome: "Tampo de mesa", cat: "Vidro comum", folhas: 1, kind: "fixo" },
  { nome: "Janela 2 folhas", cat: "Alumínio", folhas: 2, kind: "janela" },
  { nome: "Janela 4 folhas", cat: "Alumínio", folhas: 4, kind: "janela" },
  { nome: "Porta de correr", cat: "Alumínio", folhas: 2, kind: "porta" },
  { nome: "Maxim-ar", cat: "Alumínio", folhas: 1, kind: "janela" },
];

function Desenho({ t }: { t: Tip }) {
  const W = 100, H = 70, x0 = 10, y0 = 6, w = 80, h = 58;
  const dv = Array.from({ length: t.folhas - 1 }, (_, i) => x0 + (w / t.folhas) * (i + 1));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden>
      <rect x={x0} y={y0} width={w} height={h} rx="2" fill="#e3f6fb" stroke={t.cat === "Alumínio" ? "#100072" : "#27b4d8"} strokeWidth={t.cat === "Alumínio" ? 3 : 1.5} />
      {dv.map((x) => <line key={x} x1={x} y1={y0} x2={x} y2={y0 + h} stroke="#27b4d8" strokeWidth="1.5" />)}
      {t.kind === "porta" && <circle cx={x0 + w - 8} cy={y0 + h / 2} r="2" fill="#100072" />}
      {t.kind === "box" && <line x1={x0} y1={y0 + 12} x2={x0 + w} y2={y0 + 12} stroke="#100072" strokeWidth="2" />}
      {t.kind === "fixo" && <path d={`M${x0 + 10} ${y0 + h - 8}L${x0 + 30} ${y0 + 8}`} stroke="#fff" strokeWidth="3" />}
    </svg>
  );
}

export function Tipologias({ go, toast }: Ctx) {
  const [cat, setCat] = useState("Todas");
  const [minhas, setMinhas] = useState<Tip[]>([]);
  const [novo, setNovo] = useState(false);
  const l0 = Object.keys(linhas)[0];
  const vazio: Tip = { nome: "", cat: "Alumínio", folhas: 2, kind: "janela", linha: l0, tresp: linhas[l0].tresp, descA: linhas[l0].descA, meia: true };
  const [f, setF] = useState<Tip>(vazio);
  const todas = [...minhas, ...tipologias];
  const lista = todas.filter((t) => cat === "Todas" || (cat === "Minhas" ? t.propria : t.cat === cat));
  const salvar = () => {
    if (!f.nome.trim()) { toast("Informe o nome da tipologia"); return; }
    setMinhas((m) => [{ ...f, nome: f.nome.trim(), propria: true }, ...m]);
    setF(vazio); setNovo(false); setCat("Minhas");
    toast("Tipologia cadastrada");
  };
  return (
    <>
      <Head t="Biblioteca de tipologias" s="Projetos prontos e os da Arte Vidros" />
      <button className="btn block" style={{ marginBottom: 12 }} onClick={() => setNovo(!novo)}>
        {novo ? "Cancelar" : "+ Nova tipologia"}
      </button>
      {novo && (
        <div className="card">
          <h3>Nova tipologia</h3>
          <div style={{ width: 120, margin: "0 auto 8px" }}><Desenho t={f} /></div>
          <label>Nome</label>
          <input className="f" placeholder="Ex.: Janela veneziana 3 folhas" value={f.nome} onChange={(e) => setF({ ...f, nome: e.target.value })} />
          <div className="grid2" style={{ marginTop: 10 }}>
            <div><label>Categoria</label>
              <select className="f" value={f.cat} onChange={(e) => setF({ ...f, cat: e.target.value as Tip["cat"] })}>
                <option>Vidro temperado</option><option>Vidro comum</option><option>Alumínio</option>
              </select></div>
            <div><label>Nº de folhas</label>
              <input className="f" type="number" min={1} max={8} value={f.folhas}
                onChange={(e) => setF({ ...f, folhas: Math.min(8, Math.max(1, +e.target.value || 1)) })} /></div>
          </div>
          <div className="grid2" style={{ marginTop: 10 }}>
            <div><label>Modelo do desenho</label>
              <select className="f" value={f.kind} onChange={(e) => setF({ ...f, kind: e.target.value as Tip["kind"] })}>
                <option value="janela">Janela</option><option value="porta">Porta</option>
                <option value="box">Box</option><option value="fixo">Vidro fixo</option>
              </select></div>
            {f.cat === "Alumínio" && (
              <div><label>Linha do perfil</label>
                <select className="f" value={f.linha} onChange={(e) => setF({ ...f, linha: e.target.value, tresp: linhas[e.target.value].tresp, descA: linhas[e.target.value].descA })}>
                  {Object.keys(linhas).map((l) => <option key={l}>{l}</option>)}
                </select></div>
            )}
          </div>
          {f.cat === "Alumínio" && (() => {
            const L = 200, A = 120, n = f.folhas, tr = f.tresp ?? 0, da = f.descA ?? 0;
            const ang = f.meia ? "45° / 45°" : "90° / 90°";
            const rows: [string, number, number, string][] = [
              ["Marco superior/inferior", 2, L, ang],
              ["Marco lateral", 2, A, ang],
              ["Folha travessa", 2 * n, Math.round((L / n + tr) * 10) / 10, "90° / 90°"],
              ["Folha montante", 2 * n, Math.round((A - da) * 10) / 10, "90° / 90°"],
            ];
            return (
              <>
                <h3 style={{ marginTop: 14 }}>Descontos e folgas</h3>
                <div className="grid2">
                  <div><label>Trespasse entre folhas (cm)</label>
                    <input className="f" type="number" step="0.5" min={0} value={f.tresp} onChange={(e) => setF({ ...f, tresp: Math.max(0, +e.target.value || 0) })} /></div>
                  <div><label>Desconto na altura da folha (cm)</label>
                    <input className="f" type="number" step="0.5" min={0} value={f.descA} onChange={(e) => setF({ ...f, descA: Math.max(0, +e.target.value || 0) })} /></div>
                </div>
                <label className="row" style={{ margin: 0, color: "var(--ink)", fontSize: 14, fontWeight: 500, cursor: "pointer" }}>
                  <input type="checkbox" checked={!!f.meia} onChange={() => setF({ ...f, meia: !f.meia })} />
                  <span className="grow">Marco com meia esquadria (corte 45°)</span>
                </label>
                <label style={{ marginTop: 6 }}>Prévia da lista de corte (vão exemplo {L} × {A} cm)</label>
                <table className="cut">
                  <thead><tr><th>Peça</th><th>Qtd</th><th>Medida</th><th>Ângulo</th></tr></thead>
                  <tbody>
                    {rows.map(([p, q, m, a]) => (
                      <tr key={p}><td>{p}</td><td>{q}</td><td>{m} cm</td>
                        <td><span className={`pill ${a.startsWith("45") ? "p-blue" : "p-ok"}`}>{a}</span></td></tr>
                    ))}
                  </tbody>
                </table>
              </>
            );
          })()}
          <button className="btn block" style={{ marginTop: 12 }} onClick={salvar}>Salvar tipologia</button>
        </div>
      )}
      <div className="chips">
        {["Todas", "Minhas", "Vidro temperado", "Vidro comum", "Alumínio"].map((c) => (
          <button key={c} className={c === cat ? "on" : ""} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      {cat === "Minhas" && lista.length === 0 && <p className="sub">Você ainda não cadastrou tipologias. Toque em &quot;+ Nova tipologia&quot;.</p>}
      <div className="tip-grid">
        {lista.map((t, k) => (
          <div className="tip" key={t.nome + k}>
            <Desenho t={t} />
            {t.nome}
            <small>{t.cat}{t.linha && t.cat === "Alumínio" ? ` · ${t.linha}` : ""}{t.propria && t.cat === "Alumínio" ? ` · ${t.tresp}/${t.descA} cm` : ""}{t.propria && <span className="pill p-blue" style={{ marginLeft: 4 }}>Minha</span>}</small>
            <button className="btn ghost block" style={{ padding: "7px 8px", fontSize: 12 }}
              onClick={() => { toast(`${t.nome} adicionada ao orçamento`); go("novo"); }}>
              Usar
            </button>
            {t.propria && (
              <button style={{ color: "var(--bad)", fontSize: 12, marginTop: 6 }}
                onClick={() => setMinhas((m) => m.filter((x) => x !== t))}>Excluir</button>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------- Estoque ---------- */
export function Estoque() {
  const [itens, setItens] = useState<{ n: string; un: string; q: number; min: number }[]>([
    { n: "Perfil marco Suprema 25 (6 m)", un: "barra", q: 14, min: 6 },
    { n: "Perfil travessa Suprema 25 (6 m)", un: "barra", q: 4, min: 6 },
    { n: "Vidro temperado incolor 8mm", un: "m²", q: 22, min: 10 },
    { n: "Roldana p/ janela", un: "un", q: 40, min: 16 },
    { n: "Fecho concha", un: "un", q: 3, min: 8 },
    { n: "Silicone neutro", un: "un", q: 12, min: 4 },
  ]);
  const mv = (k: number, d: number) => setItens((s) => s.map((x, i) => (i === k ? { ...x, q: Math.max(0, x.q + d) } : x)));
  const baixos = itens.filter((x) => x.q <= x.min).length;
  return (
    <>
      <Head t="Controle de estoque" s="Entrada e saída de perfis, vidros e acessórios" />
      {baixos > 0 && <div className="card" style={{ background: "#fdf0d0" }}><b style={{ fontSize: 13 }}>Atenção: {baixos} {baixos > 1 ? "itens abaixo" : "item abaixo"} do estoque mínimo</b></div>}
      <div className="card">
        {itens.map((x, k) => (
          <div className="row" key={x.n}>
            <div className="grow">
              <div className="t">{x.n}</div>
              <div className="d">Mínimo {x.min} {x.un} {x.q <= x.min && <span className="pill p-bad" style={{ marginLeft: 6 }}>Baixo</span>}</div>
            </div>
            <div className="qty">
              <button aria-label="Saída" onClick={() => mv(k, -1)}>−</button>
              <b style={{ minWidth: 34, textAlign: "center" }}>{x.q}</b>
              <button aria-label="Entrada" onClick={() => mv(k, 1)}>+</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------- Lista de compras ---------- */
export function Compras({ toast }: Ctx) {
  const plano = planoDeCorte(demo);
  const aluminio = plano.map((p) => ({ n: p.perfil, q: p.barras.length, un: "barra 6 m", v: linhas[demo.linha].preco * 6 }));
  const grupos: { f: string; itens: { n: string; q: number; un: string; v: number }[] }[] = [
    { f: "Alumínios Minas", itens: aluminio },
    { f: "Vidros BH Têmpera", itens: [{ n: demo.t, q: Math.round(m2(demo) * 100) / 100, un: "m²", v: vidros[demo.t] }] },
    { f: "Casa das Ferragens", itens: [
      { n: "Roldana p/ janela", q: 8, un: "un", v: 28 },
      { n: "Fecho concha", q: 2, un: "un", v: 14 },
      { n: "Silicone neutro", q: 2, un: "un", v: 22 },
    ] },
  ];
  return (
    <>
      <Head t="Lista de compras" s="Orçamento #0144 · agrupada por fornecedor" />
      {grupos.map((g) => (
        <div className="card" key={g.f}>
          <h3>{g.f} · {brl(g.itens.reduce((s, i) => s + i.q * i.v, 0))}</h3>
          {g.itens.map((i) => (
            <div className="row" key={i.n}>
              <div className="grow"><div className="t">{i.n}</div><div className="d">{i.q} {i.un} × {brl(i.v)}</div></div>
              <div className="v">{brl(i.q * i.v)}</div>
            </div>
          ))}
        </div>
      ))}
      <button className="btn block" onClick={() => toast("Exportando lista para Excel (.xlsx)")}>Exportar para Excel</button>
    </>
  );
}

/* ---------- Contratos e recibos ---------- */
export function Contratos({ toast }: Ctx) {
  const [aba, setAba] = useState<"contrato" | "recibo">("contrato");
  const total = valorItem(demo) * 1.15;
  return (
    <>
      <Head t="Contratos e recibos" s="Gerados a partir do orçamento aprovado #0144" />
      <div className="chips">
        <button className={aba === "contrato" ? "on" : ""} onClick={() => setAba("contrato")}>Contrato</button>
        <button className={aba === "recibo" ? "on" : ""} onClick={() => setAba("recibo")}>Recibo</button>
      </div>
      {aba === "contrato" ? (
        <div className="paper">
          <h4>Contrato de prestação de serviços</h4>
          <p><b>Contratada:</b> Arte Vidros · <b>Contratante:</b> Ana Paula Lima</p>
          <p><b>1. Objeto:</b> fornecimento e instalação de {demo.tip.toLowerCase()} em alumínio {demo.linha} ({demo.cor}), vão {demo.l} × {demo.a} cm, vidro {demo.t}.</p>
          <p><b>2. Valor:</b> {brl(total)}, sendo 50% de entrada e 50% na entrega.</p>
          <p><b>3. Prazo:</b> 15 dias úteis após a medição final.</p>
          <p><b>4. Garantia:</b> 12 meses contra defeitos de instalação.</p>
        </div>
      ) : (
        <div className="paper">
          <h4>Recibo</h4>
          <p>Recebi de <b>Ana Paula Lima</b> a importância de <b>{brl(total * 0.5)}</b>, referente à entrada de 50% do orçamento #0144 ({demo.tip}).</p>
          <p style={{ marginTop: 14 }}>Arte Vidros</p>
        </div>
      )}
      <button className="btn wa block" onClick={() => toast("Enviado por WhatsApp")}><Icon name="wa" /> Enviar por WhatsApp</button>
      <button className="btn ghost block" style={{ marginTop: 8 }} onClick={() => toast("PDF gerado")}>Gerar PDF</button>
    </>
  );
}

/* ---------- componentes do relatório ---------- */
function Assinatura({ label }: { label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [tem, setTem] = useState(false);
  const [feito, setFeito] = useState<string | null>(null);
  const pt = (e: React.PointerEvent<HTMLCanvasElement>): [number, number] => {
    const c = ref.current!, r = c.getBoundingClientRect();
    return [(e.clientX - r.left) * (c.width / r.width), (e.clientY - r.top) * (c.height / r.height)];
  };
  const down = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (feito) return;
    const ctx = ref.current!.getContext("2d")!;
    ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.strokeStyle = "#100072";
    ctx.beginPath(); ctx.moveTo(...pt(e));
    drawing.current = true;
    ref.current!.setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const ctx = ref.current!.getContext("2d")!;
    ctx.lineTo(...pt(e)); ctx.stroke(); setTem(true);
  };
  const limpar = () => {
    const c = ref.current!; c.getContext("2d")!.clearRect(0, 0, c.width, c.height); setTem(false); setFeito(null);
  };
  return (
    <div>
      <label>{label}</label>
      <canvas ref={ref} className="sig" width={600} height={220}
        onPointerDown={down} onPointerMove={move} onPointerUp={() => (drawing.current = false)} />
      <div style={{ display: "flex", gap: 8, marginTop: 8, alignItems: "center", flexWrap: "wrap" }}>
        <button className="btn ghost" style={{ padding: "8px 12px" }} onClick={limpar}>Limpar</button>
        <button className="btn" style={{ padding: "8px 12px" }} disabled={!tem || !!feito}
          onClick={() => setFeito(new Date().toLocaleString("pt-BR"))}>Assinar</button>
        {feito && <span className="pill p-ok" style={{ flexBasis: "100%" }}>✓ Assinado eletronicamente em {feito}</span>}
      </div>
    </div>
  );
}

function Qr() {
  const n = 21;
  const finder = (i: number, j: number) => {
    const f = (a: number, b: number) => a < 7 && b < 7 ? (a === 0 || a === 6 || b === 0 || b === 6 || (a >= 2 && a <= 4 && b >= 2 && b <= 4)) : null;
    return f(i, j) ?? f(i, n - 1 - j) ?? f(n - 1 - i, j);
  };
  const cells: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const fd = finder(i, j);
    const on = fd !== null ? fd : (i * 7 + j * 13 + i * j) % 3 === 0;
    if (on) cells.push(<rect key={`${i}-${j}`} x={j} y={i} width="1" height="1" />);
  }
  return <svg viewBox={`-1 -1 ${n + 2} ${n + 2}`} width="84" height="84" style={{ background: "#fff" }}>{cells}</svg>;
}

const passos = [
  "Separar as barras por perfil (marco, travessa, montante) conforme o plano de corte",
  "Cortar o marco em meia esquadria (45° / 45°)",
  "Cortar travessas e montantes das folhas em corte reto (90°)",
  "Montar o marco com cantoneiras e vedar os cantos",
  "Montar as folhas, rodízios, fecho e escovas de vedação",
  "Instalar o vidro com gaxeta e conferir esquadro e prumo",
  "Fixar no vão, vedar com silicone neutro e testar o deslizamento",
];
const passosCliente = [
  "Medidas e acabamento conferem com a proposta",
  "Abertura, fechamento e travas funcionando",
  "Vidros sem trincas ou riscos",
  "Local limpo e entulho retirado",
  "Orientações de uso e garantia recebidas",
];

function Checklist({ titulo, itens }: { titulo: string; itens: string[] }) {
  const [ok, setOk] = useState<boolean[]>(itens.map(() => false));
  return (
    <div className="card">
      <h3>{titulo}</h3>
      {itens.map((p, k) => (
        <label key={k} className="row" style={{ cursor: "pointer", margin: 0, color: "var(--ink)", fontSize: 14, fontWeight: 500 }}>
          <input type="checkbox" checked={ok[k]} onChange={() => setOk((s) => s.map((v, i) => (i === k ? !v : v)))} />
          <span className="grow" style={{ textDecoration: ok[k] ? "line-through" : "none", opacity: ok[k] ? 0.5 : 1 }}>{k + 1}. {p}</span>
        </label>
      ))}
      <p className="sub" style={{ marginTop: 10 }}>{ok.filter(Boolean).length} de {itens.length} concluídos</p>
    </div>
  );
}

/* ---------- Relatório do orçamento aprovado ---------- */
type Aba = "proposta" | "tempera" | "corte" | "guia";

export function Relatorio({ toast }: Ctx) {
  const [aba, setAba] = useState<Aba>("proposta");
  const plano = planoDeCorte(demo);
  const sub = valorItem(demo), total = sub * 1.15;
  const cfg = linhas[demo.linha];
  const n = demo.tip.startsWith("Janela 4") ? 4 : 2;
  const folhaL = demo.l / n + cfg.tresp, folhaA = demo.a - cfg.descA;
  const vidrosTemp = { l: Math.round(folhaL - 6), a: Math.round(folhaA - 7), q: n };
  const areaTemp = (vidrosTemp.l * vidrosTemp.a * vidrosTemp.q) / 10000;

  return (
    <>
      <Head t="Ana Paula Lima" s="Janela 4 folhas, alumínio · Aprovado" />
      <div className="chips">
        {([["proposta", "Proposta"], ["tempera", "Projeto p/ têmpera"], ["corte", "Plano de corte"], ["guia", "Guia instalador/cliente"]] as const).map(([k, l]) => (
          <button key={k} className={aba === k ? "on" : ""} onClick={() => setAba(k)}>{l}</button>
        ))}
      </div>

      {aba === "proposta" && (
        <>
          <div className="paper">
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.png" alt="" style={{ width: 44, height: 44, borderRadius: 10 }} />
              <div><h4>Arte Vidros</h4><span style={{ color: "var(--mut)" }}>Proposta comercial #0144 · válida por 15 dias</span></div>
            </div>
            <p><b>Cliente:</b> Ana Paula Lima</p>
            <div className="row">
              <div className="grow"><div className="t">{demo.tip}, {demo.linha}, {demo.cor}</div><div className="d">Vão {demo.l} × {demo.a} cm · vidro {demo.t}</div></div>
              <div className="v">{brl(sub)}</div>
            </div>
            <div className="row"><div className="grow"><div className="t">Instalação</div></div><div className="v">{brl(sub * 0.15)}</div></div>
            <div className="row"><div className="grow"><div className="t">Total</div></div><div className="v" style={{ fontSize: 17 }}>{brl(total)}</div></div>
            <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 12 }}>
              <button onClick={() => toast("Abrindo visualização 3D do projeto (a implementar)")} aria-label="Ver em 3D"><Qr /></button>
              <div style={{ color: "var(--mut)" }}><b style={{ color: "var(--ink)" }}>Veja em 3D</b><br />Aponte a câmera para o QR Code e veja a janela instalada no ambiente.</div>
            </div>
          </div>
          <div className="card"><Assinatura label="Assinatura eletrônica do cliente" /></div>
          <button className="btn wa block" onClick={() => toast("Proposta (PDF com logo) enviada por WhatsApp")}><Icon name="wa" /> Enviar por WhatsApp</button>
          <button className="btn ghost block" style={{ marginTop: 8 }} onClick={() => toast("PDF gerado")}>Gerar PDF</button>
        </>
      )}

      {aba === "tempera" && (
        <>
          <div className="card">
            <h3>Lista de vidros para a beneficiadora</h3>
            <table className="cut">
              <thead><tr><th>Peça</th><th>Qtd</th><th>Medida</th><th>Espessura</th></tr></thead>
              <tbody>
                <tr><td>Folha de correr</td><td>{vidrosTemp.q}</td><td>{vidrosTemp.l} × {vidrosTemp.a} cm</td><td>8 mm</td></tr>
              </tbody>
            </table>
            <p className="sub" style={{ margin: "8px 0 0" }}>
              {demo.t} · lapidação reta · sem furos · {areaTemp.toFixed(2).replace(".", ",")} m² · fornecedor: Vidros BH Têmpera
            </p>
            <p className="sub" style={{ margin: "4px 0 0" }}>Medidas de vidro ilustrativas; dependem da linha e do fabricante.</p>
          </div>
          <button className="btn block" onClick={() => toast("Projeto técnico enviado à beneficiadora (PDF)")}>Enviar para a têmpera</button>
        </>
      )}

      {aba === "corte" && (
        <>
          <div className="card">
            <h3>Folgas da linha {demo.linha} (calculadas pelo vão)</h3>
            <p style={{ fontSize: 13, color: "var(--mut)" }}>
              Trespasse entre folhas {cfg.tresp} cm · desconto na altura da folha {cfg.descA} cm · perfil total {perfilMetros(demo).toFixed(2).replace(".", ",")} m
            </p>
          </div>
          {plano.map((p) => (
            <div className="card" key={p.perfil}>
              <h3>{p.perfil} · {p.barras.length} {p.barras.length > 1 ? "barras" : "barra"} de 6 m</h3>
              {p.barras.map((b, k) => (
                <div key={k} style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", height: 26, borderRadius: 6, overflow: "hidden", background: "#eceaf7" }}>
                    {b.cortes.map((c, i) => (
                      <div key={i} title={`${c.peca} ${c.medida} cm`} style={{
                        width: `${(c.medida / BARRA_CM) * 100}%`, borderRight: "2px solid #fff",
                        background: c.ang.startsWith("45") ? "var(--glass)" : "var(--brand-2)",
                        color: "#fff", fontSize: 10, display: "grid", placeItems: "center", overflow: "hidden",
                      }}>{c.medida}</div>
                    ))}
                  </div>
                  <div style={{ fontSize: 11, color: "var(--mut)", marginTop: 3 }}>
                    Barra {k + 1}: usado {b.usado.toFixed(1).replace(".", ",")} cm · sobra {(BARRA_CM - b.usado).toFixed(1).replace(".", ",")} cm
                  </div>
                </div>
              ))}
              <table className="cut">
                <thead><tr><th>Peça</th><th>Medida</th><th>Ângulo</th></tr></thead>
                <tbody>
                  {p.barras.flatMap((b) => b.cortes).map((c, i) => (
                    <tr key={i}><td>{c.peca}</td><td>{c.medida} cm</td>
                      <td><span className={`pill ${c.ang.startsWith("45") ? "p-blue" : "p-ok"}`}>{c.ang}</span></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
          <button className="btn block" onClick={() => toast("Plano de corte enviado para a serralheria (PDF)")}>Enviar plano de corte</button>
        </>
      )}

      {aba === "guia" && (
        <>
          <Checklist titulo="Guia do instalador: separação, corte e montagem" itens={passos} />
          <Checklist titulo="Guia do cliente: conferência da entrega" itens={passosCliente} />
          <div className="card"><Assinatura label="Assinatura final de entrega (cliente)" /></div>
        </>
      )}
    </>
  );
}
