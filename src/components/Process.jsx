import { steps } from '../data/content';

export default function Process() {
  return (
    <section className="section process">
      <div className="wrap">
        <h2 className="title reveal">Simple Process. Powerful Connectivity.</h2>
        <div className="timeline">
          <div className="timeline__line" aria-hidden="true"><span /></div>
          <ol>
            {steps.map((s, i) => (
              <li key={s.title} className="step">
                <b>{String(i + 1).padStart(2, '0')}</b>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
