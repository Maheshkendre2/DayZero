# DayZero: Minimalist Streak Tracking App

**Tagline:** "Don't Break the Chain"

DayZero is a high-performance, minimalist streak-tracking utility designed to help users maintain consistency in their life goals (Gym, Job Prep, Habits). It prioritizes speed, privacy, and an extremely low app size (<5MB).

## 📱 Platform
- **Android** (via Ionic/Capacitor)
- **Offline First** - No data leaves your device
- **No Accounts Required** - No login needed
- **No Tracking** - Complete privacy

## 🎯 Core Functionalities

### 1. Multi-Track Dashboard
- Manage multiple streaks simultaneously
- Each streak displays as a card with Title, Icon, and Counter
- Real-time day calculation
- Category-based color coding

### 2. Precision Time Logic
- Calculates days using: `Days = ⌊(CurrentDate - StartDate) / 86400000⌋`
- Updates in real-time without manual refresh
- Accurate midnight calculations

### 3. Reset Mechanism
- "I Slipped Up" button on each streak
- Updates startDate to current timestamp
- Resets counter to 0

### 4. Milestone Achievements
- Visual badges at: 7, 30, 100, 365 days
- 🥉 Bronze (7 days)
- 🥈 Silver (30 days)
- 🥇 Gold (100 days)
- 👑 Platinum (365 days)

## 🏗️ Project Structure

```
DayZero/
├── src/
│   ├── app/
│   │   ├── models/
│   │   │   └── streak.interface.ts       # Streak data model
│   │   ├── services/
│   │   │   └── streak.service.ts         # CRUD & date logic
│   │   ├── components/
│   │   │   ├── streaks-dashboard/        # Main dashboard
│   │   │   ├── streak-card/              # Individual streak display
│   │   │   └── add-streak-modal/         # Add new streak form
│   │   ├── home/
│   │   │   ├── home.page.ts
│   │   │   └── home.page.html
│   │   └── app.routes.ts
│   ├── environment/
│   ├── assets/
│   └── index.html
├── angular.json
├── capacitor.config.ts
└── package.json
```

## ⚙️ Technical Stack

### Frontend
- **Angular 20.3+** (Standalone Components with Signals)
- **Ionic Framework** (Material Design UI)
- **TypeScript**
- **SCSS** (Styling)

### Backend/Storage
- **Capacitor 5+** (Android bridge)
- **@capacitor/preferences** (Device key-value storage)
- **UUID** (Unique ID generation)

### Build & Deploy
- **npm** (Package management)
- **Vite** (Build tool)
- **Webpack** (Module bundling)

## 📊 Data Model

Each streak is stored as a JSON object:

```json
{
  "id": "uuid-string",
  "title": "Job Prep",
  "startDate": "2026-03-29T10:00:00Z",
  "category": "Career",
  "color": "#3880ff"
}
```

### Streak Categories & Colors
- **Career** - Blue (#3880ff)
- **Fitness** - Green (#2dd36f)
- **Recovery** - Yellow (#ffc409)
- **Habit** - Red (#eb445a)

## 🎨 UI/UX Design

- **Typography Over Graphics** - Large, bold numbers (48sp+)
- **Zero Loading** - Opens and displays data in <1.5 seconds
- **Color Coded** - Visual category indicators
- **Minimal Design** - Clean, distraction-free interface
- **Gestures** - Swipe & tap interactions

## 🚀 Getting Started

### Prerequisites
- Node.js 20.11+
- npm 8.5+
- Android SDK (for Android development)

### Installation

1. **Clone & Navigate**
```bash
cd DayZero/DayZero
```

2. **Install Dependencies**
```bash
npm install
```

3. **Add Android Platform** (Optional)
```bash
npx cap add android
```

### Development Server

```bash
npm start
```

The app will be served at `http://localhost:4200`

### Build for Android

```bash
npm run build
npx cap sync
npx cap open android
```

Build the APK in Android Studio.

## 🔧 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm test` - Run unit tests
- `npx cap sync` - Sync with Capacitor
- `npx cap open ios` - Open iOS project
- `npx cap open android` - Open Android project

## 📦 Dependencies

### Core
- `@angular/core@20.3.18`
- `@ionic/angular@latest`
- `@capacitor/core@latest`
- `@capacitor/preferences@latest`

### Utilities
- `uuid@^9.0.0` - UUID generation
- `rxjs@^7.8.0` - Reactive programming

### Dev Tools
- `@angular/cli@20.3.22`
- `typescript@^5.2`
- `sass@^1.69.5`
- `eslint@^8.52.0`

## 🗂️ Service Architecture

### StreakService
Handles all business logic:
- **CRUD Operations**: Create, Read, Update, Delete streaks
- **Date Calculations**: Automatic day counting
- **Storage Management**: Capacitor Preferences integration
- **Milestone Logic**: Badge assignment based on days
- **Signals Integration**: Reactive state management

Key Methods:
- `createStreak()` - Add new streak
- `getStreaks()` - Fetch all with calculated days
- `resetStreak()` - Reset streak to day 0
- `deleteStreak()` - Remove streak
- `getTotalDays()` - Sum of all streak days

## 🎯 Component Architecture

### StreaksDashboard (Container)
- Manages overall app state
- Handles streak loading
- Passes data to child components
- Manages modal visibility

### StreakCard (Presentational)
- Displays individual streak
- Shows days counter (48sp font)
- Milestone badges
- Reset & Delete actions
- Confirmation dialogs

### AddStreakModal (Form)
- Streak creation form
- Category selector
- Color picker
- Form validation
- Success callback

## 🔐 Privacy & Security

- ✅ **Offline First** - No internet required
- ✅ **No Cloud Sync** - All data stays on device
- ✅ **No Login** - Anonymous usage
- ✅ **No Analytics** - No tracking
- ✅ **No Third-party** - No external APIs

## 📈 Performance Targets

- **App Size** - <5MB (APK)
- **Load Time** - <1.5 seconds
- **Launch** - Instant
- **Responsiveness** - 60 FPS
- **Memory** - Minimal footprint

## 🐛 Known Limitations

- No iCloud/Google Drive sync
- Single device only
- No data export (future feature)
- Android only (iOS coming later)

## 🚦 Development Roadmap

### Phase 1: ✅ Setup
- Ionic Angular project initialization
- Capacitor configuration
- Project structure

### Phase 2: ✅ Logic Layer
- StreakService implementation
- Date calculation logic
- Storage integration

### Phase 3: ✅ UI Layer
- Dashboard component
- Streak card component
- Add streak modal

### Phase 4: Todo - Optimization
- CSS optimization
- Asset minification
- APK size reduction
- Performance testing

## 🤝 Contributing

Pull requests welcome! Please follow Angular style guide.

## 📄 License

MIT License - Free for personal and commercial use

---

**Built with ❤️ using Ionic + Capacitor + Angular**
