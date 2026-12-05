/**
 * Seeded Demo Data for PoshanPath AI.
 * Clearly labeled as "Sample data" for demo/hackathon judging.
 */

import { getTodayDateString, getDaysAgoDateString } from '../utils/dateUtils.js';

export const DEMO_PROFILE = {
  isDemoProfile: true,
  displayName: "Aarav Sharma",
  ageRange: "18-24", // Student age group
  dietaryPreference: "veg", // veg, eggetarian, non-veg, vegan
  allergies: [], // e.g. peanuts, dairy, gluten
  foodBudgetTier: "₹", // '₹' | '₹₹' | '₹₹₹'
  scheduleType: "student_hostel", // 'student_hostel' | 'working_office' | 'flexible_wfh'
  activityLevel: "moderate", // 'light' | 'moderate' | 'active'
  preferredHabits: ["Drink 1 glass water upon waking", "2-min posture reset stretch", "Eat 1 fresh fruit"],
  sleepTarget: "11:15 PM",
  onboardingCompleted: true,
  createdAt: getDaysAgoDateString(10)
};

export const INITIAL_DAILY_PLAN = {
  date: getTodayDateString(),
  goals: [
    {
      id: "goal_meal_breakfast",
      category: "meal",
      mealSlot: "breakfast",
      title: "BREAKFAST: Kanda Poha with Roasted Peanuts & Lemon",
      description: "Quick 10-min hostel favorite with squeezed lemon for iron absorption.",
      mealId: "m_b_1",
      targetTime: "8:30 AM",
      whyItFits: "Flattened rice offers easily digestible complex carbohydrates, peanuts contribute plant protein and healthy fats, while fresh lemon boosts iron absorption."
    },
    {
      id: "goal_meal_lunch",
      category: "meal",
      mealSlot: "lunch",
      title: "LUNCH: Vegetable Soya Chunk Pulao with Mint Raita",
      description: "Textured soya chunks for high-density plant protein paired with cooling curd raita.",
      mealId: "m_l_5",
      targetTime: "1:30 PM",
      whyItFits: "Soya chunks provide over 50% protein by dry weight, balanced by digestive probiotics in cooling curd."
    },
    {
      id: "goal_movement_walk",
      category: "movement",
      title: "20-Min Evening Campus Brisk Walk",
      description: "Brisk pace around campus grounds or residential block to boost cardiovascular circulation.",
      targetMinutes: 20,
      targetTime: "6:00 PM",
      habitCue: "Anchor: Lace shoes right after afternoon classes end."
    },
    {
      id: "goal_meal_snack",
      category: "meal",
      mealSlot: "snack",
      title: "SNACK: Mumbai Street Style Sprouts Chaat",
      description: "Steamed sprouted moong tossed with chopped tomatoes, lemon, and chaat masala.",
      mealId: "m_s_1",
      targetTime: "5:00 PM",
      whyItFits: "Live enzymes and dietary fiber prevent evening lethargy and junk snacking."
    },
    {
      id: "goal_hydration",
      category: "hydration",
      title: "Mindful Hydration (8 Glasses / 2.5 Liters)",
      description: "Keep a 1-liter bottle at your study table; refill twice before sunset.",
      targetUnits: "8 glasses",
      habitCue: "Anchor: Drink one cup whenever taking a 5-minute study break."
    },
    {
      id: "goal_habit_posture",
      category: "habit",
      title: "2-Min Neck & Posture Reset",
      description: "Gentle shoulder rolls and chin tucks to release phone/screen tension.",
      targetMinutes: 2,
      habitCue: "Anchor: Perform right before sitting down for dinner."
    },
    {
      id: "goal_sleep_routine",
      category: "sleep",
      title: "Restorative Wind-Down Routine",
      description: "Phone on silent across the room by 10:45 PM; lights out target 11:15 PM.",
      targetTime: "11:15 PM",
      habitCue: "Anchor: Turn off room overhead light and switch to warm reading lamp."
    }
  ]
};

