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
// 1. DOMAIN RESMI YANG DIIZINKAN (PROTEKSI ANTI-CURI FULL)
//    Jika website dibuka di domain selain daftar ini, layar penuh
//    ERROR 403 "Website yang kamu curi diblokir!" otomatis terkunci.
// =====================================================================
const ALLOWED_DOMAINS = [
  "",              // Mengizinkan uji coba lokal (file://)
  "localhost",
  "127.0.0.1",
  // "usernameanda.github.io",   // <-- Hapus // lalu isi domain GitHub Pages / Vercel Anda
  // "jirunofficial.com",        // <-- Contoh domain custom resmi
];

// =====================================================================
// Link tujuan pengalihan jika ada yang mencoba mencuri/melihat kode website
// Ubah URL ini jika ingin mengarahkan ke halaman blokir lain milik Anda sendiri
const AKTIFKAN_REDIRECT = true;
const REDIRECT_URL_BLOKIR = "https://www.komdigi.go.id/berita/berita-komdigi/detail/trust-positif";

// =====================================================================
// 2. SIMPAN LINK WEBSITE TUJUAN (Cukup tambah/ubah di sini!)
//    Pilihan warna: "pink" | "cyan" | "emerald"
//    liveDot: true (titik merah berkedip) | false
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

  // --- Contoh tambah link website tujuan ke-3, ke-4, dst (hapus tanda //) ---
  // {
  //   nama: "Akses Layanan 3",
  //   url: "https://contoh-situs-3.com",
  //   label: "Baru",
  //   deskripsi: "Deskripsi singkat layanan ke-3 Anda.",
  //   warna: "emerald",
  //   liveDot: false
  // },
];

// =====================================================================
// 3. SIMPAN SEMUA AKUN SOCIAL MEDIA RESMI JIRUN OFFICIAL
//    Ubah username / url / keterangan sesuai akun asli Anda.
//    Pilihan platform: "tiktok" | "instagram" | "youtube" | "telegram" | "whatsapp" | "x"
//    aktif: true (tampil) | false (disembunyikan)
// =====================================================================
const SOSIAL_MEDIA = [
  {
    platform: "tiktok",
    nama: "TikTok",
    handle: "@jirunofficial",
    url: "https://www.tiktok.com/@jirunofficial",
    keterangan: "Konten seru, clip terbaru, dan info live resmi JIRUN OFFICIAL.",
    aktif: true
  },
  {
    platform: "instagram",
    nama: "Instagram",
    handle: "@jirunofficial",
    url: "https://www.instagram.com/jirunofficial",
    keterangan: "Update pengumuman, story harian, dan sorotan komunitas.",
    aktif: true
  },
  {
    platform: "youtube",
    nama: "YouTube",
    handle: "@jirunofficial",
    url: "https://www.youtube.com/@jirunofficial",
    keterangan: "Video lengkap, siaran ulang, dan dokumentasi resmi.",
    aktif: true
  },
  {
    platform: "telegram",
    nama: "Telegram",
    handle: "@jirunofficial",
    url: "https://t.me/jirunofficial",
    keterangan: "Channel informasi cepat, jadwal rilis, dan link terbaru.",
    aktif: true
  },
  {
    platform: "whatsapp",
    nama: "WhatsApp",
    handle: "Saluran Resmi",
    url: "https://whatsapp.com/channel/",
    keterangan: "Saluran resmi untuk notifikasi langsung ke ponsel kamu.",
    aktif: true
  },
  {
    platform: "x",
    nama: "X (Twitter)",
    handle: "@jirunofficial",
    url: "https://x.com/jirunofficial",
    keterangan: "Info singkat real-time dan pemberitahuan penting portal.",
    aktif: true
  }
];

