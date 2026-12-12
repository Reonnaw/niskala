// What stays on the device and what can leave it, shown on the landing page and at the top of /privasi.
export const STAYS = [
  'Gambar dari kamera, dicek di tab lalu langsung dibuang',
  'Titik wajah, titik badan, dan waktu kedip',
  'Posisi tegakmu waktu kalibrasi',
  'Semua setelan dan ringkasan sesi, kecuali kamu nyalain cadangan',
  'Cek stres, pegal, dan kabar mingguan, karena UU PDP ngegolongin data kesehatan sebagai data sensitif',
  'Bahkan modelnya diambil dari situs ini, bukan CDN',
];
export const CAN_LEAVE = [
  'Ringkasan sesi yang dibulatkan: menit aktif, menit bungkuk, jeda, blok fokus, rata-rata kedip',
  'Setelan: jam tidur, layar hangat, jadwal jeda, kepekaan',
  'Rata-rata stres dan pegal seminggu yang dibulatkan, cuma pas kamu minta saran coach',
  'Cuma setelah kamu nyalain “Cadangkan ringkasan”, pakai ID anonim',
];
