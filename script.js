// ============================================================
// script.js — Logika Pengecekan Palindrom
// Setiap baris kode diberi komentar untuk menjelaskan prosesnya
// ============================================================

// Mengambil elemen <input> dari HTML berdasarkan id "inputText"
const inputField = document.getElementById("inputText");

// Mengambil tombol "Cek Palindrom" dari HTML berdasarkan id "btnCheck"
const btnCheck = document.getElementById("btnCheck");

// Mengambil elemen kotak hasil (result-box) yang akan ditampilkan/disembunyikan
const resultBox = document.getElementById("resultBox");

// Mengambil elemen dalam result-box yang berisi ikon, teks, dan detail
const resultInner = document.getElementById("resultInner");

// Mengambil elemen <span> untuk ikon (✅ atau ❌)
const resultIcon = document.getElementById("resultIcon");

// Mengambil elemen <p> untuk teks utama hasil pengecekan
const resultText = document.getElementById("resultText");

// Mengambil elemen <p> untuk teks detail (perbandingan asli vs terbalik)
const resultDetail = document.getElementById("resultDetail");

// Mengambil elemen untuk preview karakter terbalik secara real-time
const charMirror = document.getElementById("charMirror");

// ============================================================
// FUNGSI UTAMA: cekPalindrom(kata)
// Menerima satu parameter: string kata yang akan dicek
// ============================================================
function cekPalindrom(kata) {
  // Langkah 1 — Ubah seluruh huruf menjadi huruf kecil (lowercase)
  // Ini agar pengecekan bersifat case-insensitive: "Katak" == "katak"
  const hurufKecil = kata.toLowerCase();

  // Langkah 2 — Hapus semua karakter yang BUKAN huruf dan angka
  // Menggunakan Regular Expression /[^a-z0-9]/g:
  //   ^ di dalam [] berarti "bukan"
  //   a-z berarti semua huruf kecil
  //   0-9 berarti semua angka
  //   g berarti ganti SEMUA kemunculan, bukan hanya yang pertama
  // Contoh: "A man, a plan" → "amanaplan"
  const bersih = hurufKecil.replace(/[^a-z0-9]/g, "");

  // Langkah 3 — PROSES PEMBALIKAN STRING (inti palindrom)
  // JavaScript tidak punya metode bawaan reverse() untuk string,
  // sehingga kita memecahnya menjadi 3 sub-langkah:

  // Sub-langkah 3a — split(""): Memecah string menjadi array karakter
  // Contoh: "katak" → ["k", "a", "t", "a", "k"]
  const arrayKarakter = bersih.split("");

  // Sub-langkah 3b — reverse(): Membalik urutan elemen di dalam array
  // Array asli: ["k", "a", "t", "a", "k"]
  // Setelah reverse(): ["k", "a", "t", "a", "k"] (palindrom, sama saja)
  // Contoh bukan palindrom: ["h","a","r","i"] → ["i","r","a","h"]
  const arrayTerbalik = arrayKarakter.reverse();

  // Sub-langkah 3c — join(""): Menggabungkan kembali array menjadi string
  // Contoh: ["k", "a", "t", "a", "k"] → "katak"
  const stringTerbalik = arrayTerbalik.join("");

  // Langkah 4 — Bandingkan string asli (bersih) dengan string yang sudah dibalik
  // Jika keduanya sama → palindrom; jika berbeda → bukan palindrom
  const adalahPalindrom = bersih === stringTerbalik;

  // Langkah 5 — Kembalikan objek berisi semua informasi hasil pengecekan
  // Objek ini akan digunakan oleh fungsi tampilkanHasil() untuk render ke HTML
  return {
    asli: bersih, // string setelah dibersihkan (tanpa spasi/simbol)
    terbalik: stringTerbalik, // string hasil pembalikan
    hasil: adalahPalindrom, // true jika palindrom, false jika bukan
  };
}