// =====================================================================
// 4. SISTEM PROTEKSI ANTI-CURI & LAYAR ERROR 403 FULL
// =====================================================================
const currentHost = window.location.hostname.toLowerCase();
const hasCustomDomain = ALLOWED_DOMAINS.some((d) => d && d !== "localhost" && d !== "127.0.0.1");
const isUnauthorizedDomain = hasCustomDomain && !ALLOWED_DOMAINS.includes(currentHost);

let isUnauthorizedFrame = false;
try {
  if (window.top !== window.self) {
    const refHost = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : "";
    if (hasCustomDomain && refHost && !ALLOWED_DOMAINS.includes(refHost)) {
      isUnauthorizedFrame = true;
    }
  }
} catch (_) {
  if (hasCustomDomain) isUnauthorizedFrame = true;
}

const isHardBlocked = isUnauthorizedDomain || isUnauthorizedFrame;

function showBlockScreen(reason, statusText, allowDismiss) {
  const overlay = document.getElementById("block-overlay");
  const reasonEl = document.getElementById("block-reason");
  const statusEl = document.getElementById("block-status");
  const hostEl = document.getElementById("block-host");
  const closeBtn = document.getElementById("block-close-btn");

  if (!overlay) return;
  if (reasonEl && reason) reasonEl.textContent = reason;
  if (statusEl && statusText) statusEl.textContent = statusText;
  if (hostEl) hostEl.textContent = currentHost || "Lokal (file://)";

  if (closeBtn) {
    closeBtn.hidden = !allowDismiss || isHardBlocked;
  }

  overlay.hidden = false;
  document.body.style.overflow = "hidden";

  if (AKTIFKAN_REDIRECT && REDIRECT_URL_BLOKIR) {
    try {
      setTimeout(() => {
        window.location.replace(REDIRECT_URL_BLOKIR);
      }, 120);
    } catch (_) {
      window.location.href = REDIRECT_URL_BLOKIR;
    }
  }
}

function hideBlockScreen() {
  if (isHardBlocked) return;
  const overlay = document.getElementById("block-overlay");
  if (overlay) overlay.hidden = true;
  document.body.style.overflow = "";
}

// Kunci penuh jika domain / iframe bukan resmi
if (isUnauthorizedDomain) {
  showBlockScreen(
    "Domain ini tidak terdaftar sebagai portal resmi JIRUN OFFICIAL. Penyalinan atau pencurian website tidak diizinkan.",
    "DOMAIN ILEGAL (403)",
    false
  );
} else if (isUnauthorizedFrame) {
  showBlockScreen(
    "Halaman ini tidak diizinkan untuk disematkan (iframe) di website lain tanpa izin JIRUN OFFICIAL.",
    "EMBED DIBLOKIR (403)",
    false
  );
}

// Cegah klik kanan, drag, copy, dan pintasan inspeksi kode
document.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  showBlockScreen(
    "Klik kanan dinonaktifkan untuk melindungi kode dan aset resmi JIRUN OFFICIAL.",
    "AKSI DIBLOKIR (403)",
    !AKTIFKAN_REDIRECT
  );
});

document.addEventListener("copy", (e) => {
  e.preventDefault();
  showBlockScreen(
    "Penyalinan konten atau kode dari halaman resmi JIRUN OFFICIAL tidak diizinkan.",
    "COPY DIBLOKIR (403)",
    !AKTIFKAN_REDIRECT
  );
});

document.addEventListener("dragstart", (e) => {
  e.preventDefault();
});

document.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  const blocked =
    e.key === "F12" ||
    (e.ctrlKey && ["u", "s", "p", "c"].includes(key)) ||
    (e.ctrlKey && e.shiftKey && ["i", "j", "c"].includes(key));

  if (blocked) {
    e.preventDefault();
    showBlockScreen(
      "Pintasan inspeksi, cetak, atau simpan kode tidak diizinkan pada portal resmi JIRUN OFFICIAL.",
      "INSPEKSI DIBLOKIR (403)",
      true
    );
  }
});

