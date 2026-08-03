# JWT Authentication and Role-Based Access Control (RBAC) System

A modern, full-stack React.js application combining **JWT Authentication** and **Role-Based Access Control (RBAC)** into a clean, practical system suitable for real-world projects and college practical lab experiments.

![React](https://img.shields.io/badge/React-18.2-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-5.1-purple?logo=vite)
![React Router](https://img.shields.io/badge/React_Router-v6-red?logo=react-router)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 🌟 Key Features

* **Stateless JWT Authentication**: Simulates JSON Web Token generation using UTF-8 safe Base64 encoding.
* **Role-Based Access Control (RBAC)**: Enforces permission boundaries across 3 distinct roles: **Admin**, **Editor**, and **Viewer**.
* **Protected Routes Guarding**: Custom `ProtectedRoute` component validating token existence, expiration, and role permissions.
* **Dynamic Role Navigation**: Top Navbar and Sidebar navigation elements adapt dynamically to the logged-in user's role.
* **Token Payload Inspector**: Live side-by-side view of raw compact JWT and decoded JSON claims with token expiration countdown.
* **Modern Light UI**: Styled with glassmorphism cards, custom gradients, responsive layout, and Lucide React icons.

---

## 👥 Demo Login Credentials

| Role | Username | Password | Permitted Routes |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin` | `admin123` | `/dashboard`, `/admin`, `/editor`, `/viewer`, `/profile` |
| **Editor** | `editor` | `editor123` | `/dashboard`, `/editor`, `/profile` |
| **Viewer** | `viewer` | `viewer123` | `/dashboard`, `/viewer`, `/profile` |

---

## 🚀 Getting Started

### Prerequisites
* [Node.js](https://nodejs.org/) (v16.0.0 or higher)
* `npm` or `yarn`

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Raghuvir9835/jwt-rbac-auth-system.git
   cd jwt-rbac-auth-system
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser at `http://localhost:3000`.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Dynamic Top Navigation
│   ├── Sidebar.jsx         # Access Matrix Sidebar
│   ├── Login.jsx           # Login Card & Quick Presets
│   └── ProtectedRoute.jsx  # Route Guard HOC
├── pages/
│   ├── Home.jsx            # Public Landing Page
│   ├── Dashboard.jsx       # User Portal & JWT Inspector
│   ├── Admin.jsx           # Admin Control Center
│   ├── Editor.jsx          # Content Editor Studio
│   ├── Viewer.jsx          # Read-Only Viewer Workspace
│   ├── Profile.jsx         # Decoded JWT Claims & Identity
│   ├── Unauthorized.jsx    # 403 Access Denied Page
│   └── NotFound.jsx        # 404 Not Found Page
├── context/
│   └── AuthContext.jsx     # Global Authentication Context
├── services/
│   └── authService.js      # Auth Logic & localStorage Wrappers
├── utils/
│   ├── fakeJwt.js          # Base64 JWT Encoder/Decoder & TTL check
│   └── roles.js            # Role Constants & Permission Matrix
└── styles/
    ├── index.css           # Global Theme & Resets
    ├── navbar.css          # Navigation Bar Styles
    ├── login.css           # Login & Error Page Styles
    └── dashboard.css       # Workspace & Inspector Styles
```

---

## 📜 License

This project is licensed under the MIT License.
