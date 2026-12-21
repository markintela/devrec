import Link from "next/link";
import Cta from "../components/Cta";
import TourCofidis from "./TourCofidis";
import s from "./cofidis.module.css";

export const metadata = {
  title: "Cofidis 360° — projeto-piloto de tour virtual",
  description:
    "Projeto-piloto da DevRec para tours virtuais customizadas: um voo de drone, duas salas em 360°, hotspots e som espacial nas Cofidis Natura Towers, em Lisboa.",
};

const experiencia = [
  { t: "Mini mundo", d: "A visita começa num planeta com as duas torres. Dentro da tour, qualquer sala se transforma também num mini mundo." },
  { t: "Voo de drone", d: "O planeta abre-se e a câmara entra pela janela do 4.º piso, sem cortes até à fotografia 360°." },
  { t: "Caminhar", d: "Uma linha tracejada no chão liga as salas. Anda-se com o rato, o dedo ou as setas do teclado." },
  { t: "Hotspots", d: "Cada ponto abre fotografias e texto sobre um objeto. A televisão da Lounge passa um vídeo do YouTube." },
  { t: "Visita guiada", d: "Um percurso com paragens, legendas e narração. O visitante pode pausar e explorar sozinho quando quiser." },
];

const tecnologias = [
  { t: "WebGL 2", d: "Motor 360° próprio, escrito em shaders GLSL. Faz a projeção da esfera, o mini mundo, as transições e a linha no chão, sem bibliotecas externas." },
  { t: "Web Audio", d: "Música e efeitos gerados no browser, com som binaural (HRTF) que acompanha a direção do olhar." },
  { t: "Fotografia 360°", d: "Panorâmicas de 8000 × 4000 píxeis, com nitidez melhorada por IA, costuras corrigidas e o chão reconstruído." },
  { t: "Voo em 3D", d: "As torres foram reconstruídas em 3D a partir de uma só fotografia aérea, para a câmara voar com paralaxe real." },
  { t: "Speech Synthesis", d: "A narração usa a voz em português do próprio dispositivo, sempre com legendas." },
  { t: "Next.js", d: "O site e a tour vivem no mesmo projeto. Abre no browser, em computador e telemóvel, sem instalar nada." },
];

export default function Cofidis() {
  return (
    <>
      <section className="page-hero rec">
        <div className="wrap">
          <div className="hero-osd">
            <span className="rec-badge">Projeto-piloto · 360°</span>
            <span className="timecode">Lisboa · 2026</span>
          </div>
          <h1 className="display h-xl">
            Cofidis<br />Natura Towers<br /><span className="serif red" style={{ fontSize: "0.92em" }}>em volta.</span>
          </h1>
          <div className="hero-foot">
            <p className="lead" style={{ opacity: 0.85 }}>
              O piloto da DevRec para tours virtuais customizadas: uma visita 360° que se conta como um filme e se percorre como o Street View.
            </p>
            <div className={s.acoes}>
              <a href="/cofidis/tour.html" className="btn btn-red">Abrir em ecrã inteiro</a>
              <Link href="/contacto?tipo=rec" className="btn">Quero uma tour</Link>
            </div>
          </div>
        </div>
        {/* zIndex 4: a tour fica por cima das riscas retro do hero */}
        <div className="wrap big-frame" style={{ zIndex: 4 }}>
          <TourCofidis />
        </div>
      </section>

      <section className="section">
        <div className="wrap grid-2">
          <h2 className={`display h-lg ${s.titulo}`}>Um piloto,<br /><span className="red">à medida</span></h2>
          <div className={s.texto}>
            <p className="lead">
              Uma tour virtual comum é uma fila de fotografias com setas. Quisemos provar que pode ter entrada, ritmo, som e a identidade de quem a encomenda.
            </p>
            <p>
              Este é um projeto-piloto. Usámos a zona de lazer das Natura Towers, em Lisboa, com duas salas: a Lounge e a Play. A mesma base adapta-se a escritórios, hotéis, lojas, escolas ou imóveis, com percurso, marca, textos e som próprios.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-red">
        <div className="wrap">
          <p className={s.numero}>+4 milhões</p>
          <div className={s.numeroTexto}>
            <h2 className={`display h-md ${s.titulo}`}>de visualizações<br />no Google Maps</h2>
            <p className="lead" style={{ maxWidth: 520 }}>
              É o que já somam as nossas fotografias 360°. Este piloto leva essa experiência para tours que são da marca, no site da marca.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap">
          <div className="head-row">
            <h2 className="display h-lg">A experiência</h2>
          </div>
          <ul className={`${s.lista} ${s.escura}`}>
            {experiencia.map((e) => <li key={e.t}><h3>{e.t}</h3><p>{e.d}</p></li>)}
          </ul>
          <div className={s.imagens} style={{ marginTop: 64 }}>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/cofidis/fotos/p_bilhar.jpg" alt="Mesa de bilhar na sala Play" loading="lazy" />
              <figcaption>Sala Play: bilhar, arcade, setas, pinball e matraquilhos.</figcaption>
            </figure>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/cofidis/fotos/p_jogos.jpg" alt="Pinball e matraquilhos junto às janelas" loading="lazy" />
              <figcaption>Cada hotspot abre fotografias e informação do objeto.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head-row">
            <h2 className="display h-lg">Tecnologias</h2>
            <p className="lead" style={{ maxWidth: 440 }}>DEV e REC no mesmo projeto: o código e a câmara.</p>
          </div>
          <ul className={s.lista}>
            {tecnologias.map((e) => <li key={e.t}><h3>{e.t}</h3><p>{e.d}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap grid-2">
          <h2 className="display h-lg">A referência:<br /><span className="serif red" style={{ fontSize: "0.9em" }}>Google Night Walk</span></h2>
          <div className={s.texto}>
            <p className="lead">
              Em 2014, a Google transformou um passeio noturno pelo bairro de Cours Julien, em Marselha, numa visita interativa com fotografia 360°, um guia em áudio e hotspots.
            </p>
            <p>
              Foi daí que veio a ideia: um lugar conta-se melhor quando há alguém a guiar e som à volta. Ficámos com o guia, os hotspots, o mapa e o som binaural. Juntámos a entrada de drone, o mini mundo e um motor próprio, que não depende do Google Maps.
            </p>
            <p style={{ opacity: 0.7 }}>
              O Night Walk é um projeto da Google e serviu apenas de inspiração.{" "}
              <a className={s.link} href="https://thenextweb.com/news/google-night-walk-immersive-tour-marseille-street-view-photos-audio-guide" target="_blank" rel="noopener noreferrer">Ler sobre o Night Walk ↗</a>
            </p>
          </div>
        </div>
      </section>

      <Cta title="E o seu espaço?" sub="Diga-nos o que quer mostrar. Preparamos uma tour com o seu percurso e a sua marca." />
    </>
  );
}
