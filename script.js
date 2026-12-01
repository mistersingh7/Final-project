/* =========================================================
   ROYAL HOTEL — UNIFIED SINGLE-PAGE APPLICATION LOGIC
   ========================================================= */

const HOTELS = [
  {
    id: "hotel-maurya",
    name: "Hotel Maurya",
    city: "Patna",
    location: "South Gandhi Maidan, Patna, Bihar",
    rating: 4.5,
    price: 3500,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Iconic five-star landmark in central Patna offering warm hospitality, lush lawns, and executive suites.",
    amenities: ["Free WiFi", "Swimming Pool", "Fine Restaurant", "Airport Shuttle", "Gym", "24/7 Room Service"],
    rooms: [
      { type: "Standard Deluxe Room", price: 3500, details: "King bed, city view, complimentary breakfast" },
      { type: "Executive Club Suite", price: 5200, details: "Lounge access, workspace, pool view" },
      { type: "Royal Heritage Suite", price: 8500, details: "Living room, butler service, spa voucher" }
    ]
  },
  {
    id: "grand-empire",
    name: "The Grand Empire",
    city: "Patna",
    location: "Bailey Road, Patna, Bihar",
    rating: 4.3,
    price: 2800,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Contemporary business and family hotel with spacious banquet halls, modern interiors, and cozy suites.",
    amenities: ["Free WiFi", "Free Parking", "Restaurant", "Air Conditioning", "24/7 Security"],
    rooms: [
      { type: "Standard Room", price: 2800, details: "Queen bed, high-speed WiFi, smart TV" },
      { type: "Deluxe Family Room", price: 4200, details: "Spacious seating, breakfast included" },
      { type: "Empire Suite", price: 6800, details: "City view, dining area, luxury bathtub" }
    ]
  },
  {
    id: "lemon-tree-delhi",
    name: "Lemon Tree Premier",
    city: "Delhi",
    location: "Aerocity, New Delhi",
    rating: 4.6,
    price: 4200,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Minutes from IGI Airport, blending vibrant modern comfort with serene spa facilities and rooftop dining.",
    amenities: ["Free WiFi", "Swimming Pool", "Spa & Wellness", "Airport Transfer", "24/7 Cafe"],
    rooms: [
      { type: "Superior Room", price: 4200, details: "Soundproof windows, ergonomic workspace" },
      { type: "Executive Suite", price: 6400, details: "King bed, bathtub, evening refreshments" },
      { type: "Premier Luxury Suite", price: 9500, details: "Separate lounge, complimentary airport pickup" }
    ]
  },
  {
    id: "taj-palace-delhi",
    name: "Taj Palace",
    city: "Delhi",
    location: "Diplomatic Enclave, New Delhi",
    rating: 4.8,
    price: 6500,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Six acres of lush greens in central Delhi offering timeless Indian royalty, fine dining, and signature care.",
    amenities: ["Heated Pool", "Luxury Spa", "Fine Dining", "Valet Parking", "Free WiFi", "Concierge"],
    rooms: [
      { type: "Deluxe Garden Room", price: 6500, details: "Garden view, marble bath, luxury linens" },
      { type: "Taj Club Room", price: 9800, details: "Club lounge access, one-way airport transfer" },
      { type: "Presidential Palace Suite", price: 15500, details: "Private dining, personal butler, spa session" }
    ]
  },
  {
    id: "marine-plaza-mumbai",
    name: "Hotel Marine Plaza",
    city: "Mumbai",
    location: "Marine Drive, Mumbai, Maharashtra",
    rating: 4.4,
    price: 5000,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Boutique sea-facing luxury on iconic Marine Drive featuring a rooftop pool overlooking the Arabian Sea.",
    amenities: ["Sea View", "Rooftop Pool", "Free WiFi", "Valet Parking", "24/7 Room Service"],
    rooms: [
      { type: "Sea Facing Deluxe", price: 5000, details: "Arabian Sea view, breakfast buffet included" },
      { type: "Executive Ocean Suite", price: 7800, details: "Separate lounge, sunset view, minibar" },
      { type: "Marine Royal Suite", price: 12000, details: "Panoramic sea view, designer bath" }
    ]
  },
  {
    id: "orchid-mumbai",
    name: "The Orchid Hotel",
    city: "Mumbai",
    location: "Vile Parle East, Mumbai, Maharashtra",
    rating: 4.2,
    price: 3200,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Eco-friendly five-star comfort near Mumbai Airport with rooftop dining and sustainable luxury amenities.",
    amenities: ["Eco-Certified", "Rooftop Pool", "Free WiFi", "Airport Pickup", "Gym"],
    rooms: [
      { type: "Deluxe Eco Room", price: 3200, details: "Rain shower, modern decor, free WiFi" },
      { type: "Executive Room", price: 4800, details: "Lounge privileges, breakfast included" },
      { type: "Orchid Luxury Suite", price: 7500, details: "Living area, jacuzzi tub, late checkout" }
    ]
  },
  {
    id: "royal-orchid-bangalore",
    name: "Hotel Royal Orchid",
    city: "Bangalore",
    location: "Old Airport Road, Bengaluru, Karnataka",
    rating: 4.5,
    price: 3800,
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Overlooking the Karnataka Golf Association course with peaceful green views and swift business connectivity.",
    amenities: ["Golf View", "Swimming Pool", "Free WiFi", "Business Center", "Valet Parking"],
    rooms: [
      { type: "Deluxe Golf View", price: 3800, details: "Private balcony, golf view, breakfast included" },
      { type: "Executive Suite", price: 5900, details: "Spacious workstation, club lounge access" },
      { type: "Royal Pool Villa", price: 9800, details: "Private plunge pool, butler service" }
    ]
  },
  {
    id: "park-kolkata",
    name: "The Park Hotel",
    city: "Kolkata",
    location: "Park Street, Kolkata, West Bengal",
    rating: 4.3,
    price: 2900,
    image: "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Located on vibrant Park Street with designer rooms, acclaimed Bengali dining, and a relaxing wellness spa.",
    amenities: ["Free WiFi", "Swimming Pool", "Aura Spa", "Fine Dining", "24/7 Security"],
    rooms: [
      { type: "Luxury Room", price: 2900, details: "Artistic interiors, Park Street location" },
      { type: "Residence Suite", price: 4900, details: "Lounge access, complimentary breakfast" },
      { type: "Presidential Suite", price: 8900, details: "Private bar, dining room, luxury bath" }
    ]
  },
  {
    id: "radisson-jaipur",
    name: "Radisson Blu Palace",
    city: "Jaipur",
    location: "Tonk Road, Jaipur, Rajasthan",
    rating: 4.7,
    price: 4500,
    image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Pink City elegance featuring rooftop infinity pools, royal Rajasthani architecture, and heritage dining.",
    amenities: ["Rooftop Pool", "Free WiFi", "Heritage Dining", "Spa", "Free Parking"],
    rooms: [
      { type: "Standard Deluxe Room", price: 4500, details: "King bed, Rajasthani accents, breakfast" },
      { type: "Executive Garden Suite", price: 7500, details: "Separate living room, pool view" },
      { type: "Royal Heritage Villa", price: 12500, details: "Private terrace, royal dining experience" }
    ]
  }
];

