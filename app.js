const places = [
  {
    id: "tst-promenade",
    name: "Tsim Sha Tsui Promenade",
    region: "Hong Kong",
    area: "Tsim Sha Tsui",
    lat: 22.293,
    lng: 114.173,
    categories: ["view", "culture"],
    duration: 60,
    note: "Harbour view, Avenue of Stars, and easy access to Star Ferry.",
  },
  {
    id: "k11-musea",
    name: "K11 Musea",
    region: "Hong Kong",
    area: "Tsim Sha Tsui",
    lat: 22.294,
    lng: 114.174,
    categories: ["shopping", "food"],
    duration: 90,
    note: "Good indoor break near the waterfront with food and design shops.",
  },
  {
    id: "mong-kok",
    name: "Mong Kok Markets",
    region: "Hong Kong",
    area: "Mong Kok",
    lat: 22.319,
    lng: 114.169,
    categories: ["shopping", "food"],
    duration: 120,
    note: "Sneakers, street snacks, Ladies' Market, and busy local energy.",
  },
  {
    id: "central-mid-levels",
    name: "Central Mid-Levels Escalator",
    region: "Hong Kong",
    area: "Central",
    lat: 22.283,
    lng: 114.154,
    categories: ["food", "culture"],
    duration: 75,
    note: "Easy walking route through cafes, SoHo, and side streets.",
  },
  {
    id: "pmq-tai-kwun",
    name: "PMQ + Tai Kwun",
    region: "Hong Kong",
    area: "Central",
    lat: 22.281,
    lng: 114.154,
    categories: ["culture", "shopping"],
    duration: 120,
    note: "Design shops, heritage buildings, galleries, and relaxed cafes.",
  },
  {
    id: "victoria-peak",
    name: "Victoria Peak",
    region: "Hong Kong",
    area: "The Peak",
    lat: 22.275,
    lng: 114.145,
    categories: ["view", "nature"],
    duration: 120,
    note: "Classic skyline view; best as late afternoon to evening stop.",
  },
  {
    id: "causeway-bay",
    name: "Causeway Bay",
    region: "Hong Kong",
    area: "Causeway Bay",
    lat: 22.28,
    lng: 114.185,
    categories: ["shopping", "food"],
    duration: 120,
    note: "Dense shopping area with Times Square, SOGO area, and food options.",
  },
  {
    id: "wan-chai",
    name: "Wan Chai Heritage + Cafes",
    region: "Hong Kong",
    area: "Wan Chai",
    lat: 22.276,
    lng: 114.173,
    categories: ["culture", "food"],
    duration: 90,
    note: "Good bridge between Central and Causeway Bay.",
  },
  {
    id: "ngong-ping",
    name: "Ngong Ping 360 + Big Buddha",
    region: "Hong Kong",
    area: "Lantau",
    lat: 22.256,
    lng: 113.903,
    categories: ["view", "nature", "culture"],
    duration: 240,
    note: "Half-day Lantau route; avoid pairing with too many city stops.",
  },
  {
    id: "disneyland",
    name: "Hong Kong Disneyland",
    region: "Hong Kong",
    area: "Lantau",
    lat: 22.313,
    lng: 114.043,
    categories: ["culture"],
    duration: 420,
    note: "Best treated as a full-day plan.",
  },
  {
    id: "senado-square",
    name: "Senado Square",
    region: "Macau",
    area: "Historic Centre",
    lat: 22.193,
    lng: 113.54,
    categories: ["culture", "food"],
    duration: 60,
    note: "Main starting point for the historic walking route.",
  },
  {
    id: "ruins-st-paul",
    name: "Ruins of St. Paul's",
    region: "Macau",
    area: "Historic Centre",
    lat: 22.197,
    lng: 113.541,
    categories: ["culture", "view"],
    duration: 75,
    note: "Iconic Macau landmark, close to Senado Square and Monte Fort.",
  },
  {
    id: "monte-fort",
    name: "Monte Fort + Macao Museum",
    region: "Macau",
    area: "Historic Centre",
    lat: 22.197,
    lng: 113.543,
    categories: ["culture", "view"],
    duration: 90,
    note: "Short climb near Ruins of St. Paul's with city views.",
  },
  {
    id: "taipa-village",
    name: "Taipa Village",
    region: "Macau",
    area: "Taipa",
    lat: 22.153,
    lng: 113.557,
    categories: ["food", "culture"],
    duration: 120,
    note: "Food streets, old lanes, and easy connection to Cotai.",
  },
  {
    id: "cotai-strip",
    name: "Cotai Strip",
    region: "Macau",
    area: "Cotai",
    lat: 22.149,
    lng: 113.565,
    categories: ["shopping", "view"],
    duration: 150,
    note: "Hotels, shows, malls, and indoor evening option.",
  },
  {
    id: "a-ma-temple",
    name: "A-Ma Temple",
    region: "Macau",
    area: "Barra",
    lat: 22.186,
    lng: 113.531,
    categories: ["culture"],
    duration: 60,
    note: "Historic temple near Barra; can pair with Macau Tower.",
  },
  {
    id: "macau-tower",
    name: "Macau Tower",
    region: "Macau",
    area: "Barra / Nam Van",
    lat: 22.18,
    lng: 113.536,
    categories: ["view"],
    duration: 90,
    note: "Observation deck and skyline view, good near sunset.",
  },
  {
    id: "coloane",
    name: "Coloane Village",
    region: "Macau",
    area: "Coloane",
    lat: 22.116,
    lng: 113.559,
    categories: ["food", "nature"],
    duration: 120,
    note: "Quieter route with egg tarts, waterfront, and slower pace.",
  },
];

