import { Browser } from "./Frames";

const host = (url) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

// Cartão de um projeto DEV. Só há link quando o url é completo (https://…).
export default function DevCard({ item: p }) {
  return (
    <article className="dev-card">
      <Browser kind={p.kind} url={p.url ? host(p.url) : undefined} img={p.img} />
      <div className="dev-card-meta">
        <h4>
          {p.url?.startsWith("http") ? <a href={p.url} target="_blank" rel="noopener noreferrer">{p.titulo} ↗</a> : p.titulo}
        </h4>
        <span className="mono" style={{ opacity: 0.7 }}>{[p.tipo, p.ano].filter(Boolean).join(" · ")}</span>
      </div>
      {p.descricao && <p className="dev-card-desc">{p.descricao}</p>}
      {(p.cliente || p.stack) && (
        <span className="mono" style={{ opacity: 0.5 }}>{[p.cliente, p.stack].filter(Boolean).join(" · ")}</span>
      )}
    </article>
  );
}