const DEFAULT_USERS = [
  {
    name: "Lucky",
    email: "lucky@example.com",
    phone: "9876543210",
    password: "password123",
    dob: "2004-05-15",
    gender: "Female",
    city: "Bengaluru",
    address: "MG Road, Bengaluru, Karnataka"
  },
  {
    name: "Sam",
    email: "sam@example.com",
    phone: "9876501234",
    password: "password123",
    dob: "2003-08-20",
    gender: "Male",
    city: "Mysuru",
    address: "Vijayanagar, Mysuru, Karnataka"
  }
];

const DEFAULT_BOOKINGS = [
  {
    bookingId: "BK-100101",
    userEmail: "lucky@example.com",
    hotelName: "Hotel Royal Orchid",
    location: "Old Airport Road, Bengaluru, Karnataka",
    roomType: "Deluxe Golf View",
    checkIn: "2026-12-10",
    checkOut: "2026-12-12",
    nights: 2,
    rooms: 1,
    guests: "2 Adults, 0 Children",
    paymentMethod: "UPI / QR",
    totalAmount: 8512,
    status: "Confirmed"
  },
  {
    bookingId: "BK-100102",
    userEmail: "lucky@example.com",
    hotelName: "Radisson Blu Palace",
    location: "Tonk Road, Jaipur, Rajasthan",
    roomType: "Executive Garden Suite",
    checkIn: "2026-12-20",
    checkOut: "2026-12-23",
    nights: 3,
    rooms: 1,
    guests: "2 Adults, 1 Child",
    paymentMethod: "Pay at Hotel",
    totalAmount: 25200,
    status: "Pending"
  },
  {
    bookingId: "BK-200101",
    userEmail: "sam@example.com",
    hotelName: "Taj Palace",
    location: "Diplomatic Enclave, New Delhi",
    roomType: "Deluxe Garden Room",
    checkIn: "2026-12-22",
    checkOut: "2026-12-24",
    nights: 2,
    rooms: 1,
    guests: "2 Adults, 0 Children",
    paymentMethod: "Credit / Debit Card",
    totalAmount: 14560,
    status: "Confirmed"
  }
];

/* ================= STATE & HELPERS ================= */
let selectedHotel = HOTELS[8]; // Default: Radisson Blu Palace
let calcDraft = null;

