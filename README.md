# 📝 Quotes Generator - MERN Stack Application

A full-stack quotes generator application built with MongoDB, Express.js, React, and Node.js.

## 🚀 Features

- **User Authentication** - Signup/Login with JWT tokens
- **Role-based Access** - Reader and Writer roles
- **Quote Categories** - Sad, Romantic, Comedy, Health
- **CRUD Operations** - Create, Read, Update, Delete quotes
- **Category Filter** - Filter quotes by category
- **Responsive UI** - Clean and modern interface

## 🛠️ Tech Stack

**Frontend:**
- React 19
- React Router DOM
- Axios
- CSS

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Bcrypt.js

## 📁 Project Structure

```
QUOTSGENERATER/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middlewares/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Quotes.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── quotes.js
│   ├── server.js
│   ├── seedQuotes.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── routes/
│   └── package.json
└── README.md
```

## ⚙️ Installation

### Prerequisites
- Node.js (v18+)
- MongoDB (v7.0+)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
node seedQuotes.js  # Seed sample quotes
node server.js      # Start server on port 3001
```

### Frontend Setup

```bash
cd frontend
npm install
npm start           # Start React app on port 3000
```

## 🔗 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | Login user |

### Quotes
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/quotes` | Get all quotes |
| GET | `/api/quotes?category=sad` | Get quotes by category |
| POST | `/api/quotes` | Add new quote (auth required) |
| PUT | `/api/quotes/:id` | Update quote (auth required) |
| DELETE | `/api/quotes/:id` | Delete quote (auth required) |

## 📚 Quote Categories

- 😢 **Sad** - Emotional and melancholic quotes
- 💕 **Romantic** - Love and relationship quotes
- 😄 **Comedy** - Funny and humorous quotes
- 🏃 **Health** - Wellness and fitness quotes

## 🔐 Environment Variables

Create `.env` file in backend folder:

```env
PORT=3001
MONGO_URI=mongodb://localhost:27017/quotesdb
JWT_SECRET=your_secret_key
```

## 👤 Author

**Harsh Patel**

## 📄 License

This project is licensed under the ISC License.
