// ====== UBAH DATA UNDANGAN DI SINI ======
const DATA = {
  // Lagu: kode video YouTube resmi (bagian setelah v=). Kosongkan "" untuk tanpa lagu
  lagu: "MpuyU3lPbsw",
  // Kata-kata yang naik satu per satu saat lagu diputar. Setiap baris tampil "detikPerBaris" detik
  detikPerBaris: 5,
  baris: ["Dulu, rumah kita berdekatan", "Mama yang mengenalkan", "Kita belajar menunggu", "dari Rantau Prapat ke Aceh", "Lalu kita berjalan", "di jalan masing-masing", "Sampai sebuah pesta", "mempertemukan kita lagi", "Ada restu Mama", "ada izin Allah", "dan di sini kita", "memulai lagi, bersama"],
  // Titik lokasi acara (lintang, bujur)
  lokasi: [2.0811003, 99.8376089],
  // RSVP: alamat Google Form dan kode kolomnya (jawaban masuk ke Google Sheets)
  form: "https://docs.google.com/forms/d/e/1FAIpQLSdysB1Wbv7VQAoisSTFOoVCeKxsVm9zwETMnDeXfoWlkHzfdA/formResponse",
  kolom: { nama: "entry.44654402", pesan: "entry.896842333", hadir: "entry.1284643596" },
  // Nama di kartu. Nomornya terkunci (enkripsi AES) dan hanya terbuka lewat link tamu yang berisi kunci &k=...
  rekening: ["Syarah Nurul Efendi", "Andrey Akbar Pradana"],
  terkunci: "pMLoMq6WlbsWbuLAulS4HA==.jKL1U9N6mKFMms/H.n7BwFjESwquKDFc8c+pDyqzGGMebB5RP7PLHdduaqpnKZ9YbQsQoXF6Fk96hift6gaxCpW5AZl2cdw1Uwos=",
};