function initStorage() {
  if (!localStorage.getItem("rh_users")) {
    localStorage.setItem("rh_users", JSON.stringify(DEFAULT_USERS));
  }
  if (!localStorage.getItem("rh_bookings")) {
    localStorage.setItem("rh_bookings", JSON.stringify(DEFAULT_BOOKINGS));
  }
}

function getUsers() {
  initStorage();
  return JSON.parse(localStorage.getItem("rh_users")) || [];
}

function saveUsers(list) {
  localStorage.setItem("rh_users", JSON.stringify(list));
}

function getBookings() {
  initStorage();
  return JSON.parse(localStorage.getItem("rh_bookings")) || [];
}

function saveBookings(list) {
  localStorage.setItem("rh_bookings", JSON.stringify(list));
}

function getActiveUser() {
  initStorage();
  const saved = JSON.parse(localStorage.getItem("rh_active_user") || "null");
  return saved || getUsers()[0];
}

function setActiveUser(user) {
  localStorage.setItem("rh_active_user", JSON.stringify(user));
}

function isLoggedIn() {
  return localStorage.getItem("rh_logged_in") === "true";
}

function formatINR(val) {
  return "₹" + Math.round(Number(val) || 0).toLocaleString("en-IN");
}

function formatReadableDate(iso) {
  if (!iso) return "--";
  return new Date(iso + "T00:00:00").toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function getTodayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function getNextDayISO(baseISO) {
  const d = baseISO ? new Date(baseISO + "T00:00:00") : new Date();
  d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function escapeHTML(str) {
  return String(str || "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[ch]));
}

function openModal(id) {
  document.getElementById(id).classList.add("active");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
}

/* ================= MAIN INITIALIZATION ================= */
document.addEventListener("DOMContentLoaded", () => {
  initStorage();

  // Mobile Menu
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // Close Modals (X buttons, backdrop click, Escape key)
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });
  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.classList.remove("active");
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay.active").forEach((m) => m.classList.remove("active"));
    }
  });

  // Initialize all sections
  renderNavbarAuth();
  setupHotelListing();
  setupCalculator();
  setupBookingForm();
  setupProfileAndHistory();
  setupAuthModal();
  setupContactForm();
  autoFillFormsFromUser();
});

/* ================= NAVBAR AUTH ================= */
function renderNavbarAuth() {
  const navAuth = document.getElementById("navAuthArea");
  if (isLoggedIn()) {
    const user = getActiveUser();
    const firstName = escapeHTML(user.name.split(" ")[0]);
    navAuth.innerHTML = `
      <a href="#profile" class="btn nav-action-btn">👤 ${firstName}</a>
      <button type="button" class="nav-logout-btn" id="logoutBtn">Logout</button>
    `;
    document.getElementById("logoutBtn").addEventListener("click", () => {
      localStorage.setItem("rh_logged_in", "false");
      renderNavbarAuth();
    });
  } else {
    navAuth.innerHTML = `
      <button type="button" class="btn nav-action-btn" id="openAuthBtn">Login / Register</button>
    `;
    document.getElementById("openAuthBtn").addEventListener("click", () => openModal("authModal"));
  }
}

function autoFillFormsFromUser() {
  if (!isLoggedIn()) return;
  const user = getActiveUser();
  document.getElementById("bookGuestName").value = user.name || "";
  document.getElementById("bookGuestEmail").value = user.email || "";
  document.getElementById("bookGuestPhone").value = user.phone || "";
  document.getElementById("calcGuestName").value = user.name || "";
  document.getElementById("contactName").value = user.name || "";
  document.getElementById("contactEmail").value = user.email || "";
  document.getElementById("contactPhone").value = user.phone || "";
}

