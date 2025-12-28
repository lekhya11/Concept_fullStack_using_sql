
# 📘 Full Stack Authentication – Student Teaching Notes

**(React + Node.js + Express + SQLite + JWT)**

---

## 1️⃣ What are we building?

We are building a **Full Stack Authentication System** that allows a user to:

* **Sign up** (create an account)
* **Login** (verify credentials)
* (Later) access **protected pages** using JWT

This project helps students understand:

* How frontend and backend communicate
* How data is stored securely
* Why authentication is required in real applications

---

## 2️⃣ High-Level Flow (Explain First)

### Signup Flow

```
User fills signup form (Frontend)
→ Data sent to Backend
→ Password is encrypted
→ Data stored in Database
→ Success response sent back
```

### Login Flow

```
User fills login form
→ Backend checks user exists
→ Password is verified
→ Success / failure response
→ (Later) JWT token is generated
```

---

## 3️⃣ Backend Basics (Node.js + Express)

### Why Node.js?

* JavaScript runs on both frontend & backend
* Fast and event-driven
* Widely used in industry

### Why Express?

* Simplifies server creation
* Helps define routes easily (`app.post`, `app.get`)

---

## 4️⃣ Basic Backend Setup (Explain Commands)

```bash
npm init -y
```

👉 Creates `package.json`

```bash
npm install express sqlite3 bcrypt jsonwebtoken cors
```

| Package      | Purpose                        |
| ------------ | ------------------------------ |
| express      | Server & routing               |
| sqlite3      | Database                       |
| bcrypt       | Password encryption            |
| jsonwebtoken | JWT creation                   |
| cors         | Frontend–backend communication |

---

## 5️⃣ Database (SQLite)

### Why SQLite?

* Lightweight
* No server needed
* Perfect for learning & small projects

### Users Table Structure

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE,
  name TEXT,
  email TEXT UNIQUE,
  password TEXT
);
```

📌 **Teaching point:**
We **never store passwords directly** → always store **hashed passwords**

---

## 6️⃣ Signup API (POST)

### Why POST?

* Signup sends sensitive data (password)
* POST is more secure than GET

```js
app.post("/users/", async (req, res) => {
  // read user data
  // hash password
  // store in database
  // send response
});
```

### Password Hashing

```js
const hashedPassword = await bcrypt.hash(password, 10);
```

📌 Explain:

* Hashing = irreversible encryption
* Even admin cannot see original password

---

## 7️⃣ Login API (POST)

### Do we need a new API for login?

✅ **Yes**

Signup and login have **different responsibilities**:

* Signup → create user
* Login → verify user

```js
app.post("/login/", async (req, res) => {
  // check user exists
  // compare password
});
```

### Password Verification

```js
const isPasswordMatched = await bcrypt.compare(password, dbPassword);
```

📌 Teaching point:

* We compare **plain password** with **hashed password**
* Never decrypt the password

---

## 8️⃣ Why `res.json()` instead of `res.send()`?

### `res.json()`

* Sends data in JSON format
* Automatically converts object to JSON
* Best for frontend communication

```js
res.json({ message: "Login Successful" });
```

### `res.send()`

* Can send text, HTML, JSON
* Not strict

📌 Rule to teach:
👉 **API responses should always use `res.json()`**

---

## 9️⃣ Frontend (React)

### Why React?

* Component-based
* Reusable UI
* Industry standard

---

## 🔁 React Router

### Why React Router?

* SPA (Single Page Application)
* No page reloads
* URL-based navigation

```jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
```

```jsx
<BrowserRouter>
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/" element={<Home />} />
  </Routes>
</BrowserRouter>
```

📌 Common mistake:
❌ Forgetting to install `react-router-dom`

---

## 🔐 JWT (JSON Web Token)

### Why JWT is used?

* HTTP is stateless
* Server does not remember users
* JWT proves **who the user is**

### What JWT contains?

* User info (payload)
* Secret key
* Expiry

```js
jwt.sign(payload, secretKey);
```

```js
jwt.verify(token, secretKey);
```

📌 Explain to students:
JWT is like an **ID card**

* Server creates it
* Client carries it
* Server verifies it

---

## 1️⃣0️⃣ Common Errors & Teaching Moments

### ❌ Error: Failed to resolve import "react-router-dom"

✔ Fix:

```bash
npm install react-router-dom
```

---

### ❌ Error: Login always fails

✔ Check:

* Password hashing
* `bcrypt.compare`
* Database values

---

### ❌ SQLite DB not found

✔ Use **relative path**, not Windows full path

---

## 1️⃣1️⃣ Best Practices to Teach

✅ Use POST for auth
✅ Hash passwords
✅ Never expose secrets
✅ Use JSON responses
✅ Separate signup & login APIs
✅ Validate user inputs

---

## 1️⃣2️⃣ Next Concepts for Students

* JWT token generation on login
* Auth middleware
* Protected routes
* Logout
* Token storage (cookies / headers)

---

## 🧠 Mentor Tip (For You, Lekhya)

When teaching:

* First explain **WHY**
* Then show **CODE**
* Then give **REAL-LIFE EXAMPLE**
* Finally let students **break & fix errors**
