"use client";
import { useState } from "react";

export default function TrocarSenha({
  nome, email, provisoria, onSalvar, onSair,
}: { nome: string; email: string; provisoria: string; onSalvar: (nova: string) => void; onSair: () => void }) {
  const [nova, setNova] = useState("");
  const [conf, setConf] = useState("");
  const [ver, setVer] = useState(false);
  const [salvando, setSalvando] = useState(false);

  const regras: [string, boolean][] = [
    ["Pelo menos 8 caracteres", nova.length >= 8],
    ["Pelo menos 1 letra e 1 número", /[A-Za-z]/.test(nova) && /\d/.test(nova)],
    ["Diferente da senha provisória", nova.length > 0 && nova !== provisoria],
    ["Confirmação igual à nova senha", nova.length > 0 && nova === conf],
  ];
  const ok = regras.every(([, v]) => v);

  const salvar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ok) return;
    setSalvando(true);
    setTimeout(() => onSalvar(nova), 500);
  };

  return (
    <div className="login">
      <div className="login-brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="full" src="/logo-completa-branca.png" alt="Arte Vidros, tudo em vidros em um só lugar" />
      </div>
      <div className="login-form">
        <form onSubmit={salvar} noValidate>
          <h2>Crie sua nova senha</h2>
          <p className="sub">Olá, <b>{nome}</b>! Este é o seu primeiro acesso. A senha provisória deixa de valer depois desta etapa.</p>

          <label htmlFor="nova">Nova senha</label>
          <div className="pw">
            <input id="nova" className="f" type={ver ? "text" : "password"} autoComplete="new-password"
              value={nova} onChange={(e) => setNova(e.target.value)} />
            <button type="button" onClick={() => setVer(!ver)}>{ver ? "Ocultar" : "Mostrar"}</button>
          </div>

          <label htmlFor="conf" style={{ marginTop: 12 }}>Confirmar nova senha</label>
          <input id="conf" className="f" type={ver ? "text" : "password"} autoComplete="new-password"
            value={conf} onChange={(e) => setConf(e.target.value)} />

          <ul className="regras">
            {regras.map(([t, v]) => <li key={t} className={v ? "ok" : ""}>{v ? "✓" : "○"} {t}</li>)}
          </ul>

          <button className="btn block" type="submit" disabled={!ok || salvando}>
            {salvando ? "Salvando…" : "Salvar e entrar"}
          </button>
          <button type="button" className="lnk" style={{ marginTop: 14 }} onClick={onSair}>← Cancelar e sair ({email})</button>
        </form>
      </div>
    </div>
  );
}
