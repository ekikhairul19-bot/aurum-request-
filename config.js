/**
 * AURUM Project - Konfigurasi Koneksi Frontend (Vercel) ke Backend (GAS /exec)
 *
 * Cara mengisi:
 * 1. Deploy ulang proyek Google Apps Script (setup.gs + code.gs) sebagai Web App:
 *    - Jalankan sebagai: Saya (Me)
 *    - Yang memiliki akses: Siapa saja (Anyone)
 * 2. Salin URL Web App yang berakhiran /exec.
 * 3. Ganti teks di dalam tanda kutip API_URL di bawah dengan URL /exec milikmu.
 *
 * Catatan keamanan:
 * - File ini bersifat publik (dapat dibaca browser pengunjung).
 * - JANGAN PERNAH menaruh sandi admin, PIN, token sesi, atau kunci rahasia di sini.
 */
window.AURUM_CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbwqsmh-nsNlqvhHPJNcgRd9xn13Za3zvUWfw8UHBLN2HDVmitdFlJxT2l2WOj1T1TU/exec'
};
