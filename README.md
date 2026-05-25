# AutoHaus Showcase

AutoHaus Showcase is a modern automotive showcase platform inspired by premium German automotive design. It is a complete monolithic web application built with React, Vite, TypeScript, Tailwind CSS, Node.js, Express, MongoDB, Docker, and Nginx.

## Architecture

- `frontend/` — React + Vite app with responsive UI, animations, and user experience features.
- `backend/` — Express API with TypeScript, MongoDB, JWT authentication, admin management, and business logic.
- `nginx/` — Reverse proxy configuration for frontend and backend routing.
- `docker-compose.yml` — Local orchestration for frontend, backend, MongoDB, and Nginx.

## Features

- Landing page with premium automotive hero and animated sections
- Vehicle catalog with filters, search, sort, pagination, and detail view
- Authentication with login, registration, JWT, protected routes, and profile dashboard
- Test drive booking, booking history, wishlist, saved vehicles, and admin management
- Admin panel for vehicles, bookings, users, and analytics
- CMS-like vehicle and homepage management
- Dark theme, skeleton loaders, toast notifications, and responsive layout

## Tech Stack

- Frontend: React, Vite, TypeScript, Tailwind CSS, Framer Motion, Zustand, Axios, React Router DOM
- Backend: Node.js, Express, TypeScript, MongoDB, Mongoose, JWT, bcrypt, Express Validator
- Infra: Docker, Docker Compose, Nginx, MongoDB

## Local Setup

1. Clone the repository.
2. Copy `./.env.example` to `./backend/.env` and `./frontend/.env`.
3. Update keys if needed.
4. Run:

```bash
docker compose up --build
```

5. Visit `http://localhost`.

## API Documentation

The backend exposes REST APIs under `/api`:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/vehicles`
- `GET /api/vehicles/:id`
- `POST /api/bookings`
- `GET /api/bookings/me`
- `GET /api/wishlist`
- `POST /api/wishlist`
- `DELETE /api/wishlist/:vehicleId`
- `GET /api/admin/analytics`
- `GET /api/admin/users`
- `GET /api/users/me`
- `PUT /api/users/me`
- `POST /api/upload`
- `POST /api/admin/vehicles`
- `PUT /api/admin/vehicles/:id`
- `DELETE /api/admin/vehicles/:id`

## Deployment

The app can be deployed using Docker Compose in any environment. For production, provide environment variables and remove bind-mounted volumes.

## Troubleshooting

- If the backend cannot connect to MongoDB, verify the `MONGO_URI` and container status.
- If the frontend cannot reach the backend, confirm `VITE_API_BASE_URL` matches the backend service address.
- Use `docker compose logs -f` to inspect container logs.

## Future Improvements

- Add email notifications for bookings
- Add vehicle comparison engine and recommendations
- Add image upload storage to S3 or CDN
- Add search engine with Elasticsearch or Algolia
- Add multi-language support
