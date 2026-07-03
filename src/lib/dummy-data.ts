/* ============================================
   BIJAK — Dummy Data & Type Definitions
   ============================================ */

// ---------- Types ----------

export interface Anak {
  id: string;
  nama: string;
  pin: string;
  usia: number;
  jenjang: "Paket A" | "Paket B" | "Paket C";
  progress: number;
  lastActive: string;
  status: "aktif" | "perlu_perhatian" | "hampir_selesai" | "tidak_aktif";
  lpkaId: string;
  masaPembinaan: string;
  lencana: Lencana[];
  aktivitasMingguan: number[]; // 7 days Mon-Sun
}

export interface Modul {
  id: string;
  judul: string;
  topik: string;
  status: "selesai" | "sedang" | "terkunci";
  progress: number;
  deskripsi: string;
  jumlahHalaman: number;
  halamanSekarang: number;
  iconType: "book" | "calculator" | "leaf" | "globe" | "palette" | "scale";
}

export interface MateriHalaman {
  id: string;
  modulId: string;
  halaman: number;
  judul: string;
  konten: string;
}

export interface SoalKuis {
  id: string;
  modulId: string;
  nomorSoal: number;
  pertanyaan: string;
  pilihan: string[];
  jawabanBenar: number; // index 0-3
  penjelasan: string;
}

export interface Sertifikat {
  id: string;
  anakId: string;
  namaAnak: string;
  jenjang: string;
  tanggalTerbit: string;
  namaLPKA: string;
  hashBlockchain: string;
  terverifikasi: boolean;
}

export interface Lencana {
  id: string;
  nama: string;
  deskripsi: string;
  iconType: "star" | "trophy" | "flame" | "target" | "medal";
  tanggal: string;
}

export interface LPKA {
  id: string;
  nama: string;
  kota: string;
  provinsi: string;
  jumlahAnak: number;
  pengawas: number;
  sertifikatDiterbitkan: number;
}

export interface Pengawas {
  id: string;
  nama: string;
  email: string;
  lpkaId: string;
  role: "pengawas" | "admin";
}

export interface NaraResponse {
  id: string;
  trigger: string;
  pesan: string;
}

// ---------- Data ----------

export const anakDummy: Anak[] = [
  {
    id: "1",
    nama: "Rafi Aditya",
    pin: "1234",
    usia: 15,
    jenjang: "Paket B",
    progress: 68,
    lastActive: "2 jam lalu",
    status: "aktif",
    lpkaId: "l1",
    masaPembinaan: "Jan 2025 — Des 2026",
    lencana: [
      { id: "b1", nama: "Pembaca Rajin", deskripsi: "Menyelesaikan 5 modul bacaan", iconType: "star", tanggal: "20 Jun 2025" },
      { id: "b2", nama: "Pantang Menyerah", deskripsi: "Belajar 7 hari berturut-turut", iconType: "flame", tanggal: "15 Jun 2025" },
      { id: "b3", nama: "Jawara Kuis", deskripsi: "Mendapat nilai sempurna di kuis", iconType: "trophy", tanggal: "10 Jun 2025" },
    ],
    aktivitasMingguan: [3, 2, 4, 1, 3, 2, 0],
  },
  {
    id: "2",
    nama: "Dimas Pratama",
    pin: "5678",
    usia: 14,
    jenjang: "Paket A",
    progress: 34,
    lastActive: "3 hari lalu",
    status: "perlu_perhatian",
    lpkaId: "l1",
    masaPembinaan: "Mar 2025 — Feb 2027",
    lencana: [
      { id: "b4", nama: "Langkah Pertama", deskripsi: "Menyelesaikan modul pertama", iconType: "target", tanggal: "1 Jun 2025" },
    ],
    aktivitasMingguan: [1, 0, 0, 1, 0, 0, 0],
  },
  {
    id: "3",
    nama: "Fajar Nugroho",
    pin: "9012",
    usia: 16,
    jenjang: "Paket C",
    progress: 91,
    lastActive: "1 jam lalu",
    status: "hampir_selesai",
    lpkaId: "l1",
    masaPembinaan: "Sep 2024 — Aug 2026",
    lencana: [
      { id: "b5", nama: "Pembaca Rajin", deskripsi: "Menyelesaikan 5 modul bacaan", iconType: "star", tanggal: "25 Jun 2025" },
      { id: "b6", nama: "Pantang Menyerah", deskripsi: "Belajar 7 hari berturut-turut", iconType: "flame", tanggal: "22 Jun 2025" },
      { id: "b7", nama: "Jawara Kuis", deskripsi: "Mendapat nilai sempurna di kuis", iconType: "trophy", tanggal: "18 Jun 2025" },
      { id: "b8", nama: "Hampir Lulus", deskripsi: "Menyelesaikan 90% kurikulum", iconType: "medal", tanggal: "28 Jun 2025" },
    ],
    aktivitasMingguan: [4, 3, 5, 4, 3, 4, 2],
  },
  {
    id: "4",
    nama: "Andi Setiawan",
    pin: "3456",
    usia: 15,
    jenjang: "Paket B",
    progress: 52,
    lastActive: "5 jam lalu",
    status: "aktif",
    lpkaId: "l2",
    masaPembinaan: "Jun 2025 — May 2027",
    lencana: [
      { id: "b9", nama: "Langkah Pertama", deskripsi: "Menyelesaikan modul pertama", iconType: "target", tanggal: "5 Jun 2025" },
      { id: "b10", nama: "Pembaca Rajin", deskripsi: "Menyelesaikan 5 modul bacaan", iconType: "star", tanggal: "20 Jun 2025" },
    ],
    aktivitasMingguan: [2, 3, 1, 2, 3, 1, 2],
  },
  {
    id: "5",
    nama: "Rizky Firmansyah",
    pin: "7890",
    usia: 17,
    jenjang: "Paket C",
    progress: 45,
    lastActive: "1 hari lalu",
    status: "aktif",
    lpkaId: "l2",
    masaPembinaan: "Apr 2025 — Mar 2027",
    lencana: [],
    aktivitasMingguan: [1, 2, 1, 0, 2, 1, 0],
  },
];

