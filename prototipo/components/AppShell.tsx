"use client";
import { useCallback, useRef, useState } from "react";
import Icon, { IconName } from "./Icon";
import Login from "./Login";
import TrocarSenha from "./TrocarSenha";
import { Agenda, Calc, Clientes, Financeiro, Home, Materiais, NovoOrcamento, Orcamentos } from "./Screens";
import { Compras, Contratos, Estoque, Mais, Relatorio, Tipologias, Usuarios, type Usr } from "./Screens2";

export type View = "home" | "orc" | "cli" | "mat" | "fin" | "calc" | "agenda" | "novo" | "rel" | "mais" | "tip" | "est" | "compras" | "doc" | "usr";
export type Ctx = { go: (v: View) => void; toast: (t: string) => void; me?: { nome: string; email: string } };

const tabs: [View, string, IconName][] = [
  ["home", "Início", "home"],
  ["orc", "Orçamentos", "doc"],
  ["cli", "Clientes", "users"],
  ["fin", "Financeiro", "coin"],
  ["mais", "Mais", "grid"],
];
const titles: Record<View, string> = {
  home: "Início", orc: "Orçamentos", cli: "Clientes", mat: "Materiais",
  fin: "Financeiro", calc: "Calculadora", agenda: "Agenda", novo: "Novo orçamento", rel: "Orçamento #0144",
  mais: "Mais", tip: "Tipologias", est: "Estoque", compras: "Lista de compras", doc: "Contratos e recibos", usr: "Usuários",
};

export default function AppShell() {
  const [user, setUser] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [criados, setCriados] = useState<Usr[]>([]);
  const [pendente, setPendente] = useState<Usr | null>(null);
  const [view, setView] = useState<View>("home");
  const [msg, setMsg] = useState("");
  const [show, setShow] = useState(false);
  const content = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const go = useCallback((v: View) => {
    setView(v);
    content.current?.scrollTo({ top: 0 });
  }, []);
  const toast = useCallback((t: string) => {
    setMsg(t);
    setShow(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShow(false), 1800);
  }, []);
  const ctx: Ctx = { go, toast };

  const tentarLogin = (email: string, senha: string): string | null => {
    const u = criados.find((c) => c.email === email);
    if (u) {
      if (!u.ativo) return "Usuário desativado. Fale com um administrador.";
      if (u.senha !== senha) return "E-mail ou senha inválidos.";
      if (u.trocar) { setPendente(u); return null; }
    }
    setUser(email); setView("home");
    return null;
  };
  const nomeDe = (e: string) => e.split("@")[0].split(/[._-]/).filter(Boolean).map((p) => p[0].toUpperCase() + p.slice(1)).join(" ");

  if (pendente) {
    return (
      <div className="app">
        <TrocarSenha nome={pendente.nome} email={pendente.email} provisoria={pendente.senha}
          onSair={() => setPendente(null)}
          onSalvar={(nova) => {
            setCriados((l) => l.map((u) => (u.email === pendente.email ? { ...u, senha: nova, trocar: false } : u)));
            setUser(pendente.email); setView("home"); setPendente(null);
            toast("Senha alterada com sucesso");
          }} />
        <div className={`toast ${show ? "show" : ""}`}>{msg}</div>
      </div>
    );
  }
  if (!user) {
    return (
      <div className="app">
        <Login onLogin={tentarLogin} />
      </div>
    );
  }
  const nome = criados.find((c) => c.email === user)?.nome ?? nomeDe(user);
  const iniciais = nome.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  const ctxU: Ctx = { ...ctx, me: { nome, email: user } };

  const maisViews: View[] = ["mat", "tip", "est", "compras", "doc", "usr"];
  const active: View = tabs.some((t) => t[0] === view) ? view : view === "novo" || view === "rel" ? "orc" : maisViews.includes(view) ? "mais" : "home";
  const navBtn = ([k, label, icon]: [View, string, IconName]) => (
    <button key={k} className={active === k ? "on" : ""} onClick={() => go(k)}>
      <Icon name={icon} />
      <span>{label}</span>
    </button>
  );

  const screens: Record<View, React.ReactNode> = {
    home: <Home {...ctx} />, orc: <Orcamentos {...ctx} />, cli: <Clientes {...ctx} />,
    mat: <Materiais />, fin: <Financeiro />, calc: <Calc {...ctx} />,
    agenda: <Agenda />, novo: <NovoOrcamento {...ctx} />, rel: <Relatorio {...ctx} />,
    mais: <Mais {...ctx} />, tip: <Tipologias {...ctx} />, est: <Estoque />, compras: <Compras {...ctx} />, doc: <Contratos {...ctx} />, usr: <Usuarios {...ctxU} criados={criados} setCriados={setCriados} />,
  };

  return (
    <div className="app">
      <div className="shell">
        <nav className="side">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Arte Vidros" />
          {tabs.map(navBtn)}
          <button style={{ marginTop: "auto" }} className={active === "calc" && view === "calc" ? "on" : ""} onClick={() => go("calc")}>
            <Icon name="calc" /><span>Calc.</span>
          </button>
          <button className={view === "agenda" ? "on" : ""} onClick={() => go("agenda")}>
            <Icon name="cal" /><span>Agenda</span>
          </button>
        </nav>
        <div className="main" style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }}>
          <header className="top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="" />
            <h1>
              <span>{titles[view]}</span>
              <small style={{ display: "block", fontSize: 11, fontWeight: 500, opacity: 0.7 }}>Arte Vidros</small>
            </h1>
            <button className="ava" onClick={() => setMenu(!menu)} aria-label="Conta">{iniciais}</button>
            {menu && (
              <div className="menu">
                <b>{nome}</b>
                <span>{user}</span>
                <span className="pill p-blue" style={{ alignSelf: "flex-start", marginTop: 4 }}>Administrador</span>
                <button onClick={() => { setMenu(false); setUser(null); }}>Sair</button>
              </div>
            )}
          </header>
          <main className="content" ref={content}>{screens[view]}</main>
          <nav className="tabbar">{tabs.map(navBtn)}</nav>
        </div>
      </div>
      {view !== "novo" && (
        <button className="fab" title="Novo orçamento" onClick={() => go("novo")}>
          <Icon name="plus" />
        </button>
      )}
      <div className={`toast ${show ? "show" : ""}`}>{msg}</div>
    </div>
  );
}
