// ====== UBAH DATA UNDANGAN DI SINI ======
const DATA = {
  // Musik latar: nama file lagu di folder ini, judul, dan penyanyinya
  musik: { berkas: "lagu-2.m4a", judul: "Starting Over Again", oleh: "Natalie Cole" },
  // Ucapan tamu: tab "Ucapan Publik" dari Google Sheet. Isi x di kolom Sembunyikan untuk menyembunyikan satu pesan
  ucapan: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRG1LsPJeQLskIrITffV7mh5lM-pYODS1IWlbmoAJ7WoR49M-jvioUt3UGlbb7URXgLAwpV1melVTP9/pub?gid=819808595&single=true&output=csv",
  // Titik lokasi acara (lintang, bujur)
  lokasi: [2.0811003, 99.8376089],
  // RSVP: alamat Google Form dan kode kolomnya (jawaban masuk ke Google Sheets)
  form: "https://docs.google.com/forms/d/e/1FAIpQLSdysB1Wbv7VQAoisSTFOoVCeKxsVm9zwETMnDeXfoWlkHzfdA/formResponse",
  kolom: { nama: "entry.44654402", pesan: "entry.896842333", hadir: "entry.1284643596" },
  // Nama di kartu. Nomornya terkunci (enkripsi AES) dan hanya terbuka lewat link tamu yang berisi kunci &k=...
  rekening: ["Syarah Nurul Efendi", "Andrey Akbar Pradana"],
  terkunci: "pMLoMq6WlbsWbuLAulS4HA==.jKL1U9N6mKFMms/H.n7BwFjESwquKDFc8c+pDyqzGGMebB5RP7PLHdduaqpnKZ9YbQsQoXF6Fk96hift6gaxCpW5AZl2cdw1Uwos=",
};
