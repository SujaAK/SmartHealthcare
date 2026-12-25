# Smart Healthcare Portal

Full-stack MERN healthcare management portal supporting **patient**, **doctor**, and **admin** workflows with JWT authentication, appointment scheduling, blood donation listings, feedback, and Recharts analytics dashboards.

## Tech Stack
- **Frontend (`Healthcare/`):** React 19, Vite, Tailwind CSS v4, React Router, React Hook Form, Recharts
- **Backend (`HealthcareServer/`):** Node.js, Express 5, MongoDB (Mongoose), JWT, bcryptjs

## Features
- Role-based authentication and protected routes (`patient`, `doctor`, `admin`)
- Doctor directory, appointment booking, and past medical records
- Blood donation portal, emergency page, and patient feedback
- Admin & doctor dashboards with visual analytics

## Local Setup

### 1. Backend (`HealthcareServer/`)
```bash
cd HealthcareServer
npm install
cp .env.example .env
npm run dev
```

### 2. Frontend (`Healthcare/`)
```bash
cd Healthcare
npm install
cp .env.example .env
npm run dev
```

## Environment Variables
- **`HealthcareServer/.env.example`:** `PORT`, `MONGO_URI`, `JWT_SECRET`
- **`Healthcare/.env.example`:** `VITE_API_URL`

## License
MIT
