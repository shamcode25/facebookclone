# Facebook App Clone

A minimal Facebook clone built with React and Vite, featuring core social media functionality.

## Features

- 🔐 Simple login system
- 📝 Create and view posts
- ❤️ Like posts
- 💬 Comment on posts
- 👤 User profiles with avatars
- 📱 Responsive design

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Tech Stack

- React 18
- Vite 5
- React Router DOM
- CSS3

## Project Structure

```
src/
  ├── components/
  │   ├── Header.jsx
  │   ├── Sidebar.jsx
  │   ├── Feed.jsx
  │   ├── Post.jsx
  │   ├── CreatePost.jsx
  │   └── Login.jsx
  ├── App.jsx
  ├── App.css
  ├── main.jsx
  └── index.css
```

## Usage

1. Enter your name on the login page
2. Browse the news feed
3. Create new posts
4. Like and comment on posts
5. Logout when done

## Notes

This is a minimal clone with client-side only functionality. No backend or database is included. All data is stored in component state and will reset on page refresh.

