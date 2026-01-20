# 🧠 Flashcard Learning App

A modern, interactive Flashcard application built with **React** and **Vite**. This application features a "Neubrutalist" design aesthetic and helps users master topics through active recall.

## ✨ Features

* **Study Mode:** * Interactive flashcards with click-to-reveal functionality.
    * Track progress with a visual progress bar per card.
    * Mark cards as "Mastered" to remove them from the active rotation.
    * Navigation controls to move between cards.
* **Dashboard:** * Visual statistics of your learning progress (Total cards, Mastered, In Progress, Not Started).
    * Quick access to filters and study modes.
* **Card Management:**
    * **All Cards View:** A grid view of all existing cards with their current status.
    * **Create Card:** A dedicated form to add new cards to the deck.
    * **Edit & Delete:** Full CRUD capabilities with modal confirmations and success notifications (Toasts).
* **Persistent State:** Uses React Router for seamless navigation and manages state across components.

## 🛠️ Tech Stack

* **Frontend Library:** React (v18+)
* **Build Tool:** Vite
* **Styling:** CSS3 (Variables, Flexbox, Grid, CSS Modules)
* **Routing:** React Router DOM
* **Icons:** SVG Assets

## 🚀 Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

Ensure you have **Node.js** installed on your computer.

### Installation

1.  Clone the repository:
    ```bash
    git clone [https://github.com/YOUR_USERNAME/flashcard-app.git](https://github.com/YOUR_USERNAME/flashcard-app.git)
    ```
2.  Navigate to the project directory:
    ```bash
    cd flashcard-app
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```

### Running the App

Start the development server:

```bash
npm run dev

Open your browser and navigate to http://localhost:5173 (or the port shown in your terminal).

📂 Project Structure
src/
├── assets/         # Icons and images
├── components/     # Reusable UI (Header, Toast, Modals, etc.)
├── data/           # Mock data source
├── pages/          # Main page views (Dashboard, CreateCard, AllCards)
└── styles/         # CSS styles