// Tombol kembali hanya aktif jika berada di domain resmi
document.getElementById("block-close-btn")?.addEventListener("click", hideBlockScreen);
document.getElementById("block-overlay")?.addEventListener("click", (e) => {
  if (e.target.id === "block-overlay" && !isHardBlocked) {
    hideBlockScreen();
  }
});

// =====================================================================
// 5. RENDER OTOMATIS LINK WEBSITE TUJUAN & SOCIAL MEDIA
// =====================================================================
const launcherContainer = document.getElementById("launcher-container");
const cardsContainer = document.getElementById("cards-container");
const socialContainer = document.getElementById("social-container");
const countBadge = document.getElementById("jumlah-layanan");

const ICONS = {
  grid: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect></svg>',
  live: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2"></circle><path d="M16.24 7.76a6 6 0 0 1 0 8.49"></path><path d="M7.76 16.24a6 6 0 0 1 0-8.49"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path><path d="M4.93 19.07a10 10 0 0 1 0-14.14"></path></svg>',
  globe: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>',
  arrowRight: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>',
  arrowUpRight: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>',
  tiktok: '<svg width="48" height="48" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="48" height="48" rx="12" fill="#010101"/><g transform="translate(10,9) scale(1.18)"><path transform="translate(-0.9,-0.8)" fill="#25F4EE" d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"/><path transform="translate(0.9,0.8)" fill="#FE2C55" d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"/><path fill="#FFFFFF" d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"/></g></svg>',
  instagram: '<svg width="48" height="48" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><radialGradient id="igGrad" cx="30%" cy="107%" r="150%"><stop offset="0%" stop-color="#fdf497"/><stop offset="5%" stop-color="#fdf497"/><stop offset="45%" stop-color="#fd5949"/><stop offset="60%" stop-color="#d6249f"/><stop offset="90%" stop-color="#285AEB"/></radialGradient></defs><rect width="48" height="48" rx="12" fill="url(#igGrad)"/><rect x="10.5" y="10.5" width="27" height="27" rx="7.5" fill="none" stroke="#FFFFFF" stroke-width="3"/><circle cx="24" cy="24" r="6.4" fill="none" stroke="#FFFFFF" stroke-width="3"/><circle cx="31.8" cy="16.2" r="2" fill="#FFFFFF"/></svg>',
  youtube: '<svg width="48" height="48" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="48" height="48" rx="12" fill="#FFFFFF"/><path fill="#FF0000" d="M40.2 15.9a4.3 4.3 0 0 0-3-3C34.5 12.2 24 12.2 24 12.2s-10.5 0-13.2.7a4.3 4.3 0 0 0-3 3C7.1 18.6 7.1 24 7.1 24s0 5.4.7 8.1a4.3 4.3 0 0 0 3 3c2.7.7 13.2.7 13.2.7s10.5 0 13.2-.7a4.3 4.3 0 0 0 3-3c.7-2.7.7-8.1.7-8.1s0-5.4-.7-8.1z"/><polygon fill="#FFFFFF" points="20.6,29.1 20.6,18.9 29.4,24"/></svg>',
  telegram: '<svg width="48" height="48" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="tgGrad" x1="50%" y1="0%" x2="50%" y2="100%"><stop offset="0%" stop-color="#37AEE2"/><stop offset="100%" stop-color="#1E96C8"/></linearGradient></defs><rect width="48" height="48" rx="12" fill="url(#tgGrad)"/><path fill="#FFFFFF" d="M35.6 13.7l-4.5 21.1c-.3 1.5-1.2 1.9-2.5 1.2l-6.8-5-3.3 3.2c-.4.4-.7.7-1.4.7l.5-7 12.7-11.5c.6-.5-.1-.8-.9-.3l-15.7 9.9-6.8-2.1c-1.5-.5-1.5-1.5.3-2.2l26.5-10.2c1.2-.5 2.3.3 1.9 2.2z"/></svg>',
  whatsapp: '<svg width="48" height="48" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="48" height="48" rx="12" fill="#25D366"/><path fill="#FFFFFF" d="M24.05 9.5C16.1 9.5 9.65 15.95 9.65 23.9c0 2.54.66 5.02 1.92 7.2L9.5 38.5l7.62-2a14.37 14.37 0 0 0 6.93 1.77c7.95 0 14.4-6.45 14.4-14.4S32 9.5 24.05 9.5zm0 26.35c-2.15 0-4.25-.58-6.08-1.66l-.44-.26-4.52 1.19 1.21-4.4-.28-.45a11.9 11.9 0 0 1-1.83-6.37c0-6.58 5.36-11.94 11.94-11.94 6.58 0 11.94 5.36 11.94 11.94 0 6.58-5.36 11.95-11.94 11.95zm6.55-8.94c-.36-.18-2.12-1.05-2.45-1.17-.33-.12-.57-.18-.81.18-.24.36-.93 1.17-1.14 1.41-.21.24-.42.27-.78.09-.36-.18-1.52-.56-2.89-1.78-1.07-.95-1.79-2.13-2-2.49-.21-.36-.02-.55.16-.73.16-.16.36-.42.54-.63.18-.21.24-.36.36-.6.12-.24.06-.45-.03-.63-.09-.18-.81-1.95-1.11-2.67-.29-.7-.59-.61-.81-.62h-.69c-.24 0-.63.09-.96.45-.33.36-1.26 1.23-1.26 3s1.29 3.48 1.47 3.72c.18.24 2.54 3.88 6.16 5.44.86.37 1.53.59 2.05.76.86.27 1.65.23 2.27.14.69-.1 2.12-.87 2.42-1.71.3-.84.3-1.56.21-1.71-.09-.15-.33-.24-.69-.42z"/></svg>',
  x: '<svg width="48" height="48" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="48" height="48" rx="12" fill="#000000"/><path fill="#FFFFFF" transform="translate(11,11) scale(1.08)" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>'
};