/* ================= 1 & 2. HERO SEARCH + HOTEL LISTING + DETAIL MODAL ================= */
function setupHotelListing() {
  const searchInput = document.getElementById("hotelSearchInput");
  const cityFilter = document.getElementById("hotelCityFilter");
  const priceFilter = document.getElementById("hotelPriceFilter");
  const sortFilter = document.getElementById("hotelSortFilter");
  const container = document.getElementById("hotelContainer");
  const countEl = document.getElementById("hotelCount");
  const emptyEl = document.getElementById("noHotelsMsg");

  function renderHotels() {
    const q = searchInput.value.toLowerCase().trim();
    const city = cityFilter.value.toLowerCase();
    const maxPrice = Number(priceFilter.value) || Infinity;
    const sortBy = sortFilter.value;

    let filtered = HOTELS.filter((h) => {
      const matchText =
        h.name.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q) ||
        h.location.toLowerCase().includes(q);
      const matchCity = !city || h.city.toLowerCase() === city;
      const matchPrice = h.price <= maxPrice;
      return matchText && matchCity && matchPrice;
    });

    if (sortBy === "priceLow") filtered.sort((a, b) => a.price - b.price);
    if (sortBy === "priceHigh") filtered.sort((a, b) => b.price - a.price);
    if (sortBy === "ratingHigh") filtered.sort((a, b) => b.rating - a.rating);

    countEl.textContent = `Showing ${filtered.length} Hotel${filtered.length === 1 ? "" : "s"}`;

    if (filtered.length === 0) {
      container.innerHTML = "";
      emptyEl.classList.remove("hidden");
      return;
    }

    emptyEl.classList.add("hidden");
    container.innerHTML = filtered
      .map((hotel) => `
        <article class="hotel-card">
          <div class="hotel-img-wrap">
            <img src="${hotel.image}" alt="${escapeHTML(hotel.name)}" />
            <span class="rating-pill">★ ${hotel.rating} / 5</span>
          </div>
          <div class="hotel-card-body">
            <h3>${escapeHTML(hotel.name)}</h3>
            <p class="hotel-location">📍 ${escapeHTML(hotel.location)}</p>
            <p class="room-desc">${escapeHTML(hotel.description)}</p>
            <div class="hotel-price-row">
              <span class="price-text">${formatINR(hotel.price)}</span>
              <small>/ night</small>
            </div>
            <div class="card-btn-group">
              <button type="button" class="btn btn-dark" onclick="showHotelDetail('${hotel.id}')">View Details</button>
              <button type="button" class="btn" onclick="selectHotelForBooking('${hotel.id}', 0)">Book Now</button>
            </div>
          </div>
        </article>
      `)
      .join("");
  }

  function resetFilters() {
    searchInput.value = "";
    cityFilter.value = "";
    priceFilter.value = "";
    sortFilter.value = "default";
    renderHotels();
  }

  // Hero search forwards directly into Listing filters and scrolls smoothly
  document.getElementById("heroSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    searchInput.value = document.getElementById("heroSearchInput").value.trim();
    cityFilter.value = document.getElementById("heroCitySelect").value;
    priceFilter.value = document.getElementById("heroBudgetSelect").value;
    renderHotels();
    document.getElementById("hotels").scrollIntoView({ behavior: "smooth" });
  });

  [searchInput, cityFilter, priceFilter, sortFilter].forEach((el) => {
    el.addEventListener("input", renderHotels);
    el.addEventListener("change", renderHotels);
  });
  document.getElementById("resetHotelFilters").addEventListener("click", resetFilters);
  document.getElementById("clearSearchBtn").addEventListener("click", resetFilters);

  renderHotels();
}

function showHotelDetail(hotelId) {
  const hotel = HOTELS.find((h) => h.id === hotelId);
  if (!hotel) return;

  document.getElementById("detailMainImg").src = hotel.image;
  document.getElementById("detailSideImg1").src = hotel.gallery[0];
  document.getElementById("detailSideImg2").src = hotel.gallery[1];
  document.getElementById("detailHotelName").textContent = hotel.name;
  document.getElementById("detailHotelLocation").textContent = `📍 ${hotel.location}`;
  document.getElementById("detailHotelRating").textContent = `★ ${hotel.rating} / 5`;
  document.getElementById("detailHotelDesc").textContent = hotel.description;

  document.getElementById("detailAmenities").innerHTML = hotel.amenities
    .map((a) => `<span class="amenity-tag">✓ ${escapeHTML(a)}</span>`)
    .join("");

  document.getElementById("detailRoomsList").innerHTML = hotel.rooms
    .map((room, idx) => `
      <div class="room-tier-card">
        <div>
          <h3>${escapeHTML(room.type)}</h3>
          <p>${escapeHTML(room.details)}</p>
        </div>
        <div style="text-align:right;min-width:155px;">
          <div class="price-text" style="margin-bottom:8px;">${formatINR(room.price)}</div>
          <button type="button" class="btn" style="padding:9px 16px;font-size:14px;" onclick="selectHotelForBooking('${hotel.id}', ${idx})">
            Book This Room
          </button>
        </div>
      </div>
    `)
    .join("");

  openModal("hotelDetailModal");
}

function selectHotelForBooking(hotelId, roomIdx) {
  const hotel = HOTELS.find((h) => h.id === hotelId);
  if (!hotel) return;
  selectedHotel = hotel;
  closeModal("hotelDetailModal");
  populateBookingHotel(roomIdx);
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
}