export const modulDummy: Modul[] = [
  {
    id: "m1",
    judul: "Membaca dan Menulis",
    topik: "Bahasa Indonesia",
    status: "selesai",
    progress: 100,
    deskripsi: "Belajar membaca teks dan menulis paragraf sederhana",
    jumlahHalaman: 8,
    halamanSekarang: 8,
    iconType: "book",
  },
  {
    id: "m2",
    judul: "Berhitung Dasar",
    topik: "Matematika",
    status: "sedang",
    progress: 60,
    deskripsi: "Penjumlahan, pengurangan, perkalian, dan pembagian",
    jumlahHalaman: 10,
    halamanSekarang: 6,
    iconType: "calculator",
  },
  {
    id: "m3",
    judul: "Mengenal Lingkungan",
    topik: "IPA",
    status: "terkunci",
    progress: 0,
    deskripsi: "Mengenal makhluk hidup dan lingkungan sekitar",
    jumlahHalaman: 7,
    halamanSekarang: 0,
    iconType: "leaf",
  },
  {
    id: "m4",
    judul: "Indonesia dan Dunia",
    topik: "IPS",
    status: "terkunci",
    progress: 0,
    deskripsi: "Mengenal wilayah Indonesia dan negara-negara dunia",
    jumlahHalaman: 9,
    halamanSekarang: 0,
    iconType: "globe",
  },
  {
    id: "m5",
    judul: "Seni dan Kreativitas",
    topik: "Seni Budaya",
    status: "terkunci",
    progress: 0,
    deskripsi: "Mengenal seni rupa, musik, dan budaya Indonesia",
    jumlahHalaman: 6,
    halamanSekarang: 0,
    iconType: "palette",
  },
  {
    id: "m6",
    judul: "Hak dan Kewajiban",
    topik: "PKN",
    status: "terkunci",
    progress: 0,
    deskripsi: "Memahami hak, kewajiban, dan tanggung jawab warga negara",
    jumlahHalaman: 8,
    halamanSekarang: 0,
    iconType: "scale",
  },
];

