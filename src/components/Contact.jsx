import { useState } from 'react';
import { ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';
import { services, nav } from '../data/content';
import Logo from './Logo.jsx';

export default function Contact() {
  const [sent, setSent] = useState(false);

  // Belum ada backend: hubungkan ke API, email, atau CRM Anda di sini.
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
  };

  return (
    <footer id="contact" className="contact">
      <div className="wrap contact__grid">
        <div className="reveal">
          <h2 className="title">Mari sambungkan bisnis Anda.</h2>
          <p>Ceritakan kebutuhan jaringan Anda. Kami bantu pilih solusi yang sesuai.</p>
          <ul className="contact__info">
            <li><Mail size={20} /> halo@example.com</li>
            <li><Phone size={20} /> (021) 0000 0000</li>
            <li><MapPin size={20} /> Alamat kantor Anda, Jakarta</li>
          </ul>
        </div>
        <form className="form reveal" onSubmit={submit} onChange={() => setSent(false)}>
          <label>Nama<input name="name" required autoComplete="name" /></label>
          <label>Nama bisnis<input name="company" autoComplete="organization" /></label>
          <label>Email<input type="email" name="email" required autoComplete="email" /></label>
          <label>Layanan
            <select name="service">{services.map((s) => <option key={s.title}>{s.title}</option>)}</select>
          </label>
          <label className="form__full">Kebutuhan Anda<textarea name="message" rows="4" required /></label>
          <button className="btn btn--primary" type="submit">Kirim pesan <ArrowUpRight size={18} /></button>
          <p className="form__full form__status" role="status">
            {sent && 'Mode demo: formulir sudah terisi dengan benar, tetapi pesan belum dikirim ke mana pun.'}
          </p>
        </form>
      </div>
      <div className="wrap footer">
        <Logo />
        <nav aria-label="Navigasi footer">{nav.map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}</nav>
        <small>© {new Date().getFullYear()} Indibiz. Situs demo dengan data contoh.</small>
      </div>
      <div className="wordmark" aria-hidden="true">indibiz</div>
    </footer>
  );
}
