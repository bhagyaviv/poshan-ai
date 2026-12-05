# PoshanPath AI — Your Personal AI Wellness Coach
> **Shakti Hackathon Final Round Build**  
> *"A wellness coach that doesn't just give a plan — it listens to why you missed it and rebuilds tomorrow's plan to fit your real life, with Indian food and Indian budgets."*

---

## 🏆 Project Overview & Highlights
Most wellness and fitness apps enforce rigid calorie tracking, westernized meal plans (kale, salmon, quinoa), and punitive streaks that induce guilt when real life intervenes. **PoshanPath AI** is purposefully built around Indian living realities:
1. **Adaptive Feedback Loop:** When a goal is missed, the user provides a miss reason (e.g. *Busy schedule*, *Hostel mess closed*, *Low motivation*). Our deterministic adaptation engine recalculates tomorrow's plan into manageable steps (e.g., swapping a 20-min walk for a 7-min movement snack, or recommending a kettle-friendly sattu drink).
2. **Authentic Indian Meal Dataset:** Curated library of 42 regional meals (North, South, East, West) with qualitative balanced-plate rationales, pantry tips, and budget tiers (₹ / ₹₹ / ₹₹₹). No fabricated macro or calorie numbers.
3. **AI Coach Demo Mode (Rule-Based & Safe):** Multi-intent query processor addressing hostel nutrition, budget hacks, and habit cues. Built-in clinical guardrails immediately route medical queries (diabetes, hypertension, medications) to licensed physicians.
4. **Offline-First & Resilient:** Runs 100% locally in `localStorage` with JSON schema validation and auto-healing recovery. Zero backend, no databases, no paid external LLM APIs.
5. **Ethical & Youth Safe:** Never asks for weight, height, or medical metrics. For under-18 age groups, all weight-related language is omitted in favor of consistent, positive daily routines.

---

## 🛠 Tech Stack
- **Framework:** React 18 + Vite (JavaScript)
- **Styling:** Tailwind CSS + Custom Micro-Animations (`@keyframes check-pop`, `fade-slide-up`, glassmorphism)
- **Icons:** `lucide-react`
- **Visualizations:** `Recharts` (AreaChart, BarChart, ResponsiveContainer)
- **State & Storage:** Custom `useWellnessState` & `useLocalStorage` hooks with self-healing schema fallback
- **Font Stack:** Clean system font hierarchy (zero external Google font dependencies)

---

## 🚀 Setup & Execution
Run the application locally in two commands:
```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
```
Open `http://localhost:5173` in your browser.

To verify a production build:
```bash
npm run build
```

---

## 🧭 Navigation & Core Features
- **Dashboard (`/`):** Real impact snapshot, consistency score, today's schedule, "Why your plan changed" diff banner, and "Simulate Busy Day" demo shortcut.
- **My Daily Plan:** Interactive schedule of balanced meals, movement snacks, hydration, and sleep routines with instant Done/Partial/Not Done controls.
- **Indian Meal Planner:** 42 regional dishes searchable by category (Breakfast, Lunch, Snack, Dinner), diet (Veg, Non-Veg, Eggetarian, Vegan, Gluten-Free), budget tier, and hostel-friendly tags. One-click meal replacement into active plan.
- **AI Wellness Coach:** Interactive chat in "AI Coach Demo Mode" with keyword & intent matching, personalized advice, suggestion chips, and medical safety disclaimers.
- **Habit Tracker:** Daily micro-habit checklist, reason logs, active streaks calculated from real records.
- **Progress & Insights:** Recharts area trend and category bar charts, plus honest data-driven behavioral insights.
- **Profile & Preferences:** Customizable dietary choices, budget tier, hostel/office schedule type, allergy filters, language toggle (English/हिन्दी), and demo reset controls.

---

## 🔄 How the Deterministic Adaptation Engine Works (`src/utils/adaptPlan.js`)
Unlike black-box LLMs that hallucinate, PoshanPath AI uses deterministic behavioral heuristics:
- **Movement missed + Busy / Limited time:** Shortens tomorrow's goal to a **7-min Movement Snack** (stair climbing / desk stretches) and suggests a habit-stacking anchor (e.g. walk during a phone call).
- **Movement missed + Low motivation:** Swaps to an enjoyable, lighter activity (10-min music stroll).
- **Meal missed + Food unavailable / Hostel:** Swaps to a no-cook, budget-conscious alternative (e.g., roasted chana, sattu cooler, sprouts chaat) respecting dietary tags and user allergens.
- **Sleep missed:** Gently shifts wind-down target 15 minutes earlier; avoids unrealistic 2-hour jumps.
- **Forgot:** Attaches habit to a permanent daily anchor cue (e.g., taking vitamins right when morning chai brews).
- **3+ Consecutive Completions:** Progressively challenges user by +5 minutes of walking.
- **All goals completed:** Validates consistency: *"No changes needed — your plan fits your current rhythm wonderfully!"*

---

## 🛡️ Safety & Honesty Disclaimers
1. **No Medical Claims:** PoshanPath AI is an educational wellness tool for general healthy habit formation. It does not diagnose, treat, or manage medical conditions.
2. **Transparent "Demo Mode":** The coach is explicitly labeled "AI Coach Demo Mode" to be honest with hackathon judges that no paid live LLM API is running.
3. **Qualitative Nutrition:** We describe *why* foods fit a balanced plate (fiber, protein density, digestive spices) rather than generating unverified calorie figures.

---

## 🧪 Acceptance Testing Protocol
All 17 acceptance criteria verified end-to-end:
1. Clean console on launch.
2. 10-day realistic demo profile loading.
3. Interactive goal toggles and evening check-in modal.
4. Meal replacement updating daily plan instantly.
5. Rule-based coach answering queries with persona personalization.
6. Medical triggers invoking clinical disclaimers.
7. Simulated busy day triggering plan adaptation.
8. "Why your plan changed" diff card rendered.
9. Recharts updating after check-in.
10. Data persisting across reloads.
11. Corrupted localStorage recovering gracefully.
12. Mobile 390px responsive layout without overflow.
