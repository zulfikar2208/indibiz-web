import { stats } from '../data/content';

export const formatStat = (n, d = 0) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })
  // Ribuan memakai titik (1.000), desimal mengikuti penulisan brief (99.9)
  .replace(/,/g, '.');

export default function Stats() {
  return (
    <section id="about" className="section about">
      <div className="wrap">
        <p className="about__lead reveal">Indibiz menyediakan internet, WiFi, dan solusi konektivitas agar bisnis Anda tetap tersambung, dari satu toko hingga banyak cabang.</p>
        <dl className="stats">
          {stats.map((s) => (
            <div className="stat reveal" key={s.label}>
              <dt>{s.label}</dt>
              <dd>
                <span className="count" data-value={s.value} data-decimals={s.decimals || 0}>{formatStat(s.value, s.decimals)}</span>
                <em>{s.suffix}</em>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
