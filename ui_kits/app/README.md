# ComposerAlgo UI Kit — `ui_kits/app/`

Runnable React UI kit for ComposerAlgo's Dashboard screen. Built from Jetpack Compose source patterns (`source_examples/`) and 7 app screenshots (`assets/`).

## Structure

```
ui_kits/app/
├── index.html                ← Entry — loads React/Babel + colors_and_type.css, mounts App
└── components/
    ├── App.jsx               ← Composed Dashboard screen (privacy mode, chart, tabs, strategies)
    ├── GlassmorphismCard.jsx ← Card container (Midnight800@60% + White10 border + 12px blur)
    ├── BottomNav.jsx         ← 3-tab nav (Dashboard / Strategy / Holdings)
    ├── PortfolioHeader.jsx   ← Account number + portfolio value + P&L + privacy masking
    ├── StrategyCard.jsx      ← Symphony card: dot, name, net deposit, today's P&L, current value
    ├── HoldingRow.jsx        ← Ticker, full name, market value, allocation row
    ├── MessageBubble.jsx     ← Detailed strategy/holding data card (message bubble role)
    ├── Sidebar.jsx           ← Account drawer: account cards, privacy toggle, disconnect
    ├── AssistantsList.jsx    ← Strategy list rail: header with total + daily P&L, card stack
    ├── ChatArea.jsx          ← Portfolio dashboard area: view toggle, time chips, chart, stats
    └── InputBar.jsx          ← Holdings search + sort chips (Allocation / Value / Name / Today)
```

## Running

Open `index.html` directly in a browser or via a local HTTP server. Loads React 18 + Babel from CDN. No build step required. `colors_and_type.css` is loaded from `../../colors_and_type.css` (two levels up from `ui_kits/app/`).

## Component Reference

| Component | Source basis | Key props |
|---|---|---|
| `GlassmorphismCard` | `source_examples/GlassmorphismCard.kt` | `children`, `style` |
| `BottomNav` | `source_examples/Dimens.kt` | `activeTab`, `onTabChange` |
| `PortfolioHeader` | DashboardScreen header pattern | `accountNumber`, `accountType`, `totalValue`, `pnlAmount`, `pnlPercent`, `isPrivate` |
| `StrategyCard` | StrategyScreen card pattern | `name`, `dotColor`, `netDeposit`, `todayPnl`, `currentValue`, `isPrivate` |
| `HoldingRow` | HoldingsScreen row pattern | `ticker`, `name`, `value`, `allocation`, `isPrivate` |
| `MessageBubble` | Strategy detail bubble | `name`, `dotColor`, `netDeposit`, `todayPnl`, `currentValue`, `timestamp`, `isPrivate` |
| `Sidebar` | Account drawer screenshots | `isPrivate`, `onPrivacyToggle` |
| `AssistantsList` | StrategyScreen list | `isPrivate` |
| `ChatArea` | Dashboard main area | `viewMode`, `setViewMode`, `timeRange`, `setTimeRange`, `isPrivate` |
| `InputBar` | HoldingsScreen search/sort | `searchValue`, `onSearchChange`, `sortBy`, `onSortChange` |
| `App` | Composed full Dashboard | — |

## Usage Workflow

1. Open `index.html` in a browser to see the running Dashboard
2. Toggle the "Values visible / hidden" switch to test privacy mode
3. Click the Account P&L / Strategies tab toggle
4. Click time range chips (1W / 1M / 3M / 6M / 1Y / ALL)
5. To extend: import any component by loading its `.jsx` file via `<script type="text/babel">` and expose to `window`

## Design Notes

- All tokens come from `../../colors_and_type.css`
- Privacy mode (`isPrivate` prop) masks all financial values with a Midnight700 pill — mirrors the app's one-tap privacy feature (source: account drawer screenshot, `assets_Screenshot_20260524_231945.png`)
- Chart is a representative SVG area chart — wire to real data with Recharts or Victory for production
- Bottom nav height is 64px CSS (96dp Android compact per `source_examples/Dimens.kt`)
- Font stack: Playfair Display → headings/display, JetBrains Mono → financial data, system-ui → body/labels
- Source color values come verbatim from `source_examples/Color.kt`

## Source Basis

- `source_examples/Color.kt` — all hex values
- `source_examples/Type.kt` — typography scale
- `source_examples/Theme.kt` — MaterialTheme color role mapping
- `source_examples/GlassmorphismCard.kt` — card container spec
- `source_examples/Dimens.kt` — spacing and corner radius values
- `assets/assets_Screenshot_*.png` — visual reference for all 7 screens