// ============================================================
// FUNGSI: tampilkanHasil(inputMentah)
// Mengambil teks dari input, memanggil cekPalindrom(), dan
// menampilkan hasilnya ke elemen HTML yang sesuai
// ============================================================
function tampilkanHasil(inputMentah) {
  // Potong spasi di awal dan akhir teks menggunakan trim()
  // Contoh: "  katak  " → "katak"
  const teks = inputMentah.trim();

  // Jika input kosong setelah di-trim, sembunyikan result-box dan berhenti
  if (teks === "") {
    // Menghapus kelas "visible" agar kotak hasil tersembunyi (max-height: 0)
    resultBox.classList.remove("visible");
    // Hentikan eksekusi fungsi di sini
    return;
  }

  // Panggil fungsi cekPalindrom() dengan teks yang sudah di-trim
  // Hasilnya disimpan dalam variabel objek "info"
  const info = cekPalindrom(teks);

  // Jika string bersih kosong (misalnya input hanya berisi simbol "---")
  // tampilkan pesan khusus bahwa tidak ada karakter valid untuk dicek
  if (info.asli === "") {
    // Hapus kelas status sebelumnya dari resultInner
    resultInner.classList.remove("is-palindrome", "not-palindrome");
    // Pasang ikon tanda tanya sebagai penanda input tidak valid
    resultIcon.textContent = "⚠️";
    // Tampilkan pesan teks utama
    resultText.textContent = "Tidak ada karakter valid.";
    // Kosongkan teks detail
    resultDetail.textContent = "";
    // Tambahkan kelas "visible" agar kotak hasil muncul
    resultBox.classList.add("visible");
    // Hentikan eksekusi fungsi
    return;
  }

  // Tampilkan kotak hasil dengan menambahkan kelas "visible"
  resultBox.classList.add("visible");

  // Cabang kondisi: apakah hasil pengecekan adalah palindrom?
  if (info.hasil === true) {
    // Hapus kelas "not-palindrome" (jika ada dari pengecekan sebelumnya)
    resultInner.classList.remove("not-palindrome");
    // Tambahkan kelas "is-palindrome" untuk mengubah warna border dan background
    resultInner.classList.add("is-palindrome");

    // Tampilkan ikon centang hijau untuk palindrom
    resultIcon.textContent = "✅";

    // Tulis teks utama yang menyatakan hasilnya palindrom
    // Gunakan teks asli (mentah) agar lebih ramah dibaca pengguna
    resultText.textContent = `"${teks}" adalah palindrom!`;

    // Tampilkan perbandingan string asli vs terbalik sebagai bukti
    // Template literal digunakan untuk menyisipkan nilai variabel
    resultDetail.textContent = `${info.asli} = ${info.terbalik} ✓`;
  } else {
    // Jika bukan palindrom: hapus kelas "is-palindrome" (jika ada)
    resultInner.classList.remove("is-palindrome");
    // Tambahkan kelas "not-palindrome" untuk warna merah
    resultInner.classList.add("not-palindrome");

    // Tampilkan ikon silang merah untuk bukan palindrom
    resultIcon.textContent = "❌";

    // Tulis teks utama yang menyatakan bukan palindrom
    resultText.textContent = `"${teks}" bukan palindrom.`;

    // Tampilkan perbandingan: asli vs terbalik (keduanya berbeda)
    resultDetail.textContent = `${info.asli} ≠ ${info.terbalik}`;
  }
}

// ============================================================
// FUNGSI: updateMirror(nilai)
// Menampilkan preview karakter terbalik secara real-time
// saat pengguna mengetik di kolom input (tanpa menekan tombol)
// ============================================================
function updateMirror(nilai) {
  // Bersihkan spasi di awal/akhir nilai input
  const teks = nilai.trim();

  // Jika input kosong, kosongkan teks mirror dan hapus kelas "active"
  if (teks === "") {
    // Kosongkan konten elemen mirror
    charMirror.textContent = "";
    // Hapus kelas "active" (warna hijau) dari elemen mirror
    charMirror.classList.remove("active");
    // Hentikan fungsi
    return;
  }

  // Ubah ke huruf kecil dan bersihkan karakter non-alfanumerik
  // (sama seperti di dalam cekPalindrom, agar preview konsisten)
  const bersih = teks.toLowerCase().replace(/[^a-z0-9]/g, "");

  // Balik string menggunakan teknik split → reverse → join
  // (proses yang sama persis dengan di fungsi cekPalindrom)
  const terbalik = bersih.split("").reverse().join("");

  // Jika tidak ada karakter valid, kosongkan mirror dan keluar
  if (bersih === "") {
    // Kosongkan teks mirror
    charMirror.textContent = "";
    // Hapus kelas aktif
    charMirror.classList.remove("active");
    // Hentikan fungsi
    return;
  }

  // Tampilkan teks reversed di dalam elemen charMirror
  // Format: "← terbalik: [hasil]"
  charMirror.textContent = `← terbalik: ${terbalik}`;

  // Tambahkan kelas "active" agar warna teks berubah menjadi hijau muda
  charMirror.classList.add("active");
}

// ============================================================
// EVENT LISTENER: Klik tombol "Cek Palindrom"
// Saat tombol diklik, ambil nilai input dan tampilkan hasilnya
// ============================================================
btnCheck.addEventListener("click", function () {
  // Ambil nilai teks dari elemen input menggunakan properti .value
  const nilaiInput = inputField.value;
  // Panggil tampilkanHasil() dengan nilai input tersebut
  tampilkanHasil(nilaiInput);
});

// ============================================================
// EVENT LISTENER: Tekan tombol Enter di dalam input
// Agar pengguna bisa submit dengan Enter, tidak hanya klik tombol
// ============================================================
inputField.addEventListener("keydown", function (event) {
  // Cek apakah tombol yang ditekan adalah "Enter"
  if (event.key === "Enter") {
    // Ambil nilai input dan kirim ke fungsi tampilkanHasil()
    tampilkanHasil(inputField.value);
  }
});

// ============================================================
// EVENT LISTENER: Ketik di input (real-time mirror preview)
// Setiap kali pengguna mengetik, updateMirror() dipanggil
// untuk menampilkan preview string terbalik secara langsung
// ============================================================
inputField.addEventListener("input", function () {
  // Ambil nilai input saat ini dan teruskan ke fungsi updateMirror()
  updateMirror(inputField.value);
});