const state = {
  route: [],
  pace: 2,
};

const byId = (id) => document.getElementById(id);
const startSelect = byId("startSelect");
const routeList = byId("routeList");
const emptyState = byId("emptyState");
const recommendations = byId("recommendations");
const placeGrid = byId("placeGrid");

function distanceKm(a, b) {
  const earthRadius = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const x =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLng / 2) * Math.sin(dLng / 2) * Math.cos(lat1) * Math.cos(lat2);
  return earthRadius * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

function filteredPlaces() {
  const region = byId("regionFilter").value;
  const mood = byId("moodFilter").value;
  const query = byId("searchInput").value.trim().toLowerCase();

  return places.filter((place) => {
    const regionMatch = region === "all" || place.region === region;
    const moodMatch = mood === "all" || place.categories.includes(mood);
    const queryMatch =
      !query ||
      place.name.toLowerCase().includes(query) ||
      place.area.toLowerCase().includes(query);
    return regionMatch && moodMatch && queryMatch;
  });
}

function recommendationScore(origin, candidate) {
  const distance = distanceKm(origin, candidate);
  const sameAreaBonus = origin.area === candidate.area ? 22 : 0;
  const sameRegionBonus = origin.region === candidate.region ? 12 : -35;
  const categoryOverlap = candidate.categories.filter((category) =>
    origin.categories.includes(category),
  ).length;
  return 100 - distance * 9 + sameAreaBonus + sameRegionBonus + categoryOverlap * 6;
}

