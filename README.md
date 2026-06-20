# 🔗 CodeAlpha URL Shortener

A simple and efficient URL shortener REST API built with Node.js, Express, and MongoDB. It converts long URLs into short, shareable links and redirects users to the original URL.

## ✨ Features

- Shorten long URLs into compact, unique short codes
- Automatic redirection from short URL to the original long URL
- Unique short codes generated with `nanoid`
- Data persistence using MongoDB (Mongoose)
- CORS enabled for cross-origin requests
- Environment-based configuration with `.env`

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Short Code Generation:** nanoid
- **Others:** dotenv, cors
- **Dev Tooling:** nodemon

## 📡 API Endpoints

| Method | Endpoint           | Description                                  |
| ------ | ------------------ | -------------------------------------------- |
| GET    | `/`                | Health check — confirms the API is running   |
| POST   | `/api/shorten`     | Create a short URL from a long URL           |
| GET    | `/:shortCode`      | Redirect to the original long URL            |

### POST `/api/shorten`

**Request Body**

```json
{
  "longUrl": "https://example.com/some/very/long/url"
}
```

**Response** `201 Created`

```json
{
  "message": "Short URL created successfully",
  "shortUrl": "http://localhost:5000/abc123"
}
```

**Error** `400 Bad Request`

```json
{
  "message": "Long URL is required"
}
```

### GET `/:shortCode`

Redirects (HTTP 302) to the original long URL. Returns `404` if the short code does not exist.

```json
{
  "message": "Short URL not found"
}
```

## � Screenshots

### API Running

The server confirms it's live at `http://localhost:5000`.

![API Running](screenshots/api-running.png)

### Creating a Short URL

Sending a `POST` request to `/api/shorten` returns a `201 Created` response with the generated short URL.

![Create Short URL](screenshots/create-short-url.png)

### Redirection

Visiting the short URL redirects to the original long URL.

![Redirect to Original URL](screenshots/redirect.png)

## �🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- A [MongoDB](https://www.mongodb.com/) database (local or MongoDB Atlas)

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd CodeAlpha_URLShortener
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file in the project root:

   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   BASE_URL=http://localhost:5000
   ```

4. **Run the server**

   ```bash
   # Development mode (auto-restart with nodemon)
   npm run dev

   # Production mode
   npm start
   ```

   The server will start on `http://localhost:5000`.

## 📁 Project Structure

```
CodeAlpha_URLShortener
├── models
│   └── Url.js          # Mongoose schema for stored URLs
├── .env                # Environment variables (not committed)
├── .gitignore
├── server.js           # Express server & API routes
└── package.json
```

## 📝 License

This project is licensed under the MIT License.
