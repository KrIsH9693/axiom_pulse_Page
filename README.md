# 🚀 Axiom Trade Clone

A modern **real-time crypto / token market dashboard** inspired by Axiom Pulse.  
Built with **Next.js 16 (App Router + Turbopack)** focusing on speed, UX polish, and real-time price movement.

---

## ✨ Features

### 📊 Real-Time Market Feel
- Live price updates (mock WebSocket – plug & play for real backend)
- Price **blink animation** on up/down movement
- Row **pulse gradient** for instant visual feedback

### 🏷 Smart Badges
- Auto **Gainer / Loser** badges
- Color-coded price & percentage change

### 📈 Visual Enhancements
- **Mini sparkline charts** (lightweight, no chart libraries)
- Smooth hover glow & row highlight
- Skeleton shimmer loading state

### 🧭 Advanced Table UX
- Multi-column sorting (Price, Change, Volume)
- Keyboard shortcuts:
  - `P` → Sort by Price
  - `C` → Sort by Change
  - `V` → Sort by Volume
- Independent scroll for:
  - New Pairs
  - Final
  - Migrated

### 🎨 UI Polish
- Dark theme (Axiom-style)
- Hidden scrollbars (visible on hover)
- Fully responsive layout

---

## 🛠 Tech Stack

- **Next.js 16.1.1** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Lucide Icons**
- **Redux Toolkit** (state management)
- **Turbopack**

---

## 📂 Folder Structure

src/
│
├── app/
│ └── page.tsx
│
├── components/
│ └── table/
│ ├── TokenTabs.tsx
│ ├── TokenColumn.tsx
│ ├── TokenTable.tsx
│ └── TokenRow.tsx
│
├── hooks/
│ └── useMockSocket.ts
│
├── store/
│ └── tokenSlice.ts
│
├── types/
│ └── token.ts
│
└── utils/
└── formatNumber.ts


---

## ▶️ Getting Started

### 1️⃣ Install Dependencies
```bash
npm install

Run Development Server
npm run dev


🚀 Production Build
npm run build
npm run start
