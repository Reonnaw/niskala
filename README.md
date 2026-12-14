# Niskala

![Halaman depan Niskala: "Stres nggak kelihatan. Bungkukmu kelihatan." di samping diorama ruang kerja isometrik dengan Raka dan Ayu](docs/screenshots/landing-hero.png)

**Techcomfest 2027 · Sub-tema 3: Smart Lifestyle & Digital Wellbeing · SDG 3 (Good Health and Well-being)**

Stres tidak kelihatan, tapi tubuh dan kebiasaan kerja yang membawanya kelihatan. Niskala adalah ruang kerja di browser yang membuat sisi tak kasatmata dari kerja di depan layar, yaitu stres dan beban mental, terlihat lewat tanda-tanda yang bisa diukur. Tandanya ada empat: postur dan laju kedip yang dibaca webcam sepenuhnya di perangkat, jeda yang diambil atau dilewati, dan menit yang lewat dari jam tidur.

Niskala menjawab tanda-tanda itu dengan pendar lembut di pinggir layar, bukan pop-up. Aplikasi ini memandu jeda napas satu menit, istirahat mata 20 detik, dan stretching 60 detik. Setiap hari pengguna diminta menilai stresnya sendiri, setiap minggu mengisi WHO-5, lalu data mereka sendiri menunjukkan perbandingan stres di hari yang cukup jeda dan yang tidak.

## Masalah

