let houses = [];
let filteredHouses = [];

window.onload = function () {
  loadHouses();
  renderHouses();
  renderFeatured();
};

function loadHouses() {
  let saved = localStorage.getItem("nyumbahub_houses");

  if (saved) {
    houses = JSON.parse(saved);
  } else {
    houses = defaultHouses;
    localStorage.setItem("nyumbahub_houses", JSON.stringify(houses));
  }

  filteredHouses = houses;
}

function saveHouses() {
  localStorage.setItem("nyumbahub_houses", JSON.stringify(houses));
}

function renderHouses() {
  let grid = document.getElementById("housesGrid");
  grid.innerHTML = "";

  if (filteredHouses.length === 0) {
    grid.innerHTML = "<p style='text-align:center; width:100%;'>No houses found 😢</p>";
    return;
  }

  filteredHouses.forEach((house, index) => {
    let card = document.createElement("div");
    card.className = "houseCard";

    card.innerHTML = `
      <img src="${house.image}" alt="House Image">
      <div class="houseInfo">
        <h3>${house.title}</h3>
        <p>📍 ${house.location}</p>
        <p>🏠 ${house.type}</p>
        <p class="price">Ksh ${house.price.toLocaleString()} / month</p>
        <button class="btnPrimary fullBtn" onclick="openModal(${index})">View Details</button>
      </div>
    `;

    grid.appendChild(card);
  });
}

function renderFeatured() {
  let featuredGrid = document.getElementById("featuredGrid");
  featuredGrid.innerHTML = "";

  let featuredHouses = houses.filter(h => h.featured === true);

  featuredHouses.slice(0, 6).forEach((house, index) => {
    let card = document.createElement("div");
    card.className = "houseCard";

    card.innerHTML = `
      <img src="${house.image}" alt="House Image">
      <div class="houseInfo">
        <h3>${house.title}</h3>
        <p>📍 ${house.location}</p>
        <p class="price">Ksh ${house.price.toLocaleString()} / month</p>
        <button class="btnPrimary fullBtn" onclick="openModal(${houses.indexOf(house)})">View Details</button>
      </div>
    `;

    featuredGrid.appendChild(card);
  });
}

function applyFilters() {
  let searchLoc = document.getElementById("searchLocation").value.toLowerCase();
  let searchType = document.getElementById("searchType").value;
  let searchPrice = document.getElementById("searchPrice").value;

  let loc = document.getElementById("filterLocation").value;
  let type = document.getElementById("filterType").value;
  let maxPrice = document.getElementById("filterMaxPrice").value;

  filteredHouses = houses.filter(house => {
    let match = true;

    if (searchLoc && !house.location.toLowerCase().includes(searchLoc)) match = false;
    if (loc && house.location !== loc) match = false;

    if (searchType && house.type !== searchType) match = false;
    if (type && house.type !== type) match = false;

    if (searchPrice && house.price > parseInt(searchPrice)) match = false;
    if (maxPrice && house.price > parseInt(maxPrice)) match = false;

    return match;
  });

  renderHouses();
}

function resetFilters() {
  document.getElementById("filterLocation").value = "";
  document.getElementById("filterType").value = "";
  document.getElementById("filterMaxPrice").value = "";

  document.getElementById("searchLocation").value = "";
  document.getElementById("searchType").value = "";
  document.getElementById("searchPrice").value = "";

  filteredHouses = houses;
  renderHouses();
}

function openModal(index) {
  let house = filteredHouses[index];

  document.getElementById("modalImage").src = house.image;
  document.getElementById("modalTitle").innerText = house.title;
  document.getElementById("modalLocation").innerText = "📍 Location: " + house.location;
  document.getElementById("modalPrice").innerText = "Ksh " + house.price.toLocaleString() + " / month";
  document.getElementById("modalType").innerText = "🏠 Type: " + house.type;
  document.getElementById("modalDesc").innerText = house.description;

  document.getElementById("callBtn").href = "tel:" + house.phone;
  document.getElementById("whatsappBtn").href = "https://wa.me/254" + house.phone.substring(1);

  document.getElementById("houseModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("houseModal").style.display = "none";
}

function scrollToSection(sectionId) {
  document.getElementById(sectionId).scrollIntoView({ behavior: "smooth" });
}

/* FORM SUBMISSION */
document.getElementById("houseForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let mpesaCode = document.getElementById("mpesaCode").value.trim();

  if (mpesaCode.length < 8) {
    alert("Please enter a valid M-Pesa Transaction Code!");
    return;
  }

  let house = {
    title: document.getElementById("title").value,
    location: document.getElementById("location").value,
    price: parseInt(document.getElementById("price").value),
    type: document.getElementById("type").value,
    image: document.getElementById("image").value,
    phone: document.getElementById("phone").value,
    description: document.getElementById("description").value,
    featured: document.getElementById("featured").value === "true"
  };

  houses.unshift(house);
  saveHouses();

  alert("House posted successfully! ✅");

  document.getElementById("houseForm").reset();
  loadHouses();
  renderHouses();
  renderFeatured();
  scrollToSection("listings");
});
