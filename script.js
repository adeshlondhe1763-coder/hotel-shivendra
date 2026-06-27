// ─── DATA ────────────────────────────────────────────
const ROOMS = [
  {
    id: "suite",
    nameEn: "Suite Room",
    nameHi: "सूट रूम",
    origPrice: "₹3,500",
    discPrice: "₹3,000",
    badge: "Best Choice",
    img: "newimages/suitroommain.jpeg",
    gallery: [
      "newimages/suitroom2.jpeg",
      "newimages/suitroom3.jpeg",
      "newimages/suitroom5.jpeg",
    ],
    facilities: [
      "Open Space",
      "5G WiFi",
      "Filtered Water",
      "Premium Mattress",
      "Big Spacious Room",
      "CCTV Security",
      "Air Conditioning",
      "Hot Water",
      "Room Service",
      "Daily Housekeeping",
    ],
  },
  {
    id: "3bed",
    nameEn: "3 Bed Room",
    nameHi: "3 बेड कमरा",
    origPrice: "₹2,300",
    discPrice: "₹2,000",
    badge: "Family Favourite",
    img: "newimages/3bedmain.jpeg",
    gallery: [
      "newimages/3bed2.jpeg",
      "images/3bed1.jpg",
      "newimages/3bedmain.jpeg",
    ],
    facilities: [
      "3 Beds",
      "Open Space",
      "5G WiFi",
      "Filtered Water",
      "Premium Mattress",
      "CCTV Security",
      "Air Conditioning",
      "Hot Water",
      "Room Service",
      "Daily Housekeeping",
    ],
  },
  {
    id: "ac",
    nameEn: "Regular AC Room",
    nameHi: "AC कमरा",
    origPrice: "₹2,000",
    discPrice: "₹1,800",
    badge: "Popular",
    img: "images/ac1.jpg",
    gallery: [
      "images/ac2.jpg",
      "images/ac3.jpg",
      "images/ac-nonacwashroom.jpg",
    ],
    facilities: [
      "Air Conditioning",
      "Open Space",
      "5G WiFi",
      "Filtered Water",
      "Premium Mattress",
      "CCTV Security",
      "Hot Water",
      "Room Service",
      "Daily Housekeeping",
    ],
  },
  {
    id: "nonac",
    nameEn: "Non AC Room",
    nameHi: "Non AC कमरा",
    origPrice: "₹1,500",
    discPrice: "₹1,400",
    badge: "Budget",
    img: "newimages/nonacmain.jpeg",
    gallery: [
      "newimages/nonac2.jpeg",
      "images/nonac3.jpg",
      "images/ac-nonacwashroom.jpg",
    ],
    facilities: [
      "Open Space",
      "5G WiFi",
      "Filtered Water",
      "Premium Mattress",
      "CCTV Security",
      "Hot Water",
      "Room Service",
      "Daily Housekeeping",
    ],
  },
];

const VEG_MENU = [
  { name: "Shevaga Fry", img: "images/shevaga_fry.png" },
  { name: "Dal Fry", img: "images/dal_fry.png" },
  { name: "Paneer Butter Masala", img: "images/paneer_butter_masala.png" },
  { name: "Veg Thali", img: "images/veg_thali.png" },
  { name: "Missal Pav", img: "images/new misal pav.png" },
  { name: "Pav Bhaji", img: "images/new pav bhaji.png" },
  { name: "Veg Biryani", img: "photo-1563379091339-03b21ab4a4f8" },
  { name: "Chapati", img: "images/new chapati.png" },
  { name: "Rice", img: "images/new rice.png" },
  { name: "Salad", img: "photo-1512621776951-a57141f2eefd" },
];
const NONVEG_MENU = [
  { name: "Mutton Curry", img: "photo-1585937421612-70a008356fbe" },
  { name: "Chicken Masala", img: "photo-1603894584373-5ac82b2ae398" },
  { name: "Machi Fry", img: "images/new fish fry.png" },
  { name: "Chuli Bhakri", img: "images/new bhakri.png" },
  { name: "Chicken Biryani", img: "photo-1631515243349-e0cb75fb8d3a" },
  { name: "Mutton Biryani", img: "photo-1589302168068-964664d93dc0" },
  { name: "Egg Curry", img: "photo-1551248429-40975aa4de74" },
  { name: "Tandoori Chicken", img: "photo-1603360946369-dc9bb6258143" },
  { name: "Fish Curry", img: "images/new fish curry.png" },
  { name: "Prawns Masala", img: "images/new prawns.png" },
];

