// Cache favicon bulat ke localStorage agar tampil instan di semua halaman
(function () {
  const CIRCLE_URL = "https://wsrv.nl/?url=https%3A%2F%2Fcdn.imagetourls.com%2Fuploads%2FtyImg%2FKq5zCEYZ.jpg&w=128&h=128&fit=cover&mask=circle&output=png";
  try {
    if (!localStorage.getItem("jo_fav_Kq5zCEYZ_circle")) {
      const cImg = new Image();
      cImg.crossOrigin = "anonymous";
      cImg.onload = function () {
        try {
          const c = document.createElement("canvas");
          c.width = 64;
          c.height = 64;
          const ctx = c.getContext("2d");
          ctx.drawImage(cImg, 0, 0, 64, 64);
          const dataUrl = c.toDataURL("image/png");
          const f = document.getElementById("favicon");
          if (f) { f.type = "image/png"; f.href = dataUrl; }
          localStorage.setItem("jo_fav_Kq5zCEYZ_circle", dataUrl);
        } catch (_) {}
      };
      cImg.src = CIRCLE_URL;
    }
  } catch (_) {}
})();

// =====================================================================
// 1. DOMAIN RESMI YANG DIIZINKAN (Ganti dengan domain GitHub Pages Anda)
//    Jika dibuka di domain lain yang tidak ada di sini, halaman otomatis
//    menampilkan pesan: "Website yang kamu curi diblokir"
// =====================================================================
const ALLOWED_DOMAINS = [
  "",              // Mengizinkan uji coba lokal (file://)
  "localhost",
  "127.0.0.1",
  // "usernameanda.github.io"  <-- Hapus tanda // dan ganti dengan domain GitHub Pages Anda
];

// =====================================================================
// 2. DAFTAR LINK TUJUAN (Cukup tambah/ubah blok di sini saja!)
//    Pilihan warna: "pink" | "cyan" | "emerald"
//    liveDot: true (titik berkedip) | false
// =====================================================================
const DAFTAR_LAYANAN = [
  {
    nama: "Akses JIRUN KOMAL",
    url: "https://www-jirunkomal.vercel.app/login.html",
    label: "Utama",
    deskripsi: "Masuk ke halaman utama JIRUN KOMAL dengan navigasi modern, ringan, dan nyaman di berbagai ukuran layar.",
    warna: "pink",
    liveDot: false
  },
  {
    nama: "Akses JIRUN LIVE",
    url: "https://www-jirunlive.vercel.app/",
    label: "Live",
    deskripsi: "Buka ruang JIRUN LIVE dengan tampilan fokus, kontras jelas, dan pengalaman mulus saat dijalankan di aplikasi.",
    warna: "cyan",
    liveDot: true
  },

  // --- Contoh tambah link ke-3, ke-4, dst (hapus tanda //) ---
  // {
  //   nama: "Akses Layanan 3",
  //   url: "https://contoh-situs-3.com",
  //   label: "Baru",
  //   deskripsi: "Deskripsi singkat layanan ke-3 Anda.",
  //   warna: "emerald",
  //   liveDot: false
  // },
];

// Tampilkan layar blokir
function showBlockScreen() {
  const overlay = document.getElementById("block-overlay");
  if (overlay) overlay.hidden = false;
  document.body.style.overflow = "hidden";
}

// Cek domain resmi (aktifkan pembatasan penuh setelah domain GitHub Pages ditambahkan)
const currentHost = window.location.hostname.toLowerCase();
const hasCustomDomain = ALLOWED_DOMAINS.some((d) => d && d !== "localhost" && d !== "127.0.0.1");
if (hasCustomDomain && !ALLOWED_DOMAINS.includes(currentHost)) {
  showBlockScreen();
}

// Pencegahan dasar klik kanan & pintasan inspeksi kode
document.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  showBlockScreen();
});

document.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  const blocked =
    e.key === "F12" ||
    (e.ctrlKey && ["u", "s"].includes(key)) ||
    (e.ctrlKey && e.shiftKey && ["i", "j", "c"].includes(key));

  if (blocked) {
    e.preventDefault();
    showBlockScreen();
  }
});