export const materiDummy: MateriHalaman[] = [
  {
    id: "mat-m2-1",
    modulId: "m2",
    halaman: 1,
    judul: "Mengenal Angka",
    konten: `Angka adalah simbol yang kita gunakan untuk menghitung. Setiap hari kita menggunakan angka, misalnya saat menghitung uang, melihat jam, atau membaca nomor rumah.\n\nAngka dasar yang perlu kita kenal ada sepuluh, yaitu: 0, 1, 2, 3, 4, 5, 6, 7, 8, dan 9. Dari sepuluh angka ini, kita bisa membuat angka yang lebih besar.\n\nContohnya, angka 12 terdiri dari angka 1 dan 2. Angka 1 berada di tempat puluhan, dan angka 2 berada di tempat satuan. Jadi 12 artinya satu puluhan ditambah dua satuan.`,
  },
  {
    id: "mat-m2-2",
    modulId: "m2",
    halaman: 2,
    judul: "Penjumlahan",
    konten: `Penjumlahan adalah cara menggabungkan dua angka atau lebih menjadi satu angka yang lebih besar.\n\nBayangkan kamu punya 3 buah apel. Kemudian temanmu memberikan 2 buah apel lagi. Sekarang kamu punya 3 + 2 = 5 buah apel.\n\nTips untuk menjumlahkan:\n• Mulai dari angka yang lebih besar\n• Hitung satu per satu jika masih bingung\n• Gunakan jari tangan untuk membantu\n\nContoh lain:\n• 7 + 5 = 12\n• 15 + 8 = 23\n• 20 + 30 = 50`,
  },
  {
    id: "mat-m2-3",
    modulId: "m2",
    halaman: 3,
    judul: "Pengurangan",
    konten: `Pengurangan adalah kebalikan dari penjumlahan. Pengurangan berarti mengambil sebagian dari suatu jumlah.\n\nMisalnya, kamu punya 10 buah permen. Kamu memberikan 3 permen kepada temanmu. Sekarang kamu punya 10 - 3 = 7 permen.\n\nTips untuk mengurangi:\n• Mulai dari angka yang besar\n• Hitung mundur jika angkanya kecil\n• Pastikan angka yang dikurangi lebih besar dari pengurangnya\n\nContoh:\n• 15 - 7 = 8\n• 25 - 10 = 15\n• 100 - 45 = 55`,
  },
  {
    id: "mat-m2-4",
    modulId: "m2",
    halaman: 4,
    judul: "Perkalian",
    konten: `Perkalian adalah cara cepat untuk menjumlahkan angka yang sama berulang kali.\n\nMisalnya, 3 x 4 artinya kamu menjumlahkan angka 3 sebanyak 4 kali: 3 + 3 + 3 + 3 = 12.\n\nBayangkan kamu punya 4 kotak, dan setiap kotak berisi 3 kelereng. Berapa total kelerengmu? Jawabannya 4 x 3 = 12 kelereng.\n\nTabel perkalian yang penting diingat:\n• 2 x 2 = 4\n• 3 x 3 = 9\n• 4 x 5 = 20\n• 6 x 7 = 42\n• 8 x 9 = 72`,
  },
  {
    id: "mat-m2-5",
    modulId: "m2",
    halaman: 5,
    judul: "Pembagian",
    konten: `Pembagian adalah cara membagi sesuatu menjadi bagian-bagian yang sama rata. Pembagian adalah kebalikan dari perkalian.\n\nMisalnya, kamu punya 12 permen dan ingin membaginya kepada 3 teman sama rata. Setiap teman mendapat 12 ÷ 3 = 4 permen.\n\nCara mudah memahami pembagian:\n• 12 ÷ 3 berarti: 3 dikali berapa hasilnya 12? Jawabannya 4.\n• 20 ÷ 5 berarti: 5 dikali berapa hasilnya 20? Jawabannya 4.\n\nContoh:\n• 15 ÷ 3 = 5\n• 24 ÷ 6 = 4\n• 50 ÷ 10 = 5`,
  },
  {
    id: "mat-m2-6",
    modulId: "m2",
    halaman: 6,
    judul: "Latihan Campuran",
    konten: `Sekarang kita coba gabungkan semua yang sudah dipelajari!\n\nSoal latihan:\n\n1. Ahmad punya 25 buku. Dia membeli 13 buku lagi. Berapa total buku Ahmad?\n   Jawab: 25 + 13 = 38 buku\n\n2. Di kelas ada 32 siswa. 14 siswa pulang lebih awal. Berapa siswa yang tersisa?\n   Jawab: 32 - 14 = 18 siswa\n\n3. Ibu membeli 6 kantong jeruk. Setiap kantong berisi 8 jeruk. Berapa total jeruk?\n   Jawab: 6 x 8 = 48 jeruk\n\n4. Pak guru membagi 36 pensil kepada 9 siswa. Berapa pensil untuk setiap siswa?\n   Jawab: 36 ÷ 9 = 4 pensil\n\nKalau kamu sudah paham, lanjut ke kuis ya!`,
  },
];

