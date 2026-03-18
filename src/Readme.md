# 🩸 Blood Donor Finder App

A modern React-based web application that helps users find blood donors based on blood group and city. It includes filtering, availability tracking, and a clean UI for a smooth user experience.

---

## 🚀 Features

* 🔍 **Search by City**
* 🧬 **Filter by Blood Group**
* 📊 **Live Availability Count**
* 📌 **Request Donor Functionality**
* 🟢 **Dynamic Availability Status**
* 📱 **Responsive UI (Mobile + Desktop)**
* ⚡ **Fast Rendering using React Hooks**

---

## 🧠 Tech Stack

* **Frontend:** React (Vite)
* **Styling:** Tailwind CSS
* **State Management:** React Hooks (`useState`, `useEffect`)
* **API:** JSONPlaceholder (mock data)

---

## 📁 Project Structure

```
src/
│
├── components/
│   ├── donors/
│   │   ├── DonorCard.jsx
│   │   ├── DonorList.jsx
│   │   ├── FilterBar.jsx
│   │   ├── CompatibilityGuide.jsx
│   │   └── DonorSectionHeader.jsx
│   │
│   ├── ui/
│   │   ├── Card.jsx
│   │   ├── Button.jsx
│   │   ├── Loader.jsx
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── StatsGrid.jsx
│   │   ├── DonateBanner.jsx
│   │   └── HeroSection.jsx
│
├── services/
│   └── donorService.js
│
├── utils/
│   └── bloodGroups.js
│
├── assets/
│   └── hero.png
│
└── App.jsx
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```
git clone <your-repo-link>
cd blood-donor-app
```

### 2. Install dependencies

```
npm install
```

### 3. Run the development server

```
npm run dev
```

---

## 🔄 How It Works

1. On app load, `useEffect` calls `fetchDonors()`
2. Data is fetched from API and transformed
3. Stored in state using `useState`
4. UI updates automatically (React re-render)
5. Filters and search dynamically update results
6. Clicking "Request" updates state and UI instantly

---

## 🧩 Key Concepts Used

* **useState:** Manages app data (donors, filters, requests)
* **useEffect:** Fetches data when component loads
* **Derived State:** Filtered donors & availability count
* **Component Composition:** Modular UI structure
* **Conditional Rendering:** Loader vs Donor List

---

## 📊 Example Data Transformation

```js
{
  id: 1,
  name: "Leanne Graham",
  city: "Gwenborough",
  bloodGroup: "O+",
  available: true
}
```

---

## ⚠️ Notes

* Blood group is assigned using modulo logic for consistency
* Availability is randomized for demo purposes
* `"All"` is used only for filtering, not actual data

---

## 🛠️ Future Improvements

* 🔐 Authentication system
* 🌐 Real backend integration
* 📍 Location-based filtering
* ❤️ Favorite donors feature
* 🔔 Notifications

---

## 👨‍💻 Author

**Ayushman**

---

## ⭐ If you like this project

Give it a ⭐ on GitHub and share it!

---
