const express = require("express");
const fs = require("node:fs");
const path = require("node:path");

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_KEY = process.env.ADMIN_KEY || "change-this-demo-key";
const DATA_FILE = path.join(__dirname, "data", "routes.json");

app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

function readRoutes() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}
function saveRoutes(routes) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(routes, null, 2));
}
function requireAdmin(req, res, next) {
  if (req.get("x-admin-key") !== ADMIN_KEY) {
    return res.status(401).json({ error: "Valid admin key required." });
  }
  next();
}
function validateRoute(body) {
  const required = ["busNumber", "routeName", "startPoint", "destination", "departureTime", "arrivalTime"];
  return required.every((field) => typeof body[field] === "string" && body[field].trim());
}

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "College Transport Portal API" });
});

app.get("/api/routes", (req, res) => {
  const q = String(req.query.q || "").trim().toLowerCase();
  const routes = readRoutes().filter((route) => {
    const searchable = [
      route.busNumber, route.routeName, route.startPoint, route.destination,
      ...route.pickupPoints.map((point) => point.name)
    ].join(" ").toLowerCase();
    return !q || searchable.includes(q);
  });
  res.json({ count: routes.length, routes });
});

app.post("/api/routes", requireAdmin, (req, res) => {
  if (!validateRoute(req.body)) {
    return res.status(400).json({ error: "Complete all required route fields." });
  }
  const routes = readRoutes();
  const route = {
    id: `BUS-${Date.now()}`,
    busNumber: req.body.busNumber.trim(),
    routeName: req.body.routeName.trim(),
    startPoint: req.body.startPoint.trim(),
    destination: req.body.destination.trim(),
    departureTime: req.body.departureTime.trim(),
    arrivalTime: req.body.arrivalTime.trim(),
    status: "Active",
    pickupPoints: Array.isArray(req.body.pickupPoints) ? req.body.pickupPoints : []
  };
  routes.push(route);
  saveRoutes(routes);
  res.status(201).json({ message: "Route created.", route });
});

app.put("/api/routes/:id", requireAdmin, (req, res) => {
  const routes = readRoutes();
  const index = routes.findIndex((route) => route.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Route not found." });
  if (!validateRoute(req.body)) return res.status(400).json({ error: "Complete all required route fields." });
  routes[index] = { ...routes[index], ...req.body, id: routes[index].id };
  saveRoutes(routes);
  res.json({ message: "Route updated.", route: routes[index] });
});

app.delete("/api/routes/:id", requireAdmin, (req, res) => {
  const routes = readRoutes();
  const updated = routes.filter((route) => route.id !== req.params.id);
  if (updated.length === routes.length) return res.status(404).json({ error: "Route not found." });
  saveRoutes(updated);
  res.json({ message: "Route deleted." });
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`College Transport Portal running at http://localhost:${PORT}`);
});

module.exports = app;
