// 1. Toggle Menu Mobile
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Tutup menu saat link diklik di layar kecil
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// 2. Filter Portofolio
const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filterValue = btn.getAttribute("data-filter");

    portfolioItems.forEach((item) => {
      const category = item.getAttribute("data-category");
      if (filterValue === "all" || category === filterValue) {
        item.classList.remove("hide");
      } else {
        item.classList.add("hide");
      }
    });
  });
});

// 3. Modal Detail Portofolio
const modal = document.getElementById("portfolioModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalMaterial = document.getElementById("modalMaterial");
const modalDesc = document.getElementById("modalDesc");
const modalClose = document.getElementById("modalClose");
const modalOrderBtn = document.getElementById("modalOrderBtn");

portfolioItems.forEach((item) => {
  item.addEventListener("click", () => {
    const imgSrc = item.querySelector("img").getAttribute("src");
    modalImg.src = imgSrc;
    modalTitle.textContent = item.getAttribute("data-title");
    modalMaterial.textContent = item.getAttribute("data-material");
    modalDesc.textContent = item.getAttribute("data-desc");
    modal.classList.add("show");
  });
});

modalClose.addEventListener("click", () => modal.classList.remove("show"));
modalOrderBtn.addEventListener("click", () => modal.classList.remove("show"));

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("show");
  }
});

// 4. Kirim Form Konsultasi ke WhatsApp
const waForm = document.getElementById("waForm");

waForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const produk = document.getElementById("produk").value;
  const pesan = document.getElementById("pesan").value.trim();

  // Ganti nomor di bawah dengan nomor WhatsApp bisnis Anda (awalan 62)
  const nomorWA = "6281234567890";
  const teks =
    `Halo Tukang Kayu Furniture,%0A` +
    `Nama: ${encodeURIComponent(nama)}%0A` +
    `Kebutuhan: ${encodeURIComponent(produk)}%0A` +
    `Detail: ${encodeURIComponent(pesan)}`;

  window.open(`https://wa.me/${nomorWA}?text=${teks}`, "_blank");
});
