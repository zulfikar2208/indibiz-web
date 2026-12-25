import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { testimonials } from '../data/content';

export default function Testimonials() {
  const [i, setI] = useState(0);
  const go = (d) => setI((v) => (v + d + testimonials.length) % testimonials.length);

  return (
    <section className="section quotes">
      <div className="wrap">
        <h2 className="title reveal">Cerita Pelanggan</h2>
        <div className="quotes__stage reveal" aria-live="polite">
          {testimonials.map((t, n) => (
            <figure key={t.name} className={n === i ? 'is-active' : ''} aria-hidden={n !== i}>
              <blockquote>{t.quote}</blockquote>
              <figcaption><strong>{t.name}</strong><span>{t.role}</span></figcaption>
            </figure>
          ))}
        </div>
        <div className="quotes__nav">
          <button onClick={() => go(-1)} aria-label="Testimoni sebelumnya"><ArrowLeft /></button>
          <button onClick={() => go(1)} aria-label="Testimoni berikutnya"><ArrowRight /></button>
          <small>Testimoni contoh, nama dan perusahaan fiktif.</small>
        </div>
      </div>
    </section>
  );
}
