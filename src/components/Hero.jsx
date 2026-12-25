import { ArrowDown, ArrowUpRight, Building2, Store, Warehouse, Cloud } from 'lucide-react';

const sites = [
  { icon: Building2, label: 'Kantor pusat', x: 14, y: 22, path: 'M140 110 C 280 110, 330 210, 500 210' },
  { icon: Store, label: 'Toko cabang', x: 14, y: 78, path: 'M140 328 C 280 328, 330 210, 500 210' },
  { icon: Cloud, label: 'Cloud', x: 86, y: 22, path: 'M860 110 C 720 110, 670 210, 500 210' },
  { icon: Warehouse, label: 'Gudang', x: 86, y: 78, path: 'M860 328 C 720 328, 670 210, 500 210' },
];

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap">
        <h1 className="hero__title">
          {'Connecting Businesses to a Better Digital Future.'.split(' ').map((w, i) => (
            <span className="word" key={i}><span>{w}</span>{' '}</span>
          ))}
        </h1>
        <div className="hero__foot">
          <p>Solusi internet dan konektivitas digital yang membantu bisnis berkembang lebih cepat, produktif, dan terhubung.</p>
          <div className="actions">
            <a href="#services" className="btn btn--primary">Jelajahi Layanan <ArrowDown size={18} /></a>
            <a href="#contact" className="btn btn--ghost">Hubungi Kami <ArrowUpRight size={18} /></a>
          </div>
        </div>

        <div className="net" role="img" aria-label="Ilustrasi jaringan yang menghubungkan kantor pusat, toko cabang, gudang, dan cloud">
          <svg className="net__lines" viewBox="0 0 1000 420" preserveAspectRatio="none">
            {sites.map((s, i) => (
              <g key={s.label}>
                <path className="net__wire" d={s.path} />
                <path className="net__pulse" d={s.path} pathLength="100" style={{ animationDelay: `${i * -0.7}s` }} />
              </g>
            ))}
          </svg>
          {sites.map(({ icon: Icon, label, x, y }) => (
            <div className="node" key={label} style={{ left: `${x}%`, top: `${y}%` }}>
              <Icon size={22} /><span>{label}</span>
            </div>
          ))}
          <div className="panel">
            <div className="panel__head"><strong>Status jaringan</strong><span className="live">Terhubung</span></div>
            <div className="panel__bars">
              {[42, 58, 49, 70, 62, 84, 66, 90, 74, 95, 80, 88].map((h, i) => (
                <i key={i} style={{ '--h': `${h}%`, animationDelay: `${i * -0.23}s` }} />
              ))}
            </div>
            <dl>
              <div><dt>Latensi</dt><dd>8 ms</dd></div>
              <div><dt>Perangkat</dt><dd>124</dd></div>
            </dl>
            <small>Tampilan contoh</small>
          </div>
        </div>
      </div>
    </section>
  );
}
