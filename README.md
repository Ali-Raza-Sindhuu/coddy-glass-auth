# Coddy — Auth UI (Login / Sign Up)

A polished, animated authentication screen built with **React + TypeScript + Tailwind CSS v4**, featuring dark mode, motion transitions, and real-time form validation.

## ✨ Features

- **Glassmorphism UI** — frosted-glass login/signup card over a full-bleed background image
- **Animated form switching** — smooth slide/fade transitions between Login and Sign Up using `framer-motion`
- **Dark / Light mode** — persisted via `localStorage`, respects system preference on first load
- **Real-time validation** — inline errors on blur, not just on submit
- **Password strength meter** — live feedback while signing up
- **Loading states** — buttons show a spinner during (simulated) submission
- **Accessible** — labeled inputs, `aria-live` regions, keyboard-navigable icon buttons, visible focus rings
- **Toast notifications** — success feedback via `react-toastify`

## 🛠 Tech Stack

React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · react-icons · react-toastify

## 📦 Setup

```bash
npm install
npm install framer-motion react-icons react-toastify
npm run dev
```

> **Tailwind v4 dark mode note:** this project uses the class strategy. `src/index.css` already includes:
> ```css
> @custom-variant dark (&:where(.dark, .dark *));
> ```
> The `ThemeContext` toggles a `.dark` class on `<html>` — no extra Tailwind config needed.

## 📁 Structure

```
src/
├── assets/            # background image
├── components/        # Button, InputForm, LoginForm, SignUpForm,
│                       SocialIcons, SupportCard, PasswordStrength, ThemeToggle
├── context/           # ThemeContext (dark/light mode)
├── pages/             # Login.tsx (main screen)
├── App.tsx
└── main.tsx
```

## 🚀 Deploy

Recommended: deploy to **Vercel** or **Netlify** and link the live demo here.

```
Live demo: <add-your-link-here>
```

## 📌 Roadmap / Next Steps

- Connect to a real auth backend (JWT / OAuth)
- Add Storybook for component-level docs
- Add unit tests (Vitest + React Testing Library)