export const kuisDummy: SoalKuis[] = [
  {
    id: "q1",
    modulId: "m2",
    nomorSoal: 1,
    pertanyaan: "Berapa hasil dari 15 + 27?",
    pilihan: ["32", "42", "52", "41"],
    jawabanBenar: 1,
    penjelasan: "15 + 27 = 42. Kita bisa memecahnya: 15 + 20 = 35, lalu 35 + 7 = 42.",
  },
  {
    id: "q2",
    modulId: "m2",
    nomorSoal: 2,
    pertanyaan: "Ahmad punya 30 kelereng. Dia memberikan 12 kelereng kepada Budi. Berapa sisa kelereng Ahmad?",
    pilihan: ["20", "18", "22", "16"],
    jawabanBenar: 1,
    penjelasan: "30 - 12 = 18. Ahmad sekarang punya 18 kelereng.",
  },
  {
    id: "q3",
    modulId: "m2",
    nomorSoal: 3,
    pertanyaan: "Berapa hasil dari 7 x 8?",
    pilihan: ["54", "48", "56", "63"],
    jawabanBenar: 2,
    penjelasan: "7 x 8 = 56. Cara mudahnya: 7 x 8 itu seperti 7 + 7 + 7 + 7 + 7 + 7 + 7 + 7 = 56.",
  },
  {
    id: "q4",
    modulId: "m2",
    nomorSoal: 4,
    pertanyaan: "Ibu membagi 24 kue kepada 6 anak sama rata. Berapa kue untuk setiap anak?",
    pilihan: ["3", "5", "6", "4"],
    jawabanBenar: 3,
    penjelasan: "24 ÷ 6 = 4. Setiap anak mendapat 4 kue.",
  },
  {
    id: "q5",
    modulId: "m2",
    nomorSoal: 5,
    pertanyaan: "Berapa hasil dari 100 - 37?",
    pilihan: ["73", "67", "63", "57"],
    jawabanBenar: 2,
    penjelasan: "100 - 37 = 63. Kita bisa hitung: 100 - 30 = 70, lalu 70 - 7 = 63.",
  },
  {
    id: "q6",
    modulId: "m2",
    nomorSoal: 6,
    pertanyaan: "Di sebuah toko ada 5 rak buku. Setiap rak berisi 9 buku. Berapa total buku di toko itu?",
    pilihan: ["40", "45", "50", "54"],
    jawabanBenar: 1,
    penjelasan: "5 x 9 = 45. Total ada 45 buku di toko.",
  },
  {
    id: "q7",
    modulId: "m2",
    nomorSoal: 7,
    pertanyaan: "Berapa hasil dari 48 ÷ 8?",
    pilihan: ["5", "7", "8", "6"],
    jawabanBenar: 3,
    penjelasan: "48 ÷ 8 = 6. Karena 8 x 6 = 48.",
  },
  {
    id: "q8",
    modulId: "m2",
    nomorSoal: 8,
    pertanyaan: "Budi punya 45 halaman buku yang harus dibaca. Dia sudah membaca 28 halaman. Berapa halaman yang belum dibaca?",
    pilihan: ["17", "23", "13", "27"],
    jawabanBenar: 0,
    penjelasan: "45 - 28 = 17. Budi masih harus membaca 17 halaman lagi.",
  },
];

export const sertifikatDummy: Sertifikat[] = [
  {
    id: "s1",
    anakId: "3",
    namaAnak: "Fajar Nugroho",
    jenjang: "Paket B",
    tanggalTerbit: "15 Mei 2025",
    namaLPKA: "LPKA Kelas I Tangerang",
    hashBlockchain: "0x7f3a...c4d2",
    terverifikasi: true,
  },
];

