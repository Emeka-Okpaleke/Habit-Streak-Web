export interface Habit {
  id: string;
  name: string;
  icon: string;
  description: string;
  animation?: string; // Optional Lottie animation path
}

export const habits: Habit[] = [
  {
    id: "water",
    name: "Drink Water",
    icon: "💧",
    description: "Stay hydrated throughout the day",
    animation: "/animations/Water.json",
  },
  {
    id: "read",
    name: "Read 10 min",
    icon: "📖",
    description: "Read something new every day",
    animation: "/animations/Books.json",
  },
  {
    id: "exercise",
    name: "Exercise",
    icon: "🏃",
    description: "Move your body daily",
    animation: "/animations/Yoga Se Hi hoga.json",
  },
  {
    id: "meditate",
    name: "Meditate",
    icon: "🧘",
    description: "Find your inner peace",
    animation: "/animations/Yoga Se Hi hoga.json",
  },
  {
    id: "sleep",
    name: "Sleep Early",
    icon: "😴",
    description: "Get to bed on time",
    animation: "/animations/sleeping.json",
  },
  {
    id: "no-social",
    name: "No Social Media",
    icon: "📵",
    description: "Take a break from scrolling",
  },
  {
    id: "journal",
    name: "Journal",
    icon: "📝",
    description: "Write down your thoughts",
    animation: "/animations/Freelancer working.json",
  },
  {
    id: "gratitude",
    name: "Practice Gratitude",
    icon: "🙏",
    description: "Count your blessings",
  },
];

export const quotes: Record<string, string> = {
  exercise: "Your body can do it. It's your mind you need to convince! 💪",
  read: "A reader lives a thousand lives before they die. 📖",
  meditate: "Peace comes from within. Find your calm. 🧘",
  water: "Water is life's matter and matrix. Stay hydrated! 💧",
  sleep: "Sleep is the best meditation. Rest well, live well. 🌙",
  journal: "Write your story, one day at a time. ✍️",
  "no-social": "Disconnect to reconnect with yourself. 🌿",
  gratitude: "Gratitude turns what we have into enough. 🙏",
  default: "Small steps every day lead to big changes! ✨",
};

export const getQuote = (habitId: string): string => {
  return quotes[habitId] || quotes.default;
};

export default habits;
