/*
  ==========================================================
  INI CONTOH KOMENTAR JAVASCRIPT
  Ada dua cara:
    // komentar satu baris
    /* komentar banyak baris * /   (tanpa spasi sebelum garis miring)
  Shortcut VS Code: blok teks, lalu tekan Ctrl + /

  SCRIPT.JS membuat website jadi "hidup".
  Setiap bagian di bawah adalah satu ALGORITMA kecil.
  Baca komentarnya, lalu coba ubah bagian yang bertanda UBAH.

  Kamus kecil:
    const nama = nilai;   → variabel yang nilainya TIDAK berubah
    let nama = nilai;     → variabel yang nilainya BOLEH berubah
    function nama() {}    → kumpulan langkah yang bisa dipanggil berkali-kali
    nama();               → memanggil (menjalankan) function
    document.getElementById("x") → mencari elemen HTML yang punya id="x"
  ==========================================================
*/

// UBAH: kata-kata yang muncul bergantian dengan efek mengetik.
// INFO: [ ... ] = ARRAY (daftar). Isinya diakses dengan indeks mulai dari 0:
//       ROLES[0] = "Web Developer", ROLES[1] = "Gamer", dst.
const ROLES = ["Web Developer", "Gamer", "Desainer Pemula", "Anak PPLG 💻"];

// UBAH: batas angka untuk game tebak angka
const MAX_NUMBER = 100;


/* ---------------------------------------------------------
   ALGORITMA 1: SAPAAN SESUAI JAM  →  konsep: PERCABANGAN (if/else)
   Langkah:
   1. Ambil jam sekarang (0-23)
   2. Jika jam < 11       → "Selamat pagi"
      Jika tidak, jam < 15 → "Selamat siang"
      Jika tidak, jam < 18 → "Selamat sore"
      Selain itu           → "Selamat malam"
   3. Tampilkan sapaannya
   --------------------------------------------------------- */
function showGreeting() {
  // INFO: new Date() = tanggal & waktu sekarang. getHours() = ambil jamnya saja
  const hour = new Date().getHours();
  let greeting; // belum diisi; nilainya ditentukan oleh if/else di bawah

  // INFO: if (syarat) { ... } dijalankan bila syarat bernilai benar (true).
  //       Bila salah, lanjut cek "else if", dan terakhir "else".
  if (hour < 11) {
    greeting = "Selamat pagi ☀️";
  } else if (hour < 15) {
    greeting = "Selamat siang 🌤️";
  } else if (hour < 18) {
    greeting = "Selamat sore 🌇";
  } else {
    greeting = "Selamat malam 🌙";
  }

  // INFO: textContent = isi teks sebuah elemen. Di sini kita MENGGANTI teksnya
  document.getElementById("greeting").textContent = greeting;
}


/* ---------------------------------------------------------
   ALGORITMA 2: EFEK MENGETIK  →  konsep: PERULANGAN + ARRAY
   Langkah:
   1. Ambil kata ke-[wordIndex] dari array ROLES
   2. Tambah 1 huruf setiap 100 ms sampai kata lengkap
   3. Tunggu sebentar, lalu hapus 1 huruf setiap 50 ms sampai kosong
   4. Pindah ke kata berikutnya. Kalau sudah kata terakhir, kembali ke kata pertama
   5. Ulangi dari langkah 1 (selamanya)
   --------------------------------------------------------- */
let wordIndex = 0;      // kata ke berapa yang sedang diketik
let letterCount = 0;    // berapa huruf yang sedang tampil
let isDeleting = false; // true = sedang menghapus, false = sedang mengetik

function typeEffect() {
  const word = ROLES[wordIndex];

  // INFO: "!" artinya BUKAN. "x++" = tambah 1, "x--" = kurangi 1
  if (isDeleting) {
    letterCount--;   // hapus satu huruf
  } else {
    letterCount++;   // tambah satu huruf
  }

  // INFO: substring(0, n) = ambil n huruf pertama. Contoh "Gamer".substring(0, 3) → "Gam"
  document.getElementById("typing").textContent = word.substring(0, letterCount);

  // INFO: (syarat ? A : B) = cara singkat if/else. Bila syarat benar pakai A, bila salah pakai B
  let delay = isDeleting ? 50 : 100;

  // INFO: "&&" = DAN (kedua syarat harus benar). "===" = sama persis
  if (!isDeleting && letterCount === word.length) {
    // kata sudah lengkap → diam sebentar, lalu mulai menghapus
    isDeleting = true;
    delay = 1500;
  } else if (isDeleting && letterCount === 0) {
    // kata sudah habis → pindah ke kata berikutnya
    isDeleting = false;
    // INFO: % = sisa bagi. Dengan 4 kata: 1%4=1, 2%4=2, 3%4=3, 4%4=0 → kembali ke kata pertama
    wordIndex = (wordIndex + 1) % ROLES.length;
    delay = 300;
  }

  // INFO: setTimeout(fungsi, ms) = jalankan fungsi setelah sekian milidetik (1000 ms = 1 detik).
  //       Fungsi ini memanggil DIRINYA SENDIRI lagi, sehingga terjadi perulangan tanpa henti
  setTimeout(typeEffect, delay);
}