// Tutup layar blokir saat diketuk kembali (khusus bila terpicu pintasan)
document.getElementById("block-overlay")?.addEventListener("click", () => {
  if (!hasCustomDomain || ALLOWED_DOMAINS.includes(currentHost)) {
    document.getElementById("block-overlay").hidden = true;
    document.body.style.overflow = "";
  }
});

// Render otomatis tombol & kartu layanan
const launcherContainer = document.getElementById("launcher-container");
const cardsContainer = document.getElementById("cards-container");
const countBadge = document.getElementById("jumlah-layanan");

const ICONS = {
  grid: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect></svg>',
  live: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2"></circle><path d="M16.24 7.76a6 6 0 0 1 0 8.49"></path><path d="M7.76 16.24a6 6 0 0 1 0-8.49"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path><path d="M4.93 19.07a10 10 0 0 1 0-14.14"></path></svg>',
  globe: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>',
  arrowRight: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>',
  arrowUpRight: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>'
};

const allowedThemes = ["pink", "cyan", "emerald"];
countBadge.textContent = `${DAFTAR_LAYANAN.length} Layanan`;

DAFTAR_LAYANAN.forEach((item, index) => {
  const theme = allowedThemes.includes(item.warna) ? item.warna : allowedThemes[index % allowedThemes.length];
  const iconSvg = item.liveDot ? ICONS.live : (index === 0 ? ICONS.grid : ICONS.globe);

  // Tombol kotak utama
  const btn = document.createElement("a");
  btn.href = item.url;
  btn.target = "_blank";
  btn.rel = "noopener noreferrer";
  btn.className = `launch-btn theme-${theme}`;

  const left = document.createElement("span");
  left.className = "launch-left";
  left.innerHTML = iconSvg;

  const labelSpan = document.createElement("span");
  labelSpan.textContent = item.nama;
  left.appendChild(labelSpan);

  btn.appendChild(left);
  btn.insertAdjacentHTML("beforeend", ICONS.arrowRight);
  launcherContainer.appendChild(btn);

  // Kartu layanan
  const card = document.createElement("article");
  card.className = `bento-item theme-${theme}`;

  const topGroup = document.createElement("div");
  const itemTop = document.createElement("div");
  itemTop.className = "item-top";

  const iconTile = document.createElement("div");
  iconTile.className = "icon-tile";
  iconTile.innerHTML = iconSvg;

  const tag = document.createElement("span");
  tag.className = "tag-clean";
  if (item.liveDot) {
    const dot = document.createElement("span");
    dot.className = "tag-dot";
    tag.appendChild(dot);
  }
  const tagText = document.createElement("span");
  tagText.textContent = item.label || `Menu ${index + 1}`;
  tag.appendChild(tagText);

  itemTop.appendChild(iconTile);
  itemTop.appendChild(tag);

  const title = document.createElement("h3");
  title.textContent = item.nama;

  const desc = document.createElement("p");
  desc.textContent = item.deskripsi || "";

  topGroup.appendChild(itemTop);
  topGroup.appendChild(title);
  topGroup.appendChild(desc);

  const cardLink = document.createElement("a");
  cardLink.href = item.url;
  cardLink.target = "_blank";
  cardLink.rel = "noopener noreferrer";
  cardLink.className = "bento-link";

  const linkText = document.createElement("span");
  linkText.textContent = item.nama;
  cardLink.appendChild(linkText);
  cardLink.insertAdjacentHTML("beforeend", ICONS.arrowUpRight);

  card.appendChild(topGroup);
  card.appendChild(cardLink);
  cardsContainer.appendChild(card);
});

// Highlight dock aktif
const dockLinks = document.querySelectorAll(".dock a");
dockLinks.forEach((link) => {
  link.addEventListener("click", () => {
    dockLinks.forEach((el) => el.classList.remove("active"));
    link.classList.add("active");
  });
});
