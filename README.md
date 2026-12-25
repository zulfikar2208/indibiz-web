# Indibiz — Company Profile

React + Vite (JavaScript), CSS3, GSAP ScrollTrigger, Lucide React.

## Menjalankan
Perlu Node.js 20.19+ atau 22.12+.

    npm install
    npm run dev       # pengembangan
    npm run build     # hasil produksi di folder dist/

## Yang perlu diganti sebelum dipublikasikan
- Statistik, mitra, testimoni, layanan, FAQ: `src/data/content.js`
- Email, telepon, alamat: `src/components/Contact.jsx`
- Logo: `src/components/Logo.jsx` (sementara, bukan logo resmi)
- Formulir kontak belum terhubung ke backend: fungsi `submit` di `Contact.jsx`
- Panel "Status jaringan" di hero adalah ilustrasi

## Catatan desain
Website referensi (web-labs.rs) belum diamati, jadi tata letak dan animasi belum disesuaikan dengannya.