// ─── STATE ───────────────────────────────────────────
let currentLang = "en";
let heroIdx = 0;
let heroTimer = null;
let countersDone = false;
let menuBuilt = false;

// ─── INIT ────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  buildRooms();
  buildMenu();
  initNavbar();
  initHero();
  initScrollAnimations();
  initCounters();
  setMinDates();
});

// ─── BUILD ROOMS ─────────────────────────────────────
function buildRooms() {
  const grid = document.getElementById("rooms-grid");
  grid.innerHTML = ROOMS.map(
    (r) => `
    <div class="room-card fade-up" onclick="openRoomDetail('${r.id}')">
      <div class="room-card-img">
        <img src="${r.img}" alt="${r.nameEn}" loading="lazy" />
        <span class="room-badge">${r.badge}</span>
      </div>
      <div class="room-card-body">
        <div class="room-card-name" data-roomid="${r.id}">${r.nameEn}</div>

        <div class="room-features">
          <span class="room-feat"><span class="room-feat-dot">●</span> Open Space</span>
          <span class="room-feat"><span class="room-feat-dot">●</span> 5G WiFi</span>
          <span class="room-feat"><span class="room-feat-dot">●</span> Premium Mattress</span>
        </div>
        <button class="room-book-btn"
          onclick="event.stopPropagation(); openModalForRoom('${r.id}')"
          data-en="Book Now" data-hi="अभी बुक करें">Book Now</button>
      </div>
    </div>
  `,
  ).join("");
}

// ─── OPEN ROOM DETAIL ────────────────────────────────
function openRoomDetail(id) {
  const r = ROOMS.find((x) => x.id === id);
  if (!r) return;
  document.getElementById("rd-hero-img").src = r.img;
  document.getElementById("rd-hero-img").alt = r.nameEn;
  document.getElementById("rd-name").textContent =
    currentLang === "hi" ? r.nameHi : r.nameEn;

  document.getElementById("rd-facilities").innerHTML = r.facilities
    .map(
      (f) =>
        `<div class="facility-item"><span class="check">✓</span> ${f}</div>`,
    )
    .join("");
  document.getElementById("rd-gallery").innerHTML = r.gallery
    .map(
      (src) =>
        `<div class="room-gallery-img"><img src="${src}" alt="${r.nameEn}" loading="lazy" /></div>`,
    )
    .join("");
  document.getElementById("rd-book-btn").onclick = () => openModalForRoom(id);
  document.getElementById("room-detail-overlay").classList.add("open");
  document.body.style.overflow = "hidden";
  document.getElementById("room-detail-overlay").scrollTop = 0;
}

function closeRoomDetail() {
  document.getElementById("room-detail-overlay").classList.remove("open");
  document.body.style.overflow = "";
}

// ─── OPEN MODAL FOR SPECIFIC ROOM ───────────────────
function openModalForRoom(roomId) {
  const r = ROOMS.find((x) => x.id === roomId);
  openModal(r ? r.nameEn : "");
}