/* ---------------------------------------------------------
   ALGORITMA 3: GAME TEBAK ANGKA  →  konsep: ACAK + INPUT + PERCABANGAN
   Langkah:
   1. Komputer memilih angka acak antara 1 dan MAX_NUMBER
   2. Pemain memasukkan tebakan, jumlah percobaan + 1
   3. Jika tebakan bukan angka 1..MAX_NUMBER → beri peringatan
      Jika tebakan < angka rahasia → "Terlalu kecil"
      Jika tebakan > angka rahasia → "Terlalu besar"
      Jika sama                    → "Benar!" dan permainan selesai
   4. Kalau belum benar, kembali ke langkah 2
   --------------------------------------------------------- */
let secretNumber; // angka rahasia
let attempts;     // jumlah percobaan

function startGame() {
  // INFO: Math.random() menghasilkan angka 0 s.d. 0,999...
  //       Contoh: 0,734 x 100 = 73,4 → Math.floor (bulatkan ke bawah) = 73 → + 1 = 74
  secretNumber = Math.floor(Math.random() * MAX_NUMBER) + 1;
  attempts = 0;

  // INFO: kembalikan tampilan game ke keadaan awal
  document.getElementById("max-number").textContent = MAX_NUMBER;
  document.getElementById("attempts").textContent = attempts;
  document.getElementById("game-message").textContent = "Silakan mulai menebak 👆";
  document.getElementById("guess-input").value = "";          // kosongkan kolom isian
  document.getElementById("guess-input").disabled = false;    // kolom bisa diketik lagi
  document.getElementById("guess-button").disabled = false;
  document.getElementById("reset-button").classList.add("hidden");  // sembunyikan tombol "Main Lagi"
  document.querySelector(".game").classList.remove("win");          // hapus efek menang
}

function checkGuess() {
  const input = document.getElementById("guess-input");
  const message = document.getElementById("game-message");
  // INFO: isi kolom input selalu berupa TEKS. Number() mengubahnya menjadi angka
  const guess = Number(input.value);

  // INFO: validasi, cek dulu apakah tebakan masuk akal.
  //       "||" = ATAU (cukup salah satu syarat benar)
  if (!Number.isInteger(guess) || guess < 1 || guess > MAX_NUMBER) {
    message.textContent = "⚠️ Masukkan angka 1 - " + MAX_NUMBER;
    return; // INFO: return = berhenti, langkah di bawahnya tidak dijalankan
  }

  attempts++;
  document.getElementById("attempts").textContent = attempts;

  if (guess < secretNumber) {
    // INFO: tanda + pada teks = menyambung teks. "📉 " + 40 + " terlalu kecil!" → "📉 40 terlalu kecil!"
    message.textContent = "📉 " + guess + " terlalu kecil!";
    shakeGame();
  } else if (guess > secretNumber) {
    message.textContent = "📈 " + guess + " terlalu besar!";
    shakeGame();
  } else {
    message.textContent = "🎉 Benar! Angkanya " + secretNumber + ". Kamu butuh " + attempts + " percobaan.";
    document.querySelector(".game").classList.add("win");  // tambah efek menang (lihat CSS .game.win)
    input.disabled = true;                                  // kunci kolom isian
    document.getElementById("guess-button").disabled = true;
    document.getElementById("reset-button").classList.remove("hidden"); // munculkan tombol "Main Lagi"
  }

  input.value = "";
  input.focus(); // kursor langsung kembali ke kolom isian
}

function shakeGame() {
  // INFO: querySelector(".game") = cari elemen pertama dengan class "game" (pakai titik seperti CSS)
  const game = document.querySelector(".game");
  game.classList.remove("shake");
  void game.offsetWidth; // trik kecil agar animasi bisa diulang
  game.classList.add("shake");
}

