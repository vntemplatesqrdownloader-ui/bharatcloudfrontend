# 🚀 Bharat Cloud API - Complete Setup Guide

## 📋 Project Overview
Full-stack platform for managing and distributing AI API keys with real-time updates using Firebase + MongoDB.

---

## 🛠️ Tech Stack

### Backend
- Node.js + Express
- MongoDB (Database)
- Firebase Admin SDK (Real-time sync)
- JWT Authentication
- Bcrypt (Password hashing)

### Frontend
- React.js
- Tailwind CSS
- Firebase (Real-time Database)
- Axios (HTTP client)
- Lucide React (Icons)

---

## 📁 Project Structure

```
bharat-cloud-api/
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── firebase-admin.js
│   ├── models/
│   │   ├── User.js
│   │   ├── APIKey.js
│   │   └── Usage.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── api-keys.js
│   │   └── admin.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── rateLimit.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── apiKeyController.js
│   │   └── adminController.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Header.jsx
    │   │   ├── CategoryTabs.jsx
    │   │   ├── APICard.jsx
    │   │   └── LoginModal.jsx
    │   ├── pages/
    │   │   ├── HomePage.jsx
    │   │   └── AdminPanel.jsx
    │   ├── services/
    │   │   ├── firebase.js
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── index.js
    │   └── index.css
    ├── package.json
    ├── tailwind.config.js
    └── .env
```

---

## 🔧 Setup Instructions

### 1️⃣ Prerequisites
- Node.js (v16+)
- MongoDB Atlas account
- Firebase project

### 2️⃣ MongoDB Setup
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (Free tier available)
3. Create database user
4. Get connection string: `mongodb+srv://<username>:<password>@cluster0.mongodb.net/bharat-cloud-api`

### 3️⃣ Firebase Setup
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create new project
3. Enable **Realtime Database**:
   - Go to Realtime Database
   - Click "Create Database"
   - Start in **test mode**
4. Get Firebase config:
   - Project Settings → General → Your apps
   - Copy config values
5. Generate Admin SDK:
   - Project Settings → Service Accounts
   - Click "Generate new private key"
   - Save JSON file

### 4️⃣ Backend Installation

```bash
cd backend
npm install
```

Create `.env` file:
```env
MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.mongodb.net/bharat-cloud-api
FIREBASE_API_KEY=your_firebase_api_key
FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=123456789012
FIREBASE_APP_ID=1:123456789012:web:abcdef1234567890
FIREBASE_DATABASE_URL=https://your-project-default-rtdb.firebaseio.com
FIREBASE_ADMIN_PROJECT_ID=your-project-id
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_KEY_HERE\n-----END PRIVATE KEY-----\n"
FIREBASE_ADMIN_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
JWT_SECRET=your-super-secret-jwt-key-min-32-characters
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

Start backend:
```bash
npm run dev
```

### 5️⃣ Frontend Installation

```bash
cd frontend
npm install
```

Create `.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789012
REACT_APP_FIREBASE_APP_ID=1:123456789012:web:abcdef1234567890
REACT_APP_FIREBASE_DATABASE_URL=https://your-project-default-rtdb.firebaseio.com
```

Start frontend:
```bash
npm start
```

---

## 👤 Create Admin User

### Method 1: Using MongoDB Compass / Atlas
1. Connect to your MongoDB database
2. Go to `users` collection
3. Create new document:
```json
{
  "email": "admin@bharatcloud.com",
  "password": "$2a$10$hashed_password_here",
  "role": "admin",
  "subscription": "enterprise",
  "copyCount": 0,
  "maxCopyLimit": 999999,
  "isActive": true,
  "createdAt": { "$date": "2025-01-01T00:00:00.000Z" }
}
```

### Method 2: Register normally, then update role
1. Register via frontend
2. Update role in MongoDB:
```javascript
db.users.updateOne(
  { email: "youremail@example.com" },
  { $set: { role: "admin", subscription: "enterprise" } }
)
```

---

## 🎯 Features

### ✅ User Features
- Register/Login with JWT authentication
- View API keys by category
- Copy API keys (2 free copies, blur last 5 chars until login)
- Real-time updates when admin adds new keys
- Monthly copy limit reset
- Subscription tiers (Free, Premium, Enterprise)

### ✅ Admin Features
- Add new API keys (instant website update via Firebase)
- Edit existing API keys
- Delete API keys
- View statistics (users, keys, copies, views)
- User management

### ✅ Security
- JWT authentication
- Password hashing (bcrypt)
- Rate limiting
- CORS protection
- Helmet security headers

### ✅ Real-time Sync
- Admin uploads → Firebase → Frontend updates instantly
- No page refresh needed

---

## 🚀 Launch Checklist

- [ ] MongoDB database created
- [ ] Firebase project setup
- [ ] Backend .env configured
- [ ] Frontend .env configured
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Admin user created
- [ ] Test login/register
- [ ] Test admin upload (should appear instantly)
- [ ] Test API key copy (with/without login)

---

## 📝 API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)
- `PUT /api/auth/upgrade` - Upgrade subscription (protected)

### API Keys
- `GET /api/keys` - Get all keys (public)
- `GET /api/keys/:id` - Get single key (public)
- `POST /api/keys/:id/copy` - Copy key (protected)
- `POST /api/keys/:id/view` - Track view (public)

### Admin
- `POST /api/admin/keys` - Create key (admin only)
- `PUT /api/admin/keys/:id` - Update key (admin only)
- `DELETE /api/admin/keys/:id` - Delete key (admin only)
- `GET /api/admin/users` - Get all users (admin only)
- `GET /api/admin/stats` - Get statistics (admin only)

---

## 🎨 Color Scheme (Indian Flag Theme)
- Saffron: `#FF9933`
- White: `#FFFFFF`
- Green: `#138808`
- Navy Blue: `#000080`

---

## 🐛 Troubleshooting

### Backend not starting
- Check MongoDB connection string
- Verify Firebase admin credentials
- Check if port 5000 is available

### Frontend not connecting
- Verify `REACT_APP_API_URL` in .env
- Check CORS settings in backend
- Ensure backend is running

### Firebase not syncing
- Check Firebase Database Rules (should be in test mode for dev)
- Verify Firebase config in both frontend and backend
- Check browser console for errors

---

## 📞 Support
For issues, contact: admin@bharatcloud.com

---

## 🎉 Ready to Launch!
Your platform is now ready for **New Year 2025 launch**! 🚀🇮🇳