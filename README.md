# 🌿 Hakim — Women's Health & Wellness App

> An AI-powered health companion designed for Ethiopian women. Covering pregnancy, skincare, cycle tracking, spa booking, agriculture, and emergency support — all in one platform.

---

## 📁 Project Structure

```
hakim-app/
├── backend/                   # Node.js + Express + MongoDB API
│   ├── models/
│   │   ├── User.js            # User accounts & profiles
│   │   ├── Pregnancy.js       # Pregnancy records, checkups, symptoms
│   │   ├── Cycle.js           # Menstrual cycle logs & predictions
│   │   ├── EmergencyRequest.js # SOS requests & responder tracking
│   │   └── Product.js         # Cosmetic product ingredient analysis
│   ├── routes/
│   │   ├── auth.js            # Register / Login / Get Me
│   │   ├── wellness.js        # Tips, wellbeing reports, advisor
│   │   ├── pregnancy.js       # Pregnancy CRUD, weekly tips
│   │   ├── cycle.js           # Cycle logs, predictions
│   │   ├── agriculture.js     # Crop calendar, advisory, prices
│   │   ├── emergency.js       # SOS trigger, nearby facilities
│   │   └── spa.js             # Services, booking, slots
│   ├── server.js              # Express app entry point
│   └── .env.example           # Environment variable template
│
└── frontend/                  # React + Vite frontend
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx      # Responsive nav with mobile drawer
    │   │   ├── EmergencyMap.jsx # Facility map with location markers
    │   │   └── Calendar.jsx    # Cycle/pregnancy calendar with marks
    │   ├── pages/
    │   │   ├── Home.jsx        # Landing page with all feature cards
    │   │   ├── Advisor.jsx     # AI chat interface
    │   │   ├── SkinScan.jsx    # Photo upload + skin type analysis
    │   │   ├── ProductTruth.jsx # Ingredient scanner & risk scoring
    │   │   ├── BeautyProfile.jsx # Multi-step beauty onboarding
    │   │   ├── WellbeingReport.jsx # Health sliders + score report
    │   │   ├── Spa.jsx         # Service listing + appointment booking
    │   │   ├── Selam.jsx       # Pregnancy tracker + emergency SOS
    │   │   ├── CycleTracker.jsx # Daily log, predictions, calendar
    │   │   └── Agriculture.jsx # Crop calendar, tips, market prices
    │   ├── App.jsx             # Router
    │   ├── main.jsx            # React entry
    │   └── index.css           # Design system (dark, glassmorphism)
    ├── index.html
    ├── package.json
    └── vite.config.js          # Vite + API proxy config
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- MongoDB (local or Atlas)

### 1. Backend Setup

```bash
cd hakim-app/backend
npm install

# Copy env template
cp .env.example .env
# Fill in MONGO_URI and JWT_SECRET in .env

npm run dev        # Starts on http://localhost:5000
```

### 2. Frontend Setup

```bash
cd hakim-app/frontend
npm install
npm run dev        # Starts on http://localhost:5173
```

---

## 🔗 API Endpoints

| Method | Endpoint                      | Description                     |
|--------|-------------------------------|---------------------------------|
| POST   | `/api/auth/register`          | Create account                  |
| POST   | `/api/auth/login`             | Login, returns JWT              |
| GET    | `/api/auth/me`                | Get current user (JWT required) |
| GET    | `/api/wellness/tips`          | Personalized wellness tips      |
| POST   | `/api/wellness/report`        | Generate wellbeing score        |
| POST   | `/api/pregnancy`              | Start pregnancy record          |
| GET    | `/api/pregnancy/tips/:week`   | Week-specific pregnancy tips    |
| POST   | `/api/cycle`                  | Log new cycle                   |
| GET    | `/api/cycle/predict/:userId`  | Predict next period             |
| GET    | `/api/agriculture/calendar`   | Seasonal crop calendar          |
| POST   | `/api/agriculture/advisory`   | Crop-specific advisory          |
| GET    | `/api/agriculture/prices`     | Market prices                   |
| POST   | `/api/emergency`              | Trigger SOS alert               |
| GET    | `/api/emergency/nearby`       | Get nearby health facilities    |
| GET    | `/api/spa/services`           | List spa services               |
| POST   | `/api/spa/book`               | Book an appointment             |

---

## 🎨 Design System

- **Theme**: Dark mode with glassmorphism cards
- **Primary**: Violet `#c084fc` — Secondary: Rose `#fb7185`
- **Font**: Inter (body) + Playfair Display (headings)
- **Animations**: Fade-up, floating icons, pulse glow (SOS)
- **Responsive**: Mobile-first with a collapsible drawer nav

---

## 🧩 Features Overview

| Page             | Feature Highlights                                              |
|------------------|-----------------------------------------------------------------|
| 🤖 Advisor        | Chat-style AI wellness assistant with suggested questions       |
| ✨ Skin Scan      | Photo upload → skin type detection → personalized routine       |
| 🔍 Product Truth  | Barcode/name search → ingredient risk score + pregnancy safety  |
| 💅 Beauty Profile | Multi-step onboarding: name, skin type, concerns               |
| 💚 Wellbeing      | 5-metric slider report with score and recommendations           |
| 🧖 Spa            | Service catalog, category filter, date/time booking            |
| 🤱 Selam          | LMP → week/due-date calc, progress bar, SOS button + map        |
| 🌙 Cycle Tracker  | Mood/flow/pain log, cycle prediction, color-coded calendar      |
| 🌾 Agriculture    | Crop calendar table, advisory tips, live market prices          |

---

## 📄 License

MIT © 2025 Hakim Project
