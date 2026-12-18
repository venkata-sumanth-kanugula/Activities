# Next.js App Router Challenges

A hands-on playground of **30+ advanced Next.js 15 challenges** built with the App Router, React 19 and TypeScript. Each challenge is a small, self-contained page that demonstrates one concept, with its source code shown alongside the live demo.

## ✨ What it covers
- **Routing:** nested layouts, route groups, dynamic routes, `loading` and `error` UI, middleware-based access control
- **Rendering:** Server vs Client Components, SSR vs SSG side-by-side, Server Actions for forms and mutations
- **Data fetching & state:** TanStack Query vs SWR, Redux Toolkit with redux-persist, Zustand, `useReducer`, shared Context
- **Database:** Prisma ORM with API route handlers (CRUD todo and notes demos)
- **UI:** Tailwind CSS, shadcn/ui (Radix) toasts, syntax-highlighted code viewer with copy button
- **Bonus:** Towers of Hanoi game with drag and drop (`react-dnd`)

## 🛠️ Tech stack
Next.js 15 · React 19 · TypeScript · Tailwind CSS · shadcn/ui · Prisma · Redux Toolkit · Zustand · TanStack Query · SWR · Vercel

## 🚀 Run locally
```bash
npm install        # also runs prisma generate
npm run dev        # http://localhost:3000
```
Set `DATABASE_URL` in a `.env` file for the Prisma-based challenges.

## 📁 Structure
```
app/challenges/(challenge)/challengeN   # one folder per challenge
components/challenges/                  # challenge-specific components
app/api/                                # route handlers
prisma/schema.prisma                    # database schema
```

---
Built by [Venkata Sumanth Kanugula](https://github.com/venkata-sumanth-kanugula) · [LinkedIn](https://www.linkedin.com/in/venkata-sumanth-kanugula-8b1151177)