// 10-day realistic historical check-in records
export const DEMO_HISTORY_LOGS = [
  {
    date: getDaysAgoDateString(10),
    isSampleData: true,
    completionRate: 85,
    completedGoals: 6,
    totalGoals: 7,
    notes: "Great start, felt energetic during campus walk.",
    checkIns: {
      goal_meal_breakfast: { status: "done" },
      goal_meal_lunch: { status: "done" },
      goal_movement_walk: { status: "done" },
      goal_meal_snack: { status: "done" },
      goal_hydration: { status: "done" },
      goal_habit_posture: { status: "done" },
      goal_sleep_routine: { status: "partial", reason: "busy", note: "Late study assignment" }
    }
  },
  {
    date: getDaysAgoDateString(9),
    isSampleData: true,
    completionRate: 100,
    completedGoals: 7,
    totalGoals: 7,
    notes: "Perfect day! Hit all meals and 20 min walk.",
    checkIns: {
      goal_meal_breakfast: { status: "done" },
      goal_meal_lunch: { status: "done" },
      goal_movement_walk: { status: "done" },
      goal_meal_snack: { status: "done" },
      goal_hydration: { status: "done" },
      goal_habit_posture: { status: "done" },
      goal_sleep_routine: { status: "done" }
    }
  },
  {
    date: getDaysAgoDateString(8),
    isSampleData: true,
    completionRate: 71,
    completedGoals: 5,
    totalGoals: 7,
    notes: "Exam prep made dinner rushed.",
    checkIns: {
      goal_meal_breakfast: { status: "done" },
      goal_meal_lunch: { status: "done" },
      goal_movement_walk: { status: "done" },
      goal_meal_snack: { status: "not_done", reason: "food_unavailable", note: "Mess was closed" },
      goal_hydration: { status: "done" },
      goal_habit_posture: { status: "not_done", reason: "forgot" },
      goal_sleep_routine: { status: "done" }
    }
  },
  {
    date: getDaysAgoDateString(7),
    isSampleData: true,
    completionRate: 85,
    completedGoals: 6,
    totalGoals: 7,
    notes: "Adapted snack to roasted chana worked well.",
    checkIns: {
      goal_meal_breakfast: { status: "done" },
      goal_meal_lunch: { status: "done" },
      goal_movement_walk: { status: "done" },
      goal_meal_snack: { status: "done" },
      goal_hydration: { status: "done" },
      goal_habit_posture: { status: "done" },
      goal_sleep_routine: { status: "partial", reason: "busy" }
    }
  },
  {
    date: getDaysAgoDateString(6),
    isSampleData: true,
    completionRate: 100,
    completedGoals: 7,
    totalGoals: 7,
    notes: "Felt very productive and well hydrated.",
    checkIns: {
      goal_meal_breakfast: { status: "done" },
      goal_meal_lunch: { status: "done" },
      goal_movement_walk: { status: "done" },
      goal_meal_snack: { status: "done" },
      goal_hydration: { status: "done" },
      goal_habit_posture: { status: "done" },
      goal_sleep_routine: { status: "done" }
    }
  },
  {
    date: getDaysAgoDateString(5),
    isSampleData: true,
    completionRate: 57,
    completedGoals: 4,
    totalGoals: 7,
    notes: "High academic workload, missed walk.",
    checkIns: {
      goal_meal_breakfast: { status: "done" },
      goal_meal_lunch: { status: "done" },
      goal_movement_walk: { status: "not_done", reason: "busy", note: "Continuous project meetings" },
      goal_meal_snack: { status: "done" },
      goal_hydration: { status: "done" },
      goal_habit_posture: { status: "not_done", reason: "limited_time" },
      goal_sleep_routine: { status: "partial", reason: "busy" }
    }
  },
  {
    date: getDaysAgoDateString(4),
    isSampleData: true,
    completionRate: 85,
    completedGoals: 6,
    totalGoals: 7,
    notes: "7-minute movement snack saved the day after yesterday's miss!",
    checkIns: {
      goal_meal_breakfast: { status: "done" },
      goal_meal_lunch: { status: "done" },
      goal_movement_walk: { status: "done" },
      goal_meal_snack: { status: "done" },
      goal_hydration: { status: "done" },
      goal_habit_posture: { status: "done" },
      goal_sleep_routine: { status: "partial", reason: "low_motivation" }
    }
  },
  {
    date: getDaysAgoDateString(3),
    isSampleData: true,
    completionRate: 100,
    completedGoals: 7,
    totalGoals: 7,
    notes: "Solid day, walked 25 mins with friends.",
    checkIns: {
      goal_meal_breakfast: { status: "done" },
      goal_meal_lunch: { status: "done" },
      goal_movement_walk: { status: "done" },
      goal_meal_snack: { status: "done" },
      goal_hydration: { status: "done" },
      goal_habit_posture: { status: "done" },
      goal_sleep_routine: { status: "done" }
    }
  },
  {
    date: getDaysAgoDateString(2),
    isSampleData: true,
    completionRate: 100,
    completedGoals: 7,
    totalGoals: 7,
    notes: "Kept the water bottle full throughout.",
    checkIns: {
      goal_meal_breakfast: { status: "done" },
      goal_meal_lunch: { status: "done" },
      goal_movement_walk: { status: "done" },
      goal_meal_snack: { status: "done" },
      goal_hydration: { status: "done" },
      goal_habit_posture: { status: "done" },
      goal_sleep_routine: { status: "done" }
    }
  },
  {
    date: getDaysAgoDateString(1),
    isSampleData: true,
    completionRate: 85,
    completedGoals: 6,
    totalGoals: 7,
    notes: "Completed almost everything, ready for today.",
    checkIns: {
      goal_meal_breakfast: { status: "done" },
      goal_meal_lunch: { status: "done" },
      goal_movement_walk: { status: "done" },
      goal_meal_snack: { status: "done" },
      goal_hydration: { status: "done" },
      goal_habit_posture: { status: "done" },
      goal_sleep_routine: { status: "partial", reason: "busy" }
    }
  }
];

export const DEMO_COACH_MESSAGES = [
  {
    id: "msg_1",
    sender: "coach",
    text: "Namaste Aarav! 🙏 I'm your PoshanPath AI Wellness Coach in Demo Mode. How are you feeling today?",
    timestamp: Date.now() - 3600000 * 4
  },
  {
    id: "msg_2",
    sender: "user",
    text: "I live in a hostel with no kitchen stove. What are good cheap high-protein snacks?",
    timestamp: Date.now() - 3600000 * 3
  },
  {
    id: "msg_3",
    sender: "coach",
    text: "Living in a hostel is no barrier to wholesome nutrition! Here are 3 student-tested, zero-cook high-protein picks:\n\n1. **Roasted Spiced Chana (Bhuna Chana)**: ₹15/serving, zero prep, 19% protein, keeps in a jar for weeks.\n2. **Bihar Sattu Namkeen Drink**: Stir 3 tbsp roasted gram flour into cold water with black salt and lemon. 10g instant protein for ₹10.\n3. **Sprouted Moong Chaat**: Soak whole green moong in a mug for 8 hours, drain in your wardrobe for 12 hours. Toss with chaat masala and lemon.\n\nAll fit your ₹ budget tier and student schedule!",
    timestamp: Date.now() - 3600000 * 3 + 30000
  }
];
