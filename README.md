# TradeHub - Modern Trading Platform

TradeHub is a full-stack trading application currently in active development. It features a robust Node.js backend designed to handle real-time stock market data, user portfolios, and secure trading operations.

An Expo-based mobile application is planned for the next phase of development.

## 🚀 Features

### Core Functionality
- **User Authentication:** Secure signup/login with JWT, including OTP verification via email.
- **Portfolio Management:** Track stock holdings, purchase history, and real-time valuation.
- **Trading Engine:** Execute buy and sell orders with automatic balance updates.
- **Market Data:** Real-time stock price tracking (via Socket.io) and historical time-series data.
- **Security:** Hashed passwords and PINs, biometric key support, and account protection (e.g., blocked attempts).

### Technical Highlights
- **Real-time Updates:** Socket.io integration for live market price streaming.
- **Scheduled Tasks:** Automated data updates and maintenance using `node-cron`.
- **API Documentation:** Integrated Swagger UI for easy API exploration.
- **Mailing Service:** Automated OTP delivery using Nodemailer.

## 🛠 Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Real-time:** Socket.io
- **Auth:** JWT (JSON Web Tokens), Google Auth, OTP-generator
- **Documentation:** Swagger UI

### Mobile (Planned)
- **Framework:** Expo (React Native)

## 📂 Project Structure

```text
trading-app/
├── backend/                # Express API Server
│   ├── config/             # Configuration (DB connection, etc.)
│   ├── data/               # Dummy data for development
│   ├── errors/             # Custom error handling logic
│   ├── models/             # Mongoose schemas (User, Stock, Order, Holding, OTP)
│   ├── scripts/            # Database seeding and utility scripts
│   ├── services/           # External services (Email, etc.)
│   ├── utils/              # Helper functions and templates
│   └── app.js              # Server entry point
└── README.md               # Project overview
```

## ⚙️ Setup and Installation

### Prerequisites
- Node.js (v18+ recommended)
- pnpm (or npm/yarn)
- MongoDB (Local or Atlas)

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Environment Variables:**
   Create a `.env` file in the `backend` directory and add the following:
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   ```

4. **Seed the Database (Optional):**
   ```bash
   pnpm run seed
   ```

5. **Start the server:**
   ```bash
   pnpm run dev
   ```

## 🗺 Roadmap
- [x] Backend Core Architecture
- [x] Database Schema Design
- [x] Authentication & OTP System
- [ ] Real-time Market Data Integration
- [ ] Trade Execution Logic
- [ ] Expo Mobile App Development
- [ ] Portfolio Analytics & Charts

## 📄 License
This project is licensed under the ISC License.