// ─── BUILD MENU ──────────────────────────────────────
function buildMenu() {
  if (menuBuilt) return;
  menuBuilt = true;
  const container = document.getElementById("page-menu-section");
  if (!container) return;
  const makeItem = (item, type) => {
    let imgSrc = item.img;
    if (!imgSrc.startsWith('http') && !imgSrc.startsWith('images/')) {
      imgSrc = `https://images.unsplash.com/${item.img}?w=100&h=100&fit=crop&q=75`;
    }
    return `
    <div class="menu-item">
      <div class="menu-img">
        <img src="${imgSrc}"
             alt="${item.name}" loading="lazy" onerror="this.style.display='none'" />
      </div>
      <div>
        <div class="menu-item-name">${item.name}</div>
        <div class="menu-item-type">${type === "veg" ? "🟢 Vegetarian" : "🔴 Non-Vegetarian"}</div>
      </div>
      <div class="menu-dot ${type}"></div>
    </div>`;
  };
  container.innerHTML = `
    <div class="menu-title">
      <span data-en="Veg Menu" data-hi="शाकाहारी मेनू">Veg Menu</span>
      <span class="menu-badge veg">Veg</span>
    </div>
    <div class="menu-grid">${VEG_MENU.map((i) => makeItem(i, "veg")).join("")}</div>
    <div class="menu-title">
      <span data-en="Non Veg Menu" data-hi="मांसाहारी मेनू">Non Veg Menu</span>
      <span class="menu-badge nonveg">Non-Veg</span>
    </div>
    <div class="menu-grid">${NONVEG_MENU.map((i) => makeItem(i, "nonveg")).join("")}</div>
  `;
}

// ─── PAGE NAVIGATION (Restaurant / Bar) ─────────────
function openPage(name) {
  const page = document.getElementById(name + "-page");
  if (!page) return;
  page.classList.add("open");
  document.body.style.overflow = "hidden";
  page.scrollTop = 0;
}

function closePage(name) {
  const page = document.getElementById(name + "-page");
  if (!page) return;
  page.classList.remove("open");
  document.body.style.overflow = "";
}

// ─── NAVBAR ──────────────────────────────────────────
function initNavbar() {
  const nav = document.getElementById("navbar");
  window.addEventListener(
    "scroll",
    () => {
      nav.classList.toggle("scrolled", window.scrollY > 60);
    },
    { passive: true },
  );

  document.getElementById("hamburger").addEventListener("click", () => {
    const mobileNav = document.getElementById("mobile-nav");
    if (mobileNav.classList.contains("open")) {
      closeMobileNav();
    } else {
      mobileNav.classList.add("open");
      document.getElementById("hamburger").classList.add("open");
      document.body.style.overflow = "hidden";
    }
  });
  document
    .getElementById("mobile-nav-close")
    .addEventListener("click", closeMobileNav);
  document.querySelectorAll(".mobile-nav a[data-scroll]").forEach((a) => {
    a.addEventListener("click", closeMobileNav);
  });
  document.querySelectorAll("[data-scroll]").forEach((el) => {
    el.addEventListener("click", (e) => {
      const href = el.getAttribute("href");
      if (href && href.startsWith("#")) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target)
          target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

function closeMobileNav() {
  document.getElementById("mobile-nav").classList.remove("open");
  document.getElementById("hamburger").classList.remove("open");
  document.body.style.overflow = "";
}

// ─── HERO ────────────────────────────────────────────
function initHero() {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".hero-dot");
  function go(idx) {
    slides[heroIdx].classList.remove("active");
    dots[heroIdx].classList.remove("active");
    heroIdx = (idx + slides.length) % slides.length;
    slides[heroIdx].classList.add("active");
    dots[heroIdx].classList.add("active");
  }
  heroTimer = setInterval(() => go(heroIdx + 1), 4500);
  window.goToSlide = (idx) => {
    clearInterval(heroTimer);
    go(idx);
    heroTimer = setInterval(() => go(heroIdx + 1), 4500);
  };
}

// ─── SCROLL ANIMATIONS ───────────────────────────────
function initScrollAnimations() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll(".fade-up").forEach((el) => io.observe(el));
}

// ─── COUNTERS ────────────────────────────────────────
function initCounters() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          runCounters();
          io.disconnect();
        }
      });
    },
    { threshold: 0.5 },
  );
  const strip = document.querySelector(".highlights");
  if (strip) io.observe(strip);
}
function runCounters() {
  if (countersDone) return;
  countersDone = true;
  document.querySelectorAll(".counter").forEach((el) => {
    const target = parseInt(el.dataset.target, 10);
    let current = 0;
    const step = Math.ceil(target / 40);
    const t = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current;
      if (current >= target) clearInterval(t);
    }, 40);
  });
}

