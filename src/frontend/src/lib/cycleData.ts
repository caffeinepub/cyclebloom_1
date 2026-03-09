export type PhaseKey = "menstrual" | "follicular" | "ovulatory" | "luteal";

export interface PhaseInfo {
  key: PhaseKey;
  label: string;
  days: string;
  tagline: string;
  description: string;
  color: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  emoji: string;
  tips: {
    diet: string;
    exercise: string;
    rest: string;
    emotional: string;
  };
  selfCareTip: string;
}

export const phaseData: Record<PhaseKey, PhaseInfo> = {
  menstrual: {
    key: "menstrual",
    label: "Menstrual",
    days: "Days 1–5",
    tagline: "Rest & Nourish",
    emoji: "🌹",
    description:
      "Your body is shedding the uterine lining. This is a time of release — honor your need for rest and deep nourishment.",
    color: "oklch(0.58 0.18 18)",
    bgColor: "bg-rose-50",
    textColor: "text-rose-700",
    borderColor: "border-rose-200",
    tips: {
      diet: "Iron-rich foods (leafy greens, lentils, red meat), anti-inflammatory ginger and turmeric, plenty of warm fluids and herbal teas.",
      exercise:
        "Gentle yoga, light walking, or simply rest. Honor your body's signals.",
      rest: "Prioritize quality sleep. Use a heating pad for cramps. Warm baths can ease discomfort.",
      emotional:
        "Journal your feelings. Be gentle and compassionate with yourself. Reduce obligations where possible.",
    },
    selfCareTip:
      "Try a warm ginger tea and 15 minutes of restorative yoga today 🍵",
  },
  follicular: {
    key: "follicular",
    label: "Follicular",
    days: "Days 6–13",
    tagline: "Rise & Begin",
    emoji: "🌱",
    description:
      "Estrogen rises and energy naturally increases. This is your season for starting new things, socializing, and creative ventures.",
    color: "oklch(0.55 0.14 150)",
    bgColor: "bg-emerald-50",
    textColor: "text-emerald-700",
    borderColor: "border-emerald-200",
    tips: {
      diet: "Fresh vegetables, lean proteins, fermented foods for gut health, light and energizing meals.",
      exercise:
        "Cardio, strength training, try a new workout class. Your body responds well to challenge now.",
      rest: "You may naturally need less sleep. Energy is high — use it wisely and joyfully.",
      emotional:
        "Great time for social activities, creative projects, and setting new intentions.",
    },
    selfCareTip:
      "Start that project you've been putting off — your energy is peaking! 🌿",
  },
  ovulatory: {
    key: "ovulatory",
    label: "Ovulatory",
    days: "Days 14–16",
    tagline: "Shine & Connect",
    emoji: "✨",
    description:
      "Peak energy and confidence. You may feel magnetic and communicative. Seize this window for your most important conversations.",
    color: "oklch(0.65 0.15 80)",
    bgColor: "bg-amber-50",
    textColor: "text-amber-700",
    borderColor: "border-amber-200",
    tips: {
      diet: "Light, fresh meals, antioxidant-rich berries and colorful vegetables, stay hydrated.",
      exercise:
        "High-intensity workouts, dance classes, group fitness. Your athletic performance peaks now.",
      rest: "Normal sleep is fine. Your body is in its most energetic phase.",
      emotional:
        "Schedule important conversations, presentations, and social events. You're at your most eloquent.",
    },
    selfCareTip:
      "Schedule that important conversation or presentation — you'll shine! ✨",
  },
  luteal: {
    key: "luteal",
    label: "Luteal",
    days: "Days 17–28",
    tagline: "Slow & Restore",
    emoji: "🌙",
    description:
      "Progesterone rises and you may feel more inward, sensitive, and craving comfort. This phase calls for gentleness and cozy self-care.",
    color: "oklch(0.55 0.1 310)",
    bgColor: "bg-purple-50",
    textColor: "text-purple-700",
    borderColor: "border-purple-200",
    tips: {
      diet: "Complex carbs, magnesium-rich dark chocolate and nuts, reduce caffeine and salt to minimize bloating.",
      exercise:
        "Moderate exercise, pilates, swimming. Avoid pushing too hard — your body needs gentler movement.",
      rest: "Extra rest is genuinely beneficial. Go to bed earlier, honor your need for more sleep.",
      emotional:
        "Prioritize self-care rituals, reduce obligations, allow yourself cozy time at home.",
    },
    selfCareTip:
      "Treat yourself to dark chocolate and an early bedtime tonight 🌙",
  },
};

export const painManagementTips = [
  {
    id: "heat",
    icon: "🔥",
    title: "Heat Therapy",
    description:
      "Apply a heating pad or hot water bottle to your lower abdomen for 15–20 minutes. Heat relaxes uterine muscles and increases blood flow.",
  },
  {
    id: "bath",
    icon: "🛁",
    title: "Warm Bath",
    description:
      "Soak in a warm bath with Epsom salts for 20 minutes. Magnesium sulfate is absorbed through skin and helps relax cramping muscles.",
  },
  {
    id: "diet",
    icon: "🥗",
    title: "Anti-Inflammatory Diet",
    description:
      "Reduce red meat and processed foods. Eat more omega-3s (salmon, walnuts, flaxseeds), ginger, and turmeric to naturally reduce inflammation.",
  },
  {
    id: "hydration",
    icon: "💧",
    title: "Stay Hydrated",
    description:
      "Drink at least 8 glasses of water. Herbal teas (ginger, chamomile, raspberry leaf) can soothe cramps and reduce bloating.",
  },
  {
    id: "yoga",
    icon: "🧘",
    title: "Gentle Yoga",
    description:
      "Child's pose, cat-cow, and reclined twists can ease cramping by gently stretching the lower back and pelvic area.",
  },
  {
    id: "otc",
    icon: "💊",
    title: "Over-the-Counter Relief",
    description:
      "Ibuprofen or naproxen are most effective when started 1–2 days before your period. They reduce prostaglandins that cause cramping.",
  },
  {
    id: "rest",
    icon: "😴",
    title: "Rest & Sleep",
    description:
      "Adequate sleep is essential for pain management. Use a pillow between your knees in fetal position for comfort.",
  },
  {
    id: "doctor",
    icon: "👩‍⚕️",
    title: "When to See a Doctor",
    description:
      "Seek medical care if pain is severe, disrupts daily life, or is accompanied by heavy bleeding, fever, or unusual discharge. You deserve to feel well.",
  },
];
