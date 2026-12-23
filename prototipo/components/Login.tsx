"use client";
import Link from "next/link";
import { useState } from "react";

type Modo = "entrar" | "recuperar";

export default function Login({ onLogin }: { onLogin: (email: string, senha: string) => string | null }) {
  const [modo, setModo] = useState<Modo>("entrar");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [ver, setVer] = useState(false);
  const [manter, setManter] = useState(true);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [enviado, setEnviado] = useState(false);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const entrar = (e: React.FormEvent) => {
    e.preventDefault();
    setErro("");
    if (!emailOk) return setErro("Informe um e-mail válido.");
    if (senha.length < 6) return setErro("A senha deve ter pelo menos 6 caracteres.");
    setCarregando(true);
    setTimeout(() => {
      const err = onLogin(email.trim().toLowerCase(), senha); // protótipo: só valida usuários criados na tela Usuários
      if (err) { setErro(err); setCarregando(false); }
    }, 700);
  };

  const recuperar = (e: React.FormEvent) => {
    e.preventDefault();
    setErro("");
    if (!emailOk) return setErro("Informe um e-mail válido.");
    setEnviado(true);
  };

  return (
    <div className="login">
      <div className="login-brand">
        <Link href="/" className="back">← Voltar ao site</Link>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="full" src="/logo-completa-branca.png" alt="Arte Vidros, tudo em vidros em um só lugar" />
      </div>

      <div className="login-form">
        {modo === "entrar" ? (
          <form onSubmit={entrar} noValidate>
            <h2>Entrar</h2>
            <p className="sub">Acesse o sistema da Arte Vidros</p>

            <label htmlFor="email">E-mail</label>
            <input id="email" className="f" type="email" inputMode="email" autoComplete="email"
              placeholder="seu.nome@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />

            <label htmlFor="senha" style={{ marginTop: 12 }}>Senha</label>
            <div className="pw">
              <input id="senha" className="f" type={ver ? "text" : "password"} autoComplete="current-password"
                placeholder="Sua senha" value={senha} onChange={(e) => setSenha(e.target.value)} />
              <button type="button" onClick={() => setVer(!ver)} aria-label={ver ? "Ocultar senha" : "Mostrar senha"}>
                {ver ? "Ocultar" : "Mostrar"}
              </button>
            </div>

            <div className="login-opts">
              <label className="chk"><input type="checkbox" checked={manter} onChange={() => setManter(!manter)} /> Manter conectado</label>
              <button type="button" className="lnk" onClick={() => { setModo("recuperar"); setErro(""); }}>Esqueci minha senha</button>
            </div>

            {erro && <div className="erro" role="alert">{erro}</div>}

            <button className="btn block" type="submit" disabled={carregando}>
              {carregando ? "Entrando…" : "Entrar"}
            </button>
            <p className="login-foot">Acesso restrito à equipe da Arte Vidros.<br />Protótipo: qualquer e-mail válido e senha de 6+ caracteres entram.</p>
          </form>
        ) : (
          <form onSubmit={recuperar} noValidate>
            <h2>Recuperar senha</h2>
            <p className="sub">Enviaremos um link para redefinir sua senha</p>
            {enviado ? (
              <div className="ok-msg">Se o e-mail <b>{email}</b> estiver cadastrado, você receberá o link em instantes.</div>
            ) : (
              <>
                <label htmlFor="rec">E-mail</label>
                <input id="rec" className="f" type="email" inputMode="email" autoComplete="email"
                  placeholder="seu.nome@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                {erro && <div className="erro" role="alert">{erro}</div>}
                <button className="btn block" type="submit" style={{ marginTop: 14 }}>Enviar link</button>
              </>
            )}
            <button type="button" className="lnk" style={{ marginTop: 14 }}
              onClick={() => { setModo("entrar"); setEnviado(false); setErro(""); }}>← Voltar para o login</button>
          </form>
        )}
      </div>
    </div>
  );
}
