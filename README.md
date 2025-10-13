# 🎧 Podcast Discovery App

## 📘 Overview
The **Podcast Discovery App** is a responsive React-based web application that allows users to explore and discover podcasts from an external API. The app dynamically fetches podcast data, displays it in an engaging grid layout, and provides clear feedback during loading and error states.  

This project demonstrates core React concepts including component reusability, data fetching with `useEffect`, state management with `useState`, and responsive UI design with CSS Grid/Flexbox.

---

## 🎯 Core Objectives

- **Fetch podcast data** from [`https://podcast-api.netlify.app/`](https://podcast-api.netlify.app/) on initial page load.  
- **Display loading and error states** to ensure a smooth user experience.  
- **Render a responsive grid** of podcast previews using modular, reusable React components.  
- Each podcast card displays:
  - 🎙️ Podcast image  
  - 🏷️ Podcast title  
  - 📀 Number of seasons  
  - 🎧 Genre names  
  - ⏰ Formatted last updated date (e.g., “2 days ago”)  
- Maintain a **clean, responsive layout** across desktop, tablet, and mobile devices.  
- Write **readable, well-documented code** with consistent formatting and JSDoc comments.

---

## ⚙️ Technical Requirements

- **Framework:** React (Functional Components)
- **Data Fetching:** `fetch()` API
- **Lifecycle:** `useEffect()` for initial data load
- **State Management:** `useState()`
- **Rendering:** `.map()` to dynamically render podcast cards
- **Date Formatting:** `date-fns` or a custom formatter
- **Styling:** CSS Grid or Flexbox for layout  
  (Media queries or Tailwind CSS optional)

---

## 🧩 Components Structure
# 🎧 Podcast Discovery App

## 📘 Overview
The **Podcast Discovery App** is a responsive React-based web application that allows users to explore and discover podcasts from an external API. The app dynamically fetches podcast data, displays it in an engaging grid layout, and provides clear feedback during loading and error states.  

This project demonstrates core React concepts including component reusability, data fetching with `useEffect`, state management with `useState`, and responsive UI design with CSS Grid/Flexbox.

---

## 🎯 Core Objectives

- **Fetch podcast data** from [`https://podcast-api.netlify.app/`](https://podcast-api.netlify.app/) on initial page load.  
- **Display loading and error states** to ensure a smooth user experience.  
- **Render a responsive grid** of podcast previews using modular, reusable React components.  
- Each podcast card displays:
  - 🎙️ Podcast image  
  - 🏷️ Podcast title  
  - 📀 Number of seasons  
  - 🎧 Genre names  
  - ⏰ Formatted last updated date (e.g., “2 days ago”)  
- Maintain a **clean, responsive layout** across desktop, tablet, and mobile devices.  
- Write **readable, well-documented code** with consistent formatting and JSDoc comments.

---

## ⚙️ Technical Requirements

- **Framework:** React (Functional Components)
- **Data Fetching:** `fetch()` API
- **Lifecycle:** `useEffect()` for initial data load
- **State Management:** `useState()`
- **Rendering:** `.map()` to dynamically render podcast cards
- **Date Formatting:** `date-fns` or a custom formatter
- **Styling:** CSS Grid or Flexbox for layout  
  (Media queries or Tailwind CSS optional)

---

## 🧩 Components Structure

```bash
src/
├── components/
│   ├── PodcastCard.jsx        # Displays individual podcast preview
│   ├── PodcastGrid.jsx        # Renders responsive grid of podcasts
│   └── Header.jsx             # Display the header section of Podcast
│
├── utils/
│   └── formatDate.js          # Custom date formatting helper
│

│
├── index.css                  # Global css and component styling/UI
├── App.jsx                    # App component handling data fetching
└── main.jsx                  # React app entry point

