// ===== 1. SENARAI GAMBAR BAJU STREETLADY STORE =====
// Tukar nama fail di bawah ikut nama sebenar gambar anda dalam folder images/
const senaraiBaju = [
  {
    img: "images/shirt-1.jpg",
    nama: "Lilac Oversized Cotton Shirt",
    kategori: "tops",
    saiz: "Saiz M • Grade A",
    harga: "RM 18.00"
  },
  {
    img: "images/shirt-2.jpg",
    nama: "Cream Knit Cropped Cardigan",
    kategori: "outerwear",
    saiz: "Free Size • Like New",
    harga: "RM 25.00"
  },
  {
    img: "images/shirt-3.jpg",
    nama: "Pearl Satin Workwear Blouse",
    kategori: "tops",
    saiz: "Saiz S-M • Minimalist",
    harga: "RM 20.00"
  },
  {
    img: "images/shirt-4.jpg",
    nama: "Lavender Corduroy Overshirt",
    kategori: "outerwear",
    saiz: "Saiz L • Relaxed Fit",
    harga: "RM 28.00"
  }
];

document.addEventListener('DOMContentLoaded', () => {
  // 2. Mobile Navigation Toggle
  const menuBtn = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const isExpanded = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', isExpanded);
    });
  }

  // 3. Render Hanger Rack Items Automatically
  const track = document.getElementById('hanger-track');

  if (track) {
    track.innerHTML = senaraiBaju.map(baju => `
      <article class="hanger-item" data-category="${baju.kategori}">
        <img src="${baju.img}" alt="${baju.nama} - ${baju.saiz}" loading="lazy">
        <h3>${baju.nama}</h3>
        <p>${baju.saiz}</p>
        <p class="price-tag">${baju.harga}</p>
      </article>
    `).join('');

    // Hanger Rack Arrow & Keyboard Controls
    const prevBtn = document.getElementById('rack-prev');
    const nextBtn = document.getElementById('rack-next');
    const scrollAmount = 285;

    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      });

      nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      });

      track.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        } else if (e.key === 'ArrowLeft') {
          track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        }
      });
    }
  }

  // 4. Category Filter Buttons
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');
      const items = document.querySelectorAll('.hanger-item');
      items.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // 5. Contact Form Static-Safe Validation
  const enquiryForm = document.getElementById('enquiry-form');
  const formFeedback = document.getElementById('form-feedback');

  if (enquiryForm && formFeedback) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('fullname').value.trim();
      formFeedback.style.display = 'block';
      formFeedback.innerHTML = `<strong>Thank you, ${name}!</strong> Your enquiry details passed validation. Because this site is hosted statically on GitHub Pages, no message was transmitted to a backend server—please message us on WhatsApp (<strong>010-257 7252</strong>) for instant reply.`;
      enquiryForm.reset();
    });
  }
});