/* ================= 3. PRICE CALCULATOR ================= */
function setupCalculator() {
  const nameEl = document.getElementById("calcGuestName");
  const roomEl = document.getElementById("calcRoomType");
  const inEl = document.getElementById("calcCheckIn");
  const outEl = document.getElementById("calcCheckOut");
  const guestsEl = document.getElementById("calcGuests");
  const extraEl = document.getElementById("calcExtraBed");
  const errEl = document.getElementById("calcError");
  const applyBtn = document.getElementById("applyCalcToBookingBtn");

  inEl.min = getTodayISO();
  outEl.min = getNextDayISO(getTodayISO());

  inEl.addEventListener("change", () => {
    if (!inEl.value) return;
    const minOut = getNextDayISO(inEl.value);
    outEl.min = minOut;
    if (outEl.value && outEl.value < minOut) outEl.value = "";
  });

  document.getElementById("calculatePriceBtn").addEventListener("click", () => {
    errEl.textContent = "";
    const name = nameEl.value.trim();
    const rate = Number(roomEl.value);
    const start = inEl.value;
    const end = outEl.value;
    const guests = Number(guestsEl.value);
    const extraRate = Number(extraEl.value);

    if (!name) return (errEl.textContent = "Please enter your name.");
    if (!rate) return (errEl.textContent = "Please select a room type.");
    if (!start || !end) return (errEl.textContent = "Please select both check-in and check-out dates.");
    if (end <= start) return (errEl.textContent = "Check-out date must be after check-in date.");
    if (!Number.isInteger(guests) || guests < 1 || guests > 10) {
      return (errEl.textContent = "Please enter between 1 and 10 guests.");
    }

    const nights = Math.round((new Date(end + "T00:00:00") - new Date(start + "T00:00:00")) / (1000 * 60 * 60 * 24));
    const roomCharges = rate * nights;
    const extraCharges = extraRate * nights;
    const subtotal = roomCharges + extraCharges;
    const tax = Math.round(subtotal * 0.12);
    const total = subtotal + tax;

    document.getElementById("calcSumName").textContent = name;
    document.getElementById("calcSumRoom").textContent = roomEl.options[roomEl.selectedIndex].text.split("—")[0].trim();
    document.getElementById("calcSumNights").textContent = nights;
    document.getElementById("calcSumGuests").textContent = guests;
    document.getElementById("calcRoomCharges").textContent = formatINR(roomCharges);
    document.getElementById("calcExtraCharges").textContent = formatINR(extraCharges);
    document.getElementById("calcTaxAmount").textContent = formatINR(tax);
    document.getElementById("calcTotalAmount").textContent = formatINR(total);

    calcDraft = { name, checkIn: start, checkOut: end };
    applyBtn.classList.remove("hidden");
  });

  applyBtn.addEventListener("click", () => {
    if (!calcDraft) return;
    document.getElementById("bookCheckIn").value = calcDraft.checkIn;
    document.getElementById("bookCheckOut").min = getNextDayISO(calcDraft.checkIn);
    document.getElementById("bookCheckOut").value = calcDraft.checkOut;
    if (!document.getElementById("bookGuestName").value) {
      document.getElementById("bookGuestName").value = calcDraft.name;
    }
    updateBookingSummary();
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("resetCalcBtn").addEventListener("click", () => {
    nameEl.value = "";
    roomEl.value = "";
    inEl.value = "";
    outEl.value = "";
    guestsEl.value = 2;
    extraEl.value = "0";
    errEl.textContent = "";
    calcDraft = null;
    applyBtn.classList.add("hidden");

    ["calcSumName", "calcSumRoom"].forEach((id) => (document.getElementById(id).textContent = "-"));
    ["calcSumNights", "calcSumGuests"].forEach((id) => (document.getElementById(id).textContent = "0"));
    ["calcRoomCharges", "calcExtraCharges", "calcTaxAmount", "calcTotalAmount"].forEach(
      (id) => (document.getElementById(id).textContent = "₹0")
    );
  });
}

/* ================= 4. BOOKING FORM & LIVE FARE SUMMARY ================= */
function populateBookingHotel(roomIndex = 0) {
  document.getElementById("bookingHotelName").textContent = selectedHotel.name;
  document.getElementById("bookingHotelLocation").textContent = selectedHotel.location;
  document.getElementById("bookingSummaryImg").src = selectedHotel.image;

  const roomSelect = document.getElementById("bookRoomType");
  roomSelect.innerHTML = selectedHotel.rooms
    .map((r, i) => `
      <option value="${i}" data-price="${r.price}" ${i === roomIndex ? "selected" : ""}>
        ${escapeHTML(r.type)} (${formatINR(r.price)} / night)
      </option>
    `)
    .join("");

  updateBookingSummary();
}

function updateBookingSummary() {
  const roomSelect = document.getElementById("bookRoomType");
  const opt = roomSelect.options[roomSelect.selectedIndex];
  if (!opt) return null;

  const rate = Number(opt.dataset.price);
  const roomLabel = selectedHotel.rooms[Number(opt.value)].type;
  const checkIn = document.getElementById("bookCheckIn").value;
  const checkOut = document.getElementById("bookCheckOut").value;
  const roomsCount = Number(document.getElementById("bookRoomCount").value);
  const adults = document.getElementById("bookAdults").value;
  const children = document.getElementById("bookChildren").value;

  const inDate = new Date(checkIn + "T00:00:00");
  const outDate = new Date(checkOut + "T00:00:00");
  const nights = Math.max(1, Math.round((outDate - inDate) / (1000 * 60 * 60 * 24)));

  const baseTotal = rate * nights * roomsCount;
  const tax = Math.round(baseTotal * 0.12);
  const grandTotal = baseTotal + tax;

  document.getElementById("bookingSummaryRoom").textContent = roomLabel;
  document.getElementById("sumCheckIn").textContent = formatReadableDate(checkIn);
  document.getElementById("sumCheckOut").textContent = formatReadableDate(checkOut);
  document.getElementById("sumRate").textContent = formatINR(rate);
  document.getElementById("sumNights").textContent = nights;
  document.getElementById("sumBaseTotal").textContent = formatINR(baseTotal);
  document.getElementById("sumRoomsCount").textContent = `${roomsCount} ${roomsCount > 1 ? "Rooms" : "Room"}`;
  document.getElementById("sumGuestsCount").textContent = `${adults} Adults, ${children} Children`;
  document.getElementById("sumTax").textContent = formatINR(tax);
  document.getElementById("sumGrandTotal").textContent = formatINR(grandTotal);

  return { roomLabel, nights, roomsCount, adults, children, grandTotal };
}

function setupBookingForm() {
  const checkInEl = document.getElementById("bookCheckIn");
  const checkOutEl = document.getElementById("bookCheckOut");

  const today = getTodayISO();
  const tomorrow = getNextDayISO(today);
  checkInEl.min = today;
  checkInEl.value = today;
  checkOutEl.min = tomorrow;
  checkOutEl.value = tomorrow;

  checkInEl.addEventListener("change", () => {
    const next = getNextDayISO(checkInEl.value);
    checkOutEl.min = next;
    if (checkOutEl.value <= checkInEl.value) checkOutEl.value = next;
    updateBookingSummary();
  });

  ["bookCheckOut", "bookRoomType", "bookRoomCount", "bookAdults", "bookChildren"].forEach((id) => {
    document.getElementById(id).addEventListener("change", updateBookingSummary);
  });

  populateBookingHotel(1);

  document.getElementById("hotelBookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    ["bookCheckInError", "bookCheckOutError", "bookNameError", "bookEmailError", "bookPhoneError"].forEach(
      (id) => (document.getElementById(id).textContent = "")
    );

    const guestName = document.getElementById("bookGuestName").value.trim();
    const guestEmail = document.getElementById("bookGuestEmail").value.trim().toLowerCase();
    const guestPhone = document.getElementById("bookGuestPhone").value.trim();

    let valid = true;
    if (guestName.length < 2) {
      document.getElementById("bookNameError").textContent = "Please enter a valid full name.";
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail)) {
      document.getElementById("bookEmailError").textContent = "Please enter a valid email address.";
      valid = false;
    }
    if (!/^[6-9]\d{9}$/.test(guestPhone)) {
      document.getElementById("bookPhoneError").textContent = "Enter a valid 10-digit Indian mobile number.";
      valid = false;
    }
    if (checkOutEl.value <= checkInEl.value) {
      document.getElementById("bookCheckOutError").textContent = "Check-out must be after check-in.";
      valid = false;
    }
    if (!valid) return;

    const summary = updateBookingSummary();
    const bookingId = "BK-" + Math.floor(100000 + Math.random() * 900000);
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    const activeUser = getActiveUser();

    const newBooking = {
      bookingId,
      userEmail: activeUser.email,
      hotelName: selectedHotel.name,
      location: selectedHotel.location,
      roomType: summary.roomLabel,
      checkIn: checkInEl.value,
      checkOut: checkOutEl.value,
      nights: summary.nights,
      rooms: summary.roomsCount,
      guests: `${summary.adults} Adults, ${summary.children} Children`,
      guestName,
      guestEmail,
      guestPhone,
      paymentMethod,
      totalAmount: summary.grandTotal,
      status: "Confirmed"
    };

    const all = getBookings();
    all.unshift(newBooking);
    saveBookings(all);
    renderBookingHistory();

    document.getElementById("confirmGuestName").textContent = guestName;
    document.getElementById("confirmBookingId").textContent = bookingId;
    document.getElementById("confirmHotelName").textContent = newBooking.hotelName;
    document.getElementById("confirmRoomName").textContent = newBooking.roomType;
    document.getElementById("confirmDates").textContent = `${formatReadableDate(newBooking.checkIn)} to ${formatReadableDate(newBooking.checkOut)}`;
    document.getElementById("confirmTotal").textContent = formatINR(newBooking.totalAmount);

    openModal("confirmationModal");
  });

  document.getElementById("goToHistoryBtn").addEventListener("click", () => {
    closeModal("confirmationModal");
  });
}

