import { partners } from '../data/content';

const marks = [
  <circle cx="12" cy="12" r="8" />, <path d="M12 3l9 17H3z" />,
  <path d="M4 4h16v16H4zM4 20L20 4" />, <path d="M12 2l10 10-10 10L2 12z" />,
];

export default function Partners() {
  const row = (hidden) => (
    <ul aria-hidden={hidden || undefined}>
      {partners.map((p, i) => (
        <li key={p}>
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2">{marks[i % marks.length]}</svg>
          {p}
        </li>
      ))}
    </ul>
  );
  return (
    <section className="partners" aria-labelledby="partners-title">
      <h2 id="partners-title" className="wrap">Dipercaya oleh bisnis dari berbagai bidang</h2>
      <div className="marquee"><div className="marquee__track">{row(false)}{row(true)}</div></div>
    </section>
  );
}
