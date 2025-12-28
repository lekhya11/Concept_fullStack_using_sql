> Build a **full-stack Meal Planner & Fitness Guidance application** using:
>
> * **Frontend:** React (Vite)
> * **Backend:** Node.js + Express
> * **Database:** SQLite
> * **Authentication:** JWT-based Login & Signup
>
> The app should focus on **meal planning based on food available at home/PG**, with **weight loss / weight gain guidance**, fitness tracking, and motivational rewards.

---

## 🎯 CORE FEATURES

### 🔐 Authentication

* Flipping **3D animated login & signup page**
* Black background with **red accent highlights**
* Smooth card flip animation
* JWT-based authentication
* Protected routes after login

---

## 🧠 MEAL PLANNER LOGIC

### 🍽 Food Availability Based Planning

* User selects:

  * Available ingredients (rice, eggs, vegetables, milk, fruits, etc.)
  * Diet goal:

    * Weight Loss
    * Weight Gain
    * Maintenance
* App generates:

  * Breakfast, Lunch, Dinner, Snacks
  * Portion control (grams / cups / pieces)
  * Calories estimate (approximate)

---

### 🥗 “Can I Eat This?” Feature

* User types or selects a food item
* App responds with:

  * ✅ Allowed / ⚠️ Limited / ❌ Avoid
  * Reason (sugar, oil, calories, digestion impact)
  * Healthy alternatives

Example:

> ❌ Sugar → Causes insulin spike
> ✅ Alternative: Jaggery / Dates (limited)

---

### 🚫 Foods to Avoid Page

* Dedicated page showing:

  * Food name
  * Why it should be avoided
  * Long-term effects
  * Healthy replacement
* Display as **interactive cards**

---

## 🏃 FITNESS & WELLNESS GUIDANCE

### 🚶 Walking & Exercise Suggestions

* Daily:

  * Step goal
  * Walking duration
* Home exercises:

  * Beginner-friendly
  * No equipment
  * Based on user goal

### 💧 Water Intake Tracker

* Daily water goal
* Progress bar animation
* Reminder UI

---

## 📊 DASHBOARD

* Black & red themed dashboard
* Shows:

  * Daily calorie intake
  * Weekly progress
  * Water intake
  * Exercise completion
* Smooth animated progress bars
* Charts with subtle red glow

---

## 🏆 BADGES & MOTIVATION SYSTEM

* Reward badges for consistency:

  * 🏅 “No Sugar for 7 Days”
  * 🔥 “Workout Streak – 5 Days”
  * 💧 “Hydration Hero”
* Popup animation on achievement:

> “🎉 Kudos!! You skipped sugar for the entire week!”

---

## 🎨 UI / UX REQUIREMENTS

### 🌑 THEME

* Primary colors:

  * **Black (#000000)**
  * **Red (#e10600 / crimson)**
* Neon red glow effects
* Minimal, premium look

---

### 🧭 NAVBAR

* **3D animated navbar**
* Hover tilt / depth effect
* Smooth transitions
* Active link highlight in red

---

### 🏠 HOME PAGE (VERY IMPORTANT)

* Hero section with:

  * **Red smoke animation**
  * Smoke follows mouse movement
  * Interactive particle / canvas-based effect
* Text fades in through smoke
* CTA buttons with glow effect

---

## ✨ ANIMATIONS

* Use:

  * CSS animations
  * Optional: Framer Motion / Three.js
* Effects:

  * Parallax scrolling
  * Hover depth
  * Smooth transitions
* Performance optimized

---

## 🧱 COMPONENT STRUCTURE (Frontend)

* Auth (Login / Signup)
* Navbar
* Home
* Meal Planner
* Can I Eat This?
* Foods to Avoid
* Dashboard
* Badges
* Profile

---

## 🗄 BACKEND REQUIREMENTS

* REST APIs:

  * Auth
  * Meals
  * Progress tracking
  * Badges
* SQLite tables:

  * Users
  * Meals
  * FoodItems
  * Progress
  * Badges
* Secure password hashing (bcrypt)
* JWT middleware for protected routes

---

## 📌 CODING STYLE

* Clean folder structure
* Reusable components
* Meaningful comments
* Beginner-friendly explanations
* Production-level practices

---

## 🎓 EXTRA (OPTIONAL BUT IMPRESSIVE)

* AI-like food suggestion logic (rule-based)
* Dark mode animations
* Mobile responsive
* Accessibility friendly

---

### 🔥 FINAL OUTPUT EXPECTATION

> Generate **complete frontend + backend starter code**, animations, UI components, database schema, and comments suitable for **learning + portfolio showcase**.

---