Sekitar 16% orang dewasa usia kerja hidup dengan gangguan mental (2023). Depresi dan kecemasan saja menghilangkan sekitar 12 miliar hari kerja setiap tahun, setara US$ 1 triliun produktivitas ([WHO, *Mental health at work*](https://www.who.int/news-room/fact-sheets/detail/mental-health-at-work)). Kebanyakan bantuan baru dicari ketika keadaan sudah berat. Padahal di depan layar tanda-tandanya sudah muncul jauh lebih awal: punggung yang makin membungkuk, mata yang lupa berkedip, jeda yang terus dilewati, dan kerja yang molor melewati jam tidur.

## Solusi dan bedanya

- **Hadir saat bekerja.** Niskala berjalan di samping pekerjaan itu sendiri, jadi tidak menunggu penggunanya tumbang dulu baru dibuka.
- **Buktinya dari data sendiri.** Halaman Riwayat menyandingkan stres yang dinilai pengguna tiap sore dengan jeda yang diambil hari itu. Manfaat jeda terlihat di angka milik pengguna sendiri, bukan rata-rata orang lain.
- **Pengingat yang tidak menambah stres.** Tidak ada pop-up atau alarm. Pinggir layar menyala pelan dan padam lagi begitu pengguna kembali tegak.
- **Privat sejak rancangan.** Video tidak pernah keluar dari browser. Menurut UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi, data kesehatan termasuk data pribadi yang bersifat spesifik. Karena itu cek harian dan jawaban WHO-5 hanya disimpan di local storage, tidak pernah dicadangkan, dan coach hanya menerima rata-rata mingguan yang dibulatkan.
- **Tidak menebak emosi.** Niskala sengaja tidak menyimpulkan emosi atau stres dari wajah. Kamera hanya membaca sudut dan kedipan; angka stres hanya berasal dari penilaian pengguna sendiri.

## Identitas visual

Dalam pemikiran Bali, *sekala* adalah dunia yang kelihatan dan *niskala* yang tak kelihatan. Logonya *kawung*, salah satu motif batik tertua: empat kelopak yang juga terbaca sebagai mata, dengan satu kelopak menyala kunyit sebagai hal yang dibuat terlihat oleh Niskala.

Paletnya mengikuti pewarna batik:

- **lontar** krem untuk kertas;
- **soga** cokelat untuk garis;
- **nila** untuk merek dan setiap aksi utama;
- **kunyit** untuk tanda beban.

Tiga pewarna lain membedakan topik: **daun** untuk mata dan hal yang berjalan baik, **mengkudu** untuk waktu di luar meja dan rasa pegal, dan **ungu terong** untuk malam dan pikiran (stres, jeda napas, cek mingguan). Tema gelapnya bernama *malam*. Sudut dibuat tegas dan secukupnya, satu keluarga huruf (Plus Jakarta Sans) dipakai di seluruh halaman, dan semua figur serta objek 3D dibuat sendiri di Blender.

## Tangkapan layar

### Halaman depan

| Coba tanpa kamera | Sehari bareng Niskala |
| --- | --- |
| ![Demo langsung: slider membuat Raka membungkuk, sudut punggung 14° dan pinggir layar menyala](docs/screenshots/landing-demo.png) | ![Ruangan yang tersemat pada adegan "Bungkuk ke depan", diputar seiring scroll](docs/screenshots/landing-story.png) |
| Geser *Bungkukin* atau *Miringin*, dan pendar pinggir layar yang asli ikut menjawab. | Enam sinyal diperankan dalam satu ruangan, dari pagi sampai jam tidur. |

![Bagian privasi di halaman depan: apa yang tetap di perangkat dan apa yang bisa keluar](docs/screenshots/landing-privacy.png)

### Ruang kerja

| Pengaturan awal | Bungkuk ke depan |
| --- | --- |
| ![Langkah pertama pengaturan awal: pilih kamera, timer saja, atau demo, lalu pilih figur](docs/screenshots/onboarding.png) | ![Ruang kerja mode demo: Raka membungkuk, badge "Bungkuk ke depan", pinggir layar menyala kunyit](docs/screenshots/workspace-slouch.png) |
| Kamera, timer saja, atau demo; Raka atau Ayu; jam tidur dan jadwal jeda. | Tampak samping, tampak depan, misi harian, dan pendar lembut sebagai ganti pop-up. |

| Miring ke samping | Tema malam |
| --- | --- |
| ![Tampak depan mencerminkan badan dan kepala yang miring, status menjelaskan kenapa pinggir layar menyala](docs/screenshots/workspace-side-lean.png) | ![Ruang kerja dengan tema gelap malam dan pendar pinggir layar](docs/screenshots/workspace-dark.png) |
| Tampak depan, dicerminkan seperti webcam, menunjukkan badan dan kepala yang miring. | Lontar, Malam, atau ikut sistem. |

### Jeda

| Istirahat mata 20 detik | Stretching 60 detik | Jeda napas satu menit |
| --- | --- | --- |
| ![Istirahat mata: "Lihat jauh" dengan hitungan mundur](docs/screenshots/eye-break.png) | ![Stretching langkah pertama, tarik dagu, dengan klip gerakan dan daftar langkah](docs/screenshots/stretch.png) | ![Jeda napas: logo kawung membesar setiap tarikan napas](docs/screenshots/breathing.png) |

### Cek harian dan mingguan

| Cek pegal dan stres | Kabar mingguan (WHO-5) |
| --- | --- |
| ![Cek harian: leher dan bahu, punggung, mata, dan stres, masing-masing 0 sampai 10](docs/screenshots/checkin.png) | ![Kartu WHO-5 yang menanyakan seberapa sering dalam dua minggu terakhir](docs/screenshots/who5.png) |
| Stres dan pegal dinilai sendiri, tidak pernah dibaca dari wajah. | Lima pertanyaan, skor 0 sampai 100; di bawah 50 kartu menunjuk ke Healing119. |

### Riwayat

![Riwayat dengan data contoh: skor, waktu di layar, jeda, menit lewat jam tidur, dan grafik waktu tegak dan bungkuk per hari](docs/screenshots/riwayat.png)

![Stres dan blok fokus per hari, dengan hari yang semua jedanya diambil diberi lingkaran](docs/screenshots/riwayat-stress.png)

Angka milik pengguna sendiri: stres di hari yang semua jedanya diambil dibandingkan dengan hari lain, blok fokus untuk menunjukkan jeda tidak mengurangi kerja, dan rasa pegal dibandingkan dengan skor postur.

### Privasi

![Halaman privasi: ringkasan dua kolom lalu bagian bernomor seperti dokumen](docs/screenshots/privasi.png)

## Halaman

| Rute | Isi |
| --- | --- |
| `/` | Halaman depan. Hero berupa diorama ruang kerja isometrik yang melayang: *sekala* di atas (Raka bekerja, Ayu stretching) dan *niskala* di bawah (jalur kunyit menurun melewati lapisan warna batik ke kawung yang berpendar). Setelah itu ada demo langsung, masalah dalam angka, kamera depan dan samping, stretching, dan privasi. Setiap bagian bergerak mengikuti scroll: judul tersibak dari atas, kata kunci digaris kunyit, angka statistik menghitung naik, kartu muncul berurutan, dan garis langkah stretching tergambar ke bawah. Ruangan yang tersemat memerankan enam sinyal sambil latar berganti dari pagi ke malam. Semua gerak itu diam bagi pengguna yang memilih mengurangi gerakan. |
| `/app` | Ruang kerja: pengaturan awal, pemantauan, jeda dan jeda napas, misi harian, cek harian, WHO-5 mingguan, mode malam, kepekaan, dan data. |
| `/riwayat` | Ringkasan 7, 14, atau 30 hari: waktu di layar, porsi bungkuk, jeda, menit lewat jam tidur, latihan, dan hari misi penuh. Stres dan blok fokus disandingkan dengan jeda yang diambil, rasa pegal dengan skor. Dua minggu data contoh (`lib/sample.ts`) bisa dimuat saat riwayat masih kosong atau baru beberapa hari. Data contoh digabung di samping data asli tanpa menimpanya, diberi tanda jelas, bisa dihapus tanpa menyentuh data asli, dan tidak pernah dicadangkan. |
| `/privasi` | Apa yang diproses, apa yang disimpan, dan apa yang bisa dicadangkan, disusun seperti dokumen bernomor. |

## Fitur ruang kerja

### Membaca tubuh

- **Kamera depan atau samping.** Webcam laptop di atas layar membaca condong ke depan, miring ke samping, kepala miring, dan kedipan (MediaPipe Face Landmarker). Kamera di samping meja membaca sudut leher dan punggung secara langsung (MediaPipe Pose Landmarker). Kamera samping lebih akurat untuk kepala yang maju, tapi tidak bisa melihat miring ke samping atau kedipan. Setiap posisi punya kalibrasinya sendiri, dan kamera mana pun yang tersambung bisa dipilih. Pratinjau menggambar apa yang ditemukan model, dan titik berwarna merah ketika keluar dari bingkai.
- **Dua tampilan figur.** Tampak samping untuk condong ke depan, tampak depan (dicerminkan seperti webcam) untuk miring dan kepala miring. Saat duduk tegak, Raka atau Ayu membaca sambil mengangguk pelan.
- **Tiga mode.** Kamera (postur dan kedipan), Timer saja (tanpa kamera, jeda terjadwal), dan Demo (slider) untuk mencoba dan presentasi.
- **Cek posisi meja.** Dengan kamera depan, tiga detik cukup untuk memperkirakan:
  - jarak mata ke layar, dari lebar iris yang sekitar 11,7 mm pada hampir semua orang dewasa;
  - apakah layar terlalu rendah atau terlalu tinggi;
  - apakah wajah cukup terang atau membelakangi cahaya.

  Hasilnya berupa skor dan saran perbaikan yang konkret.
- **Deteksi pergi.** Dengan kamera menyala, tidak ada orang di bingkai selama satu menit berarti pengguna sedang pergi dari meja, dan waktu itu tidak dihitung sebagai waktu layar. Pergi 2 menit dihitung sebagai istirahat mata, 5 menit sebagai stretching.

### Mengingatkan tanpa mengganggu

- **Pendar pinggir layar.** Kunyit untuk bungkuk atau jarang berkedip yang bertahan, nila ketika jeda terjadwal tiba. Tidak pernah berupa modal.
- **Jeda terpandu.**
  - Istirahat mata 20 detik (aturan 20-20-20) dan stretching 60 detik, dengan umpan balik sudut kepala dan kedipan langsung dari kamera.
  - Jeda napas satu menit, 5 detik tarik dan 5 detik buang: kawung membesar dan mengecil mengikuti napas, dipandu suara.
- **Blok fokus 25 atau 50 menit.** Mulai dengan `F`. Ketika selesai, stretching datang lewat isyarat biasa, sehingga kerja dan jeda menjadi satu putaran. Riwayat membandingkan blok fokus di hari yang semua jedanya diambil dengan hari lain.
- **Misi harian.** Lima target kecil: tiga istirahat mata, dua stretching, satu jeda napas, satu latihan postur, dan skor 70. Kartu misi adalah satu-satunya tempat memulai rutinitas secara manual.
- **Suara.** Pengingat lisan dalam bahasa Indonesia yang menyebut apa yang bergeser ("Kepalamu maju ke arah layar"), mengumumkan jeda, dan membacakan setiap langkah. Setiap kalimat direkam sekali dengan Gemini TTS dan disajikan sebagai MP3 kecil, jadi tidak ada yang dikirim saat aplikasi berjalan.
- **Jendela kecil (dua monitor).** Jendela Picture-in-Picture yang selalu di atas (Chrome dan Edge 116+), atau popup kecil di browser lain, yang bisa diseret ke monitor kerja. Video kamera dan timer ikut pindah, sehingga pemantauan tetap penuh walau tab utama di belakang.
- **Notifikasi desktop** (opsional), **status di judul tab** ("Bungkuk ke depan · Niskala"), dan **mode malam** yang menghangatkan warna menjelang jam tidur.

### Mengukur dan merefleksikan

- **Skor harian dan rentetan hari.** Skor 0–100 dari waktu tegak (tiga perempat) dan kedipan normal (seperempat), dengan target 70.
- **Cek harian.** Sekali sehari mulai pukul 15.00 atau saat malam tiba, pengguna menilai stres, leher dan bahu, punggung, dan mata, masing-masing 0–10. Riwayat membandingkan stres di hari yang semua jedanya diambil dengan hari kerja lain, dan rasa pegal di hari yang mencapai skor target dengan hari lain.
- **WHO-5 mingguan.** WHO-5 Well-Being Index (WHO, 1998; bebas digunakan) terdiri dari lima pertanyaan tentang dua minggu terakhir dengan skor 0–100. Di bawah 50, batas dari kuesioner itu sendiri, kartu menampilkan Healing119 dari Kemenkes (telepon 119 ekstensi 8, gratis, 24 jam) dengan bahasa sederhana tanpa label diagnosis. Jawabannya tidak pernah dikirim ke mana pun.
- **Coach mingguan.** Atas permintaan, Riwayat mengirim ringkasan 7 hari yang dibulatkan ke `/api/coach`, yang meminta Gemini menyusun satu judul dan tiga saran dalam bahasa Indonesia santai.
  - Prompt-nya melarang menebak penyebab atau menyebut kondisi medis. Rata-rata stres 7 ke atas menambahkan ajakan lembut untuk bicara dengan orang yang dipercaya atau Healing119.
  - Server memeriksa dan menyusun ulang angka sebelum masuk prompt, hanya melayani halaman situs ini, membatasi jumlah permintaan per alamat dan secara total, dan tidak menyimpan apa pun.
  - Pengguna bisa melihat persis apa yang dikirim sebelum meminta.
- **Latihan postur** 2 menit: duduk tegak, tarik dagu, rapatkan tulang belikat, lalu pertahankan sambil bekerja. Kamera menghitung detik tegak.

### Kenyamanan

- **Pintasan keyboard:** `R` stretching, `E` istirahat mata, `L` latihan postur, `N` jeda napas, `F` blok fokus, `M` jendela kecil, `Esc` berhenti (menunda isyarat jeda 5 menit).
- **Kepekaan** Santai, Sedang, atau Ketat, dan **bunyi lonceng** lembut opsional.
- **Data:** semua tersimpan di local storage. Bisa diunduh sebagai JSON, dihapus, atau dicadangkan secara anonim ke Supabase bila pengguna mengizinkan.
- **Bisa dipasang** sebagai aplikasi (web manifest dan ikon), dengan tema yang tidak berkedip saat dimuat.

## Teknologi

| Bagian | Pilihan |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| Gaya | Tailwind CSS 4 dengan token warna batik sendiri; animasi scroll memakai CSS scroll-driven animation tanpa library |
| Visi komputer | MediaPipe Tasks Vision (Face Landmarker dan Pose Landmarker), model dan wasm disajikan dari situs ini sendiri |
| AI | Gemini untuk coach mingguan dan rekaman suara (TTS) |
| Penyimpanan | localStorage; cadangan opsional ke Supabase (auth anonim, Row Level Security) |
| Aset | Blender (figur, ruangan, objek 3D, toon shader), Aseprite; perabot dari Kenney Furniture Kit (CC0) |
| Hosting | Vercel |

## Arsitektur

| Modul | Peran |
| --- | --- |
| `lib/vision.ts` | MediaPipe Face atau Pose Landmarker per bingkai video, sekaligus menggambar titik yang terdeteksi di pratinjau. |
| `lib/signals.ts` | Matematika murni: baseline, postur di empat sumbu (kepala, badan, samping, miring), penghitung kedip, akumulator beban, preset kepekaan, tahap jam tidur. |
| `lib/use-monitor.ts` | Putaran 4 Hz: pergeseran, beban, pendar, isyarat jeda, total sesi, simpan dan sinkron. |
| `lib/insights.ts` | Agregasi per hari untuk Riwayat. |
| `lib/coach.ts`, `app/api/coach/route.ts` | Ringkasan mingguan yang keluar dari perangkat, validasinya, prompt, dan rute yang memanggil Gemini dengan `GEMINI_API_KEY`. |
| `lib/voice.ts` | Setiap kalimat lisan, nama file rekamannya, dan pemutarannya. `pnpm voice` merekam kalimat baru atau yang diubah. |
| `lib/store.ts` | Penyimpanan localStorage untuk `useSyncExternalStore`, ditambah skrip tema sebelum render. |
| `lib/sync.ts` | Cadangan Supabase opsional; SDK baru dimuat setelah pengguna mengizinkan. |
| `lib/privacy.ts` | Daftar apa yang tetap di perangkat dan apa yang bisa keluar, dipakai di halaman depan dan `/privasi`. |
| `components/cast.tsx` | Raka dan Ayu di ruang kerja: 17 bingkai tampak samping dari tegak sampai bungkuk, 17 bingkai tampak depan dari miring kiri ke kanan. |
| `components/story.tsx` | Ruangan yang tersemat di halaman depan dan enam adegannya. |
| `components/ui.tsx`, `ui-client.tsx`, `icons.tsx` | Bagian sistem desain: badge, kartu statistik, meter, cincin progres, switch, kontrol segmen, tab, dialog, toast, dan set ikon satu gaya. |

### Cara kerjanya

- **Kamera samping.** Sudut leher adalah garis bahu ke telinga terhadap garis vertikal, sudut punggung adalah garis pinggul ke bahu. Keduanya diambil dari sisi badan yang titiknya paling terlihat, jadi kamera boleh di kiri atau kanan. Bila meja menutupi pinggul, hanya leher yang dibaca dan status meminta kamera dipindah.
- **Miring ke samping.** Titik tengah sudut mata dibandingkan dengan kalibrasi dalam satuan lebar mata. Titik ini hampir tidak bergerak saat kepala menoleh, jadi melirik monitor kedua tidak dianggap miring.
- **Menengadah.** Pitch kepala dari kamera depan hanya dihitung saat kepala menunduk dari kalibrasi, jadi melihat rak atau monitor yang tinggi tidak dianggap bungkuk.
- **Peredam.** Pergeseran harus melewati ambang kepekaan, beban terkumpul selama 6 sampai 16 detik, dan pendar tetap gelap di 30% pertama. Melirik ponsel sebentar tidak pernah menyalakan pinggir layar.

## Privasi dan keamanan

- Bingkai video dan titik wajah tidak pernah keluar dari tab. Model dan wasm disajikan dari domain ini, tanpa CDN pihak ketiga.
- Cek harian dan WHO-5 adalah data kesehatan: hanya di local storage, tidak pernah dicadangkan, dan coach hanya mendapat rata-rata mingguan yang dibulatkan.
- Tidak ada analitik, skrip iklan, cookie, atau akun.
- Setiap respons membawa header keamanan dari `next.config.ts`:
  - `Permissions-Policy`: kamera hanya untuk situs ini, mikrofon dan lokasi tidak bisa diminta;
  - `Referrer-Policy: no-referrer`;
  - `X-Content-Type-Options: nosniff`;
  - `X-Frame-Options: DENY` dan `frame-ancestors 'none'`.
- Niskala bukan alat medis. Skornya bukan penilaian kondisi mental, dan setiap rujukan mengarah ke tenaga kesehatan atau Healing119.

## Menjalankan

```bash
pnpm install   # juga menyalin wasm MediaPipe ke public/mediapipe
pnpm dev       # http://localhost:3000
pnpm test      # matematika sinyal dan agregasi Riwayat (node:test, tanpa build)
pnpm build     # build produksi
```

Variabel lingkungan:

- `GEMINI_API_KEY` untuk coach mingguan dan rekaman suara, dibaca dari lingkungan atau `.env.local`;
- `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` untuk cadangan opsional (contohnya di `.env.example`).

Tanpa variabel Supabase, opsi cadangan disembunyikan. Di Vercel, `VERCEL_PROJECT_PRODUCTION_URL` menentukan URL kanonis untuk metadata, sitemap, dan robots.txt; `NEXT_PUBLIC_SITE_URL` menimpanya untuk domain sendiri.

### Supabase (opsional)

1. Jalankan `supabase/schema.sql` di SQL editor.
2. Aktifkan **Authentication → Anonymous sign-ins**.
3. Salin `.env.example` ke `.env.local`, isi variabel Supabase, dan atur variabel yang sama di Vercel.

Proyek yang dibuat sebelum latihan postur dan jeda napas dihitung perlu menjalankan `supabase/schema.sql` lagi, karena skrip itu menambahkan kolom `trainings` dan `breaths`.

## Aset 3D

Semua figur, ruangan, dan objek dibuat untuk proyek ini di Blender dengan toon shader tiga pita, garis tepi soga, dan kamera ortografis.

- **Raka dan Ayu** dibuat dengan Tripo Studio, lalu diubah menjadi karakter toon di Blender (`assets/story/characters.py`):
  - mesh disederhanakan dari sekitar 2 juta ke 48 ribu muka;
  - keduanya memakai satu rig dengan nama tulang yang sama, sehingga pose yang sama cocok di kedua tubuh;
  - bobot kulit diambil dari salinan mesh yang di-remesh, karena mesh aslinya tidak kedap.
- **Ruangan** (`assets/story/story.blend`): dinding, jendela, dan jam dibuat manual; perabotnya dari Kenney Furniture Kit (CC0), diwarnai ulang ke palet batik.
  - `animate.py` menggerakkan karakter melewati enam adegan.
  - `render.py` merender ruangan siang dan malam serta bingkai karakter yang transparan (332 bingkai per karakter, sekitar 5,5 MB WebP).
  - `iso.py` merender hero isometrik.
  - `hero.py` merender bingkai slider demo.
  - `exercises.py` merender klip setiap gerakan rutinitas.
- **Objek** (`assets/objects/objects.blend`): logo kawung, webcam, mata, jam pasir, mug, bulan, gembok, dan tanaman, masing-masing disajikan sebagai WebP 9–15 KB dari `public/3d/`.

```bash
cd assets/story
blender -b story.blend --python-expr "exec(open('animate.py').read()); animate('raka'); exec(open('render.py').read()); backgrounds(); actor('raka')"
blender -b story.blend --python hero.py
blender -b story.blend --python iso.py   # tambahkan `-- preview` untuk draf cepat 800 px
```

Hasil render PNG masuk ke `assets/story/render/` (diabaikan git); ubah ke WebP untuk `public/`.

## Pengujian

- **Test unit:** `pnpm test` untuk matematika sinyal dan agregasi Riwayat.
- **Build produksi:** diuji di Chromium dan Firefox, ukuran desktop dan ponsel (Pixel 7 dan lebar 375 px), dengan data dua minggu.
- **Hasil di keempat kombinasi:**
  - tidak ada scroll ke samping;
  - data contoh Riwayat termuat dan bisa dihapus tanpa menghapus cek hari ini;
  - WHO-5 menunggu kelima jawaban dan menampilkan Healing119 di bawah 50;
  - jeda napas berjalan dari `N`;
  - payload coach berisi angka yang dibulatkan;
  - tidak ada error halaman.
- **Tanpa kamera atau izin kamera ditolak:** ruang kerja menampilkan pesan sederhana dan mode Timer tetap berjalan.
- **Belum diuji:** Safari/WebKit.

## Batasan yang diketahui

- Tanpa jendela kecil, pemantauan melambat ke sekitar satu bingkai per detik saat tab tersembunyi, dan laju kedip tidak diukur.
- Popup cadangan (browser tanpa Picture-in-Picture) adalah jendela biasa, jadi bisa tertutup jendela lain.
- Mode malam hanya menghangatkan warna Niskala, bukan seluruh layar.
- Animasi scroll memakai CSS scroll-driven animation. Di browser yang belum mendukungnya (saat ini Firefox), konten langsung tampil tanpa animasi.
