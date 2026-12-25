import { Wifi, Gauge, Router, Network, Cable, Headset } from 'lucide-react';

// Semua angka, mitra, testimoni, dan kontak di bawah adalah data contoh. Ganti sebelum dipublikasikan.
export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'contact', label: 'Contact' },
];

export const stats = [
  { value: 1000, suffix: '+', label: 'Pelanggan Bisnis' },
  { value: 500, suffix: '+', label: 'Area Terjangkau' },
  { value: 99.9, decimals: 1, suffix: '%', label: 'Network Availability' },
  { value: 10, suffix: '+', label: 'Tahun Pengalaman' },
];

export const partners = [
  'Nusaraya Logistik', 'Kopi Lentera', 'Arunika Hotel', 'Sagara Medika',
  'Bumi Karsa', 'Tirta Retail', 'Cakrawala School', 'Pijar Studio',
];

export const services = [
  { icon: Wifi, title: 'Business Internet', text: 'Internet broadband untuk operasional harian kantor, toko, dan usaha yang terus tumbuh.', tech: ['Fiber Optic', 'IP Publik'], points: ['Pilihan kecepatan sesuai jumlah pengguna', 'Cocok untuk kasir, email, dan rapat daring', 'Bantuan teknis saat terjadi gangguan'] },
  { icon: Gauge, title: 'Dedicated Internet', text: 'Bandwidth khusus yang tidak dibagi, untuk layanan yang tidak boleh melambat.', tech: ['1:1 Bandwidth', 'SLA', 'BGP'], points: ['Kecepatan unggah dan unduh simetris', 'Target ketersediaan tertulis dalam SLA', 'Pemantauan jaringan berkelanjutan'] },
  { icon: Router, title: 'Managed WiFi', text: 'WiFi yang dirancang, dipasang, dan dikelola agar sinyal merata di seluruh area.', tech: ['WiFi 6', 'Cloud Controller', 'Captive Portal'], points: ['Survei titik akses di lokasi', 'Jaringan tamu terpisah dari jaringan kerja', 'Pengaturan terpusat untuk banyak cabang'] },
  { icon: Network, title: 'Network Infrastructure', text: 'Perancangan dan pemasangan kabel, switch, dan perangkat jaringan yang rapi.', tech: ['Structured Cabling', 'VLAN', 'Firewall'], points: ['Desain topologi sesuai kebutuhan', 'Penataan rak dan pelabelan kabel', 'Dokumentasi jaringan saat serah terima'] },
  { icon: Cable, title: 'Digital Connectivity', text: 'Menghubungkan kantor pusat, cabang, dan cloud dalam satu jaringan privat.', tech: ['VPN', 'SD-WAN', 'Metro Ethernet'], points: ['Akses aman antar cabang', 'Prioritas trafik untuk aplikasi penting', 'Siap dikembangkan saat cabang bertambah'] },
  { icon: Headset, title: 'IT Support Services', text: 'Tim teknis yang membantu merawat perangkat dan menyelesaikan kendala.', tech: ['Helpdesk', 'Remote Support', 'On-site'], points: ['Pelaporan kendala dengan nomor tiket', 'Kunjungan teknisi bila diperlukan', 'Pemeliharaan berkala'] },
];

export const steps = [
  { title: 'Consultation', text: 'Memahami kebutuhan konektivitas dan infrastruktur digital pelanggan.' },
  { title: 'Planning', text: 'Menyusun perencanaan solusi jaringan sesuai kebutuhan bisnis.' },
  { title: 'Implementation', text: 'Melakukan pemasangan dan konfigurasi jaringan.' },
  { title: 'Support & Maintenance', text: 'Memberikan dukungan teknis dan pemeliharaan layanan.' },
];

export const testimonials = [
  { quote: 'Sejak jaringan antar gudang tersambung, stok bisa kami pantau dari satu layar tanpa menunggu laporan sore.', name: 'Rina Wulandari', role: 'Manajer Operasional, Nusaraya Logistik' },
  { quote: 'Tamu kami bisa tersambung dengan lancar, sementara sistem kasir tetap aman di jaringan terpisah.', name: 'Dimas Prakoso', role: 'Pemilik, Kopi Lentera' },
  { quote: 'Proses pemasangan dijelaskan sejak awal dan tim teknisnya mudah dihubungi saat kami butuh bantuan.', name: 'Maya Santoso', role: 'Kepala IT, Arunika Hotel' },
];

export const faqs = [
  { q: 'Apa beda Business Internet dan Dedicated Internet?', a: 'Business Internet memakai bandwidth yang dibagi dengan pelanggan lain. Dedicated Internet menyediakan bandwidth khusus untuk Anda dengan SLA.' },
  { q: 'Berapa lama proses pemasangan?', a: 'Tergantung lokasi dan cakupan pekerjaan. Perkiraan jadwal diberikan setelah survei pada tahap perencanaan.' },
  { q: 'Apakah bisa untuk banyak cabang?', a: 'Bisa. Cabang dapat dihubungkan melalui VPN atau SD-WAN dan dikelola secara terpusat.' },
  { q: 'Bagaimana jika terjadi gangguan?', a: 'Laporkan melalui kanal bantuan. Tim teknis akan memeriksa dari jarak jauh, lalu datang ke lokasi bila diperlukan.' },
];
