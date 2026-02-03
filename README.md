# React Practice: Rating & Guest List Components

This project contains two small React components built to demonstrate core React concepts such as **useState**, **event handling**, and **list rendering**.

The project is suitable as a practice example and as a small portfolio item.

---

## 🚀 Tech Stack

- React (functional components)
- React Hooks (`useState`)
- JavaScript (ES6+)
- CSS / CSS Modules
- Vite / Create React App

---

## ⭐ Task 1: Rating Component

### Description

A simple rating component that allows users to select a rating using buttons.  
The displayed image updates dynamically based on the selected rating value.

### Features

- Rating state managed with `useState`
- Dynamic image rendering from an array of image URLs
- Buttons to change rating value:
  - Poor
  - Fair
  - Good
  - Excellent
- Responsive UI updates on user interaction

### Core Concepts Used

- `useState`
- Event handlers (`onClick`)
- Conditional rendering

---

## 👥 Task 2: Guest List Component

### Description

A guest list component that displays a list of people with their names and ages.  
Users can remove guests from the list dynamically.

### Features

- Initial list stored in component state
- Rendering lists with `.map()`
- Removing items using `.filter()`
- Each list item includes a delete button

### Core Concepts Used

- `useState`
- List rendering with `key`
- Immutable state updates

---

## ▶️ How to Run the Project

```bash
npm install
npm run dev

```

## 📸 Screenshot

![App Preview](./preview.png)
