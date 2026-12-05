/**
 * Knowledge base for the Rule-Based AI Wellness Coach ("AI Coach Demo Mode").
 * Contains multi-intent patterns, keyword triggers, safety guards, and personalized advice templates.
 */

export const SAFETY_DISCLAIMER_TEXT = 
  "⚠️ **Safety Note:** I am an AI Wellness Coach in Demo Mode focused on supportive lifestyle habits. I cannot diagnose medical conditions, recommend medications, or design therapeutic clinical diets. If you are experiencing persistent symptoms, pain, or managing a condition like diabetes, hypertension, or thyroid disorders, please consult a qualified physician or registered dietitian.";

export const COACH_INTENTS = [
  // --- MEDICAL SAFETY TRIGGER ---
  {
    id: "MEDICAL_SAFETY",
    keywords: ["diabetes", "sugar level", "thyroid", "pcos", "pcod", "hypertension", "bp", "blood pressure", "medicine", "pill", "tablet", "pain", "chest pain", "dizziness", "fasting crash", "starve", "lose 10kg in a week", "weight loss pill"],
    isSafetyTrigger: true,
    responseGenerator: (query, profile) => {
      return `${SAFETY_DISCLAIMER_TEXT}\n\nFor queries regarding medical diagnoses, blood test metrics, medications, or extreme weight loss, PoshanPath AI strictly prioritizes your health and safety. Our platform focuses on gentle, habit-based nutrition (like regular water, balanced Indian thalis, and daily strolls). Please share your concerns with a licensed medical professional for personal clinical guidance.`;
    }
  },

  // --- HOSTEL & QUICK NO-COOK FOOD ---
  {
    id: "HOSTEL_FOOD",
    keywords: ["hostel", "mess", "canteen", "no stove", "no cooking", "kettle", "room", "student", "pg", "shared room"],
    responseGenerator: (query, profile) => {
      const isVeg = profile.dietaryPreference === 'veg';
      const budget = profile.foodBudgetTier || '₹';
      return `Living in a student hostel or PG comes with real culinary challenges, but you can build a stellar routine with zero stove access:\n\n` +
        `1. **Kettle Power Meals:** Use an electric kettle to boil water for quick steel-cut or rolled oats with cinnamon and raisins, or hard-boil eggs in 8 minutes.\n` +
        `2. **Pantry Protein Essentials:** Keep an airtight jar of **Roasted Bhuna Chana** (under ₹20/week) and **Sattu flour**. Sattu mixed with cold water, roasted cumin, and black salt gives 10-15g of bioavailable plant protein with zero cooking.\n` +
        `3. **Mess Hall Strategy:** If mess sabzis are overly oily, prioritize the dal, take a double serving of curd (dahi) or boiled eggs, and pair with raw onions and cucumber from the salad corner.\n` +
        `4. **Midnight Study Snack:** Swap instant instant fried noodles for **peanut butter on whole wheat bread** or **roasted makhana**.\n\n` +
        `*(Tailored for your ${profile.scheduleType === 'student_hostel' ? 'Student/Hostel' : 'daily'} schedule and ${budget} budget tier)*`;
    }
  },

  // --- BUDGET NUTRITION ---
  {
    id: "BUDGET_NUTRITION",
    keywords: ["budget", "cheap", "cost", "affordable", "money", "rupees", "expensive", "save money", "price"],
    responseGenerator: (query, profile) => {
      return `Indian grocery traditions are naturally some of the most budget-friendly in the world! Here is how to maximize nutrition on a modest budget (${profile.foodBudgetTier || '₹'} tier):\n\n` +
        `• **Soya Chunks:** Over 52% protein by dry weight and costs roughly ₹40-50 for a 200g box. Perfect for pulao, curries, or tawa stir-fries.\n` +
        `• **Kala Chana & Moong Sprouts:** A ₹60 500g bag yields nearly 1.5kg of sprouted food. Sprouting increases vitamin C and B-complex bioavailability.\n` +
        `• **Seasonal Local Greens:** Skip expensive imported greens (like kale or broccoli) in favor of local palak, methi, sarson, or bathua which are fresher and a fraction of the cost.\n` +
        `• **Curd at Home:** Setting your own dahi from pouch milk saves ~40% compared to store tubs and provides fresh live lactic cultures.\n\n` +
        `Wholesome nourishment is about smart combinations, not luxury superfoods!`;
    }
  },

  // --- MISSED GOALS & ADAPTATION EXPLANATION ---
  {
    id: "MISSED_GOALS",
    keywords: ["missed", "miss", "failed", "skip", "skipped", "didn't do", "guilt", "busy day", "tired", "couldn't finish", "low motivation"],
    responseGenerator: (query, profile) => {
      return `First of all: **zero guilt.** 🌿 Real life is unpredictable, especially with exams, office deadlines, and travel.\n\n` +
        `PoshanPath AI's philosophy is built around **flexible consistency**, not rigid perfection:\n` +
        `• If you missed your walk because of a packed schedule, submit your **Evening Check-in** with "Busy schedule" — I will automatically scale tomorrow down to a **7-Minute Movement Snack**.\n` +
        `• If hostel mess food was unavailable, I'll swap tomorrow's meal to a pantry-safe alternative.\n` +
        `• A 50% day is infinitely better than a 0% day. What matters is keeping the chain alive with micro-steps.\n\n` +
        `Would you like to run the **"Simulate Busy Day"** button on your Dashboard right now to see how tomorrow adjusts?`;
    }
  },

  // --- MOVEMENT & EXERCISE ---
  {
    id: "MOVEMENT",
    keywords: ["walk", "exercise", "steps", "gym", "workout", "cardio", "stretching", "posture", "movement", "sitting too long"],
    responseGenerator: (query, profile) => {
      return `Movement doesn't have to mean an hour at an expensive gym! For steady wellness:\n\n` +
        `1. **The 20-Minute Brisk Walk:** Walking at a cadence where you can speak in short sentences boosts blood glucose uptake by muscles for up to 24 hours.\n` +
        `2. **Desk Mobility Snacks:** Every 60 minutes of laptop work, do 60 seconds of shoulder blade squeezes, neck rolls, and 10 bodyweight calf raises.\n` +
        `3. **Pacing Phone Calls:** Whenever you are talking to family or colleagues, stand up and pace your room or hallway. It easily adds 1,500-2,000 steps effortless daily.\n` +
        `4. **Consistency over intensity:** Three 10-minute walks spread throughout the day give similar cardiovascular benefits to one 30-minute block!`;
    }
  },

  // --- SLEEP & REST ---
  {
    id: "SLEEP",
    keywords: ["sleep", "insomnia", "tired", "screen", "night routine", "bedtime", "awake", "wind down", "lights out"],
    responseGenerator: (query, profile) => {
      return `Quality rest is the foundation of energy and metabolic regulation. Try these gentle sleep hygiene cues:\n\n` +
        `• **The 15-Minute Rule:** If you usually sleep at 12:30 AM, don't attempt to jump to 10:30 PM. Target 12:15 AM for 4 days first.\n` +
        `• **Digital Sunset:** The blue light from phone screens delays melatonin onset. Place your charger across the room 30 minutes before sleep.\n` +
        `• **Warm Sip:** A warm glass of water or mild jeera/tulsi infusion relaxes gastrointestinal nerves.\n` +
        `• **Brain Dump:** Keep a small notepad by your bed. Write down the 3 things on your mind for tomorrow so your brain lets go of them for the night.`;
    }
  },

  // --- HYDRATION ---
  {
    id: "HYDRATION",
    keywords: ["water", "hydration", "drink water", "thirsty", "liters", "glasses", "dehydrated"],
    responseGenerator: (query, profile) => {
      return `Staying hydrated improves concentration and prevents afternoon fatigue often mistaken for hunger:\n\n` +
        `• **Visual Water Goal:** Keep a 1-liter steel or earthen bottle right at your desk. Aim to finish one bottle by lunch and a second by dinner.\n` +
        `• **Flavor Boosters:** If plain water feels boring, add fresh lemon slices, mint leaves, or cucumber slices.\n` +
        `• **Ayurvedic Matka Tip:** Water stored in a clay pot (matka) stays naturally cool and balanced in mineral pH without ice shocks.\n` +
        `• **Anchor Habit:** Drink one full glass immediately after brushing teeth in the morning.`;
    }
  },

  // --- SNACKS & CRAVINGS ---
  {
    id: "SNACKS",
    keywords: ["snack", "cravings", "evening tea", "chips", "biscuit", "junk food", "sugar", "sweet craving", "hunger"],
    responseGenerator: (query, profile) => {
      return `4:00 PM to 6:00 PM is when most people face energy crashes and reach for deep-fried snacks or biscuits. Here are smarter swaps:\n\n` +
        `• **Crunchy Swap:** Replace fried chips with **Roasted Makhana** (fox nuts) with turmeric and rock salt, or **Bhuna Chana**.\n` +
        `• **Sweet Craving Swap:** Instead of chocolate bars or bakery cookies, have **Peanut-Jaggery Chikki** or a fresh guava/papaya with black salt.\n` +
        `• **Volume Snack:** Steamed **Sprouts Chaat** with diced tomatoes, onions, and lemon fills your stomach with soluble fiber, ending cravings until dinner!`;
    }
  },

  // --- MEAL PLANNING / GENERAL DIET ---
  {
    id: "MEALS_GENERAL",
    keywords: ["meal", "breakfast", "lunch", "dinner", "food", "diet", "plate", "nutrition", "recipe", "dal", "roti", "rice"],
    responseGenerator: (query, profile) => {
      const diet = profile.dietaryPreference || 'veg';
      return `A balanced Indian plate is simple and delicious:\n\n` +
        `• **1/2 Plate Vegetables:** Seasonal sabzi, steamed greens, or fresh salad (kachumber).\n` +
        `• **1/4 Plate Quality Protein:** Toor dal, rajma, chana, soya chunks, paneer, or eggs/fish based on your ${diet} preference.\n` +
        `• **1/4 Plate Complex Carbs:** Whole wheat phulka, brown/unpolished rice, millets (jowar, bajra, ragi), or broken wheat dalia.\n` +
        `• **Probiotic Touch:** 3-4 tablespoons of homemade curd (dahi) or spiced chaas.\n\n` +
        `You can explore our **Indian Meal Planner** tab to browse 40+ regional meals with one-click swaps for your daily schedule!`;
    }
  }
];

export const SUGGESTION_PROMPTS = [
  "Hostel-friendly high-protein snacks under ₹30?",
  "How does PoshanPath adapt my plan when I'm busy?",
  "Affordable protein sources for vegetarians in India?",
  "Quick 7-minute movement break for study sessions?",
  "Healthy evening snack swaps for chai time?"
];
