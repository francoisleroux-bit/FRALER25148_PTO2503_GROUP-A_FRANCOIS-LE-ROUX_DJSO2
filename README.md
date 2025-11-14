## 🎧 DJS02 — Vanilla JS Podcast App

A fully responsive, data-driven podcast browsing web application built using HTML, CSS, and vanilla JavaScript.
The app demonstrates modular front-end architecture, reusable components, and accessible, dynamic UI design — all without frameworks or dependencies.

---

## 🚀 Overview

This project allows users to:

  - Browse a grid of podcast shows.
  - Filter and sort by genre or recency.
  - View detailed podcast information in a modal without leaving the page.

It focuses on clean JavaScript structure, semantic HTML, and responsive CSS, showcasing best practices in component-based front-end design.

---

## 🎨 Design & UX

- Modern, minimal interface inspired by popular podcast platforms.

- Fully responsive grid layout adapting across desktop, tablet, and mobile.

- Accessible controls with keyboard support for navigation and modals.

- Clear typography, consistent spacing, and smooth modal transitions.

---

## 📦 Core Features
### 🎧 Podcast Previews

- Each card displays:
    - Podcast cover image
    - Title
    - Number of seasons
    - Genre tags

- Last updated date (in a human-readable format)

---

## 💬 Modal Details

- Clicking a card opens a modal with:

  - Full description
  - Larger cover image
  - Genre list and update info
  - List of seasons and episode counts

- Modal can be closed via button, ESC key, or backdrop click.

---

## 🧠 Intelligent Date Formatting

- Dynamic relative updates such as:
    - “Updated today”
    - “Updated 2 months ago”
    - “Updated 1 and a half years ago”

---

## 🧩 Code Architecture

- Web Components for reusable podcast cards.

- Utility modules for date handling and genre mapping.

- Pure functions for predictable rendering and clean logic separation.

- Data-driven design using static JSON-style arrays (data.js).

---

## 📁 Folder Structure

📦 DJS02-2025
 - 📜 index.html
 - 📜 index.js
 - 📜 styles.css
 - 📜 data.js
 - 📂 HeaderImages
    - podcast-logo.png
     - face.png
  -📂 src
    - 📂 components
    - PodcastCard.js
    - createModal.js
    - 📂 utils
       - DateUtils.js
       - GenreService.js

---

## ⚙️ Technical Highlights

- No frameworks — pure vanilla JavaScript modules.

- Web Component <podcast-card> for each preview card.

- Dynamic modal rendering for podcast details.

- Human-readable date utilities for clarity.

- CSS Grid for responsive layouts with consistent box sizing.

- Header images integrated via:
  - HeaderImages/podcast-logo.png
  - HeaderImages/face.png

---

## 💡 User Experience

- Fully accessible (ARIA roles, keyboard interactions).

- Scroll-lock and focus management while modal is active.

- Consistent image scaling with object-fit: cover to remove grey padding.

- Equal card sizing ensures visual consistency across the grid.

---

## 🔍 How to Use

1. Launch index.html in your browser or via a local server.

2. Browse podcasts on the landing page.

3. Use dropdowns to filter by genre or sort by update date.

4. Click any podcast to open the detailed modal view.

5. Close the modal with the ✖ button, backdrop, or ESC key.

---

## 🧾 Deliverables

- A fully functional, responsive podcast preview web app.

- Consistent, modern layout that adapts fluidly across devices.

- Organized, modular file structure demonstrating scalable front-end development.

---
