import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { services } from '../data/content';

const spotlight = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

export default function Services() {
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);

  useEffect(() => {
    if (selected) dialog.current.showModal();
  }, [selected]);

  const close = () => dialog.current.close();

  return (
    <section id="services" className="section services">
      <div className="wrap">
        <h2 className="title reveal">Solutions That Keep Your Business Connected.</h2>
        <div id="solutions" className="cards">
          {services.map((s) => (
            <article className="card reveal" key={s.title} onPointerMove={spotlight}>
              <div className="card__icon"><s.icon size={28} strokeWidth={1.6} /></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul className="tags">{s.tech.map((t) => <li key={t}>{t}</li>)}</ul>
              <button className="card__link" onClick={() => setSelected(s)} aria-haspopup="dialog">
                Lihat detail<span className="sr-only"> {s.title}</span> <ArrowUpRight size={20} />
              </button>
            </article>
          ))}
        </div>
      </div>

      <dialog ref={dialog} className="modal" aria-labelledby="modal-title" onClose={() => setSelected(null)} onClick={(e) => e.target === dialog.current && close()}>
        {selected && (
          <div className="modal__body">
            <button className="modal__close" onClick={close} aria-label="Tutup"><X /></button>
            <h3 id="modal-title">{selected.title}</h3>
            <p>{selected.text}</p>
            <ul>{selected.points.map((p) => <li key={p}><Check size={18} />{p}</li>)}</ul>
            <a className="btn btn--primary" href="#contact" onClick={close}>Konsultasikan layanan ini</a>
          </div>
        )}
      </dialog>
    </section>
  );
}
