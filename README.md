# ⚡ Tech Store

> **Assignment 2: Backend API Integration & Service Development**  
> A smart e-commerce platform that provides weather-based product recommendations with real-time currency conversion and tech news.

[![Node.js](https://img.shields.io/badge/Node.js-v14+-green.svg)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-v4.18-blue.svg)](https://expressjs.com/)
[![License](https://img.shields.io/badge/license-MIT-orange.svg)](LICENSE)





## 🎯 Features

### 1. Core Weather Functionality (Required)
- **Real-time Weather Data** via OpenWeather API
  - Temperature (current and feels-like)
  - Weather description
  - Geographic coordinates (latitude/longitude)
  - Wind speed
  - Country code
  - Rain volume (last 3 hours)
- **Responsive UI** displaying all weather metrics in card format

### 2. Additional APIs (Required - 2 APIs)

#### Currency Conversion API
- **ExchangeRate-API** integration
- Automatic currency detection based on country
- Real-time exchange rates
- Dual price display (USD + local currency)
- Support for 20+ currencies

#### News API
- **NewsAPI** integration
- Latest technology news
- Articles from trusted sources
- Clickable links to full articles
- Clean, card-based layout



## 🔌 API Integration

### 1. OpenWeather API ☁️
**Purpose**: Retrieve real-time weather data

**Endpoint**: `https://api.openweathermap.org/data/2.5/weather`

**Data Retrieved**:
```javascript
{
  temperature: 15.5,        // °C
  description: "clear sky",
  coordinates: { lat: 51.17, lon: 71.45 },
  feelsLike: 14.2,
  windSpeed: 3.5,          // m/s
  countryCode: "KZ",
  rain: 0                  // mm (last 3h)
}
```

**Why Server-Side?**
- Protects API key from exposure
- Enables data processing and validation
- Provides consistent response format

---

### 2. ExchangeRate API 💱
**Purpose**: Convert USD prices to local currency

**Endpoint**: `https://v6.exchangerate-api.com/v6/{key}/pair/USD/{currency}`

**Data Retrieved**:
```javascript
{
  from: "USD",
  to: "KZT",
  rate: 460.5,
  lastUpdate: "2025-01-01T00:00:00Z"
}
```

**Why Server-Side?**
- API key security
- Rate limiting management
- Caching opportunities

---

### 3. NewsAPI 📰
**Purpose**: Display latest technology news

**Endpoint**: `https://newsapi.org/v2/top-headlines`

**Data Retrieved**:
```javascript
{
  title: "Latest Tech Innovation",
  description: "...",
  url: "https://...",
  source: "TechCrunch",
  publishedAt: "2025-01-01T12:00:00Z"
}
```

**Why Server-Side?**
- API key protection
- Data filtering and formatting
- Fail-safe handling (app works if news fails)

---

## 💻 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)
- Git

### Step 1: Clone Repository
```bash
git clone https://github.com/Rakhat2434/Assignment2_WebTech.git
cd tech-weather-store
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=3000

# OpenWeather API
# Get your key from: https://openweathermap.org/api
OPENWEATHER_API_KEY=your_openweather_api_key_here

# News API
# Get your key from: https://newsapi.org/
NEWS_API_KEY=your_news_api_key_here

# ExchangeRate API
# Get your key from: https://www.exchangerate-api.com/
EXCHANGERATE_API_KEY=your_exchangerate_api_key_here
```

### Step 4: Verify File Structure
Ensure your project has this structure:
```
tech-weather-store/
├── server/
│   ├── index.js
│   ├── object.json
│   └── routes/
│       ├── weather.js
│       ├── currency.js
│       ├── news.js
│       └── products.js
├── public/
│   ├── index.html
│   ├── app.js
│   └── style.css
├── .env
├── package.json
└── README.md
```

### Step 5: Start Server
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

### Step 6: Open Application
Navigate to:
```
http://localhost:3000
```

---


## 📁 Project Structure

```
tech-weather-store/
│
├── server/                          # Backend code
│   ├── index.js                     # Main server file
│   ├── object.json                  # Products database
│   └── routes/                      # API route handlers
│       ├── weather.js               # Weather API route
│       ├── currency.js              # Currency API route
│       ├── news.js                  # News API route
│       └── products.js              # Products API route
│
├── public/                          # Frontend code
│   ├── index.html                   # Main HTML file
│   ├── app.js                       # Frontend JavaScript
│   └── style.css                    # Styling (to be created)
│
├── .env                             # Environment variables
├── .gitignore                       # Git ignore file
├── package.json                     # Node.js dependencies
└── README.md                        # This file
```

### File Descriptions

#### Backend Files

**`server/index.js`**
- Express server initialization
- Middleware configuration
- Route mounting
- Error handling
- Server startup

**`server/routes/weather.js`**
- Weather API integration
- Data processing
- Error handling
- Response formatting

**`server/routes/currency.js`**
- Currency conversion logic
- Exchange rate fetching
- Multiple endpoints (pair, all rates)

**`server/routes/news.js`**
- News API integration
- Article filtering
- Search functionality

**`server/routes/products.js`**
- Product data retrieval
- JSON file reading
- Individual product lookup

**`server/object.json`**
- Product database
- Contains 10 tech products
- Includes weather tags

#### Frontend Files

**`public/index.html`**
- Semantic HTML structure
- Accessible markup
- Modal for shopping cart
- Sections for weather, products, news

**`public/app.js`**
- API calls to backend
- DOM manipulation
- Shopping cart logic
- Event handlers
- Data display functions

**`public/style.css`** (to be created)
- Responsive design
- Modern UI components
- Card layouts
- Animations

---

## 🔗 API Endpoints

### Weather Endpoints

#### `GET /api/weather/:city`
Get weather data for a specific city.

**Parameters:**
- `city` (string): City name (e.g., "Astana")

**Response:**
```json
{
  "success": true,
  "data": {
    "temperature": 15.5,
    "description": "clear sky",
    "coordinates": { "lat": 51.17, "lon": 71.45 },
    "feelsLike": 14.2,
    "windSpeed": 3.5,
    "countryCode": "KZ",
    "rain": 0,
    "humidity": 65,
    "pressure": 1013
  },
  "timestamp": "2025-01-01T12:00:00Z"
}
```

---

### Currency Endpoints

#### `GET /api/currency/:from/:to`
Get exchange rate between two currencies.

**Parameters:**
- `from` (string): Source currency code (e.g., "USD")
- `to` (string): Target currency code (e.g., "KZT")

**Response:**
```json
{
  "success": true,
  "data": {
    "from": "USD",
    "to": "KZT",
    "rate": 460.5,
    "lastUpdate": "2025-01-01T00:00:00Z"
  },
  "timestamp": "2025-01-01T12:00:00Z"
}
```

#### `GET /api/currency/rates/:base`
Get all exchange rates for a base currency.

**Parameters:**
- `base` (string): Base currency code (e.g., "USD")

**Response:**
```json
{
  "success": true,
  "data": {
    "base": "USD",
    "rates": {
      "KZT": 460.5,
      "EUR": 0.92,
      "GBP": 0.79,
      ...
    },
    "lastUpdate": "2025-01-01T00:00:00Z"
  }
}
```

---

### News Endpoints

#### `GET /api/news`
Get latest technology news.

**Query Parameters:**
- `category` (string, optional): News category (default: "technology")
- `country` (string, optional): Country code (default: "us")
- `pageSize` (number, optional): Number of articles (default: 10)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "title": "Latest AI Breakthrough",
      "description": "...",
      "url": "https://...",
      "source": "TechCrunch",
      "publishedAt": "2025-01-01T12:00:00Z",
      "image": "https://..."
    }
  ],
  "totalResults": 100
}
```

#### `GET /api/news/search`
Search for specific news articles.

**Query Parameters:**
- `q` (string, required): Search query
- `language` (string, optional): Language code (default: "en")
- `pageSize` (number, optional): Number of results (default: 10)

---

### Product Endpoints

#### `GET /api/products`
Get all products.

**Response:**
```json
[
  {
    "id": 1,
    "name": "MacBook Pro 14\"",
    "price": 1999,
    "category": "laptop",
    "icon": "💻",
    "weather": "all"
  },
  ...
]
```

#### `GET /api/products/:id`
Get a specific product by ID.

**Parameters:**
- `id` (number): Product ID

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "MacBook Pro 14\"",
    "price": 1999,
    "category": "laptop",
    "icon": "💻",
    "weather": "all"
  }
}
```

---

### Health Check

#### `GET /api/health`
Server health check endpoint.

**Response:**
```json
{
  "success": true,
  "message": "Server is running",
  "uptime": 3600,
  "timestamp": "2025-01-01T12:00:00Z"
}
```

---

## 📸 Screenshots

### Main Interface
![Main Interface](screenshots/main-interface.png)
*Weather display with smart product recommendations*

### Shopping Cart
![Shopping Cart](screenshots/cart.png)
*Full-featured cart with quantity management*

### News Section
![News](screenshots/news.png)
*Latest technology news with source attribution*

---


## 👨‍💻 Author

**Dosmagambetov Rakhat**