function getRecommendations() {
  if (!state.route.length) return [];
  const current = state.route[state.route.length - 1];
  const selectedIds = new Set(state.route.map((place) => place.id));
  return filteredPlaces()
    .filter((place) => !selectedIds.has(place.id))
    .map((place) => ({
      place,
      distance: distanceKm(current, place),
      score: recommendationScore(current, place),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, state.pace === 1 ? 3 : state.pace === 2 ? 5 : 7);
}

function addPlace(id) {
  const place = places.find((item) => item.id === id);
  if (!place || state.route.some((item) => item.id === id)) return;
  state.route.push(place);
  render();
}

function removePlace(index) {
  state.route.splice(index, 1);
  render();
}

function clearRoute() {
  state.route = [];
  render();
}

function formatDuration(minutes) {
  if (minutes >= 240) return `${Math.round(minutes / 60)} hr`;
  if (minutes >= 60) return `${Math.round((minutes / 60) * 10) / 10} hr`;
  return `${minutes} min`;
}

function renderStartOptions() {
  startSelect.innerHTML = filteredPlaces()
    .map((place) => `<option value="${place.id}">${place.name} - ${place.area}</option>`)
    .join("");
}

function renderRoute() {
  byId("routeCount").textContent = state.route.length;
  emptyState.hidden = state.route.length > 0;
  routeList.innerHTML = state.route
    .map((place, index) => {
      const previous = state.route[index - 1];
      const travel =
        previous && previous.region === place.region
          ? `${distanceKm(previous, place).toFixed(1)} km from previous stop`
          : previous
            ? "Different region; plan ferry/bus transfer separately"
            : "Starting point";

      return `
        <li class="route-card">
          <span class="stop-number">${index + 1}</span>
          <div>
            <p class="card-title">${place.name}</p>
            <div class="meta">${place.area} - ${place.region} - ${formatDuration(place.duration)} planned</div>
            <div class="meta">${travel}</div>
            <div class="meta">${place.note}</div>
            <div class="tag-row">${place.categories.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
          </div>
          <button class="remove-button" aria-label="Remove ${place.name}" data-remove="${index}">x</button>
        </li>
      `;
    })
    .join("");
}

function renderRecommendations() {
  const options = getRecommendations();
  recommendations.innerHTML = options.length
    ? options
        .map(
          ({ place, distance }) => `
            <article class="recommendation-card">
              <div>
                <p class="card-title">${place.name}</p>
                <div class="meta">${place.area} - ${place.region}</div>
                <div class="meta">${distance.toFixed(1)} km from current stop</div>
                <div class="meta">${place.note}</div>
              </div>
              <div class="tag-row">${place.categories.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
              <button class="card-action" data-add="${place.id}">Add this stop</button>
            </article>
          `,
        )
        .join("")
    : `<div class="empty-state">Add a stop first, or loosen the filters to see more nearby options.</div>`;
}

function renderPlaceGrid() {
  placeGrid.innerHTML = filteredPlaces()
    .map(
      (place) => `
        <article class="place-card" data-region="${place.region}">
          <div>
            <p class="card-title">${place.name}</p>
            <div class="meta">${place.area} - ${place.region}</div>
            <div class="meta">${formatDuration(place.duration)} suggested visit</div>
            <div class="meta">${place.note}</div>
          </div>
          <div class="tag-row">${place.categories.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
          <button class="card-action" data-add="${place.id}">Add to route</button>
        </article>
      `,
    )
    .join("");
}

function renderPace() {
  const labels = {
    1: "Light",
    2: "Balanced",
    3: "Packed",
  };
  byId("tripPace").textContent = labels[state.pace];
}

function render() {
  renderStartOptions();
  renderPace();
  renderRoute();
  renderRecommendations();
  renderPlaceGrid();
}

function exportPlan() {
  const title = byId("dayNote").value.trim() || "HK & Macau itinerary draft";
  const lines = [
    title,
    "",
    ...state.route.map((place, index) => {
      const previous = state.route[index - 1];
      const transfer = previous
        ? previous.region === place.region
          ? `Travel from previous: about ${distanceKm(previous, place).toFixed(1)} km`
          : "Travel from previous: cross-region transfer, check ferry/bus timing"
        : "Travel from previous: starting point";
      return `${index + 1}. ${place.name} (${place.area}, ${place.region})
   Time: ${formatDuration(place.duration)}
   ${transfer}
   Note: ${place.note}`;
    }),
  ];

  if (!state.route.length) {
    lines.push("No stops selected yet.");
  }

  byId("exportText").value = lines.join("\n");
  byId("exportDialog").showModal();
}

document.addEventListener("click", (event) => {
  const addId = event.target.dataset.add;
  const removeIndex = event.target.dataset.remove;
  if (addId) addPlace(addId);
  if (removeIndex !== undefined) removePlace(Number(removeIndex));
});

byId("addStartButton").addEventListener("click", () => addPlace(startSelect.value));
byId("clearButton").addEventListener("click", clearRoute);
byId("exportButton").addEventListener("click", exportPlan);
byId("closeDialogButton").addEventListener("click", () => byId("exportDialog").close());
byId("paceRange").addEventListener("input", (event) => {
  state.pace = Number(event.target.value);
  render();
});
["regionFilter", "moodFilter", "searchInput"].forEach((id) => {
  byId(id).addEventListener("input", render);
});

render();