// ─── MODAL ───────────────────────────────────────────
function openModal(roomName) {
  document.getElementById("modal-overlay").classList.add("open");
  document.body.style.overflow = "hidden";
  if (roomName) {
    const sel = document.getElementById("f-room");
    for (let i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === roomName) {
        sel.selectedIndex = i;
        break;
      }
    }
  }
}

function closeModal() {
  document.getElementById("modal-overlay").classList.remove("open");
  document.body.style.overflow = "";
}

function handleModalOverlayClick(e) {
  if (e.target === document.getElementById("modal-overlay")) closeModal();
}

function submitBooking() {
  const name = document.getElementById("f-name").value.trim();
  const phone = document.getElementById("f-phone").value.trim();
  const room = document.getElementById("f-room").value;
  const checkin = document.getElementById("f-checkin").value;
  const checkout = document.getElementById("f-checkout").value;
  const notes = document.getElementById("f-notes").value.trim();
  if (!name || !phone || !room) {
    alert("Please fill in your name, phone, and room type.");
    return;
  }
  const fmtDate = (d) =>
    d
      ? new Date(d).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
      : "Not specified";
  const msg = [
    "🏨 *Hotel Shivendra — Booking Enquiry*",
    "",
    `👤 *Name:* ${name}`,
    `📱 *Phone:* ${phone}`,
    `🛏️ *Room Type:* ${room}`,
    `📅 *Check In:* ${fmtDate(checkin)}`,
    `📅 *Check Out:* ${fmtDate(checkout)}`,
    notes ? `📝 *Special Requests:* ${notes}` : "",
    "",
    "✅ Please confirm availability. Thank you!",
  ]
    .filter(Boolean)
    .join("\n");
  window.open(
    "https://wa.me/919049889577?text=" + encodeURIComponent(msg),
    "_blank",
  );
  closeModal();
}

function setMinDates() {
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("f-checkin").min = today;
  document.getElementById("f-checkout").min = today;
  document.getElementById("f-checkin").addEventListener("change", function () {
    document.getElementById("f-checkout").min = this.value || today;
  });
}

// ─── LANGUAGE TOGGLE ─────────────────────────────────
document.getElementById("lang-toggle").addEventListener("click", function () {
  currentLang = currentLang === "en" ? "hi" : "en";
  this.textContent = currentLang === "en" ? "हिंदी" : "English";
  applyLanguage();
});

function applyLanguage() {
  document.querySelectorAll("[data-en][data-hi]").forEach((el) => {
    const val = currentLang === "en" ? el.dataset.en : el.dataset.hi;
    if (val !== undefined) el.innerHTML = val;
  });
  const heroTitle = document.querySelector(".hero-title");
  if (heroTitle) {
    heroTitle.innerHTML =
      currentLang === "hi"
        ? "होटल शिवेंद्र में<br><span>आपका स्वागत है</span>"
        : "Welcome to<br><span>Hotel Shivendra</span>";
  }
  document.querySelectorAll("[data-roomid]").forEach((el, i) => {
    if (ROOMS[i])
      el.textContent = currentLang === "hi" ? ROOMS[i].nameHi : ROOMS[i].nameEn;
  });
  const rdName = document.getElementById("rd-name");
  if (rdName && rdName.textContent) {
    const r = ROOMS.find((x) =>
      [x.nameEn, x.nameHi].includes(rdName.textContent),
    );
    if (r) rdName.textContent = currentLang === "hi" ? r.nameHi : r.nameEn;
  }
}

// ─── KEYBOARD ESC ────────────────────────────────────
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  closeModal();
  if (document.getElementById("room-detail-overlay").classList.contains("open"))
    closeRoomDetail();
  if (document.getElementById("restaurant-page").classList.contains("open"))
    closePage("restaurant");
  if (document.getElementById("bar-page").classList.contains("open"))
    closePage("bar");
});
