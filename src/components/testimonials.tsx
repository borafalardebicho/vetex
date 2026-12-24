'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';

const testimonials = [
  {
    src: '/images/depoimentos/vetex-01.jpeg',
    width: 1206,
    height: 714,
    alt: 'Mensagem de participante agradecendo à Hanna e dizendo que amou o VETEX.',
  },
  {
    src: '/images/depoimentos/vetex-02.jpeg',
    width: 1206,
    height: 1122,
    alt: 'Participante conta que o VETEX expandiu sua mente e mudou sua forma de atender.',
  },
  {
    src: '/images/depoimentos/vetex-03.jpeg',
    width: 740,
    height: 1600,
    alt: 'Publicação de leticialopezvet no Instagram elogiando as aulas da Hanna.',
  },
  {
    src: '/images/depoimentos/vetex-04.jpeg',
    width: 1170,
    height: 1019,
    alt: 'Mensagem de Weslayne elogiando a riqueza de informação das aulas e pedindo replay vitalício.',
  },
];

export function Testimonials() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(testimonials[0]);

  return (
    <section className="testimonials" id="depoimentos" aria-labelledby="testimonials-title">
      <div className="wrap section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">QUEM JÁ VIVEU ESSA EXPERIÊNCIA</p>
            <h2 id="testimonials-title">
              Novos olhares.<br /><em>Novas histórias.</em>
            </h2>
          </div>
          <p>Depoimentos de participantes de edições anteriores.</p>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((testimonial, index) => (
            <button
              className="testimonial-card"
              key={testimonial.src}
              type="button"
              aria-label={`Ampliar depoimento ${index + 1}`}
              aria-haspopup="dialog"
              onClick={() => {
                setSelected(testimonial);
                dialog.current?.showModal();
              }}
            >
              <span className="testimonial-image">
                <Image {...testimonial} sizes="(max-width: 760px) 90vw, (max-width: 1100px) 45vw, 25vw" />
              </span>
              <span className="testimonial-caption">Ver depoimento <span aria-hidden="true">↗</span></span>
            </button>
          ))}
        </div>
        <p className="testimonials-note">
          Os relatos se referem a edições anteriores. Nesta edição, o replay é
          opcional e oferece um ano de acesso a partir da liberação do seu acesso.
        </p>
      </div>
      <dialog
        className="testimonial-dialog"
        ref={dialog}
        aria-label="Depoimento ampliado"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="testimonial-dialog-content">
          <form method="dialog">
            <button className="button button-dark" autoFocus>Fechar <span aria-hidden="true">×</span></button>
          </form>
          <Image {...selected} sizes="(max-width: 760px) 90vw, 1000px" />
        </div>
      </dialog>
    </section>
  );
}
