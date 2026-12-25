import { useState } from 'react';
import { Plus } from 'lucide-react';
import { faqs } from '../data/content';

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section faq">
      <div className="wrap faq__grid">
        <h2 className="title reveal">Pertanyaan yang Sering Diajukan</h2>
        <div>
          {faqs.map((f, i) => (
            <div className={`faq__item reveal ${open === i ? 'is-open' : ''}`} key={f.q}>
              <h3>
                <button aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                  {f.q}<Plus />
                </button>
              </h3>
              <div className="faq__answer" id={`faq-${i}`}><div><p>{f.a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