/* ================= 6. USER PROFILE & BOOKING HISTORY ================= */
const PROFILE_FIELD_IDS = ["profName", "profPhone", "profDob", "profGender", "profCity", "profAddress"];

function populateUserSwitcher() {
  const switcher = document.getElementById("userSwitcher");
  const active = getActiveUser();
  switcher.innerHTML = getUsers()
    .map((u) => `<option value="${escapeHTML(u.email)}" ${u.email === active.email ? "selected" : ""}>${escapeHTML(u.name)}</option>`)
    .join("");
}

function renderProfile() {
  const user = getActiveUser();
  document.getElementById("welcomeUserName").textContent = user.name.split(" ")[0];
  document.getElementById("profileDisplayName").textContent = user.name;
  document.getElementById("avatarInitial").textContent = user.name.charAt(0).toUpperCase();

  document.getElementById("profName").value = user.name || "";
  document.getElementById("profEmail").value = user.email || "";
  document.getElementById("profPhone").value = user.phone || "";
  document.getElementById("profDob").value = user.dob || "";
  document.getElementById("profGender").value = user.gender || "Prefer not to say";
  document.getElementById("profCity").value = user.city || "";
  document.getElementById("profAddress").value = user.address || "";
}

function setProfileEditing(enabled) {
  PROFILE_FIELD_IDS.forEach((id) => (document.getElementById(id).disabled = !enabled));
  document.getElementById("profileFormActions").classList.toggle("hidden", !enabled);
  document.getElementById("editProfileBtn").classList.toggle("hidden", enabled);
}

