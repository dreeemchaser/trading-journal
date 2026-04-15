# Trading Journal

A minimalist, user-friendly trading journal built with React. Log trades, track performance, and record your emotional state with each trade — all in a clean, distraction-free interface.

![Trading Journal](https://img.shields.io/badge/React-19-blue) ![Vite](https://img.shields.io/badge/Vite-8-purple) ![License](https://img.shields.io/badge/license-MIT-green)

---

## Features

- **Log trades** — symbol, direction (long/short), entry/exit price, size/qty, and date
- **Emotion tracking** — tag each trade with how you were feeling (Confident, Calm, Anxious, FOMO, Greedy, Patient, Revenge, Neutral)
- **Trade notes** — free-text notes with a "Read more / Show less" toggle for long entries
- **Edit & remove** — update any trade or delete it from the journal
- **Live stats** — total trades, win rate, and cumulative P&L calculated automatically
- **Minimalist design** — soft, earthy colour palette; consistent spacing and symmetry throughout

---

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 19 | UI framework |
| Vite | 8 | Dev server & bundler |
| Plain CSS | — | Styling (no CSS framework) |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
git clone https://github.com/dreeemchaser/trading-journal.git
cd trading-journal
npm install
```

### Running locally

```bash
npm run dev
```

Opens at `http://localhost:5173`

### Build for production

```bash
npm run build
```

Output goes to `dist/`. Preview the production build with:

```bash
npm run preview
```

---

## Project Structure

```
trading-journal/
├── public/             # Static assets
├── src/
│   ├── App.jsx         # Main application component
│   ├── App.css         # Component styles
│   ├── index.css       # Global styles & design tokens
│   └── main.jsx        # React entry point
├── index.html          # HTML shell
├── vite.config.js      # Vite configuration
└── package.json
```

---

## Design System

All colours and spacing are defined as CSS custom properties in `src/index.css`:

| Token | Value | Usage |
|-------|-------|-------|
| `--dusty-olive` | `#73877b` | Accent, long trades, selected states |
| `--muted-teal` | `#839788` | Secondary accent |
| `--silver` | `#bdbbb6` | Muted text |
| `--soft-blush` | `#e5d1d0` | Borders |
| `--powder-petal` | `#f5e4d7` | Page background |

Spacing scale: `--space-xs` (4px) → `--space-sm` (8px) → `--space-md` (16px) → `--space-lg` (24px) → `--space-xl` (40px)

---

## Usage

### Logging a trade

1. Click **+ Log Trade**
2. Fill in the symbol (required), date, direction, prices, and size
3. Pick an emotion that best describes how you felt entering the trade
4. Add any notes or reasoning
5. Click **Save Trade**

### Editing a trade

Click the **Edit** button on any trade card. The form opens pre-filled — make your changes and click **Update Trade**.

### Removing a trade

Click the **Remove** button on any trade card.

### Reading long notes

If a note exceeds 2 lines, a **Read more ↓** link appears. Click it to expand, and **Show less ↑** to collapse.

---

## Emotion Reference

| Emotion | When to use |
|---------|-------------|
| 💪 Confident | You had a clear thesis and high conviction |
| 😌 Calm | Relaxed, no pressure, following the plan |
| 😰 Anxious | Nervous about the position, second-guessing |
| 😤 FOMO | Entered because you feared missing the move |
| 🤑 Greedy | Held too long or sized up chasing more profit |
| 🧘 Patient | Waited for the setup, disciplined entry |
| 😡 Revenge | Trading to recover a loss, emotionally driven |
| 😐 Neutral | No strong emotion, mechanical execution |

---

## Roadmap

- [ ] Persist trades to localStorage
- [ ] Filter & search trades by symbol, emotion, or date range
- [ ] Charts — equity curve, emotion vs P&L correlation
- [ ] Export to CSV
- [ ] Dark mode

---

## License

MIT
