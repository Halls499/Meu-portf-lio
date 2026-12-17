import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import "./App.css";
import { grupos, links, navegacao, projetos } from "./data";
import {
  ArrowDown,
  ArrowUpRight,
  Close,
  Github,
  Instagram,
  Menu,
} from "./icons";

/** Descobre qual seção está visível para destacar o item do menu */
function useSecaoAtiva(ids: string[]) {
  const [ativa, setAtiva] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setAtiva(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ids]);

  return ativa;
}

/** Revela elementos com a classe .reveal conforme entram na tela */
function useRevelar() {
  useEffect(() => {
    const elementos = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    elementos.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/** Luz que acompanha o mouse dentro do card */
function holofote(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  el.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

const ids = navegacao.map((item) => item.id);
const totalEstudar = grupos.find((g) => g.id === "estudar")?.itens.length ?? 0;

function App() {
  const [menuAberto, setMenuAberto] = useState(false);
  const ativa = useSecaoAtiva(ids);
  useRevelar();

  // Links diretos (ex.: /#projetos): o React renderiza depois do navegador
  // tentar rolar até a âncora, então rolamos manualmente na primeira carga.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  const fecharMenu = () => setMenuAberto(false);

  return (
    <>
      <div className="bg-fx" aria-hidden="true">
        <span className="orb orb-azul" />
        <span className="orb orb-violeta" />
        <span className="grade" />
      </div>

      <a className="skip-link" href="#sobre">
        Pular para o conteúdo
      </a>

      <header className="topo">
        <nav className={`nav ${menuAberto ? "is-open" : ""}`} aria-label="Principal">
          <a href="#home" className="logo" onClick={fecharMenu} aria-label="Início">
            <span className="logo-marca">RM</span>
            <span className="logo-texto">Raul Mazzone</span>
          </a>

          <ul className="nav-links" id="menu-principal">
            {navegacao.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={fecharMenu}
                  className={ativa === item.id ? "ativo" : ""}
                  aria-current={ativa === item.id ? "page" : undefined}
                >
                  {item.rotulo}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuAberto}
            aria-controls="menu-principal"
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenuAberto((v) => !v)}
          >
            {menuAberto ? <Close /> : <Menu />}
          </button>
        </nav>
      </header>

      <main>
        {/* ---------- HOME ---------- */}
        <section id="home" className="secao hero">
          <div className="container hero-grid">
            <div className="hero-texto">

              <h1 className="reveal" style={{ ["--d" as string]: "80ms" }}>
                Olá, eu sou o
                <span className="gradiente"> Raul Gonçalves Mazzone</span>
              </h1>

              <p className="hero-sub reveal" style={{ ["--d" as string]: "160ms" }}>
                Desenvolvedor focado em soluções criativas.
              </p>

              <div className="hero-cta reveal" style={{ ["--d" as string]: "240ms" }}>
                <a href="#projetos" className="btn btn-primario">
                  Ver projetos <ArrowDown size={16} />
                </a>
                <a href="#contato" className="btn btn-fantasma">
                  Entrar em contato
                </a>
              </div>

              <dl className="stats reveal" style={{ ["--d" as string]: "320ms" }}>
                <div>
                  <dt>Projetos</dt>
                  <dd>{String(projetos.length).padStart(2, "0")}</dd>
                </div>
                <div>
                  <dt>Techs no radar</dt>
                  <dd>+{totalEstudar}</dd>
                </div>
              </dl>
            </div>

            <div className="hero-visual reveal" style={{ ["--d" as string]: "200ms" }}>
              <div className="codigo" role="img" aria-label="Resumo do perfil em formato de código">
                <div className="codigo-barra">
                  <span /> <span /> <span />
                  <em>raul.ts</em>
                </div>
                <pre>
                  <code>
                    <span className="k">const</span> <span className="v">raul</span> <span className="o">=</span> {"{"}
                    {"\n  "}
                    <span className="p">nome</span>: <span className="s">"Raul Gonçalves Mazzone"</span>,
                    {"\n  "}
                    <span className="p">local</span>: <span className="s">"Peruíbe, SP"</span>,
                    {"\n  "}
                    <span className="p">foco</span>: [<span className="s">"Web responsiva"</span>,
                    {"\n         "}
                    <span className="s">"JavaScript"</span>, <span className="s">"React"</span>],
                    {"\n  "}
                    <span className="p">aprendendo</span>: <span className="n">true</span>,
                    {"\n"}
                    {"}"};
                  </code>
                </pre>
              </div>
            </div>
          </div>

          <a href="#sobre" className="rolar" aria-label="Rolar para a próxima seção">
            <span />
          </a>
        </section>

        {/* ---------- SOBRE ---------- */}
        <section id="sobre" className="secao">
          <div className="container">
            <header className="secao-titulo reveal">
              <span className="eyebrow">01 — Sobre</span>
              <h2>Sobre mim</h2>
            </header>

            <div className="sobre-grid">
              <p className="sobre-texto reveal">
                Olá! Meu nome é Raul, nasci em 2009, sou natural de São Paulo, e
                moro em Peruíbe.
              </p>

              <ul className="destaques">
                {[
                  "Programação em JavaScript",
                  "Desenvolvimento web responsivo",
                  "Busca constante por aprendizado",
                ].map((texto, i) => (
                  <li
                    key={texto}
                    className="reveal"
                    style={{ ["--d" as string]: `${i * 90}ms` }}
                  >
                    <span className="destaque-num">0{i + 1}</span>
                    {texto}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- PROJETOS ---------- */}
        <section id="projetos" className="secao">
          <div className="container">
            <header className="secao-titulo reveal">
              <span className="eyebrow">02 — Trabalhos</span>
              <h2>Meus projetos</h2>
            </header>

            <div className="projetos-grid">
              {projetos.map((p, i) => (
                <article
                  key={p.titulo}
                  className={`card-projeto reveal ${p.destaque ? "destaque" : ""}`}
                  onMouseMove={holofote}
                >
                  <div className="card-topo">
                    <span className="card-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="tag">{p.tag}</span>
                  </div>

                  <h3>{p.titulo}</h3>
                  <p>{p.descricao}</p>

                  {p.url ? (
                    <a
                      className="card-link"
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ver projeto: ${p.titulo}`}
                    >
                      Ver projeto <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <span className="card-link desativado">Em breve</span>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- HABILIDADES ---------- */}
        <section id="habilidades" className="secao">
          <div className="container">
            <header className="secao-titulo reveal">
              <span className="eyebrow">03 — Stack</span>
              <h2>Habilidades</h2>
            </header>

            <div className="grupos-grid">
              {grupos.map((g, i) => (
                <div
                  key={g.id}
                  className={`grupo tom-${g.tom} reveal`}
                  style={{ ["--d" as string]: `${(i % 2) * 90}ms` }}
                  onMouseMove={holofote}
                >
                  <div className="grupo-topo">
                    <span className="nivel">{g.nivel}</span>
                    <h3>{g.titulo}</h3>
                  </div>

                  <ul className="chips">
                    {g.itens.map((s) => (
                      <li key={`${g.id}-${s.nome}`} className="chip">
                        <img
                          src={s.icone}
                          alt=""
                          loading="lazy"
                          className={s.inverter ? "inverter" : ""}
                        />
                        {s.nome}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- CONTATO ---------- */}
        <section id="contato" className="secao">
          <div className="container">
            <div className="contato reveal">
              <span className="eyebrow">04 — Contato</span>
              <h2>Vamos conversar?</h2>
              <p>Se quiser entrar em contato comigo, utilize um dos meios abaixo:</p>

              <div className="contato-links">
                <a
                  href={links.instagram}
                  className="btn btn-primario"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram size={20} /> Instagram
                </a>
                <a
                  href={links.github}
                  className="btn btn-fantasma"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={20} /> GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="rodape">
        <p>&copy; 2026 Raul Gonçalves Mazzone — Desenvolvido com foco.</p>
      </footer>
    </>
  );
}

export default App;
