const routeList = document.getElementById("route-list");
const searchInput = document.getElementById("search");
const emptyState = document.getElementById("empty-state");
const routeCount = document.getElementById("route-count");

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function routeCard(route) {
  const stops = (route.pickupPoints || []).map((point) =>
    `<li><span>${escapeHTML(point.name)}</span><time>${escapeHTML(point.time)}</time></li>`
  ).join("");
  return `<article class="route-card">
    <div class="route-card-head"><span class="bus-pill">BUS ${escapeHTML(route.busNumber)}</span><span class="status">${escapeHTML(route.status || "Active")}</span></div>
    <h3>${escapeHTML(route.routeName)}</h3>
    <p class="sub">${escapeHTML(route.startPoint)} → ${escapeHTML(route.destination)}</p>
    <div class="time-row"><div><span>DEPARTURE</span><strong>${escapeHTML(route.departureTime)}</strong></div><div><span>ARRIVAL</span><strong>${escapeHTML(route.arrivalTime)}</strong></div></div>
    <p class="pickup-title">PICKUP POINTS</p><ul class="pickup-list">${stops || "<li>Pickup points not added</li>"}</ul>
  </article>`;
}

async function loadRoutes(query = "") {
  routeList.innerHTML = '<p class="loading">Loading routes...</p>';
  try {
    const response = await fetch(`/api/routes?q=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error("Unable to load routes.");
    const data = await response.json();
    routeCount.textContent = data.count;
    routeList.innerHTML = data.routes.map(routeCard).join("");
    emptyState.classList.toggle("hidden", data.routes.length !== 0);
  } catch (error) {
    routeList.innerHTML = `<p class="empty">${escapeHTML(error.message)}</p>`;
  }
}

let searchTimer;
searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => loadRoutes(searchInput.value), 250);
});
document.getElementById("clear-search").addEventListener("click", () => {
  searchInput.value = "";
  loadRoutes();
});

document.getElementById("admin-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = document.getElementById("admin-message");
  const payload = {
    busNumber: document.getElementById("bus-number").value,
    routeName: document.getElementById("route-name").value,
    startPoint: document.getElementById("start-point").value,
    destination: document.getElementById("destination").value,
    departureTime: document.getElementById("departure").value,
    arrivalTime: document.getElementById("arrival").value,
    pickupPoints: []
  };
  try {
    const response = await fetch("/api/routes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": document.getElementById("admin-key").value
      },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not add route.");
    message.textContent = "Route added successfully.";
    event.target.reset();
    loadRoutes(searchInput.value);
  } catch (error) {
    message.textContent = error.message;
    message.style.color = "#c14d4d";
  }
});

loadRoutes();
