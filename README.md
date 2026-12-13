# 🏋️ AI Fitness Trainer

An AI-powered fitness platform built with the MERN stack that helps users track workouts, receive real-time exercise feedback using MediaPipe Pose Detection, and generate personalized diet plans with Google Gemini AI.

---

## 🚀 Features

### 🔐 Authentication
- Email & Password Registration
- JWT Authentication
- Protected Routes
- Session Expiration Handling
- Google Sign Up
- Google Login

### 🤖 AI Diet Planner
- Generate personalized diet plans using Gemini AI
- Calories, Protein, Carbs, and Fat recommendations
- Breakfast, Lunch, Dinner, and Snacks suggestions
- Diet history storage
- Delete previous plans
- Expand/Collapse diet cards
- Skeleton loading while generating
- Persistent plans after page refresh

### 🏋️ AI Workout Trainer
Real-time exercise analysis using MediaPipe Pose Detection.

Supported exercises:
- Push Ups
- Squats
- Plank
- Lunges

Features:
- Rep counting
- Stage detection
- Form feedback
- Body visibility checking
- Posture correction

### 📊 Dashboard
- Total workouts
- Total reps
- Favorite exercise
- Weekly progress chart
- Exercise statistics

---

## 🛠 Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS
- React Router
- Axios
- Recharts

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- Bcrypt

### AI Technologies
- Google Gemini API
- MediaPipe Pose Landmarker

### Authentication
- Google OAuth
- JSON Web Tokens (JWT)

---

## 📂 Project Structure

```
backend/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
└── server.js

frontend/
├── components/
├── context/
├── data/
├── hooks/
├── pages/
├── services/
├── trainers/
├── utils/
└── App.jsx
```

---

## ⚡ Installation

### Clone repository

```bash
git clone https://github.com/DwarkadhishKapse/ai-fitness-trainer.git
```

### Install dependencies

```bash
npm install
```

```bash
cd frontend
npm install
```

```bash
cd ../backend
npm install
```

---

## Environment Variables

### Backend `.env`

```env
PORT=
MONGO_URI=
JWT_SECRET=
GEMINI_API_KEY=
GEMINI_MODEL=
GOOGLE_CLIENT_ID=
```

### Frontend `.env`

```env
VITE_API_URL=
VITE_GOOGLE_CLIENT_ID=
```

For local development, set `VITE_API_URL` to `http://localhost:5000/api`.
On Vercel, use the Render service URL with `/api` appended.
For Google sign-in, set both client ID variables to the same OAuth web client ID and authorize the frontend origins in Google Cloud.
If `GEMINI_MODEL` is empty, the backend uses `gemini-3.5-flash-lite`.

---

## Run Project

### Backend

```bash
npm run server
```

### Frontend

```bash
npm run client
```

---

## Future Improvements

- Forgot Password with OTP
- User Profile Page
- More AI exercises
- Exercise History
- Dark / Light Theme
- Deployment

---

## Screenshots

### Home

![AI Fitness Trainer home page with workout, posture detection, and progress tracking features](docs/screenshots/home.jpg)

### Dashboard

![Dashboard showing demo workout totals, rep counts, plank time, and the weekly activity chart](docs/screenshots/dashboard.jpg)

### AI Workout Trainer

![AI Workout Trainer set to standard squats, with the camera off and the rep and feedback panels visible](docs/screenshots/ai-workout-trainer.jpg)

### AI Diet Planner

![AI Diet Planner showing the fitness goal and body metrics form above the plan history](docs/screenshots/ai-diet-planner.jpg)

---

## Author

**Dwarkadhish Kapse**

GitHub:
https://github.com/DwarkadhishKapse

---

⭐ If you found this project helpful, please consider giving it a star!
