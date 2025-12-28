# 🧩 Full Stack Authentication App

**React | Node.js | Express | SQLite | JWT**

---

## 📌 Project Overview

This is a **full-stack authentication application** that implements:

* User **Signup**
* User **Login**
* Secure password handling using **bcrypt**
* Stateless authentication using **JWT**
* Frontend routing using **React Router**
* Backend built with **Node.js + Express**
* Database using **SQLite**

---

## 🗂️ Project Structure

```
FullStack/
│
├── Backend/
│   ├── index.js
│   ├── database/
│   │   └── fullstack.db
│   ├── package.json
│   └── .env
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── FormCard.jsx
│   │   │   └── Home.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Tech Stack

### Frontend

* React (Vite)
* React Router DOM
* Fetch API
* CSS

### Backend

* Node.js
* Express.js
* SQLite3
* bcrypt
* JWT
* CORS

---

## 🚀 Initial Setup

### 1️⃣ Clone / Create Project Folder

```bash
mkdir FullStack
cd FullStack
```

---

## 🔙 Backend Setup

### 2️⃣ Navigate to Backend

```bash
cd Backend
npm init -y
```

### 3️⃣ Install Backend Dependencies

```bash
npm install express sqlite3 bcrypt jsonwebtoken cors dotenv
```

### 4️⃣ Install Dev Dependency

```bash
npm install --save-dev nodemon
```

### 5️⃣ Add Scripts (`package.json`)

```json
"scripts": {
  "start": "node index.js",
  "dev": "nodemon index.js"
}
```

---

## 🗄️ Database Setup (SQLite)

### 6️⃣ Create Database Folder

```bash
mkdir database
cd database
sqlite3 fullstack.db
```

### 7️⃣ Create Users Table

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

Verify:

```sql
.tables
PRAGMA table_info(users);
.exit
```

---

## 🔐 Backend APIs Implemented

### 📌 Signup API

```http
POST /users/
```

**Request Body**

```json
{
  "username": "lekhyaK",
  "name": "Lekhya",
  "email": "lekhya@gmail.com",
  "password": "123456"
}
```

**Logic**

* Check if user exists
* Hash password using bcrypt
* Store user in database
* Return JSON response

---

### 📌 Login API

```http
POST /login/
```

**Request Body**

```json
{
  "username": "lekhyaK",
  "password": "123456"
}
```

**Logic**

* Check user existence
* Compare password using bcrypt
* On success → return success response (JWT next step)

---

## 🔑 Why JWT is Used

* HTTP is stateless
* JWT allows **user authentication without server-side sessions**
* Token is verified on every request
* Scales well for real-world apps

---

## 🎨 Frontend Setup

### 8️⃣ Navigate to Frontend

```bash
cd ../Frontend
npm install
```

### 9️⃣ Install React Router

```bash
npm install react-router-dom
```

### 🔟 Start Frontend

```bash
npm run dev
```

---

## 🧭 Frontend Routing

```jsx
<BrowserRouter>
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/" element={<Home />} />
  </Routes>
</BrowserRouter>
```

---

## 🔄 Frontend ↔ Backend Flow

### Signup Flow

```
Signup Form
 → POST /users
 → Hash password
 → Insert into SQLite
 → JSON response
```

### Login Flow

```
Login Form
 → POST /login
 → bcrypt.compare
 → Success / Error response
 → Navigate to Home
```

---

## 🧠 Important Learnings & Fixes

* Always use `res.json()` when frontend expects JSON
* Never use full Windows paths for SQLite DB
* Use `db.get()` for SELECT queries
* Use parameterized queries to prevent SQL injection
* `useNavigate` must come from `react-router-dom`
* JSX must be returned explicitly in components

---

## 🛡️ Next Features To Implement

* JWT token generation on login
* Protected routes using middleware
* Logout functionality
* Token storage (cookie / header)
* Error handling & validation
* Password strength checks

---

## 🧪 Debugging Tips

* Use `console.log(req.body)` to verify frontend data
* Check `.tables` in SQLite if errors occur
* Restart server after DB or code changes
* Ensure backend & frontend ports are correct

---

## 📌 Final Note

This project follows **industry-standard authentication practices** and is suitable for:

* Learning full-stack development
* Teaching authentication concepts
* Interview preparation
* Mini-project submissions

---