const allowedThemes = ["pink", "cyan", "emerald"];
if (countBadge) countBadge.textContent = `${DAFTAR_LAYANAN.length} Layanan`;

if (launcherContainer && cardsContainer) {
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
}

// Render otomatis kartu Social Media resmi @jirunofficial
if (socialContainer) {
  socialContainer.innerHTML = "";
  const activeSocials = SOSIAL_MEDIA.filter((s) => s.aktif !== false);
  activeSocials.forEach((soc) => {
    const plat = (soc.platform || "globe").toLowerCase();
    const iconSvg = ICONS[plat] || ICONS.globe;

    const link = document.createElement("a");
    link.href = soc.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = `social-card plat-${plat}`;

    const head = document.createElement("div");
    head.className = "social-head";

    const badge = document.createElement("div");
    badge.className = "social-icon";
    badge.innerHTML = iconSvg;

    const meta = document.createElement("div");
    meta.className = "social-meta";

    const title = document.createElement("h3");
    title.textContent = soc.nama;

    const handle = document.createElement("span");
    handle.className = "social-handle";
    handle.textContent = soc.handle;

    meta.appendChild(title);
    meta.appendChild(handle);
    head.appendChild(badge);
    head.appendChild(meta);

    const desc = document.createElement("p");
    desc.textContent = soc.keterangan || "";

    const cta = document.createElement("span");
    cta.className = "social-cta";
    cta.innerHTML = `<span>Kunjungi</span>${ICONS.arrowUpRight}`;

    link.appendChild(head);
    link.appendChild(desc);
    link.appendChild(cta);
    socialContainer.appendChild(link);
  });
}

// Highlight dock aktif
const dockLinks = document.querySelectorAll(".dock a");
dockLinks.forEach((link) => {
  link.addEventListener("click", () => {
    dockLinks.forEach((el) => el.classList.remove("active"));
    link.classList.add("active");
  });
});
