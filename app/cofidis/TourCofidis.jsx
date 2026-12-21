"use client";
import { useState } from "react";
import s from "./cofidis.module.css";

// A tour só carrega depois do clique: são vários MB de fotografia e vídeo.
export default function TourCofidis() {
  const [aberta, setAberta] = useState(false);
  return (
    <div className={s.ecra}>
      {aberta ? (
        <iframe
          src="/cofidis/tour.html"
          title="Tour virtual 360° das Cofidis Natura Towers"
          allow="fullscreen; autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setAberta(true)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/cofidis/fotos/planeta.jpg" alt="Mini mundo com as duas Natura Towers a sair do planeta" />
          <span className={`btn btn-light ${s.abrir}`}>▶ Iniciar tour</span>
        </button>
      )}
    </div>
  );
}
