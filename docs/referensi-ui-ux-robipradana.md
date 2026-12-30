# Referensi UI/UX dari new.robipradana.com

Dokumen ini memakai [https://new.robipradana.com/](https://new.robipradana.com/) sebagai sumber utama untuk memoles antarmuka. Isinya konsep, cara mengambil ide, sistem visual, gerak, dan katalog komponen, disusun agar bisa dipakai di repo aplikasi web mana pun.

Situs sumber adalah portofolio interaktif. Dokumen ini mengambil **prinsip, pola, dan keputusan desain**. Aset, kode, foto, dan identitas merek tetap milik pembuatnya.

Tanggal pengamatan: 31 Desember 2026. Nilai di bawah dibaca dari tampilan publik, CSS, dan perilaku halaman. Jika situs sumber berubah, ukur ulang sebelum mengunci token di proyek baru.

---

## Daftar isi

1. [Untuk apa dokumen ini](#1-untuk-apa-dokumen-ini)
2. [Konsep sumber](#2-konsep-sumber)
3. [Cara mengambil ide dari sumber](#3-cara-mengambil-ide-dari-sumber)
4. [Peta halaman sumber](#4-peta-halaman-sumber)
5. [Sistem desain](#5-sistem-desain)
6. [Tipografi](#6-tipografi)
7. [Warna](#7-warna)
8. [Ruang, grid, dan bayangan](#8-ruang-grid-dan-bayangan)
9. [Tombol](#9-tombol)
10. [Kotak, kartu, dan permukaan](#10-kotak-kartu-dan-permukaan)
11. [Slide, pager, dan penampil media](#11-slide-pager-dan-penampil-media)
12. [Navigasi dan chrome](#12-navigasi-dan-chrome)
13. [Animasi dan gerak](#13-animasi-dan-gerak)
14. [Salinan dan nada bahasa](#14-salinan-dan-nada-bahasa)
15. [Aksesibilitas, performa, dan keadaan](#15-aksesibilitas-performa-dan-keadaan)
16. [Adaptasi ke jenis aplikasi](#16-adaptasi-ke-jenis-aplikasi)
17. [Token siap pakai](#17-token-siap-pakai)
18. [Checklist polesan](#18-checklist-polesan)
19. [Yang tidak boleh disalin](#19-yang-tidak-boleh-disalin)
20. [Lampiran pengamatan](#20-lampiran-pengamatan)

---

## 1. Untuk apa dokumen ini

Pakai dokumen ini saat:

- merancang atau merapikan UI aplikasi web;
- menyusun design system baru;
- menilai apakah sebuah layar sudah punya hierarki, umpan balik, dan ritme yang jelas;
- memindahkan kualitas visual dari satu produk ke produk lain tanpa menyalin tampilan mentah.

Hasil yang diharapkan:

- setiap layar punya **satu pekerjaan utama**;
- pengguna bisa **mencoba** hasil kerja di layar;
- komponen punya peran yang tetap: tombol, kotak, slide, label, catatan;
- gerak menjelaskan perubahan keadaan;
- versi sempit disusun ulang agar tetap utuh.

Dokumen ini netral terhadap framework. Contoh token memakai CSS. Implementasi boleh React, Vue, Svelte, atau HTML biasa.

---

## 2. Konsep sumber

### 2.1 Satu kalimat

Situs sumber menempatkan karya di atas **meja kerja yang bisa dicoba**. Pengunjung tidak hanya melihat tangkapan layar. Mereka membuka buku, menggeser perbandingan, memutar halaman, menekan play, dan berpindah antar karya.

Kalimat pembuka situs: _I design it, build it, and ship it._ Janji itu dibuktikan oleh objek yang berfungsi di halaman.

### 2.2 Metafora meja

Di layar lebar, beranda adalah meja biru dengan kisi. Objek di meja mewakili jenis karya:

| Objek di meja       | Jenis karya             | Cara mencoba                            |
| ------------------- | ----------------------- | --------------------------------------- |
| Buku catatan kuning | Identitas dan pengantar | Buka sampul, baca tentang, mulai tur    |
| Ponsel              | Aplikasi                | Geser layar di dalam perangkat          |
| Tablet              | Situs atau CRM          | Geser halaman, atau tarik garis banding |
| Tumpukan cetakan    | Desain visual           | Balik tumpukan                          |
| Buku terbuka        | Dokumen                 | Balik halaman                           |
| Buku sketsa         | Kumpulan desain         | Buka, lalu jelajahi galeri              |
| Monitor             | Video                   | Putar, atau putar dial kuning           |
| Konsol genggam      | Gim                     | Pilih dengan panah, lalu main           |
| Surat dan lampu     | Kontak                  | Nyalakan lampu, kirim email             |

Metafora ini **khusus portofolio**. Untuk aplikasi operasional, ambil pelajarannya: setiap jenis konten mendapat wadah yang sesuai tugasnya. Jangan memaksa dashboard sekolah, CRM, atau panel admin menjadi meja 3D.

### 2.3 Tiga lapisan pengalaman

Sumber selalu menyediakan lebih dari satu cara masuk:

1. **Lapisan cepat.** HTML awal sudah berisi judul, ringkasan, dan tautan. Tanpa JavaScript, isi tetap terbaca.
2. **Lapisan meja.** Di layar lebar dan rasio yang cukup, beranda menjadi perjalanan gulir di atas meja.
3. **Lapisan halaman.** Di layar sempit, gerak berkurang, atau perangkat sentuh, pengalaman yang sama disusun sebagai halaman vertikal. Pada lebar 1440 px dengan `prefers-reduced-motion: reduce`, sumber juga memakai halaman vertikal ini.

Pelajaran untuk aplikasi lain: fitur inti harus tetap jalan jika animasi, kanvas, atau skrip berat gagal.

### 2.4 Setiap karya punya satu pekerjaan

Halaman karya tidak dibuka dengan daftar fitur. Setiap proyek diringkas dalam satu kalimat tugas:

- aplikasi: apa yang bisa dikerjakan tanpa sinyal;
- CRM: siapa yang harus dihubungi berikutnya, dan mengapa;
- situs: terlihat setenang nasihat yang diberikannya;
- gambar produk: menjawab pertanyaan pembeli sebelum checkout;
- dokumen: membuat orang baru mau membuka buku aturan;
- video: menahan perhatian sampai detik terakhir;
- gim: satu aturan main yang langsung bisa dicoba.

Pola ini berlaku di aplikasi lain. Judul layar menjawab tugas pengguna.

### 2.5 Bukti diletakkan di samping klaim

Di studi kasus, angka dan peran tidak berdiri sebagai hiasan. Mereka duduk di samping karya:

- label status seperti _Live_ atau _Web app_;
- fakta singkat: peran, platform, waktu, alat;
- catatan tangan untuk angka yang perlu diingat;
- tangkapan layar yang bisa diperbesar;
- penanda bernomor di atas gambar, terhubung ke catatan di sampingnya.

### 2.6 Nada: percaya diri, konkret, bisa dicoba

Salinan sumber pendek. Tombol menyebut tindakan: _Email Robi_, _See the work_, _Open the book_, _Copy link_. Petunjuk interaksi juga konkret: _Drag the line_, _Flip through the pile_, _Press play, or turn the yellow dial_.

Humor hanya muncul di tempat yang aman, misalnya teks pemuatan. Layar kerja tetap lugas.

### 2.7 Yang membuat sumber terasa mahal

Kualitasnya datang dari konsistensi kecil:

- satu keluarga huruf untuk hampir semua teks;
- satu aksen kuning untuk tindakan dan status aktif;
- kertas hangat di atas bidang biru;
- bayangan berlapis yang membuat objek terasa diletakkan di atas bidang;
- target sentuh yang besar;
- fokus keyboard yang terlihat;
- gerak yang punya arah: maju, mundur, buka, tutup.

---

## 3. Cara mengambil ide dari sumber

Jangan mulai dari “buat seperti situsnya”. Mulai dari pertanyaan desain, lalu ambil pola yang menjawab pertanyaan itu.

### 3.1 Urutan kerja

1. **Tulis tugas layar.** Satu kalimat: pengguna datang untuk melakukan apa.
2. **Pilih jenis permukaan.** Kertas untuk bacaan, perangkat untuk pratinjau produk, tumpukan untuk koleksi, panggung gelap untuk media.
3. **Ambil hierarki teks.** Judul besar, satu kalimat penjelas, label status, lalu tindakan.
4. **Pilih satu tindakan utama.** Tombol terisi untuk tindakan itu. Sisanya tautan atau tombol garis.
5. **Tentukan cara menjelajah.** Pager, tab, tumpukan, atau gulir. Satu mekanisme utama per koleksi.
6. **Tambah gerak hanya jika menjelaskan perpindahan.**
7. **Uji versi sempit, keyboard, dan gerak dikurangi.**
8. **Buang hiasan yang tidak membantu tugas.**

### 3.2 Lembar ekstraksi

Untuk setiap layar sumber yang dijadikan acuan, isi tabel ini sebelum mendesain layar baru.

| Pertanyaan                      | Jawaban yang dicari                     |
| ------------------------------- | --------------------------------------- |
| Apa tugas layar ini?            | Satu pekerjaan utama                    |
| Apa objek utamanya?             | Teks, gambar, formulir, tabel, media    |
| Apa tindakan utamanya?          | Satu tombol yang paling menonjol        |
| Apa yang bisa dicoba?           | Geser, buka, bandingkan, putar, isi     |
| Apa buktinya?                   | Angka nyata, status, contoh, atau hasil |
| Apa yang sekunder?              | Label, catatan, tautan lanjutan         |
| Bagaimana di layar sempit?      | Susunan ulang yang tetap utuh           |
| Bagaimana jika gerak dimatikan? | Isi dan tindakan tetap ada              |

### 3.3 Tiga tingkat pengambilan

**Tingkat 1 — ambil selalu.**  
Hierarki judul, satu tindakan utama, label status, target sentuh, fokus terlihat, kontras, keadaan kosong, dan salinan yang menyebut tindakan.

**Tingkat 2 — ambil jika cocok dengan produk.**  
Kertas di atas bidang berwarna, pager bernomor, penanda di atas gambar, catatan samping, perbandingan sebelum-sesudah, bilah alat mengambang, transisi arah.

**Tingkat 3 — ambil hanya untuk pengalaman merek atau portofolio.**  
Meja interaktif, kursor khusus, stiker yang bisa dikupas, pensil, penggaris, kacamata inspeksi, dial fisik, suara meja, karakter yang mengetik petunjuk.

Aplikasi operasional biasanya berhenti di tingkat 1 dan sebagian tingkat 2.

### 3.4 Cara menerjemahkan pola

| Di sumber             | Terjemahan untuk aplikasi lain                                               |
| --------------------- | ---------------------------------------------------------------------------- |
| Meja biru berkisi     | Latar aplikasi yang tenang, dengan satu bidang kerja yang jelas              |
| Buku catatan kuning   | Kartu sambutan atau panel ringkas di beranda                                 |
| Layar di dalam ponsel | Pratinjau produk di dalam bingkai perangkat, atau tangkapan layar berbingkai |
| Garis banding CRM     | Slider sebelum-sesudah untuk perubahan desain atau data                      |
| Tumpukan cetakan      | Karusel atau tumpukan kartu untuk koleksi visual                             |
| Buku dokumen          | Pembaca halaman untuk PDF, panduan, atau laporan                             |
| Dial monitor          | Kontrol scrub untuk video atau linimasa                                      |
| Bilah bawah           | Navigasi utama yang tetap terlihat                                           |
| Catatan tempel        | Ringkasan angka atau pengingat, jika angkanya nyata                          |
| Dock studi kasus      | Bilah konteks: kembali, posisi dalam daftar, kategori                        |

### 3.5 Uji sebelum mengunci pola

Sebuah pola dari sumber layak dipakai jika lolos empat uji:

- **Uji tugas.** Pola itu mempercepat pekerjaan pengguna.
- **Uji sempit.** Di lebar sekitar 390 px, pola itu masih bisa dipakai dengan ibu jari.
- **Uji diam.** Tanpa animasi, informasi tidak hilang.
- **Uji merek.** Pola itu memakai warna, huruf, dan nada produk tujuan.

---

## 4. Peta halaman sumber

### 4.1 Beranda meja

Layar lebar memuat perjalanan gulir. Gulir menggeser kamera di atas meja. Setiap pemberhentian menampilkan satu objek dan satu keterangan.

Elemen tetap:

- catatan tempel di kanan atas, berisi daftar tugas singkat;
- bilah alat di bawah, untuk pindah adegan, melihat seluruh meja, dan mengatur suara;
- kursor berlabel pada perangkat tetikus.

### 4.2 Beranda halaman

Layar sempit menyusun objek yang sama secara vertikal: judul di dalam kotak pilihan, buku kuning, tentang, lalu karya per bagian. Bilah bawah tetap ada, dengan lima tujuan: About, Featured, Design, Video, dan Contact. Suara duduk di kiri atas. Catatan tugas duduk di kanan atas sebagai tab kecil.

### 4.3 Indeks karya

`/work` mengelompokkan karya menurut jenis. Setiap kelompok menampilkan gambar unggulan di kiri, judul dan satu kalimat tugas di kanan, deret miniatur, dan tombol kertas untuk melihat seluruh kelompok.

### 4.4 Indeks kategori

Contoh: `/work/apps`, `/work/design`.

Pola:

- navigasi kategori di atas, item aktif bergaris kuning;
- judul besar dan satu kalimat;
- saringan jenis dalam bilah gelap, pilihan aktif berwarna kuning;
- satu karya utama besar di kiri, judul dan ringkasan di kanan;
- dinding karya lain di bawahnya.

### 4.5 Studi kasus

Dua susunan utama:

**Lembar studi.** Kertas terang di atas bidang biru. Urutan bacanya: judul, label status, satu kalimat tugas, tindakan utama plus salin tautan, fakta, masalah, keputusan, apa yang dibangun, hasil setelah rilis termasuk tabel sebelum dan sesudah, lalu pelajaran. Setelah lembar selesai, muncul karya terkait dan ajakan kontak. Gambar produk bisa menjorok ke luar lembar. Catatan tempel di sisi lembar menyimpan angka yang perlu diingat.

**Panggung karya.** Gambar besar di satu sisi, teks menempel di sisi lain. Dipakai untuk dokumen, desain, video, dan gim.

Keduanya punya:

- tombol kembali mengambang;
- dock bawah: sebelumnya, posisi `1 of 2`, berikutnya, dan kategori;
- bagian karya terkait;
- ajakan kontak yang sesuai jenis karya.

### 4.6 Pemuatan

Cat pertama sudah bisa dibaca: judul, ringkasan, dan tautan di atas bidang biru, memakai huruf cadangan sampai huruf utama datang. Jika pemuatan selesai cepat, kotak progres tidak muncul. Jika setelah sekitar 650 ms progres masih di bawah 90%, muncul kotak progres gelap dengan kalimat status, bilah kuning, dan persentase. Pada pemuatan lambat, judul juga bisa digambar dulu sebagai sketsa garis, lalu terisi warna. Ini adalah pembuka merek. Aplikasi kerja cukup memakai kerangka yang mengikuti tata letak akhir, dan menampilkan progres hanya jika tunggunya benar-benar terasa.

---

## 5. Sistem desain

### 5.1 Prinsip

1. **Satu bidang, satu tugas.** Setiap layar punya satu elemen dominan.
2. **Coba dulu, baca kemudian.** Jika hasil kerja bisa ditampilkan, tampilkan hasil itu.
3. **Hierarki dari ukuran dan berat huruf.** Warna dipakai untuk makna dan tindakan.
4. **Permukaan mengikuti isi.** Bacaan di atas kertas. Media di atas panggung gelap. Koleksi di atas bidang kerja.
5. **Kontrol dekat dengan objeknya.** Pager ada di dekat karya. Catatan ada di dekat gambar yang dijelaskannya.
6. **Keadaan harus terlihat sebelum hover.** Tombol, tautan, dan baris yang bisa diklik punya bentuk yang sudah terbaca.
7. **Gerak mengikuti arah navigasi.** Maju dan mundur tidak memakai animasi yang sama.
8. **Semuanya bisa diselesaikan dengan keyboard dan sentuhan.**

### 5.2 Kepadatan

Sumber longgar di halaman cerita, dan lebih rapat di kontrol.

- Judul besar memakai tinggi baris di bawah 1.
- Teks isi sekitar 18 px dengan tinggi baris 1.5.
- Kontrol utama setinggi 44–50 px.
- Jarak antar kelompok lebih besar daripada jarak di dalam kelompok.

Untuk aplikasi data yang padat, pertahankan tinggi kontrol dan kejelasan kelompok. Ukuran judul boleh diturunkan, tetapi urutan hierarkinya tetap.

### 5.3 Sudut dan bentuk

| Elemen              | Bentuk yang teramati                          |
| ------------------- | --------------------------------------------- |
| Tombol utama        | Persegi membulat, radius sekitar 9 px         |
| Bilah alat dan dock | Kapsul atau kotak radius sekitar 15 px        |
| Label status        | Kapsul kecil atau kotak radius sekitar 5 px   |
| Tombol pager        | Lingkaran                                     |
| Kertas studi kasus  | Sudut hampir siku, kesan lembar               |
| Catatan tempel      | Kertas dengan sudut terlipat                  |
| Bingkai perangkat   | Mengikuti bentuk ponsel, tablet, atau monitor |

Jangan mencampur terlalu banyak radius dalam satu kelompok kontrol. Satu kelompok memakai satu keluarga bentuk.

---

## 6. Tipografi

### 6.1 Keluarga huruf di sumber

| Peran               | Huruf di sumber                                   | Cadangan yang aman                                         |
| ------------------- | ------------------------------------------------- | ---------------------------------------------------------- |
| Antarmuka dan judul | Mona Sans Variable, bobot 200–900, lebar 75%–125% | `system-ui`, `Segoe UI`, sans-serif                        |
| Catatan tangan      | Covered By Your Grace                             | huruf tulis lain, atau teks biasa jika catatan tidak wajib |

Huruf variabel dipakai untuk dua hal: judul yang rapat dan lebar, serta kontrol yang mengubah lebar dan bobot judul di meja. Untuk aplikasi biasa, dua atau tiga bobot sudah cukup: 450–500 untuk isi, 650 untuk label, 760–820 untuk judul.

Jangan menyalin berkas huruf dari situs sumber. Pakai huruf berlisensi yang setara, lalu kunci bobot dan lebarnya di token.

### 6.2 Peran teks

| Peran        | Ciri di sumber                                                                                        | Pakai untuk                               |
| ------------ | ----------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| Display      | Sangat besar, rapat, tracking negatif sekitar -0.045em sampai -0.055em, tinggi baris sekitar 0.9–0.95 | Judul halaman, judul karya                |
| Judul bagian | Besar, rapat, bobot sekitar 760–790                                                                   | Bagian dalam studi kasus                  |
| Lead         | Sekitar 20–26 px, tinggi baris sekitar 1.35                                                           | Satu kalimat tugas di bawah judul         |
| Isi          | 18–18.5 px, tinggi baris 1.45–1.6                                                                     | Paragraf                                  |
| Label        | 15–17 px, bobot 560–680                                                                               | Status, kategori, navigasi                |
| Mikro        | 12–14 px                                                                                              | Ukuran, waktu, keterangan teknis          |
| Tangan       | Catatan miring, warna tinta di atas kertas merah muda                                                 | Anotasi singkat, angka yang perlu diingat |
| Angka tabel  | `tabular-nums`                                                                                        | Hitung mundur, ukuran, posisi `1 of 8`    |

### 6.3 Skala yang teramati

Nilai ini adalah hasil pengamatan. Proyek tujuan boleh menyesuaikannya dengan merek sendiri.

| Peran              | Desktop                                                | Sempit                                              |
| ------------------ | ------------------------------------------------------ | --------------------------------------------------- |
| Judul beranda meja | sekitar 138 px, bobot 850, tinggi baris sekitar 127 px | sekitar 46–118 px, mengikuti lebar dan tinggi layar |
| Judul adegan meja  | sekitar 62 px, bobot 790                               | mengikuti susunan halaman                           |
| Judul indeks       | sangat besar, sekitar 52–108 px                        | sekitar 42–62 px                                    |
| Judul studi kasus  | sekitar 42–88 px, bobot sekitar 780 di atas kertas     | sekitar 42–72 px                                    |
| Judul bagian       | sekitar 28–35 px                                       | tetap besar, tetapi tidak menyaingi judul halaman   |
| Isi                | 18 px, tinggi baris sekitar 27 px                      | 18 px                                               |
| Tombol             | 18–20 px, bobot sekitar 650                            | 16–18 px                                            |
| Dock dan bilah     | 16 px, bobot sekitar 560                               | 14–15 px                                            |

### 6.4 Aturan susun teks

- Judul memakai `text-wrap: balance`.
- Paragraf memakai `text-wrap: pretty`.
- Baris isi dijaga sekitar 38–62 karakter jika teksnya panjang.
- Label status duduk di samping atau tepat di bawah judul.
- Satu istilah untuk satu konsep di seluruh produk.
- Tombol menyebut tindakan dan objeknya.
- Angka yang berubah memakai lebar angka tetap agar tata letak tidak bergeser.

### 6.5 Kapan memakai huruf tangan

Huruf tangan di sumber menandai suara manusia: catatan, daftar di buku, angka di kertas tempel. Di aplikasi lain, pakai hanya untuk anotasi singkat. Jangan memakai huruf tangan untuk label formulir, tabel, navigasi, atau pesan kesalahan.

---

## 7. Warna

### 7.1 Token sumber

| Token         | Nilai               | Peran                                        |
| ------------- | ------------------- | -------------------------------------------- |
| `--mat`       | `#1f4fd8`           | Bidang utama, latar halaman karya            |
| `--deep`      | `#173fb4`           | Biru lebih dalam, bayangan bidang            |
| `--yellow`    | `#f8c23e`           | Aksen tindakan, status aktif, fokus, progres |
| `--paper`     | `#f6f2e9`           | Kertas hangat                                |
| kertas terang | `#fbfaf6`           | Lembar studi kasus dan cetakan               |
| `--ink`       | `#17181a`           | Teks utama, tombol gelap, bilah alat         |
| `--pink`      | `#ffb3c7`           | Catatan tempel                               |
| `--fig`       | `#0d99ff`           | Garis inspeksi dan kotak petunjuk            |
| `--name`      | `#0071d6`           | Label kursor                                 |
| `--soft`      | `#5b594f`           | Teks sekunder di atas kertas                 |
| putih         | `#ffffff`           | Teks di atas biru, tombol terang             |
| kisi          | putih sekitar 8–22% | Garis bantu di bidang biru                   |

`theme-color` situs adalah `#1f4fd8`.

### 7.2 Cara warna bekerja

- **Biru** adalah panggung. Ia menyatukan halaman karya.
- **Kertas** adalah tempat membaca. Teks panjang tidak diletakkan langsung di atas biru jika butuh konsentrasi.
- **Tinta** adalah teks dan kontrol utama di atas kertas.
- **Kuning** menandai tindakan penting, pilihan aktif, dan fokus.
- **Merah muda** menandai catatan.
- **Putih transparan** membuat garis kisi, pemisah, dan tombol kaca di atas biru.

### 7.3 Aturan pakai warna di proyek lain

Ganti nilai merek, pertahankan perannya.

| Peran         | Syarat                                                                                             |
| ------------- | -------------------------------------------------------------------------------------------------- |
| Bidang        | Cukup gelap atau cukup tenang agar kertas dan teks putih terbaca                                   |
| Kertas        | Lebih terang dari bidang, dengan teks tinta yang lolos kontras                                     |
| Aksen         | Dipakai hemat: tindakan utama, item aktif, fokus                                                   |
| Status        | Warna status terpisah dari aksen merek jika produk sudah punya makna sukses, peringatan, dan galat |
| Teks sekunder | Lebih redup dari teks utama, tetap terbaca                                                         |

Fokus di sumber memakai garis kuning 3 px dengan jarak 3 px. Pada tombol kertas di halaman karya, cincin itu terlihat sebagai garis kuning di luar tepi tombol. Pertahankan ketebalan dan jarak itu meskipun warna fokus diganti.

Jika pengguna meminta transparansi dikurangi, permukaan kaca sumber menjadi biru padat dan blur dimatikan. Proyek lain perlu cadangan yang sama: kontrol tetap terbaca tanpa blur.

### 7.4 Kontras

Pasangan yang perlu dijaga:

- teks putih di atas biru `#1f4fd8`;
- teks tinta di atas kertas;
- teks tinta di atas kuning;
- teks putih di atas bilah tinta;
- teks sekunder di atas kertas.

Jangan menaruh teks abu tipis di atas biru. Keterangan di halaman karya sumber tetap putih atau biru sangat muda.

---

## 8. Ruang, grid, dan bayangan

### 8.1 Grid

Sumber memakai kisi sebagai tekstur bidang.

- Kisi besar sekitar 80–100 px.
- Kisi kecil di antaranya pada beberapa halaman.
- Tepi halaman karya sekitar 20 px di layar sempit, dan sekitar 88–112 px di layar sangat lebar.
- Lebar baca studi kasus dibatasi. Gambar boleh lebih lebar dari kolom teks.

Untuk aplikasi formulir dan tabel, kisi dekoratif tidak wajib. Yang wajib adalah perataan: tepi kiri yang sama, jarak kelompok yang konsisten, dan kontrol bersaudara dengan tinggi yang sama.

### 8.2 Irama jarak

Pola yang bisa dipakai ulang:

- 4 / 8 px untuk detail di dalam kontrol;
- 12 / 16 px untuk jarak isi kartu;
- 24 / 32 px untuk jarak antar blok;
- 48 px ke atas untuk pergantian bagian.

Letakkan padding di wadah, bukan di setiap anak, kecuali anak itu memang kartu terpisah.

### 8.3 Bayangan

Sumber jarang memakai satu bayangan kabur. Objek kertas memakai beberapa lapis:

1. garis tipis agar tepi tetap tajam;
2. bayangan dekat yang pendek;
3. bayangan jauh yang lebih lebar dan lebih lembut.

Contoh peran:

- lembar kertas terasa diletakkan di atas meja;
- bilah alat mengambang terpisah dari bidang;
- tombol kaca punya kilau tepi dalam.

Di aplikasi padat, cukup satu bayangan dekat plus garis tepi. Bayangan besar disimpan untuk dialog, dock, dan kartu yang memang mengambang.

### 8.4 Kemiringan

Beberapa objek sumber sedikit miring: catatan, kartu identitas, cetakan. Kemiringan itu menandai benda di meja. Di aplikasi kerja, kemiringan hanya untuk ilustrasi atau catatan opsional. Tabel, formulir, dan navigasi tetap tegak.

---

## 9. Tombol

Sumber memisahkan tombol menurut **berat tindakan**.

### 9.1 Jenis tombol

| Jenis      | Tampilan di sumber                                             | Kapan dipakai                                                        | Hover yang teramati                          |
| ---------- | -------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------- |
| Tinta      | Latar `#17181a`, teks putih, radius 9 px, tinggi minimum 50 px | Tindakan utama di atas kertas atau buku                              | Latar menjadi biru bidang                    |
| Kertas     | Latar putih, teks tinta                                        | Tindakan utama di atas bidang biru, atau tindakan di sampul          | Latar menjadi kuning                         |
| Kuning     | Latar `#f8c23e`, teks tinta                                    | Tindakan utama di panggung karya, misalnya buka situs atau buka buku | Latar menjadi putih                          |
| Garis      | Transparan, cincin dalam 2 px warna tinta                      | Tindakan kedua yang tetap penting                                    | Terisi tinta, teks putih                     |
| Teks       | Tanpa kotak, sering bergaris bawah                             | Tindakan ringan: salin tautan, lihat lainnya                         | Warna menjadi kuning di atas biru            |
| Ikon bulat | Lingkaran 44–52 px                                             | Kembali, tutup, sebelumnya, berikutnya, suara                        | Latar menjadi putih atau kuning              |
| Bilah      | Tombol di dalam kapsul gelap atau terang                       | Navigasi, saringan, alat                                             | Latar putih transparan; aktif menjadi kuning |
| Magnet     | Tombol yang sedikit tertarik ke kursor                         | Hanya di pengalaman merek                                            | Jangan dipakai di formulir kerja             |

Tinggi minimum yang aman untuk diadopsi: **44 px**. Sumber memakai 44 px untuk banyak kontrol ikon, dan 48–50 px untuk tombol teks.

### 9.2 Isi tombol

- Ikon dan label boleh bersama jika ikon memperjelas tindakan.
- Ikon saja hanya untuk tindakan yang sudah baku: kembali, tutup, putar, sebelumnya, berikutnya. Tetap beri nama aksesibel.
- Setelah menyalin email atau tautan, label berubah sebentar menjadi _Copied_, lalu kembali. Status itu juga diumumkan ke pembaca layar.
- Tombol nonaktif tetap terlihat, dengan kontras yang lebih rendah, dan tidak bisa diklik.

### 9.3 Hierarki dalam satu pandangan

Satu pandangan punya satu tombol terisi yang paling kuat.

Contoh dari sumber:

- di sampul buku: _Email Robi_ adalah tombol tinta; _Take the tour_ adalah teks dengan panah;
- di studi kasus: tombol kuning untuk membuka hasil, tautan teks untuk menyalin tautan;
- di dock: panah adalah kontrol jelajah.

### 9.4 Keadaan tombol

Setiap tombol perlu keadaan berikut:

| Keadaan         | Perilaku                                                             |
| --------------- | -------------------------------------------------------------------- |
| Diam            | Bentuk dan label sudah menjelaskan tindakan                          |
| Hover           | Perubahan warna atau latar, tanpa menggeser tata letak               |
| Tekan           | Sedikit mengecil, sekitar 0.93–0.96, pada kontrol bulat              |
| Fokus           | Garis kuning 3 px, jarak 3 px                                        |
| Aktif / dipilih | Latar kuning dan teks tinta, atau garis bawah kuning                 |
| Nonaktif        | Opacity turun, kursor tidak lagi menunjuk aksi                       |
| Sibuk           | Label berubah menjadi status yang jujur, lebar tombol tidak meloncat |

### 9.5 Yang diterjemahkan ke aplikasi formulir

- Primer: simpan, kirim, buat. Satu per pandangan.
- Sekunder: batal, kembali, pratinjau.
- Bahaya: hapus. Jangan memakai kuning merek untuk hapus jika kuning sudah berarti tindakan utama.
- Teks: tindakan jarang, seperti salin atau unduh.
- Jangan memakai tombol magnet, kursor khusus, atau hover yang mengandalkan tetikus saja.

---

## 10. Kotak, kartu, dan permukaan

Sumber tidak memakai satu kartu serbaguna. Setiap kotak punya tugas.

### 10.1 Katalog permukaan

| Nama kerja        | Ciri                                              | Isi yang cocok                        | Adaptasi aplikasi                                |
| ----------------- | ------------------------------------------------- | ------------------------------------- | ------------------------------------------------ |
| Lembar studi      | Kertas terang, bayangan berlapis, padding longgar | Cerita, keputusan, fakta              | Halaman detail, artikel, pengaturan yang panjang |
| Panggung media    | Gambar besar, teks di samping atau di bawah       | Karya visual, video, dokumen          | Pratinjau berkas, galeri, laporan                |
| Bingkai perangkat | Layar di dalam ponsel, tablet, atau monitor       | Produk yang hidup di perangkat itu    | Demo aplikasi, pratinjau situs                   |
| Kartu cetak       | Kertas dengan foto dan bayangan                   | Satu karya visual                     | Kartu katalog, kartu template                    |
| Tumpukan          | Beberapa lembar saling menumpuk                   | Koleksi yang dijelajahi satu per satu | Antrean tinjauan, set gambar                     |
| Buku              | Dua halaman, bisa dibalik                         | Dokumen berurutan                     | Panduan, handbook, laporan halaman               |
| Catatan tempel    | Kertas merah muda, sedikit miring, huruf tangan   | 2–4 fakta singkat                     | Ringkasan status, jika datanya nyata             |
| Surat             | Kertas putih, judul, satu paragraf, tindakan      | Kontak atau konfirmasi                | Panel bantuan, ajakan dukungan                   |
| Kaca              | Latar transparan, blur, tepi terang               | Kontrol di atas media                 | Kontrol pemutar, tombol di atas gambar           |
| Bilah tinta       | Kapsul gelap, tombol di dalamnya                  | Navigasi dan saringan                 | Tab, filter, toolbar                             |
| Label             | Kapsul kecil, latar tinta atau kuning             | Status dan jenis                      | Status alur kerja                                |
| Kotak fakta       | Label kecil di atas, nilai tebal di bawah         | Peran, waktu, platform                | Metadata detail                                  |
| Dialog media      | Latar gelap penuh layar                           | Memperbesar gambar                    | Lightbox                                         |
| Pemutar           | Bingkai gelap, tombol play bulat                  | Video atau gim                        | Pratinjau media                                  |

### 10.2 Aturan kotak

- Satu kotak, satu tugas.
- Judul kotak menjelaskan isi.
- Jika seluruh kartu bisa diklik, seluruh permukaannya menjadi target, dan ada isyarat yang terlihat sebelum hover. Di sumber, kartu gambar mendapat cincin kuning saat fokus atau hover.
- Jangan menumpuk garis. Pilih salah satu: latar berbeda, garis tipis, atau bayangan.
- Kartu bersaudara punya padding, radius, dan tinggi tindakan yang sama.
- Gambar di dalam kartu memakai rasio yang tetap agar daftar tidak meloncat saat gambar datang.

### 10.3 Label dan status

Di sumber, status tampil sebagai kapsul pendek:

- latar tinta, teks putih, untuk jenis atau status utama;
- teks biasa di sebelahnya untuk jenis kedua.

Pakai label hanya jika membantu memilih atau bertindak. Status bawaan yang selalu sama tidak perlu lencana di setiap baris.

### 10.4 Catatan dan penanda

Studi kasus visual memakai dua lapis yang saling terhubung:

- penanda bernomor di atas gambar;
- daftar catatan di samping, nomor yang sama.

Memilih salah satu akan menyorot pasangannya. Di layar sempit, daftar catatan tetap ada meskipun penanda di gambar lebih sulit dipakai.

Ini pola yang kuat untuk onboarding, tinjauan desain, dan penjelasan laporan. Nomornya merujuk ke bagian yang sedang dibahas, dan hanya muncul jika memang ada beberapa titik yang perlu dijelaskan.

### 10.5 Kotak fakta

Fakta disusun sebagai daftar definisi:

- label kecil dengan ikon yang sesuai makna;
- nilai yang lebih tebal di bawahnya;
- dua atau tiga kolom di layar lebar;
- satu atau dua kolom di layar sempit.

Pakai hanya fakta yang membantu keputusan: peran, waktu, cakupan, status. Jangan mengisi kotak fakta dengan angka hiasan.

### 10.6 Keadaan kotak

| Keadaan  | Tampilan                                                                                  |
| -------- | ----------------------------------------------------------------------------------------- |
| Memuat   | Kerangka mengikuti bentuk akhir kotak                                                     |
| Kosong   | Satu kalimat tentang apa yang akan muncul, plus tindakan jika pengguna bisa menambah data |
| Galat    | Pesan di dalam kotak yang gagal, dengan cara mencoba lagi                                 |
| Terpilih | Cincin aksen atau latar terpilih, tanpa mengubah berat huruf sampai menggeser teks        |
| Nonaktif | Isi tetap terbaca, tindakan di dalamnya tidak aktif                                       |

---

## 11. Slide, pager, dan penampil media

Sumber memakai beberapa mekanisme jelajah. Masing-masing cocok untuk jenis isi yang berbeda.

### 11.1 Pager bernama

Dipakai saat satu perangkat menampilkan beberapa karya berurutan.

Bagian-bagiannya:

- tombol bulat sebelumnya dan berikutnya;
- nama karya yang sedang tampil;
- garis progres pendek, satu garis per item;
- garis aktif lebih panjang, dan bisa terisi mengikuti waktu jika ada putar otomatis.

Aturan adopsi:

- tampilkan posisi, misalnya nama atau `2 of 8`;
- panah kiri dan kanan keyboard memindahkan item, kecuali fokus sedang di kolom isian;
- di perangkat sentuh, sediakan geser;
- jangan memutar otomatis di aplikasi kerja kecuali pengguna memintanya.

### 11.2 Slide di dalam layar

Di dalam bingkai ponsel, gambar bergeser horizontal. Ada zona ketuk kiri dan kanan. Di atas layar ada garis progres seperti cerita.

Cocok untuk tur singkat. Tidak cocok untuk tabel atau formulir.

### 11.3 Tumpukan

Cetakan atau halaman ditumpuk. Tindakan berikutnya mengambil lembar teratas. Cocok untuk koleksi visual yang urutannya tidak harus dibandingkan berdampingan.

### 11.4 Buku dan balik halaman

Dokumen dibuka sebagai buku. Ada bilah bawah: sebelumnya, nomor halaman, berikutnya, dan tutup. Di layar sempit, buku menjadi satu halaman yang bisa digeser.

Cocok untuk panduan berurutan. Untuk dokumen yang perlu dicari, tetap sediakan daftar isi.

### 11.5 Perbandingan geser

Dua gambar ditumpuk. Garis vertikal memisahkan sebelum dan sesudah. Pegangan kuning di tengah garis. Label _Before_ dan _After_ muncul di sudut.

Sediakan juga input rentang agar bisa digerakkan dengan keyboard. Jangan mengandalkan seret saja.

### 11.6 Gulir di dalam bingkai

Halaman situs yang panjang ditampilkan di dalam tablet. Pengguna menggulir di dalam bingkai. Ada ibu jari gulir tipis di sisi kanan.

Aturan: gulir di dalam tidak boleh mencuri gulir halaman, kecuali penunjuk memang sedang di atas bingkai itu.

### 11.7 Pemutar video dan gim

- Poster diam sampai pengguna menekan play.
- Tombol play bulat, besar, di tengah.
- Kontrol muncul saat dibutuhkan, lalu menyingkir saat sedang diputar dan penunjuk diam.
- Waktu memakai angka tabular.
- Gim yang butuh tetikus mengatakan dengan jujur jika perangkat saat ini tidak bisa memainkannya.

### 11.8 Lightbox

Gambar bisa diperbesar ke layar penuh.

Yang perlu ada:

- tutup;
- sebelumnya dan berikutnya;
- posisi;
- keterangan singkat;
- deret miniatur;
- geser untuk pindah;
- cubit atau klik untuk memperbesar jika gambarnya detail.

### 11.9 Transisi antar karya

Saat berpindah ke karya berikutnya, sumber menggerakkan gambar keluar ke satu arah dan memasukkan gambar baru dari arah sebaliknya. Teks menyusul sebentar kemudian. Arah mengikuti tombol yang ditekan: berikutnya atau sebelumnya.

Saat gerak dikurangi, perpindahan menjadi langsung.

### 11.10 Memilih mekanisme

| Isi                           | Mekanisme                             |
| ----------------------------- | ------------------------------------- |
| Beberapa layar produk         | Pager atau slide                      |
| Banyak gambar setara          | Dinding kartu, lalu lightbox          |
| Dokumen berurutan             | Buku atau pembaca halaman             |
| Perubahan sebelum dan sesudah | Garis banding                         |
| Halaman situs yang panjang    | Bingkai yang bisa digulir             |
| Video                         | Poster, play, kontrol yang menyingkir |
| Daftar kerja                  | Tabel atau daftar                     |

---

## 12. Navigasi dan chrome

### 12.1 Navigasi sumber

| Kontrol          | Letak                   | Tugas                                    |
| ---------------- | ----------------------- | ---------------------------------------- |
| Bilah bawah meja | Tengah bawah            | Pindah adegan, lihat seluruh meja, suara |
| Catatan tugas    | Kanan atas              | Loncat ke bagian                         |
| Kembali          | Kiri atas               | Keluar dari studi kasus atau indeks      |
| Dock karya       | Tengah bawah            | Sebelumnya, posisi, berikutnya, kategori |
| Tab kategori     | Atas indeks             | Pindah jenis karya                       |
| Saringan         | Di bawah judul kategori | Menyempitkan jenis                       |

### 12.2 Aturan navigasi yang bisa dibawa

- Kontrol yang sama tetap di tempat yang sama.
- Halaman dalam punya jalan kembali yang jelas.
- Posisi dalam daftar terlihat: `1 of 5`.
- Kategori atau tab yang aktif terlihat tanpa harus mengingat klik sebelumnya.
- Di layar sempit, navigasi utama boleh pindah ke bawah, dengan tinggi sentuh yang cukup dan ruang aman perangkat.
- Saat pengguna menggulir turun, chrome yang tidak dibutuhkan boleh menyingkir. Saat menggulir naik, chrome kembali.

### 12.3 Tautan

- Tautan di dalam teks memakai garis bawah yang tidak menempel ke huruf.
- Tautan luar yang penting memakai ikon panah keluar, dan tetap punya label teks.
- Seluruh baris daftar boleh menjadi tautan jika judulnya jelas.

### 12.4 Kursor dan petunjuk

Di perangkat tetikus, sumber mengganti kursor dan menampilkan label singkat di dekat penunjuk: _Drag_, _Open_, _Play_, _Turn the page_. Label itu menjelaskan objek sebelum diklik.

Di aplikasi lain, terjemahan yang aman adalah:

- kursor yang sesuai: tautan, teks, seret, perbesar;
- teks bantuan singkat di dekat kontrol yang tidak baku;
- tooltip untuk ikon yang berdiri sendiri.

Jangan mengganti kursor sistem di aplikasi operasional kecuali ada alasan tugas yang kuat.

---

## 13. Animasi dan gerak

Gerak di sumber menjelaskan **dari mana sesuatu datang** dan **apa yang baru saja berubah**.

### 13.1 Jenis gerak

| Jenis               | Contoh di sumber                              | Durasi yang teramati             | Pakai di aplikasi lain       |
| ------------------- | --------------------------------------------- | -------------------------------- | ---------------------------- |
| Umpan balik kontrol | Hover warna, tekan mengecil                   | 150–300 ms                       | Ya                           |
| Masuk keterangan    | Teks bergeser sekitar 26 px dan memudar masuk | sekitar 420 ms                   | Ya, untuk ganti panel        |
| Ganti slide         | Geser vertikal atau horizontal penuh          | sekitar 450–540 ms               | Ya, jika arahnya jelas       |
| Angkat objek        | Kartu naik sedikit dan bayangan menguat       | 250–350 ms                       | Ya, hemat                    |
| Buka buku           | Sampul berputar                               | sekitar 1.25 s di halaman sempit | Hanya untuk pembaca dokumen  |
| Kamera meja         | Gulir menggeser dan memperbesar bidang        | mengikuti gulir                  | Tidak untuk aplikasi kerja   |
| Progres             | Bilah kuning, garis pager                     | mengikuti proses                 | Ya                           |
| Tulis teks          | Petunjuk muncul huruf demi huruf              | mengikuti panjang teks           | Jarang; jangan menunda tugas |
| Ledakan kecil       | Bentuk sederhana saat menempel stiker         | sekitar 520–760 ms               | Tidak perlu                  |
| Kilau muat          | Sapuan cahaya saat galeri terbuka             | mengikuti progres                | Boleh diganti kerangka biasa |

### 13.2 Kurva

Sumber sering memakai kurva yang sedikit melewati tujuan, lalu kembali. Pada pager dan tombol magnet, kurva yang teramati adalah `cubic-bezier(.2, 1.7, .4, 1)` selama sekitar 0.55 detik. Kesannya hidup, tetapi tidak kacau.

Untuk aplikasi kerja, pakai kurva yang lebih tenang:

- masuk: `cubic-bezier(0.2, 0.9, 0.3, 1)`;
- keluar: `cubic-bezier(0.4, 0, 1, 1)`;
- kontrol: `ease` atau `cubic-bezier(0.2, 0, 0, 1)`.

Simpan pantulan kecil untuk pengalaman merek, pembuka, atau mainan. Jangan memantulkan dialog konfirmasi, menu, atau baris tabel.

### 13.3 Arah

- Berikutnya: isi lama keluar ke kiri, isi baru masuk dari kanan.
- Sebelumnya: arah sebaliknya.
- Buka: objek datang dari tempat asalnya.
- Tutup: objek kembali ke tempat asalnya.
- Gulir halaman panjang: jangan menganimasikan setiap bagian. Cukup tampilkan.

### 13.4 Gerak yang mengikuti pengguna

Beberapa gerak sumber tidak berjalan sendiri. Pengguna yang mengendalikan:

- menyeret judul;
- menarik garis banding;
- memutar dial;
- menggulir di dalam bingkai;
- membalik halaman.

Gerak semacam ini lebih aman daripada animasi otomatis, karena pengguna bisa berhenti kapan saja.

### 13.5 Gerak dikurangi

Sumber menghormati `prefers-reduced-motion: reduce`:

- durasi transisi dan animasi dipangkas hampir sampai nol;
- transisi slide dan keterangan dimatikan;
- pengalaman meja yang berat diganti halaman vertikal, termasuk di layar lebar;
- bilah bawah menjadi lima tujuan halaman, tanpa tombol seluruh meja dan suara.

Setiap proyek baru harus melakukan hal yang sama. Informasi tidak boleh hanya ada di dalam animasi.

### 13.6 Larangan gerak

- Jangan menganimasikan lebar, tinggi, atau berat huruf jika itu menggeser teks di sekitarnya.
- Jangan memakai denyut terus-menerus untuk hiasan.
- Jangan menunda kemunculan tombol utama demi animasi pembuka.
- Jangan memutar karusel sendiri di layar kerja.
- Jangan membuat pemuatan palsu yang lebih lama dari proses sebenarnya.

### 13.7 Resep gerak minimal untuk aplikasi

```css
:root {
  --motion-fast: 160ms;
  --motion-base: 240ms;
  --motion-panel: 420ms;
  --ease-out: cubic-bezier(0.2, 0.9, 0.3, 1);
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 10ms !important;
    transition-duration: 10ms !important;
  }
}
```

Pakai `--motion-fast` untuk warna dan latar. Pakai `--motion-panel` untuk panel yang masuk. Jangan menambah durasi hanya agar terasa “halus”.

---

## 14. Salinan dan nada bahasa

### 14.1 Suara sumber

- Kalimat pendek.
- Subjek dan tindakan jelas.
- Satu karya, satu janji.
- Petunjuk interaksi menyebut gerakan yang harus dilakukan.
- Angka disertai konteks dan waktu jika angkanya bisa berubah.

### 14.2 Pola kalimat yang bisa dipakai ulang

| Tempat   | Pola                                     | Contoh peran                                   |
| -------- | ---------------------------------------- | ---------------------------------------------- |
| Judul    | Hasil atau nama yang dikenali            | Nama produk, nama layar                        |
| Lead     | Satu kalimat tugas                       | Apa yang bisa diselesaikan di sini             |
| Tombol   | Kerja + objek                            | Simpan draf, Buka laporan                      |
| Petunjuk | Gerakan + objek                          | Geser untuk melihat layar berikutnya           |
| Kosong   | Apa yang akan ada di sini                | Belum ada permintaan. Buat permintaan pertama. |
| Galat    | Apa yang gagal + apa yang bisa dilakukan | Laporan gagal dimuat. Coba lagi.               |
| Sukses   | Apa yang sudah terjadi                   | Tautan tersalin                                |

### 14.3 Nada menurut jenis produk

| Produk                | Nada                                    |
| --------------------- | --------------------------------------- |
| Portofolio atau merek | Boleh lebih hangat, tetap konkret       |
| Aplikasi operasional  | Lugas, tenang, tanpa slogan             |
| Alat internal         | Singkat, memakai istilah kerja pengguna |
| Pendidikan            | Jelas, sabar, tanpa merendahkan         |

Sumber sendiri menjadi lebih tenang di studi kasus daripada di meja. Tiru perbedaan itu: halaman kerja lebih hemat kata daripada halaman cerita.

### 14.4 Yang dijaga

- Jangan mengulang fakta yang sama di judul, lead, dan kartu.
- Jangan memakai label hiasan yang tidak membantu tindakan.
- Jangan mengarang metrik.
- Jika data contoh dipakai, katakan bahwa data itu contoh.
- Tombol tidak memakai kata umum seperti _Submit_ jika tindakan yang lebih tepat tersedia.

---

## 15. Aksesibilitas, performa, dan keadaan

### 15.1 Aksesibilitas yang teramati

- Fokus keyboard memakai garis kuning yang tebal dan terpisah dari tepi kontrol.
- Banyak kontrol ikon berukuran 44 px atau lebih.
- Nama aksesibel ada pada tombol ikon: kembali, tutup, putar, suara.
- Status salin diumumkan lewat wilayah status.
- Gambar karya punya teks alternatif.
- Dialog dan pemutar bisa ditutup.
- Halaman karya bisa dijelajahi dengan panah keyboard, selama fokus tidak berada di kolom isian atau pemutar.
- Ada versi baca untuk pengunjung tanpa JavaScript.

### 15.2 Syarat minimum untuk proyek baru

- Semua tindakan bisa dicapai dengan keyboard.
- Urutan fokus mengikuti urutan baca.
- Fokus tidak tertutup bilah tetap.
- Target sentuh minimal 44 × 44 px.
- Teks isi lolos kontras.
- Informasi tidak hanya disampaikan lewat warna.
- Gerak dikurangi dihormati.
- Formulir punya satu label yang jelas, dan pesan galat di dekat kolomnya.
- Media yang bergerak tidak mulai bersuara sendiri.

### 15.3 Performa

Sumber memuat pengalaman berat secara bertahap:

- HTML awal sudah berguna;
- berkas yang dibutuhkan rute itu diunduh lebih dulu;
- gambar meja memakai ukuran yang lebih kecil di layar sempit;
- modul berat seperti pemutar, buku, dan gim dimuat saat adegannya dekat;
- progres pemuatan mengikuti berkas yang benar-benar dibutuhkan halaman itu.

Untuk aplikasi biasa:

- kirim kerangka yang sama dengan tata letak akhir;
- muat gambar di bawah lipatan secara malas;
- jangan memuat editor, grafik, atau pemutar sebelum dibutuhkan;
- cadangkan ruang gambar agar halaman tidak meloncat.

### 15.4 Keadaan yang harus dirancang

Setiap layar data perlu keadaan berikut, dengan tata letak yang tidak meloncat:

1. memuat;
2. berisi;
3. kosong;
4. galat;
5. sebagian gagal, jika hanya satu kotak yang gagal;
6. tidak ada izin;
7. luring, jika produk memang dipakai tanpa jaringan.

Sumber menampilkan keadaan kosong dan gagal dengan kalimat yang jujur. Contoh: halaman yang tidak ada mengembalikan daftar karya yang memang tersedia, plus kalimat bahwa halaman itu tidak ada.

---

## 16. Adaptasi ke jenis aplikasi

Ganti metafora meja dengan struktur produk tujuan. Pertahankan hierarki, kontrol, dan kejelasan tugas.

### 16.1 Situs pemasaran atau portofolio

Boleh mengambil lebih banyak dari sumber:

- judul display;
- bidang berwarna dan kertas;
- pratinjau yang bisa dicoba;
- studi kasus dengan fakta dan gambar besar;
- dock antar karya.

Tetap sediakan halaman yang bisa dibaca tanpa interaksi rumit.

### 16.2 Aplikasi operasional

Contoh: portal sekolah, CRM, inventaris, administrasi.

Ambil:

- satu tugas per layar;
- judul yang menyebut pekerjaan;
- satu tombol primer;
- label status yang hemat;
- tabel dan formulir yang tenang;
- panel detail seperti lembar studi: ringkasan dulu, rincian kemudian;
- dock atau bilah konteks jika pengguna berpindah antar rekaman;
- keadaan kosong, memuat, dan galat.

Tahan:

- meja interaktif;
- kursor khusus;
- huruf tangan untuk data;
- kemiringan kartu;
- animasi pembuka yang panjang;
- suara antarmuka.

Warna merek produk menggantikan biru dan kuning sumber. Peran warnanya tetap: bidang, permukaan, teks, aksen, status.

### 16.3 Katalog dan pustaka

Ambil pola indeks kategori:

- saringan yang terlihat;
- satu item unggulan;
- dinding kartu dengan gambar dan judul;
- detail yang bisa dibuka tanpa kehilangan posisi daftar.

Kartu katalog cukup tegak. Kemiringan kecil hanya jika katalog itu memang galeri visual.

### 16.4 Pembaca dokumen

Ambil pola buku dan studi kasus dokumen:

- sampul;
- tujuan dokumen dalam satu kalimat;
- beberapa keputusan penyusunan;
- pembaca halaman;
- unduh atau buka berkas asli.

Di layar sempit, satu halaman per layar lebih aman daripada dua halaman berdampingan.

### 16.5 Dasbor

Sumber tidak memakai ubin metrik sebagai hiasan. Jika dasbor butuh angka, setiap angka harus menjawab tindakan berikutnya.

Contoh terjemahan dari studi kasus CRM sumber:

- bagian atas menjawab keadaan;
- bagian berikutnya menyebut siapa atau apa yang perlu ditangani, dan mengapa;
- peringatan berupa kalimat yang menyebut penyebab dan tindakan.

### 16.6 Formulir

- Satu kolom jika isiannya berurutan.
- Label di atas kolom.
- Tombol primer di akhir, dekat isian terakhir.
- Bantuan singkat di bawah kolom hanya jika tanpa bantuan itu pengguna bisa salah.
- Galat menjelaskan cara memperbaiki.

Jangan menaruh formulir di atas tekstur yang ramai. Pakai permukaan kertas atau permukaan netral produk.

### 16.7 Contoh pemetaan untuk portal kerja

| Kebutuhan portal    | Pola sumber yang diambil                           | Bentuk di portal                             |
| ------------------- | -------------------------------------------------- | -------------------------------------------- |
| Beranda             | Satu tugas utama dan jalan ke pekerjaan berikutnya | Ringkasan, lalu daftar yang perlu ditindak   |
| Katalog             | Indeks dengan saringan dan kartu                   | Kartu tegak, gambar, judul, status           |
| Detail              | Lembar studi                                       | Judul, status, tindakan, fakta, pratinjau    |
| Banding versi       | Garis banding                                      | Sebelum dan sesudah, dengan kontrol keyboard |
| Panduan             | Buku atau pembaca                                  | Daftar isi plus halaman                      |
| Antrean             | Dock posisi                                        | Sebelumnya, nomor, berikutnya                |
| Kontak atau bantuan | Surat                                              | Satu judul, satu paragraf, satu tindakan     |

---

## 17. Token siap pakai

Token di bawah adalah **terjemahan peran**, dengan nilai sumber sebagai titik awal. Ganti warna dan huruf agar sesuai merek proyek tujuan.

```css
:root {
  /* Peran warna. Nilai awal diambil dari sumber. */
  --color-stage: #1f4fd8;
  --color-stage-deep: #173fb4;
  --color-accent: #f8c23e;
  --color-paper: #f6f2e9;
  --color-paper-bright: #fbfaf6;
  --color-ink: #17181a;
  --color-note: #ffb3c7;
  --color-text: #17181a;
  --color-text-soft: #5b594f;
  --color-text-on-stage: #ffffff;
  --color-line-on-stage: rgb(255 255 255 / 0.22);
  --color-focus: #f8c23e;

  /* Huruf. Ganti keluarga sesuai lisensi proyek. */
  --font-sans: "Segoe UI", system-ui, sans-serif;
  --font-note: "Segoe UI", system-ui, sans-serif;

  /* Ukuran teks */
  --text-display: clamp(2.75rem, 8vw, 5.5rem);
  --text-title: clamp(2rem, 4vw, 3.25rem);
  --text-lead: clamp(1.125rem, 1.6vw, 1.45rem);
  --text-body: 1.125rem;
  --text-label: 0.9375rem;
  --text-micro: 0.8125rem;

  --leading-display: 0.94;
  --leading-body: 1.5;
  --tracking-display: -0.045em;

  /* Kontrol */
  --control-height: 44px;
  --control-height-lg: 50px;
  --radius-control: 9px;
  --radius-bar: 15px;
  --radius-pill: 999px;

  /* Jarak */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 48px;
  --page-edge: clamp(20px, 5vw, 92px);

  /* Bayangan peran */
  --shadow-sheet:
    0 1px 2px rgb(4 16 58 / 0.5), 6px 12px 18px -4px rgb(4 16 58 / 0.45),
    16px 30px 50px -10px rgb(4 16 58 / 0.45);
  --shadow-float: 0 10px 26px rgb(5 10 48 / 0.44);

  /* Gerak */
  --motion-fast: 160ms;
  --motion-base: 240ms;
  --motion-panel: 420ms;
  --ease-out: cubic-bezier(0.2, 0.9, 0.3, 1);
}

:focus-visible {
  outline: 3px solid var(--color-focus);
  outline-offset: 3px;
}

.button {
  min-height: var(--control-height-lg);
  padding: 0 24px;
  border: 0;
  border-radius: var(--radius-control);
  font: 650 1.0625rem / 1 var(--font-sans);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.button-primary {
  background: var(--color-ink);
  color: #fff;
}

.button-accent {
  background: var(--color-accent);
  color: var(--color-ink);
}

.button-quiet {
  background: transparent;
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 5px;
}

.sheet {
  background: var(--color-paper-bright);
  color: var(--color-text);
  box-shadow: var(--shadow-sheet);
  padding: clamp(20px, 4vw, 48px);
}

.tag {
  display: inline-flex;
  align-items: center;
  min-height: 24px;
  padding: 2px 9px;
  border-radius: 5px;
  background: var(--color-ink);
  color: #fff;
  font-size: var(--text-label);
  font-weight: 650;
}
```

Cara memakai token ini di repo lain:

1. Salin peran warna dan kontrol. Nama merek sumber tetap di sumber.
2. Ganti `--color-stage`, `--color-accent`, dan huruf.
3. Petakan komponen yang sudah ada ke peran tombol, lembar, label, dan bilah.
4. Hapus token yang tidak dipakai. Jangan menambah token untuk satu layar saja.

---

## 18. Checklist polesan

Pakai daftar ini setelah layar selesai, sebelum dianggap rapi.

### Tugas dan hierarki

- [ ] Layar punya satu tugas yang bisa disebut dalam satu kalimat.
- [ ] Judul adalah elemen teks terbesar.
- [ ] Ada satu tindakan utama yang paling menonjol.
- [ ] Teks sekunder lebih kecil atau lebih redup, dan tidak mengulang judul.

### Komponen

- [ ] Tombol menyebut tindakan.
- [ ] Kontrol setinggi minimal 44 px.
- [ ] Label status hanya muncul jika membantu.
- [ ] Kartu bersaudara seragam.
- [ ] Koleksi punya satu cara jelajah yang jelas, plus posisi jika urutannya penting.

### Isi

- [ ] Angka yang ditampilkan nyata, atau ditandai sebagai contoh.
- [ ] Gambar penting punya teks alternatif.
- [ ] Keadaan kosong, memuat, dan galat sudah ada.
- [ ] Petunjuk interaksi muncul hanya jika kontrolnya tidak baku.

### Sempit dan sentuh

- [ ] Di lebar sekitar 390 px, tugas utama masih bisa diselesaikan.
- [ ] Tidak ada teks yang terpotong tanpa cara melihat sisanya.
- [ ] Bilah tetap tidak menutupi tindakan terakhir.
- [ ] Geser tidak menjadi satu-satunya cara.

### Keyboard dan gerak

- [ ] Semua tindakan bisa dicapai dengan Tab dan Enter atau Spasi.
- [ ] Fokus terlihat di setiap kontrol.
- [ ] Dialog bisa ditutup dengan Escape.
- [ ] `prefers-reduced-motion` tidak menghilangkan informasi.
- [ ] Tidak ada gerak yang menunda tugas.

### Konsistensi

- [ ] Warna, radius, dan tinggi kontrol mengikuti token.
- [ ] Istilah yang sama dipakai di semua layar.
- [ ] Pola baru tidak ditambahkan jika komponen yang ada sudah cukup.

---

## 19. Yang tidak boleh disalin

Sumber boleh dijadikan acuan rasa dan keputusan. Yang berikut tetap milik pembuatnya:

- foto, ilustrasi, stiker, tekstur meja, dan tangkapan karya;
- berkas huruf yang diunduh dari situs itu;
- kode, nama kelas, dan aset produksi;
- nama, wajah, surel, dan identitas Robi Pradana;
- teks studi kasus, angka klien, dan cerita proyek;
- kursor, suara, dan karakter pemandu sebagai identitas merek.

Yang boleh dibawa adalah pola: hierarki, peran warna, jenis kontrol, cara menjelajah, dan disiplin gerak.

Jika sebuah repo sudah punya aturan desain sendiri, aturan repo itu tetap mengatur merek, kepadatan, dan nada. Dokumen ini mengatur cara mengambil pelajaran dari sumber, lalu menyesuaikannya.

---

## 20. Lampiran pengamatan

### 20.1 Halaman yang diperiksa

- [https://new.robipradana.com/](https://new.robipradana.com/)
- [https://new.robipradana.com/work](https://new.robipradana.com/work)
- [https://new.robipradana.com/work/apps](https://new.robipradana.com/work/apps)
- [https://new.robipradana.com/work/design](https://new.robipradana.com/work/design)
- [https://new.robipradana.com/work/satu-pramuka](https://new.robipradana.com/work/satu-pramuka)
- [https://new.robipradana.com/work/crewline](https://new.robipradana.com/work/crewline)
- [https://new.robipradana.com/work/veritas](https://new.robipradana.com/work/veritas)
- [https://new.robipradana.com/work/kanso-aero](https://new.robipradana.com/work/kanso-aero)
- [https://new.robipradana.com/work/cutler-handbook](https://new.robipradana.com/work/cutler-handbook)
- [https://new.robipradana.com/work/osier-fen](https://new.robipradana.com/work/osier-fen)

### 20.2 Temuan visual yang dikunci di dokumen ini

- Beranda lebar adalah meja biru berkisi, dengan judul display putih, buku kuning, catatan tempel, dan bilah alat gelap.
- Beranda sempit menyusun judul, buku, dan tindakan secara vertikal. Bilah bawah menjadi navigasi lima tujuan.
- Gerak dikurangi di lebar 1440 px juga memakai halaman vertikal itu, dengan buku yang sudah terbuka.
- Cat pertama menampilkan judul dan tautan yang sudah bisa dibaca. Kotak progres muncul hanya jika pemuatan masih berjalan setelah sekitar 650 ms.
- Indeks karya memakai bidang biru, judul putih besar, gambar unggulan, miniatur, dan tombol kertas per kelompok.
- Indeks kategori menambah tab bergaris kuning dan saringan kapsul gelap dengan pilihan aktif kuning.
- Studi kasus aplikasi memakai lembar kertas, label status, tombol kuning, fakta berikon, gambar perangkat yang menjorok, dan catatan tempel berisi angka.
- Studi kasus dokumen menaruh sampul di kiri dan teks di kanan, dengan catatan tempel untuk peran dan panjang.
- Lightbox gelap menampilkan posisi, perbesar, tutup, berikutnya, keterangan, dan deret miniatur.
- Dock bawah menampilkan posisi dalam daftar dan jalan kembali ke kategori.
- Fokus pada tombol kertas di halaman karya memakai cincin kuning yang terpisah dari tepi tombol.

### 20.3 Pustaka gerak yang terlihat di sumber

Pengamatan kode publik menunjukkan pemakaian GSAP untuk gerak dan Lenis untuk gulir halus. Proyek lain tidak wajib memakai pustaka yang sama. Yang wajib adalah perilaku: arah yang jelas, durasi pendek untuk kontrol, dan penghormatan pada gerak dikurangi.

### 20.4 Cara memperbarui dokumen ini

Jika sumber berubah:

1. Buka beranda di lebar sekitar 1440 px dan 390 px.
2. Buka satu indeks kategori dan dua studi kasus yang berbeda jenisnya.
3. Catat token warna, tinggi tombol, dan pola navigasi yang berubah.
4. Perbarui hanya bagian yang berubah. Jangan menambah pola baru tanpa contoh yang terlihat.

---

## Penutup

Sumber ini berguna karena setiap permukaan menjawab satu tugas, setiap karya bisa dicoba, dan setiap kontrol punya bentuk yang jelas. Bawa disiplin itu ke repo lain. Biarkan merek, kepadatan, dan metafora mengikuti produk yang sedang dikerjakan.
