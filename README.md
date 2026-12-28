# CampusRide – College Transport Information Portal

A beginner-friendly full-stack web application for viewing college bus routes, pickup points and transport timings. It includes a small administrator interface for adding routes.

## Features

- Responsive student-facing dashboard.
- Search routes by bus number, route name, start point or pickup point.
- Route cards with departure/arrival times and pickup stops.
- Express REST API to list, create, update and delete routes.
- Admin-key protection for route changes.
- JSON-file storage, so no database installation is required for this demo.

## Technology stack

- Frontend: HTML5, CSS3, Vanilla JavaScript
- Backend: Node.js and Express
- Data storage: JSON file (`data/routes.json`)

## Requirements

- Node.js 18 or newer
- npm

## Run locally

1. Download or clone this repository.
2. Open the project folder in a terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. (Recommended) Set an admin key. Copy `.env.example` to `.env` and configure your values. This project does not load `.env` automatically; either export the variables in your terminal or install/configure a dotenv loader before using `.env`.

   Linux/macOS:
   ```bash
   export ADMIN_KEY="your-own-admin-key"
   export PORT=3000
   ```

   Windows PowerShell:
   ```powershell
   $env:ADMIN_KEY="your-own-admin-key"
   $env:PORT="3000"
   ```

5. Start the server:

   ```bash
   npm start
   ```

6. Open `http://localhost:3000`.

The default demo admin key is `change-this-demo-key` if `ADMIN_KEY` is not configured. Change it before sharing or deploying the project.

## API endpoints

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| GET | `/api/health` | API health check | Public |
| GET | `/api/routes` | List all routes | Public |
| GET | `/api/routes?q=cheyyar` | Search routes | Public |
| POST | `/api/routes` | Add a route | Admin key |
| PUT | `/api/routes/:id` | Update a route | Admin key |
| DELETE | `/api/routes/:id` | Delete a route | Admin key |

For POST, PUT and DELETE, send the header `x-admin-key: your-own-admin-key`.

Example POST body:

```json
{
  "busNumber": "104",
  "routeName": "Town - College",
  "startPoint": "Town Bus Stand",
  "destination": "Dhanalakshmi College of Engineering",
  "departureTime": "07:10 AM",
  "arrivalTime": "08:20 AM",
  "pickupPoints": [
    { "name": "Town Bus Stand", "time": "07:10 AM" }
  ]
}
```

## Project structure

```text
college-transport-portal/
├── data/
│   └── routes.json
├── docs/
│   └── internship-project-report.docx
├── public/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Testing checklist

- [ ] Dashboard opens in desktop and mobile browser sizes.
- [ ] Route list loads from `/api/routes`.
- [ ] Search finds a route by bus number and location.
- [ ] Search with no match displays the empty-state message.
- [ ] Add route fails without a valid admin key.
- [ ] Add route succeeds with a valid admin key.
- [ ] API returns 404 for an unknown route ID on update/delete.

## Important project limitations

- This is an academic prototype, not a live GPS tracking system.
- Route information is stored in a local JSON file. For production, use a database such as MongoDB or PostgreSQL.
- The admin-key mechanism is a demonstration. A production system should use secure authentication, role-based authorization, HTTPS, input validation and audit logs.
- No real-time bus location, student personal data or payment information is collected.

## Future enhancements

- Student and administrator login with role-based access.
- MongoDB/PostgreSQL integration.
- GPS-based live bus tracking and map view.
- Notifications for route or timing changes.
- Student feedback and transport request module.

## GitHub upload

```bash
git init
git add .
git commit -m "Initial commit: College Transport Information Portal"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/college-transport-information-portal.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Create the empty repository on GitHub before running the commands.