// TANTANGAN: berapa percobaan paling sedikit yang PASTI cukup untuk angka 1-100?
// Petunjuk: selalu tebak angka TENGAH dari sisa kemungkinan (binary search).


/* ---------------------------------------------------------
   ALGORITMA 4: ANGKA BERHITUNG NAIK  →  konsep: PERULANGAN dengan penghitung
   Langkah (untuk setiap kotak angka):
   1. Mulai dari 0
   2. Tambah sedikit demi sedikit setiap 30 ms
   3. Berhenti saat sudah mencapai angka target
   --------------------------------------------------------- */
// INFO: "element" adalah PARAMETER: nilai yang dikirim saat function dipanggil, misalnya countUp(kotakUmur)
function countUp(element) {
  // INFO: dataset.target = membaca atribut data-target="..." di HTML
  const target = Number(element.dataset.target);
  // INFO: Math.ceil = bulatkan ke atas; Math.max(1, x) = ambil yang lebih besar (minimal 1)
  const step = Math.max(1, Math.ceil(target / 50)); // kira-kira 50 langkah
  let current = 0;

  // INFO: setInterval(fungsi, ms) = jalankan fungsi BERULANG-ULANG setiap sekian milidetik.
  //       "() => { ... }" adalah cara singkat menulis function (arrow function)
  const timer = setInterval(() => {
    current += step; // sama dengan: current = current + step
    if (current >= target) {
      current = target;
      clearInterval(timer); // kondisi berhenti: hentikan perulangan
    }
    element.textContent = current;
  }, 30);
}


/* ---------------------------------------------------------
   ALGORITMA 5: GANTI TEMA GELAP/TERANG  →  konsep: TOGGLE (dua keadaan)
   Jika tema sekarang "dark" → ubah ke "light", dan sebaliknya.
   --------------------------------------------------------- */
function toggleTheme() {
  // INFO: documentElement = tag <html>. dataset.theme = atribut data-theme di tag itu
  const html = document.documentElement;
  const button = document.getElementById("theme-toggle");

  if (html.dataset.theme === "dark") {
    html.dataset.theme = "light"; // CSS [data-theme="light"] langsung berlaku
    button.textContent = "☀️";
  } else {
    html.dataset.theme = "dark";
    button.textContent = "🌙";
  }
}


/* ---------------------------------------------------------
   BONUS (tidak wajib dipahami hari ini):
   memunculkan elemen dan mengisi skill bar saat terlihat di layar.
   --------------------------------------------------------- */
function setupScrollAnimations() {
  // INFO: IntersectionObserver = "pengamat" yang memberi tahu saat elemen masuk ke layar
  const observer = new IntersectionObserver((entries) => {
    // INFO: forEach = ulangi untuk SETIAP item di dalam daftar
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return; // belum terlihat → lewati
      const el = entry.target;

      el.classList.add("visible"); // memicu animasi .reveal.visible di CSS

      // isi semua skill bar di dalam elemen ini sesuai data-level
      el.querySelectorAll(".skill").forEach((skill) => {
        skill.querySelector(".skill-fill").style.width = skill.dataset.level + "%";
      });

      // hitung naik angka statistik
      if (el.classList.contains("stat-number")) countUp(el);

      observer.unobserve(el); // cukup sekali saja, berhenti mengamati elemen ini
    });
  }, { threshold: 0.2 }); // 0.2 = dianggap terlihat bila 20% bagiannya sudah masuk layar

  // INFO: querySelectorAll = cari SEMUA elemen yang cocok (hasilnya daftar)
  document.querySelectorAll(".reveal, .stat-number").forEach((el) => observer.observe(el));
}


/* ===================== MULAI SEMUANYA =====================
   Di atas kita hanya MEMBUAT function-function.
   Di bawah ini kita MEMANGGILNYA supaya benar-benar berjalan.
   ========================================================= */
showGreeting();
typeEffect();
startGame();
setupScrollAnimations();

// INFO: isi tahun di footer secara otomatis
document.getElementById("year").textContent = new Date().getFullYear();

// INFO: addEventListener("click", fungsi) = "kalau elemen ini DIKLIK, jalankan fungsi ini".
//       Perhatikan: nama fungsi ditulis TANPA (), karena kita tidak menjalankannya sekarang,
//       tapi nanti saat diklik
document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
document.getElementById("guess-button").addEventListener("click", checkGuess);
document.getElementById("reset-button").addEventListener("click", startGame);

// INFO: "keydown" = saat tombol keyboard ditekan. Jika tombolnya Enter, cek tebakan
document.getElementById("guess-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkGuess();
});
