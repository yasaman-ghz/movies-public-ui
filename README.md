# 🎆 Fireworks — Movie Reviews Public Web Application

The public-facing frontend for the **Fireworks** Movie Reviews N-tier system. This single-page application allows moviegoers to browse films, view average critic scores, and read detailed movie information alongside published critic reviews.

## 🏗️ System Architecture

**Fireworks** serves as the **Presentation Tier** for public visitors and consumes data from a custom backend API:

* **Public Frontend (This Repo):** React + TypeScript + Vite + Tailwind CSS
* **Backend Web API:** ASP.NET Core Web API (serves movie and review JSON data)
* **Admin Portal:** ASP.NET Core MVC secured with Auth0 (used by staff to manage movies and publish reviews)

---

## ✨ Features

* **Movie Catalog (Home Page):** Displays all available movies in a responsive grid with poster artwork, titles, and average critic scores (e.g., `4 / 5`).
* **Movie Details & Critic Reviews:** Selecting any movie opens a dedicated details view displaying full movie information and all published critic reviews, including each critic's name and rating.
* **Responsive Design:** Built with Tailwind CSS for clean viewing across desktop, tablet, and mobile screens.

---

## 🛠️ Tech Stack

* **Framework:** [React 19](https://react.dev) with [TypeScript](https://typescriptlang.org)
* **Build Tool:** [Vite](https://vite.dev)
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com)
* **Routing:** [React Router](https://reactrouter.com)
* **Linter:** [Oxlint](https://oxc.rs)

---

## 🚀 Getting Started

### Prerequisites

* [Node.js](https://nodejs.org) (v18 or higher) and `npm`
* The **Fireworks ASP.NET Core Web API** running locally with CORS enabled for `http://localhost:5173`

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com<your-username>/MoviesPublicUI.git
   cd MoviesPublicUI
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Verify the API URL in `.env`:**
   This repository includes a `.env` file pre-configured with the local API port (`VITE_API_HTTPS_URL`). If your ASP.NET Core API runs on a different local port, update it in `.env`:
   ```env
   VITE_API_HTTPS_URL=https://localhost:7271
   ```
   *(Note: Ensure **Azurite** is also running locally so movie poster images load from `127.0.0.1:10000`.)*


4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. Open **`http://localhost:5173`** in your browser to view the application.

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the local Vite development server with Hot Module Replacement (HMR). |
| `npm run build` | Type-checks the project and builds an optimized production bundle in `dist/`. |
| `npm run lint` | Runs Oxlint to check for code and TypeScript issues. |
| `npm run preview` | Previews the production build locally. |