function renderBookingHistory() {
  const active = getActiveUser();
  const userBookings = getBookings().filter((b) => (b.userEmail || "").toLowerCase() === active.email.toLowerCase());

  document.getElementById("statTotal").textContent = userBookings.length;
  document.getElementById("statConfirmed").textContent = userBookings.filter((b) => b.status === "Confirmed").length;
  document.getElementById("statPending").textContent = userBookings.filter((b) => b.status === "Pending").length;
  document.getElementById("statCancelled").textContent = userBookings.filter((b) => b.status === "Cancelled").length;

  const query = document.getElementById("historySearchInput").value.toLowerCase().trim();
  const status = document.getElementById("historyStatusFilter").value;

  const filtered = userBookings.filter((b) => {
    const matchText =
      b.hotelName.toLowerCase().includes(query) ||
      (b.location || "").toLowerCase().includes(query) ||
      b.bookingId.toLowerCase().includes(query);
    const matchStatus = status === "All" || b.status === status;
    return matchText && matchStatus;
  });

  const listEl = document.getElementById("bookingHistoryList");
  if (filtered.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1; box-shadow: none; background: var(--light-bg);">
        <h3>No Bookings Found</h3>
        <p>Confirm a hotel booking above or try another status filter.</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = filtered
    .map((b) => `
      <div class="history-card">
        <div>
          <div class="history-card-top">
            <h3>${escapeHTML(b.hotelName)}</h3>
            <span class="status-pill ${b.status.toLowerCase()}">${escapeHTML(b.status)}</span>
          </div>
          <p>📍 ${escapeHTML(b.location || "India")}</p>
          <p><strong>Booking ID:</strong> ${escapeHTML(b.bookingId)}</p>
          <p><strong>Room:</strong> ${escapeHTML(b.roomType)} (${b.rooms} Room${b.rooms > 1 ? "s" : ""})</p>
          <p><strong>Dates:</strong> ${formatReadableDate(b.checkIn)} to ${formatReadableDate(b.checkOut)}</p>
          <p><strong>Guests:</strong> ${escapeHTML(String(b.guests))}</p>
          <p><strong>Payment:</strong> ${escapeHTML(b.paymentMethod || "Pay at Hotel")}</p>
        </div>
        <div class="history-card-bottom">
          <span class="price-text">${formatINR(b.totalAmount)}</span>
          ${
            b.status !== "Cancelled"
              ? `<button type="button" class="btn btn-dark" style="padding:8px 14px;font-size:14px;" onclick="cancelBookingById('${escapeHTML(b.bookingId)}')">Cancel Booking</button>`
              : ""
          }
        </div>
      </div>
    `)
    .join("");
}

function cancelBookingById(bookingId) {
  if (!confirm("Are you sure you want to cancel this booking?")) return;
  const all = getBookings();
  const item = all.find((b) => b.bookingId === bookingId);
  if (item) {
    item.status = "Cancelled";
    saveBookings(all);
    renderBookingHistory();
  }
}

function setupProfileAndHistory() {
  populateUserSwitcher();
  renderProfile();
  renderBookingHistory();
  setProfileEditing(false);

  document.getElementById("userSwitcher").addEventListener("change", (e) => {
    const selected = getUsers().find((u) => u.email === e.target.value);
    if (selected) {
      setActiveUser(selected);
      document.getElementById("profileStatusMsg").textContent = "";
      setProfileEditing(false);
      renderProfile();
      renderBookingHistory();
      renderNavbarAuth();
      autoFillFormsFromUser();
    }
  });

  document.getElementById("editProfileBtn").addEventListener("click", () => {
    document.getElementById("profileStatusMsg").textContent = "";
    setProfileEditing(true);
  });

  document.getElementById("cancelProfileEditBtn").addEventListener("click", () => {
    renderProfile();
    setProfileEditing(false);
  });

  document.getElementById("profileForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const phone = document.getElementById("profPhone").value.trim();
    if (!/^\d{10}$/.test(phone)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    const active = getActiveUser();
    active.name = document.getElementById("profName").value.trim();
    active.phone = phone;
    active.dob = document.getElementById("profDob").value;
    active.gender = document.getElementById("profGender").value;
    active.city = document.getElementById("profCity").value.trim();
    active.address = document.getElementById("profAddress").value.trim();

    const updatedUsers = getUsers().map((u) => (u.email === active.email ? active : u));
    saveUsers(updatedUsers);
    setActiveUser(active);

    populateUserSwitcher();
    renderProfile();
    renderNavbarAuth();
    setProfileEditing(false);
    document.getElementById("profileStatusMsg").textContent = "Profile updated successfully!";
  });

  document.getElementById("historySearchInput").addEventListener("input", renderBookingHistory);
  document.getElementById("historyStatusFilter").addEventListener("change", renderBookingHistory);
}

/* ================= LOGIN & REGISTER MODAL ================= */
function setupAuthModal() {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const tabs = document.querySelectorAll(".auth-tab");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const showLogin = tab.dataset.authTab === "login";
      loginForm.classList.toggle("hidden", !showLogin);
      registerForm.classList.toggle("hidden", showLogin);
    });
  });

  document.querySelectorAll("[data-toggle-pass]").forEach((icon) => {
    icon.addEventListener("click", () => {
      const input = document.getElementById(icon.dataset.togglePass);
      if (input.type === "password") {
        input.type = "text";
        icon.textContent = "🙈";
      } else {
        input.type = "password";
        icon.textContent = "👁";
      }
    });
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const errEl = document.getElementById("loginError");
    errEl.textContent = "";

    const matched = getUsers().find((u) => u.email.toLowerCase() === email && u.password === password);
    if (!matched) {
      errEl.textContent = "Invalid email or password. Use demo login or register first.";
      return;
    }

    setActiveUser(matched);
    localStorage.setItem("rh_logged_in", "true");
    populateUserSwitcher();
    renderProfile();
    renderBookingHistory();
    renderNavbarAuth();
    autoFillFormsFromUser();
    loginForm.reset();
    closeModal("authModal");
  });

  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const phone = document.getElementById("regPhone").value.trim();
    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("regConfirmPassword").value;
    const errEl = document.getElementById("registerError");
    errEl.textContent = "";

    if (!/^[6-9]\d{9}$/.test(phone)) {
      errEl.textContent = "Please enter a valid 10-digit Indian mobile number.";
      return;
    }
    if (password.length < 8) {
      errEl.textContent = "Password must be at least 8 characters.";
      return;
    }
    if (password !== confirmPassword) {
      errEl.textContent = "Passwords do not match.";
      return;
    }

    const users = getUsers();
    if (users.some((u) => u.email.toLowerCase() === email)) {
      errEl.textContent = "Email already registered. Please login instead.";
      return;
    }

    const newUser = {
      name,
      email,
      phone,
      password,
      dob: "",
      gender: "Prefer not to say",
      city: "",
      address: ""
    };

    users.push(newUser);
    saveUsers(users);
    setActiveUser(newUser);
    localStorage.setItem("rh_logged_in", "true");

    populateUserSwitcher();
    renderProfile();
    renderBookingHistory();
    renderNavbarAuth();
    autoFillFormsFromUser();
    registerForm.reset();
    closeModal("authModal");
  });
}

/* ================= 7. CONTACT FORM (WHATSAPP) ================= */
function setupContactForm() {
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();
    const subject = document.getElementById("contactSubject").value;
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !phone || !subject || !message) {
      alert("Please fill in all required fields.");
      return;
    }

    const hotelNumber = "917001519561";
    const text =
      `ROYAL HOTEL ENQUIRY\n\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone}\n` +
      `Subject: ${subject}\n` +
      `Message: ${message}`;

    const url = `https://wa.me/${hotelNumber}?text=${encodeURIComponent(text)}`;
    document.getElementById("contactStatusMsg").textContent = "Opening WhatsApp with your enquiry...";
    window.open(url, "_blank");
    e.target.reset();
  });
}
