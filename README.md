# Sistem Jadwal Kuliah

Aplikasi **Sistem Jadwal Kuliah** adalah project React Native menggunakan Expo yang dibuat untuk tugas Praktikum Pemrograman Mobile pada materi **Handling Lists & Data Rendering**.

Aplikasi ini menampilkan informasi jadwal kuliah mahasiswa menggunakan data statis atau hardcode. Di dalam project ini diterapkan tiga teknik rendering list, yaitu `.map()`, `FlatList`, dan `SectionList`.

## Fitur Aplikasi

Aplikasi memiliki tiga halaman utama:

1. **Ringkasan Matkul**  
   Menampilkan daftar mata kuliah semester ini menggunakan `.map()`.  
   Setiap data menampilkan nama mata kuliah, kode mata kuliah, jumlah SKS, dan dosen pengampu.

2. **Daftar Pertemuan**  
   Menampilkan daftar pertemuan dari semua mata kuliah menggunakan `FlatList`.  
   Halaman ini menampilkan nama mata kuliah, pertemuan ke-, topik, dan tanggal pertemuan.

3. **Jadwal Mingguan**  
   Menampilkan jadwal kuliah berdasarkan hari menggunakan `SectionList`.  
   Setiap jadwal menampilkan nama mata kuliah, ruangan, dan jam perkuliahan.

## Tampilan Aplikasi

### Halaman Ringkasan Matkul

![Halaman Ringkasan Matkul]([assets/ringkasan](image.png))

### Halaman Daftar Pertemuan

![Halaman Daftar Pertemuan]([assets/pertemuan](image-1.png))

### Halaman Jadwal Mingguan

![Halaman Jadwal Mingguan]([assets/jadwal](image-2.png))

## Struktur Project

```text
SistemJadwalKuliah
├── App.js
├── README.md
├── src
│   ├── components
│   │   └── CardItem.js
│   ├── data
│   │   └── jadwalData.js
│   └── screens
│       ├── RingkasanMatkulScreen.js
│       ├── DaftarPertemuanScreen.js
│       └── JadwalHarianScreen.js
└── assets
    └── screenshots
        ├── ringkasan.jpg
        ├── pertemuan.jpg
        └── jadwal.jpg