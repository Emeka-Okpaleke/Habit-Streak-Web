# 🔥 Habit Streak Web

The web version of **Habit Streak** — a gamified habit tracking app that helps you build streaks, earn points, and level up through ranks. This web version provides the full app experience directly in your browser, perfect for quick access without installing a mobile app.

## 🌐 Why Web Version?

- **Instant Access** — No app store download required, just open and start tracking
- **Cross-Platform** — Works on any device with a browser
- **Fast Testing** — Quickly demo the app experience without mobile setup
- **Desktop Friendly** — Great for tracking habits while working on your computer

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## ✨ Features

- 🎯 **Multi-Habit Tracking** — Choose and track up to 8 different habits
- 🔥 **Streak System** — Build consecutive day streaks and stay motivated
- 💎 **Points & Ranks** — Earn 10 points per check-in, level up through 6 ranks (Beginner → Legend)
- 🎬 **Lottie Animations** — Beautiful animations for onboarding and habit icons
- 🎉 **Celebrations** — Confetti explosions and success animations on check-in
- 🔊 **Sound Effects** — Satisfying audio feedback for interactions
- 📊 **Statistics** — View your history, weekly activity, and achievements
- 🏆 **Milestones** — Celebrate at 7, 14, 30, 60, and 90 day streaks
- 💾 **Persistent Storage** — Your data is saved locally in the browser

## 🎮 How It Works

1. **Onboarding** — Beautiful intro slides explain the app
2. **Select Habits** — Choose from 8 preset habits (Water, Read, Exercise, Meditate, Sleep, No Social Media, Journal, Gratitude)
3. **Daily Check-In** — Tap the check-in button each day to log your habit
4. **Build Streaks** — Consecutive days increase your streak counter
5. **Earn Points** — Every check-in earns you points toward the next rank
6. **Level Up** — Progress through ranks: Beginner → Achiever → Rising Star → Expert → Master → Legend

## 🛠 Tech Stack

- **Next.js 14** — React framework with App Router
- **TypeScript** — Type-safe development
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Smooth animations and transitions
- **Lottie React** — Vector animations for rich visuals
- **Howler.js** — Cross-browser audio playback
- **Canvas Confetti** — Celebration effects

## 📁 Project Structure

```
habit-streak-web/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home Dashboard
│   ├── onboarding/        # Welcome slides
│   ├── select/            # Habit selection carousel
│   ├── history/           # Check-in calendar & stats
│   └── profile/           # Rank progress & achievements
├── components/            # React components
│   ├── ui/               # Button, Card, ProgressBar, StatCard
│   ├── CheckInButton.tsx # Main check-in interaction
│   ├── ConfettiEffect.tsx
│   ├── SuccessAnimation.tsx
│   └── LottieAnimation.tsx
├── context/              # Global state
│   ├── HabitContext.tsx  # Habit data & actions
│   └── SoundContext.tsx  # Sound playback
├── lib/                  # Utilities
│   ├── habits.ts         # Habit definitions
│   ├── ranks.ts          # Rank system
│   ├── date.ts           # Date helpers
│   └── storage.ts        # localStorage wrapper
└── public/
    ├── animations/       # Lottie JSON files
    └── sounds/           # Audio files (click.wav, success.wav)
```

## 📱 Also Available

This is the web companion to the **Habit Streak** React Native mobile app, offering the same great experience optimized for browsers.

## 📝 License

MIT License
