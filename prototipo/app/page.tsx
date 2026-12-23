import Link from "next/link";
import Icon, { IconName } from "@/components/Icon";
import "./site.css";

const servicos: [IconName, string, string][] = [
  ["grid", "Box de banheiro", "Box frontal e de canto em vidro temperado, sob medida para o seu banheiro."],
  ["box", "Portas e divisórias", "Portas pivotantes e de correr em vidro temperado, com acabamento e ferragens de qualidade."],
  ["grid", "Janelas e esquadrias de alumínio", "Janelas de 2 e 4 folhas, portas de correr e maxim-ar, nas principais linhas e cores."],
  ["box", "Sacadas e envidraçamentos", "Fechamento de sacadas e varandas, com vedação e deslizamento perfeitos."],
  ["grid", "Guarda-corpos", "Segurança e transparência para escadas, sacadas e mezaninos."],
  ["pen", "Espelhos e vidro comum", "Espelhos lapidados, tampos de mesa e vidros em geral, cortados na medida."],
];

const passos: [string, string][] = [
  ["Visita e medição", "Vamos até você, medimos o vão e indicamos a melhor solução em vidro ou esquadria."],
  ["Orçamento claro", "Você recebe a proposta com a nossa logo, os itens e o valor, direto no WhatsApp."],
  ["Produção e instalação", "Cortamos, produzimos e instalamos, e na entrega você confere tudo e assina."],
];

export default function Site() {
  return (
    <div className="site">
      <header className="s-head">
        <a className="s-brand" href="#topo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="" />
          <span>Arte Vidros</span>
        </a>
        <nav>
          <a href="#servicos">Serviços</a>
          <a href="#como">Como atendemos</a>
          <a href="#esquadria">Esquadrias</a>
          <Link href="/sistema" className="s-btn s-btn-sm">Entrar</Link>
        </nav>
      </header>

      <section className="s-hero" id="topo">
        <div className="s-hero-txt">
          <span className="s-tag">Vidraçaria e esquadrias de alumínio</span>
          <h1>Tudo em vidros <em>em um só lugar.</em></h1>
          <p>
            Box, portas, janelas, sacadas, guarda-corpos e espelhos, da medição à instalação,
            com a qualidade e o cuidado da Arte Vidros.
          </p>
          <div className="s-cta">
            <a href="#servicos" className="s-btn">Conhecer os serviços</a>
            <Link href="/sistema" className="s-btn s-btn-ghost">Entrar (equipe)</Link>
          </div>
        </div>
        <div className="s-hero-art" aria-hidden>
          <div className="s-pane p1" /><div className="s-pane p2" /><div className="s-pane p3" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="" />
        </div>
      </section>

      <section className="s-sec" id="servicos">
        <h2>Nossos serviços</h2>
        <p className="s-lead">Soluções em vidro e alumínio para casas, apartamentos e empresas.</p>
        <div className="s-grid">
          {servicos.map(([ic, t, d]) => (
            <article key={t} className="s-card">
              <span className="s-ic"><Icon name={ic} /></span>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="s-sec s-alt" id="como">
        <h2>Como atendemos</h2>
        <div className="s-steps">
          {passos.map(([t, d], i) => (
            <div key={t} className="s-step">
              <b>{i + 1}</b>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="s-sec s-split" id="esquadria">
        <div>
          <h2>Esquadrias de alumínio sob medida</h2>
          <p className="s-lead">
            Trabalhamos com as principais linhas de alumínio, com cortes precisos, inclusive em
            <b> meia esquadria (45°)</b>, para um acabamento sem frestas.
          </p>
          <ul className="s-list">
            <li>Janelas de correr, maxim-ar e portas</li>
            <li>Várias cores de perfil e tipos de vidro</li>
            <li>Instalação com entrega conferida e assinada por você</li>
          </ul>
        </div>
        <div className="s-card" style={{ textAlign: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-completa-branca.png" alt="Arte Vidros, tudo em vidros em um só lugar"
            style={{ width: "100%", maxWidth: 340, background: "#100072", borderRadius: 18, padding: 20 }} />
        </div>
      </section>

      <section className="s-final">
        <h2>Área da equipe</h2>
        <p>Entre para acessar orçamentos, obras e clientes da Arte Vidros.</p>
        <Link href="/sistema" className="s-btn s-btn-light">Entrar</Link>
      </section>

      <footer className="s-foot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="" />
        <span>Tudo em vidros em um só lugar · © {new Date().getFullYear()} Arte Vidros</span>
      </footer>
    </div>
  );
}
