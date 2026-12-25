// Logo sementara. Ganti dengan berkas logo resmi Indibiz bila sudah tersedia.
export default function Logo() {
  return (
    <span className="logo">
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
        <rect width="30" height="30" rx="8" fill="#1554f0" />
        <path d="M8 21V11M8 11L22 19M22 19V9" stroke="#fff" strokeWidth="2" fill="none" />
        <circle cx="8" cy="21" r="3" fill="#fff" /><circle cx="22" cy="9" r="3" fill="#43d9ea" />
      </svg>
      indibiz
    </span>
  );
}
