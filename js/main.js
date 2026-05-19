// SF tourist attractions, these I asked claude to produce the lat and lng
const SF_ATTRACTIONS = [
  { name: "Golden Gate Bridge", lat: 37.8199, lng: -122.4783 },
  { name: "Pier 39 / Fisherman's Wharf", lat: 37.8087, lng: -122.4098 },
  { name: "Painted Ladies (Alamo Square)", lat: 37.7762, lng: -122.4326 },
  { name: "Lombard Street", lat: 37.8021, lng: -122.4187 },
  { name: "Coit Tower", lat: 37.8024, lng: -122.4058 },
  { name: "Chinatown (Dragon Gate)", lat: 37.7906, lng: -122.4058 },
  { name: "Union Square", lat: 37.788, lng: -122.4074 },
  { name: "Ferry Building", lat: 37.7955, lng: -122.3937 },
  { name: "Mission Dolores Park", lat: 37.7596, lng: -122.4269 },
  { name: "Twin Peaks", lat: 37.7544, lng: -122.4477 },
  { name: "Haight-Ashbury", lat: 37.7699, lng: -122.4467 },
  { name: "Golden Gate Park (de Young)", lat: 37.7715, lng: -122.4687 },
  { name: "Castro District", lat: 37.7609, lng: -122.435 },
  { name: "Oracle Park", lat: 37.7786, lng: -122.3893 },
];

// Haversine distance, returns miles so the filtering can work correctly
function distanceMiles(lat1, lng1, lat2, lng2) {
  const R = 3958.8; // Earth radius in miles
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

function MainModule(listingsID = "#listings") {
  const me = {};
  const listingsElement = document.querySelector(listingsID);

  //Module state
  let allListings = [];
  let selectedAttraction = null;

  function parseAmenities(raw) {
    try {
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function getAmenitiesHTML(listing) {
    const amenities = parseAmenities(listing.amenities);
    const shown = amenities.slice(0, 6);
    const remaining = amenities.length - shown.length;
    const pills = shown
      .map((a) => `<span class="amenity-pill">${a}</span>`)
      .join("");
    const more =
      remaining > 0
        ? `<span class="amenity-pill amenity-more">+${remaining} more</span>`
        : "";
    return `<div class="amenities">${pills}${more}</div>`;
  }

  function getListingCode(listing) {
    const superhost =
      listing.host_is_superhost === "t"
        ? `<span class="superhost-badge">Superhost</span>`
        : "";

    const distanceLabel =
      listing._distance != null && selectedAttraction
        ? `<div class="distance-label"> ${listing._distance.toFixed(
            1
          )} mi from ${selectedAttraction.name}</div>`
        : "";

    return `<div class="col-lg-4 col-md-6 col-12 mb-4">
      <div class="listing card h-100">
        <img
          src="${listing.picture_url}"
          class="card-img-top listing-thumb"
          alt="${listing.name}"
          loading="lazy"
        />
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${listing.name}</h5>
          <div class="listing-price">${listing.price}<span class="price-unit"> / night</span></div>
          ${distanceLabel}
          <p class="card-text listing-description">${listing.description ?? ""}</p>
          ${getAmenitiesHTML(listing)}
          <div class="host mt-auto">
            <img
              src="${listing.host_thumbnail_url}"
              class="host-avatar"
              alt="${listing.host_name}"
              loading="lazy"
            />
            <div class="host-meta">
              <div class="host-name">Hosted by ${listing.host_name}</div>
              ${superhost}
            </div>
          </div>
        </div>
      </div>
    </div>`;
  }

  function redraw(listings) {
    listingsElement.innerHTML = listings.map(getListingCode).join("\n");
  }

  // filter/sort pipeline
  function applyFilters() {
    let result = allListings.slice();
    if (selectedAttraction) {
      result = result
        .map((l) => ({
          ...l,
          _distance: distanceMiles(
            l.latitude,
            l.longitude,
            selectedAttraction.lat,
            selectedAttraction.lng
          ),
        }))
        .sort((a, b) => a._distance - b._distance);
    }
    redraw(result);
  }

  // Wiring up the dropdown menu for the tourist attractions
  function initControls() {
    const select = document.querySelector("#attraction-select");
    if (!select) return;

    SF_ATTRACTIONS.forEach((a, i) => {
      const opt = document.createElement("option");
      opt.value = String(i);
      opt.textContent = a.name;
      select.appendChild(opt);
    });

    select.addEventListener("change", (e) => {
      const idx = e.target.value;
      selectedAttraction =
        idx === "" ? null : SF_ATTRACTIONS[parseInt(idx, 10)];
      applyFilters();
    });
  }

  async function loadData() {
    const res = await fetch("./airbnb_sf_listings_500.json");
    const listings = await res.json();
    allListings = listings.slice(0, 50);
    applyFilters();
  }

  me.redraw = redraw;
  me.loadData = loadData;
  me.initControls = initControls;

  return me;
}

const main = MainModule();
main.initControls();
main.loadData();