export const lpkaDummy: LPKA[] = [
  { id: "l1", nama: "LPKA Kelas I Tangerang", kota: "Tangerang", provinsi: "Banten", jumlahAnak: 47, pengawas: 3, sertifikatDiterbitkan: 12 },
  { id: "l2", nama: "LPKA Kelas II Bandung", kota: "Bandung", provinsi: "Jawa Barat", jumlahAnak: 32, pengawas: 2, sertifikatDiterbitkan: 8 },
  { id: "l3", nama: "LPKA Kelas II Blitar", kota: "Blitar", provinsi: "Jawa Timur", jumlahAnak: 28, pengawas: 2, sertifikatDiterbitkan: 5 },
  { id: "l4", nama: "LPKA Kelas I Medan", kota: "Medan", provinsi: "Sumatera Utara", jumlahAnak: 38, pengawas: 3, sertifikatDiterbitkan: 9 },
];

export const pengawasDummy: Pengawas[] = [
  { id: "p1", nama: "Ibu Sri Wahyuni", email: "sri.wahyuni@lpka.go.id", lpkaId: "l1", role: "pengawas" },
  { id: "p2", nama: "Pak Bambang Sutrisno", email: "bambang.s@lpka.go.id", lpkaId: "l1", role: "pengawas" },
  { id: "p3", nama: "Admin BIJAK", email: "admin@bijak.id", lpkaId: "l1", role: "admin" },
];

export const naraResponses: NaraResponse[] = [
  { id: "n1", trigger: "jelaskan", pesan: "Tentu! Mari kita bahas pelan-pelan. Materi ini sebenarnya tentang cara kita memahami angka dan menggunakannya sehari-hari. Kalau ada bagian yang masih bingung, tunjukkan saja bagian mana ya." },
  { id: "n2", trigger: "latihan", pesan: "Oke, ini soal latihan untukmu: Jika kamu punya 15 permen dan memberikan 7 kepada teman, berapa sisa permenmu? Coba jawab ya!" },
  { id: "n3", trigger: "semangat", pesan: "Kamu sudah hebat karena mau terus belajar! Setiap langkah kecil yang kamu ambil itu penting. Terus semangat, ya! Aku percaya kamu pasti bisa." },
  { id: "n4", trigger: "default", pesan: "Hai! Aku NARA, asisten belajarmu. Aku di sini untuk membantu kamu memahami materi. Mau tanya apa hari ini?" },
  { id: "n5", trigger: "benar", pesan: "Bagus sekali! Jawabanmu sudah tepat. Kamu semakin berkembang, lho!" },
  { id: "n6", trigger: "salah", pesan: "Hmm, jawabannya belum tepat. Tapi tidak apa-apa, yuk kita coba pahami bersama. Setiap kesalahan itu cara kita belajar." },
  { id: "n7", trigger: "halo", pesan: "Halo! Senang bertemu denganmu hari ini. Sudah siap belajar? Aku siap menemanimu kapan saja." },
  { id: "n8", trigger: "bosan", pesan: "Wajar kalau kadang bosan. Bagaimana kalau kita coba cara belajar yang berbeda? Aku bisa buatkan soal cerita yang seru untukmu!" },
  { id: "n9", trigger: "sulit", pesan: "Kalau terasa sulit, itu tandanya kamu sedang belajar sesuatu yang baru. Kita pecah jadi bagian kecil-kecil biar lebih mudah, ya!" },
  { id: "n10", trigger: "terima kasih", pesan: "Sama-sama! Aku senang bisa membantu. Kalau ada yang mau ditanyakan lagi, langsung saja ya." },
];

// Helper to get a random NARA response
export function getNaraResponse(input: string): string {
  const lower = input.toLowerCase();
  const matched = naraResponses.find((r) => lower.includes(r.trigger));
  if (matched) return matched.pesan;
  // Return a random default-ish response
  const defaults = naraResponses.filter((r) => ["default", "halo", "semangat"].includes(r.trigger));
  return defaults[Math.floor(Math.random() * defaults.length)].pesan;
}
