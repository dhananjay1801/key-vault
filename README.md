# Key Vault

Modern password manager with React + Vite frontend and Express/MongoDB backend. The app lets you store site credentials, copy values to the clipboard, and manage entries in real time with toast feedback.

## Features

- Add, edit, delete, and list password entries.
- Copy site, username, or password to clipboard with a single click.
- Toggle password visibility in the form for easier editing.
- Toast notifications for save/delete feedback.

## Technologies

- React 19 + Vite 7
- Tailwind CSS 4
- React Toastify
- Express 5 with Node.js 20
- MongoDB + official Node driver

## Getting Started

1. **Clone repo**
   ```
   git clone <repo-url>
   cd key-vault
   ```
2. **Install dependencies**
   ```
   npm install --prefix backend
   npm install --prefix frontend
   ```
3. **Configure backend `.env`**
   - Use `.env.example` as the reference when creating `backend/.env`.
4. **Ensure MongoDB is running**
   - Make sure MongoDB is up, either on your machine or a hosted cluster the backend can reach.
5. **Run frontend & backend**
   ```
   npm start --prefix backend
   npm run dev --prefix frontend
   ```
6. **Adjust frontend API port if needed**
   - Update the fetch URLs in `frontend/src/components/Manager.jsx` if your backend port differs from `3000`.

