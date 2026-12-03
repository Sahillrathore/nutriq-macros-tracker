"use client";

import { useEffect, useState, useMemo, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Flame,
  Plus,
  Search,
  Trash2,
  LogOut,
  X,
  Calendar,
  Pencil,
  Check,
  Dumbbell,
  Wheat,
  Droplet,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Settings,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  ReferenceLine,
} from "recharts";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/context/AuthContext";

interface Food {
  _id: string;
  name: string;
  servingUnit: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface LogEntry {
  _id: string;
  name: string;
  servingUnit: string;
  quantity: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  mealType: "Breakfast" | "Lunch" | "Dinner" | "Snack";
}

interface DailyGoals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface DaySummary {
  date: string;
  dayShort: string;
  dayNum: string;
  calories: number;
  protein: number;
}

const POPULAR_KEYWORDS = ["Paneer", "Roti", "Rice", "Egg", "Chicken"];

const UNIT_OPTIONS = [
  { id: "base", label: "Serving (Base)", factor: 1 },
  { id: "pieces", label: "Pieces", factor: 1 },
  { id: "bowls", label: "Bowls", factor: 1 },
  { id: "grams100", label: "× 100g", factor: 1 },
  { id: "half", label: "Half Portions", factor: 0.5 },
];

const MEAL_SLOTS: Array<"Breakfast" | "Lunch" | "Dinner" | "Snack"> = [
  "Breakfast",
  "Lunch",
  "Dinner",
  "Snack",
];

function getWeekDates(anchorDateStr: string) {
  const anchor = new Date(anchorDateStr + "T00:00:00");
  const dayOfWeek = anchor.getDay();
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const monday = new Date(anchor);
  monday.setDate(anchor.getDate() + diffToMonday);

  const days: { date: string; dayShort: string; dayNum: string }[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const iso = d.toISOString().split("T")[0];
    days.push({
      date: iso,
      dayShort: d.toLocaleDateString("en-US", { weekday: "short" }),
      dayNum: String(d.getDate()),
    });
  }
  return days;
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [date, setDate] = useState<string>("");
  const [foods, setFoods] = useState<Food[]>([]);
  const [entries, setEntries] = useState<LogEntry[]>([]);
  const [weeklyData, setWeeklyData] = useState<DaySummary[]>([]);
  const [chartMetric, setChartMetric] = useState<"calories" | "protein">("calories");

  // User Goals State
  const [goals, setGoals] = useState<DailyGoals>({
    calories: 2200,
    protein: 150,
    carbs: 220,
    fat: 70,
  });
  const [editingGoalKey, setEditingGoalKey] = useState<keyof DailyGoals | null>(null);
  const [tempGoalVal, setTempGoalVal] = useState<string>("");

  // =========================================================
  // MAIN ADD FOOD FORM STATE
  // =========================================================
  const [mealType, setMealType] = useState<"Breakfast" | "Lunch" | "Dinner" | "Snack">("Breakfast");
  const [searchQuery, setSearchQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [quantity, setQuantity] = useState<string>("1");
  const [unitType, setUnitType] = useState<string>("base");
  const [submittingLog, setSubmittingLog] = useState(false);

  // Inline "Add New Food" inside the Form
  const [showInlineNewFood, setShowInlineNewFood] = useState(false);
  const [newFoodForm, setNewFoodForm] = useState({
    name: "",
    servingUnit: "1 Piece",
    calories: "",
    protein: "",
    carbs: "",
    fat: "",
  });
  const [savingNewFood, setSavingNewFood] = useState(false);

  // =========================================================
  // SETTINGS DRAWER STATE (Edit/Delete Pre-Added Foods + Goals)
  // =========================================================
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState<"foods" | "goals">("foods");
  const [settingsSearch, setSettingsSearch] = useState("");
  const [editingFood, setEditingFood] = useState<Food | null>(null);

  // Close food search dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setDate(new Date().toISOString().split("T")[0]);
  }, []);

  const loadFoods = useCallback(async () => {
    const res = await fetch("/api/foods");
    if (res.status === 401) return router.push("/");
    if (!res.ok) return;
    const data = await res.json();
    const list: Food[] = data.foods || [];
    setFoods(list);
    if (list.length > 0) {
      setSelectedFood((prev) => prev || list[0]);
      setSearchQuery((prev) => prev || list[0].name);
    }
  }, [router]);

  const loadGoals = useCallback(async () => {
    const res = await fetch("/api/user/goals");
    if (res.ok) {
      const data = await res.json();
      if (data.goals) setGoals(data.goals);
    }
  }, []);

  const loadLogsAndWeek = useCallback(
    async (targetDate: string) => {
      if (!targetDate) return;

      const dayRes = await fetch(`/api/logs?date=${targetDate}`);
      if (dayRes.status === 401) return router.push("/");
      if (dayRes.ok) {
        const dayJson = await dayRes.json();
        setEntries(dayJson.entries || []);
      }

      const weekDays = getWeekDates(targetDate);
      const weekRes = await fetch(
        `/api/logs?startDate=${weekDays[0].date}&endDate=${weekDays[6].date}`
      );
      if (weekRes.ok) {
        const weekJson = await weekRes.json();
        const logsMap = new Map<string, any>();
        (weekJson.logs || []).forEach((l: any) => logsMap.set(l.date, l));

        const merged: DaySummary[] = weekDays.map((wd) => {
          const found = logsMap.get(wd.date);
          const dayTotals = (found?.entries || []).reduce(
            (acc: any, item: any) => ({
              calories: acc.calories + (item.calories || 0),
              protein: Number((acc.protein + (item.protein || 0)).toFixed(1)),
            }),
            { calories: 0, protein: 0 }
          );
          return { ...wd, ...dayTotals };
        });
        setWeeklyData(merged);
      }
    },
    [router]
  );

  useEffect(() => {
    loadFoods();
    loadGoals();
  }, [loadFoods, loadGoals]);

  useEffect(() => {
    if (!date) return;
    loadLogsAndWeek(date);
  }, [date, loadLogsAndWeek]);

  // Select food from dropdown or Popular pill
  const handleSelectFoodItem = (food: Food) => {
    setSelectedFood(food);
    setSearchQuery(food.name);
    setDropdownOpen(false);
    setShowInlineNewFood(false);
  };

  // Live Calculated Macros for the Form Preview Box
  const unitFactor = UNIT_OPTIONS.find((u) => u.id === unitType)?.factor ?? 1;
  const numericQty = Math.max(0, Number(quantity) || 0);
  const effectiveMultiplier = numericQty * unitFactor;

  const previewMacros = useMemo(() => {
    if (!selectedFood) return { calories: 0, protein: 0, carbs: 0, fat: 0 };
    return {
      calories: Math.round(selectedFood.calories * effectiveMultiplier),
      protein: Number((selectedFood.protein * effectiveMultiplier).toFixed(1)),
      carbs: Number((selectedFood.carbs * effectiveMultiplier).toFixed(1)),
      fat: Number((selectedFood.fat * effectiveMultiplier).toFixed(1)),
    };
  }, [selectedFood, effectiveMultiplier]);

  // Submit Main Form -> Add to Daily Log
  const handleAddFoodSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFood || !date || effectiveMultiplier <= 0) return;
    setSubmittingLog(true);
    try {
      const res = await fetch("/api/logs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date,
          food: selectedFood,
          quantity: effectiveMultiplier,
          mealType,
        }),
      });
      if (res.ok) {
        await loadLogsAndWeek(date);
        setQuantity("1");
      }
    } finally {
      setSubmittingLog(false);
    }
  };

  // Create New Food directly from the Form's "+ Add New Food" option
  const handleCreateNewFoodInline = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFoodForm.name) return;
    setSavingNewFood(true);
    try {
      const res = await fetch("/api/foods", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newFoodForm),
      });
      if (res.ok) {
        const { food } = await res.json();
        await loadFoods();
        setSelectedFood(food);
        setSearchQuery(food.name);
        setShowInlineNewFood(false);
        setNewFoodForm({
          name: "",
          servingUnit: "1 Piece",
          calories: "",
          protein: "",
          carbs: "",
          fat: "",
        });
      }
    } finally {
      setSavingNewFood(false);
    }
  };

  // Settings: Update any pre-added or custom food
  const handleSaveEditedFood = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFood) return;
    const res = await fetch("/api/foods", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingFood),
    });
    if (res.ok) {
      const { food } = await res.json();
      setFoods((prev) => prev.map((f) => (f._id === food._id ? food : f)));
      if (selectedFood?._id === food._id) {
        setSelectedFood(food);
        setSearchQuery(food.name);
      }
      setEditingFood(null);
    }
  };

  // Settings: Delete any food item
  const handleDeleteFood = async (foodId: string) => {
    const res = await fetch("/api/foods", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ _id: foodId }),
    });
    if (res.ok) {
      const remaining = foods.filter((f) => f._id !== foodId);
      setFoods(remaining);
      if (selectedFood?._id === foodId) {
        setSelectedFood(remaining[0] || null);
        setSearchQuery(remaining[0]?.name || "");
      }
    }
  };

  // Settings: Restore default food staples
  const handleResetDefaults = async () => {
    const res = await fetch("/api/foods", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "reset_defaults" }),
    });
    if (res.ok) {
      const { foods: resetList } = await res.json();
      setFoods(resetList);
      if (resetList[0]) {
        setSelectedFood(resetList[0]);
        setSearchQuery(resetList[0].name);
      }
    }
  };

  // Save User Daily Goals
  const saveGoals = async (updatedGoals: DailyGoals) => {
    setGoals(updatedGoals);
    setEditingGoalKey(null);
    await fetch("/api/user/goals", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedGoals),
    });
  };

  const handleDeleteEntry = async (entryId: string) => {
    if (!date) return;
    const res = await fetch("/api/logs", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date, entryId }),
    });
    if (res.ok) {
      await loadLogsAndWeek(date);
    }
  };

  const shiftDate = (days: number) => {
    if (!date) return;
    const d = new Date(date + "T00:00:00");
    d.setDate(d.getDate() + days);
    setDate(d.toISOString().split("T")[0]);
  };

  // Current Day Totals
  const totals = useMemo(
    () =>
      entries.reduce(
        (acc, item) => ({
          calories: acc.calories + item.calories,
          protein: Number((acc.protein + item.protein).toFixed(1)),
          carbs: Number((acc.carbs + item.carbs).toFixed(1)),
          fat: Number((acc.fat + item.fat).toFixed(1)),
        }),
        { calories: 0, protein: 0, carbs: 0, fat: 0 }
      ),
    [entries]
  );

  // Popular quick-pick items matched from user's food list
  const popularFoods = useMemo(() => {
    const matched: Food[] = [];
    for (const kw of POPULAR_KEYWORDS) {
      const found = foods.find((f) => f.name.toLowerCase().includes(kw.toLowerCase()));
      if (found && !matched.some((m) => m._id === found._id)) {
        matched.push(found);
      }
    }
    return matched.length > 0 ? matched : foods.slice(0, 5);
  }, [foods]);

  // Filtered dropdown foods
  const filteredDropdownFoods = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q || (selectedFood && q === selectedFood.name.toLowerCase())) {
      return foods;
    }
    return foods.filter((f) => f.name.toLowerCase().includes(q));
  }, [foods, searchQuery, selectedFood]);

  const STAT_CARDS: Array<{
    key: keyof DailyGoals;
    label: string;
    val: number;
    goal: number;
    unit: string;
    icon: any;
    accent: string;
    barColor: string;
  }> = [
    {
      key: "calories",
      label: "Calories",
      val: totals.calories,
      goal: goals.calories,
      unit: "kcal",
      icon: Flame,
      accent: "#FF5A1F",
      barColor: "from-[#FF5A1F] to-[#FF8C42]",
    },
    {
      key: "protein",
      label: "Protein",
      val: totals.protein,
      goal: goals.protein,
      unit: "g",
      icon: Dumbbell,
      accent: "#A855F7",
      barColor: "from-[#9333EA] to-[#C084FC]",
    },
    {
      key: "carbs",
      label: "Carbs",
      val: totals.carbs,
      goal: goals.carbs,
      unit: "g",
      icon: Wheat,
      accent: "#EAB308",
      barColor: "from-[#CA8A04] to-[#FACC15]",
    },
    {
      key: "fat",
      label: "Fats",
      val: totals.fat,
      goal: goals.fat,
      unit: "g",
      icon: Droplet,
      accent: "#38BDF8",
      barColor: "from-[#0284C7] to-[#38BDF8]",
    },
  ];

  return (
    <div className="min-h-screen bg-[#080605] text-zinc-100 pb-20 selection:bg-[#FF5A1F] selection:text-white">
      {/* =========================================================
          1. CLEAN TOP HEADER
         ========================================================= */}
      <header className="border-b border-white/[0.07] bg-[#0D0A09]/85 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-18 flex items-center justify-between gap-4">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF6224] to-[#E04400] flex items-center justify-center shadow-[0_0_20px_rgba(255,90,31,0.35)]">
              <Flame className="w-4 h-4 text-white fill-white" />
            </div>
            <div className="text-left">
              <div className="font-bold text-base tracking-tight leading-none">
                Nutriq
              </div>
              {user && (
                <div className="text-[11px] text-zinc-500 mt-0.5">{user.name}</div>
              )}
            </div>
          </button>

          {/* Date Switcher */}
          <div className="flex items-center gap-1 bg-[#161210] border border-white/10 p-1 rounded-full">
            <button
              onClick={() => shiftDate(-1)}
              className="w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5 px-2">
              <Calendar className="w-3.5 h-3.5 text-[#FF5A1F]" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-transparent text-xs font-semibold text-white outline-none cursor-pointer"
              />
            </div>

            <button
              onClick={() => shiftDate(1)}
              className="w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right Controls: Settings (Foods & Goals) + Logout */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setSettingsTab("foods");
                setSettingsOpen(true);
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#191412] hover:bg-[#221B18] border border-white/10 hover:border-[#FF5A1F]/40 text-xs font-semibold text-zinc-200 transition"
            >
              <Settings className="w-3.5 h-3.5 text-[#FF5A1F]" />
              <span>Settings</span>
            </button>

            <button
              onClick={logout}
              className="w-9 h-9 rounded-full bg-[#191412] hover:bg-red-500/20 border border-white/10 text-zinc-400 hover:text-red-400 flex items-center justify-center transition"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-8 space-y-8">
        {/* =========================================================
            2. CURRENT DAY MACRO CARDS (INLINE EDITABLE GOALS)
           ========================================================= */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STAT_CARDS.map((stat) => {
            const Icon = stat.icon;
            const pct = Math.min(100, Math.round((stat.val / (stat.goal || 1)) * 100));
            const isEditing = editingGoalKey === stat.key;

            return (
              <div
                key={stat.key}
                className={`rounded-3xl p-5 border transition ${
                  stat.key === "calories"
                    ? "bg-gradient-to-br from-[#23140E] via-[#14100E] to-[#110E0C] border-[#FF5A1F]/40"
                    : "bg-[#13100E] border-white/[0.08]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4" style={{ color: stat.accent }} />
                    <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      {stat.label}
                    </span>
                  </div>

                  {!isEditing ? (
                    <button
                      onClick={() => {
                        setEditingGoalKey(stat.key);
                        setTempGoalVal(String(stat.goal));
                      }}
                      className="text-zinc-500 hover:text-[#FF7A45] p-1 rounded-lg transition"
                      title={`Edit ${stat.label} target`}
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        const num = Number(tempGoalVal);
                        if (num > 0) saveGoals({ ...goals, [stat.key]: num });
                        else setEditingGoalKey(null);
                      }}
                      className="text-xs font-bold text-[#FF5A1F] flex items-center gap-0.5"
                    >
                      <Check className="w-3.5 h-3.5" /> Save
                    </button>
                  )}
                </div>

                <div className="mt-3 flex items-baseline gap-1.5 flex-wrap">
                  <span className="text-2xl sm:text-3xl font-black text-white">{stat.val}</span>

                  {isEditing ? (
                    <input
                      type="number"
                      autoFocus
                      value={tempGoalVal}
                      onChange={(e) => setTempGoalVal(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          const num = Number(tempGoalVal);
                          if (num > 0) saveGoals({ ...goals, [stat.key]: num });
                          else setEditingGoalKey(null);
                        }
                        if (e.key === "Escape") setEditingGoalKey(null);
                      }}
                      className="w-20 px-2 py-0.5 rounded-lg bg-black/70 border border-[#FF5A1F] text-sm font-bold text-white outline-none"
                    />
                  ) : (
                    <span
                      onClick={() => {
                        setEditingGoalKey(stat.key);
                        setTempGoalVal(String(stat.goal));
                      }}
                      className="text-xs sm:text-sm text-zinc-500 hover:text-zinc-300 cursor-pointer"
                    >
                      / {stat.goal} {stat.unit}
                    </span>
                  )}
                </div>

                <div className="w-full h-1.5 rounded-full bg-black/60 mt-3.5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    className={`h-full rounded-full bg-gradient-to-r ${stat.barColor}`}
                  />
                </div>
              </div>
            );
          })}
        </section>

        {/* =========================================================
            3. MAIN FOCAL WORKSPACE: ADD FOOD FORM (LEFT) + LOG & CHART (RIGHT)
           ========================================================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT (5 Cols): CENTERPIECE "ADD FOOD" FORM */}
          <div className="lg:col-span-5 rounded-[30px] bg-gradient-to-b from-[#18120F] to-[#110D0B] border border-[#FF5A1F]/30 p-6 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.07]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF5A1F] shadow-[0_0_10px_#FF5A1F]" />
                <h1 className="text-sm font-extrabold tracking-[0.14em] uppercase text-white">
                  ADD FOOD
                </h1>
              </div>
              <span className="text-[11px] text-zinc-500">{date}</span>
            </div>

            <form onSubmit={handleAddFoodSubmit} className="mt-5 space-y-5">
              {/* 1. MEAL SELECT */}
              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-2">
                  Meal
                </label>
                <div className="relative">
                  <select
                    value={mealType}
                    onChange={(e) => setMealType(e.target.value as any)}
                    className="w-full appearance-none px-4 py-3 rounded-2xl bg-[#1D1714] border border-white/10 focus:border-[#FF5A1F] text-sm font-semibold text-white outline-none cursor-pointer"
                  >
                    {MEAL_SLOTS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-zinc-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* 2. SEARCH / SELECT FOOD + "+ ADD NEW FOOD" INSIDE DROPDOWN */}
              <div ref={dropdownRef} className="relative">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold text-zinc-400">
                    Search food
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setShowInlineNewFood((v) => !v);
                      setDropdownOpen(false);
                    }}
                    className="text-[11px] font-semibold text-[#FF7A45] hover:text-[#FF9B6A] transition"
                  >
                    {showInlineNewFood ? "Cancel new food" : "+ Create new"}
                  </button>
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onFocus={() => setDropdownOpen(true)}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setDropdownOpen(true);
                    }}
                    placeholder="Search paneer, roti, rice..."
                    className="w-full pl-10 pr-10 py-3 rounded-2xl bg-[#1D1714] border border-white/10 focus:border-[#FF5A1F] text-sm text-white outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((o) => !o)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>

                {/* Dropdown Menu with "+ Add New Food" Option */}
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute z-40 mt-2 w-full rounded-2xl bg-[#1B1512] border border-white/15 shadow-[0_24px_50px_rgba(0,0,0,0.95)] overflow-hidden"
                    >
                      {/* Top Action: Add New Food Item directly from Select */}
                      <button
                        type="button"
                        onClick={() => {
                          setNewFoodForm((prev) => ({
                            ...prev,
                            name:
                              selectedFood &&
                              searchQuery.toLowerCase() === selectedFood.name.toLowerCase()
                                ? ""
                                : searchQuery,
                          }));
                          setShowInlineNewFood(true);
                          setDropdownOpen(false);
                        }}
                        className="w-full px-4 py-3 bg-[#FF5A1F]/15 hover:bg-[#FF5A1F]/25 border-b border-white/10 flex items-center gap-2 text-xs font-bold text-[#FF8552] transition"
                      >
                        <Plus className="w-4 h-4" />
                        <span>
                          Add new food
                          {searchQuery &&
                          (!selectedFood ||
                            searchQuery.toLowerCase() !== selectedFood.name.toLowerCase())
                            ? ` "${searchQuery}"`
                            : ""}
                        </span>
                      </button>

                      {/* Filtered Food Options */}
                      <div className="max-h-56 overflow-y-auto divide-y divide-white/[0.04]">
                        {filteredDropdownFoods.length === 0 ? (
                          <div className="px-4 py-4 text-xs text-zinc-500 text-center">
                            No matching foods. Click &ldquo;+ Add new food&rdquo; above.
                          </div>
                        ) : (
                          filteredDropdownFoods.map((food) => {
                            const active = selectedFood?._id === food._id;
                            return (
                              <button
                                type="button"
                                key={food._id}
                                onClick={() => handleSelectFoodItem(food)}
                                className={`w-full px-4 py-2.5 text-left flex items-center justify-between hover:bg-white/[0.05] transition ${
                                  active ? "bg-[#FF5A1F]/10" : ""
                                }`}
                              >
                                <div>
                                  <div className="text-sm font-medium text-white">
                                    {food.name}
                                  </div>
                                  <div className="text-[11px] text-zinc-500">
                                    {food.servingUnit} • P: {food.protein}g • C: {food.carbs}g • F:{" "}
                                    {food.fat}g
                                  </div>
                                </div>
                                <span className="text-xs font-bold text-[#FF6B26]">
                                  {food.calories} kcal
                                </span>
                              </button>
                            );
                          })
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* INLINE NEW FOOD CREATOR (Appears inside the form when "+ Add new food" is clicked) */}
              <AnimatePresence>
                {showInlineNewFood && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 rounded-2xl bg-[#1F1713] border border-[#FF5A1F]/40 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF7A45] flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" /> New Custom Food
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowInlineNewFood(false)}
                          className="text-zinc-400 hover:text-white"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <input
                          type="text"
                          placeholder="Food Name *"
                          value={newFoodForm.name}
                          onChange={(e) =>
                            setNewFoodForm({ ...newFoodForm, name: e.target.value })
                          }
                          className="col-span-2 px-3 py-2 rounded-xl bg-black/40 border border-white/10 focus:border-[#FF5A1F] text-xs text-white outline-none"
                        />
                        <input
                          type="text"
                          placeholder="Unit (e.g. 1 Piece, 100g)"
                          value={newFoodForm.servingUnit}
                          onChange={(e) =>
                            setNewFoodForm({ ...newFoodForm, servingUnit: e.target.value })
                          }
                          className="px-3 py-2 rounded-xl bg-black/40 border border-white/10 focus:border-[#FF5A1F] text-xs text-white outline-none"
                        />
                        <input
                          type="number"
                          step="any"
                          placeholder="Calories (kcal) *"
                          value={newFoodForm.calories}
                          onChange={(e) =>
                            setNewFoodForm({ ...newFoodForm, calories: e.target.value })
                          }
                          className="px-3 py-2 rounded-xl bg-black/40 border border-white/10 focus:border-[#FF5A1F] text-xs text-white outline-none"
                        />
                        <input
                          type="number"
                          step="any"
                          placeholder="Protein (g) *"
                          value={newFoodForm.protein}
                          onChange={(e) =>
                            setNewFoodForm({ ...newFoodForm, protein: e.target.value })
                          }
                          className="px-3 py-2 rounded-xl bg-black/40 border border-white/10 focus:border-[#FF5A1F] text-xs text-white outline-none"
                        />
                        <input
                          type="number"
                          step="any"
                          placeholder="Carbs (g) *"
                          value={newFoodForm.carbs}
                          onChange={(e) =>
                            setNewFoodForm({ ...newFoodForm, carbs: e.target.value })
                          }
                          className="px-3 py-2 rounded-xl bg-black/40 border border-white/10 focus:border-[#FF5A1F] text-xs text-white outline-none"
                        />
                        <input
                          type="number"
                          step="any"
                          placeholder="Fat (g) *"
                          value={newFoodForm.fat}
                          onChange={(e) =>
                            setNewFoodForm({ ...newFoodForm, fat: e.target.value })
                          }
                          className="col-span-2 px-3 py-2 rounded-xl bg-black/40 border border-white/10 focus:border-[#FF5A1F] text-xs text-white outline-none"
                        />
                      </div>

                      <button
                        type="button"
                        disabled={savingNewFood}
                        onClick={handleCreateNewFoodInline}
                        className="w-full py-2.5 rounded-xl bg-[#FF5A1F] hover:bg-[#FF7038] text-white text-xs font-bold transition"
                      >
                        {savingNewFood ? "Saving..." : "Save & Select Food"}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 3. POPULAR QUICK-PICK CHIPS */}
              <div>
                <div className="flex items-center gap-3 mb-2.5">
                  <span className="text-[11px] font-medium text-zinc-500">Popular</span>
                  <div className="flex-1 h-[1px] bg-white/[0.07]" />
                </div>

                <div className="flex flex-wrap gap-2">
                  {popularFoods.map((item) => {
                    const isSelected = selectedFood?._id === item._id;
                    const shortLabel = item.name.split(" ")[0].replace(/[^a-zA-Z]/g, "");
                    return (
                      <button
                        type="button"
                        key={item._id}
                        onClick={() => handleSelectFoodItem(item)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                          isSelected
                            ? "bg-[#FF5A1F] border-[#FF5A1F] text-white shadow-[0_0_16px_rgba(255,90,31,0.4)]"
                            : "bg-[#1C1613] border-white/[0.08] text-zinc-300 hover:border-[#FF5A1F]/40 hover:text-white"
                        }`}
                      >
                        {shortLabel || item.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. QUANTITY & UNIT ROW */}
              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-2">
                  Quantity
                </label>
                <div className="grid grid-cols-12 gap-3">
                  <input
                    type="number"
                    step="0.25"
                    min="0.25"
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="col-span-4 px-4 py-3 rounded-2xl bg-[#1D1714] border border-white/10 focus:border-[#FF5A1F] text-sm font-bold text-white outline-none text-center"
                  />

                  <div className="col-span-8 relative">
                    <select
                      value={unitType}
                      onChange={(e) => setUnitType(e.target.value)}
                      className="w-full appearance-none px-4 py-3 rounded-2xl bg-[#1D1714] border border-white/10 focus:border-[#FF5A1F] text-sm font-medium text-white outline-none cursor-pointer"
                    >
                      {UNIT_OPTIONS.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.id === "base" && selectedFood
                            ? selectedFood.servingUnit
                            : u.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-zinc-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* 5. LIVE MACRO SUMMARY BOX */}
              <div className="rounded-2xl bg-[#110D0B] border border-white/[0.09] p-4 grid grid-cols-4 text-center">
                <div>
                  <div className="text-[11px] text-zinc-500">Calories</div>
                  <div className="text-sm sm:text-base font-extrabold text-[#FF6B26] mt-1">
                    {previewMacros.calories} kcal
                  </div>
                </div>
                <div className="border-l border-white/[0.06]">
                  <div className="text-[11px] text-zinc-500">Protein</div>
                  <div className="text-sm sm:text-base font-extrabold text-white mt-1">
                    {previewMacros.protein}g
                  </div>
                </div>
                <div className="border-l border-white/[0.06]">
                  <div className="text-[11px] text-zinc-500">Carbs</div>
                  <div className="text-sm sm:text-base font-extrabold text-white mt-1">
                    {previewMacros.carbs}g
                  </div>
                </div>
                <div className="border-l border-white/[0.06]">
                  <div className="text-[11px] text-zinc-500">Fat</div>
                  <div className="text-sm sm:text-base font-extrabold text-white mt-1">
                    {previewMacros.fat}g
                  </div>
                </div>
              </div>

              {/* 6. SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={!selectedFood || submittingLog}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#FF6224] to-[#E6480C] hover:from-[#FF743D] hover:to-[#FF5514] disabled:opacity-50 text-white text-xs sm:text-sm font-extrabold tracking-[0.1em] uppercase shadow-[0_10px_30px_rgba(255,90,31,0.4)] transition transform active:scale-[0.99]"
              >
                {submittingLog ? "Adding..." : `+ ADD TO ${mealType.toUpperCase()}`}
              </button>
            </form>
          </div>

          {/* RIGHT (7 Cols): TODAY'S LOGGED MEALS + DAY-WISE BAR CHART */}
          <div className="lg:col-span-7 space-y-6">
            {/* TODAY'S LOGGED ENTRIES BY MEAL */}
            <div className="rounded-3xl bg-[#13100E] border border-white/[0.08] p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-white">
                  Today&apos;s Meals ({entries.length})
                </h2>
                <span className="text-xs text-zinc-400">
                  {Math.max(0, goals.calories - totals.calories)} kcal remaining
                </span>
              </div>

              {entries.length === 0 ? (
                <div className="py-10 text-center text-zinc-500 text-sm">
                  Nothing logged for {date} yet. Use the form on the left to add your meal.
                </div>
              ) : (
                <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
                  {entries.map((entry) => (
                    <div
                      key={entry._id}
                      className="px-4 py-3 rounded-2xl bg-[#191411] border border-white/[0.05] flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#FF5A1F]/15 text-[#FF7A45] text-[10px] font-bold uppercase">
                            {entry.mealType}
                          </span>
                          <span className="font-semibold text-sm text-white">
                            {entry.name}
                          </span>
                          <span className="text-xs text-zinc-400">× {entry.quantity}</span>
                        </div>
                        <div className="text-[11px] text-zinc-500 mt-1">
                          P: {entry.protein}g • C: {entry.carbs}g • F: {entry.fat}g
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-bold text-sm text-white">
                          {entry.calories} kcal
                        </span>
                        <button
                          onClick={() => handleDeleteEntry(entry._id)}
                          className="text-zinc-500 hover:text-red-400 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* DAY-WISE BAR CHART */}
            <div className="rounded-3xl bg-[#13100E] border border-white/[0.08] p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#FF7A45]">
                    WEEKLY OVERVIEW
                  </span>
                  <h3 className="text-lg font-bold text-white">Day-Wise Intake</h3>
                </div>

                <div className="flex gap-1 p-1 rounded-full bg-black/50 border border-white/[0.08]">
                  {(["calories", "protein"] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => setChartMetric(m)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold capitalize transition ${
                        chartMetric === m
                          ? "bg-[#FF5A1F] text-white"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div className="w-full h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={weeklyData}
                    margin={{ top: 8, right: 8, left: -22, bottom: 0 }}
                    onClick={(state: any) => {
                      if (state?.activePayload?.[0]?.payload?.date) {
                        setDate(state.activePayload[0].payload.date);
                      }
                    }}
                  >
                    <XAxis
                      dataKey="dayShort"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#71717A", fontSize: 12 }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#52525B", fontSize: 11 }}
                    />
                    <Tooltip
                      cursor={{ fill: "rgba(255, 90, 31, 0.08)", radius: 10 }}
                      contentStyle={{
                        backgroundColor: "#181310",
                        borderColor: "rgba(255, 90, 31, 0.35)",
                        borderRadius: "14px",
                        color: "#fff",
                        fontSize: "12px",
                      }}
                    />
                    <ReferenceLine
                      y={chartMetric === "calories" ? goals.calories : goals.protein}
                      stroke="#FF5A1F"
                      strokeDasharray="4 4"
                      strokeOpacity={0.5}
                    />
                    <Bar dataKey={chartMetric} radius={[8, 8, 4, 4]} maxBarSize={38}>
                      {weeklyData.map((entry) => (
                        <Cell
                          key={entry.date}
                          cursor="pointer"
                          fill={
                            entry.date === date
                              ? "#FF5A1F"
                              : entry[chartMetric] > 0
                              ? "#3B2820"
                              : "#1E1916"
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================
          SETTINGS DRAWER: EDIT/DELETE PRE-ADDED FOODS & DAILY GOALS
         ========================================================= */}
      <AnimatePresence>
        {settingsOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setSettingsOpen(false);
                setEditingFood(null);
              }}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-lg bg-[#120E0C] border-l border-white/10 p-6 flex flex-col shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A1F]">
                    DASHBOARD SETTINGS
                  </span>
                  <h2 className="text-xl font-bold text-white">Manage Foods &amp; Goals</h2>
                </div>
                <button
                  onClick={() => {
                    setSettingsOpen(false);
                    setEditingFood(null);
                  }}
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Drawer Tabs */}
              <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-black/50 border border-white/10 my-5">
                <button
                  onClick={() => setSettingsTab("foods")}
                  className={`py-2 rounded-full text-xs font-semibold transition ${
                    settingsTab === "foods"
                      ? "bg-[#FF5A1F] text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Food Library ({foods.length})
                </button>
                <button
                  onClick={() => setSettingsTab("goals")}
                  className={`py-2 rounded-full text-xs font-semibold transition ${
                    settingsTab === "goals"
                      ? "bg-[#FF5A1F] text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Daily Macro Goals
                </button>
              </div>

              {/* TAB 1: FULL EDIT & DELETE FOR ALL FOODS */}
              {settingsTab === "foods" ? (
                <div className="flex-1 flex flex-col overflow-hidden">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="relative flex-1">
                      <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={settingsSearch}
                        onChange={(e) => setSettingsSearch(e.target.value)}
                        placeholder="Filter foods to edit or delete..."
                        className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#1A1411] border border-white/10 text-xs text-white outline-none focus:border-[#FF5A1F]"
                      />
                    </div>
                    {/* <button
                      onClick={handleResetDefaults}
                      title="Restore original default foods"
                      className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-zinc-300 flex items-center gap-1.5 transition"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Reset
                    </button> */}
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
                    {foods
                      .filter((f) =>
                        f.name.toLowerCase().includes(settingsSearch.toLowerCase())
                      )
                      .map((food) => {
                        const isEditingThis = editingFood?._id === food._id;

                        if (isEditingThis && editingFood) {
                          return (
                            <form
                              key={food._id}
                              onSubmit={handleSaveEditedFood}
                              className="p-4 rounded-2xl bg-[#1E1612] border border-[#FF5A1F]/50 space-y-3"
                            >
                              <div className="grid grid-cols-2 gap-2.5">
                                <div className="col-span-2">
                                  <label className="text-[10px] text-zinc-400 uppercase">
                                    Food Name
                                  </label>
                                  <input
                                    required
                                    value={editingFood.name}
                                    onChange={(e) =>
                                      setEditingFood({ ...editingFood, name: e.target.value })
                                    }
                                    className="w-full mt-1 px-3 py-1.5 rounded-lg bg-black/50 border border-white/10 text-xs text-white outline-none"
                                  />
                                </div>
                                <div>
                                  <label className="text-[10px] text-zinc-400 uppercase">
                                    Serving Unit
                                  </label>
                                  <input
                                    required
                                    value={editingFood.servingUnit}
                                    onChange={(e) =>
                                      setEditingFood({
                                        ...editingFood,
                                        servingUnit: e.target.value,
                                      })
                                    }
                                    className="w-full mt-1 px-3 py-1.5 rounded-lg bg-black/50 border border-white/10 text-xs text-white outline-none"
                                  />
                                </div>
                                <div>
                                  <label className="text-[10px] text-zinc-400 uppercase">
                                    Calories (kcal)
                                  </label>
                                  <input
                                    type="number"
                                    step="any"
                                    required
                                    value={editingFood.calories}
                                    onChange={(e) =>
                                      setEditingFood({
                                        ...editingFood,
                                        calories: Number(e.target.value),
                                      })
                                    }
                                    className="w-full mt-1 px-3 py-1.5 rounded-lg bg-black/50 border border-white/10 text-xs text-white outline-none"
                                  />
                                </div>
                                <div>
                                  <label className="text-[10px] text-zinc-400 uppercase">
                                    Protein (g)
                                  </label>
                                  <input
                                    type="number"
                                    step="any"
                                    required
                                    value={editingFood.protein}
                                    onChange={(e) =>
                                      setEditingFood({
                                        ...editingFood,
                                        protein: Number(e.target.value),
                                      })
                                    }
                                    className="w-full mt-1 px-3 py-1.5 rounded-lg bg-black/50 border border-white/10 text-xs text-white outline-none"
                                  />
                                </div>
                                <div>
                                  <label className="text-[10px] text-zinc-400 uppercase">
                                    Carbs (g)
                                  </label>
                                  <input
                                    type="number"
                                    step="any"
                                    required
                                    value={editingFood.carbs}
                                    onChange={(e) =>
                                      setEditingFood({
                                        ...editingFood,
                                        carbs: Number(e.target.value),
                                      })
                                    }
                                    className="w-full mt-1 px-3 py-1.5 rounded-lg bg-black/50 border border-white/10 text-xs text-white outline-none"
                                  />
                                </div>
                                <div className="col-span-2">
                                  <label className="text-[10px] text-zinc-400 uppercase">
                                    Fat (g)
                                  </label>
                                  <input
                                    type="number"
                                    step="any"
                                    required
                                    value={editingFood.fat}
                                    onChange={(e) =>
                                      setEditingFood({
                                        ...editingFood,
                                        fat: Number(e.target.value),
                                      })
                                    }
                                    className="w-full mt-1 px-3 py-1.5 rounded-lg bg-black/50 border border-white/10 text-xs text-white outline-none"
                                  />
                                </div>
                              </div>

                              <div className="flex justify-end gap-2 pt-1">
                                <button
                                  type="button"
                                  onClick={() => setEditingFood(null)}
                                  className="px-3 py-1.5 rounded-lg bg-white/5 text-xs text-zinc-300"
                                >
                                  Cancel
                                </button>
                                <button
                                  type="submit"
                                  className="px-4 py-1.5 rounded-lg bg-[#FF5A1F] text-xs font-bold text-white"
                                >
                                  Save Changes
                                </button>
                              </div>
                            </form>
                          );
                        }

                        return (
                          <div
                            key={food._id}
                            className="p-3.5 rounded-2xl bg-[#191411] border border-white/[0.06] flex items-center justify-between gap-3"
                          >
                            <div>
                              <div className="text-sm font-semibold text-white">
                                {food.name}
                              </div>
                              <div className="text-[11px] text-zinc-400 mt-0.5">
                                {food.servingUnit} • {food.calories} kcal • P:{food.protein}g C:
                                {food.carbs}g F:{food.fat}g
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                onClick={() => setEditingFood(food)}
                                title="Edit food values"
                                className="p-2 rounded-xl bg-white/[0.04] hover:bg-[#FF5A1F]/20 text-zinc-400 hover:text-[#FF8552] transition"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteFood(food._id)}
                                title="Delete food"
                                className="p-2 rounded-xl bg-white/[0.04] hover:bg-red-500/20 text-zinc-400 hover:text-red-400 transition"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              ) : (
                /* TAB 2: EDIT DAILY MACRO TARGETS */
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    saveGoals(goals);
                    setSettingsOpen(false);
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { name: "Fat Loss", calories: 1850, protein: 165, carbs: 155, fat: 55 },
                      { name: "Maintain", calories: 2200, protein: 150, carbs: 220, fat: 70 },
                      { name: "Lean Bulk", calories: 2800, protein: 175, carbs: 330, fat: 80 },
                    ].map((preset) => (
                      <button
                        type="button"
                        key={preset.name}
                        onClick={() =>
                          setGoals({
                            calories: preset.calories,
                            protein: preset.protein,
                            carbs: preset.carbs,
                            fat: preset.fat,
                          })
                        }
                        className="py-2 rounded-xl bg-[#1A1411] hover:bg-[#FF5A1F]/20 border border-white/10 text-xs font-semibold text-zinc-200 transition"
                      >
                        {preset.name}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {(["calories", "protein", "carbs", "fat"] as const).map((field) => (
                      <div key={field}>
                        <label className="text-xs text-zinc-400 uppercase">
                          {field} ({field === "calories" ? "kcal" : "g"})
                        </label>
                        <input
                          type="number"
                          required
                          min={10}
                          value={goals[field]}
                          onChange={(e) =>
                            setGoals({ ...goals, [field]: Number(e.target.value) })
                          }
                          className="w-full mt-1 px-3.5 py-2.5 rounded-xl bg-[#1A1411] border border-white/10 focus:border-[#FF5A1F] outline-none font-bold"
                        />
                      </div>
                    ))}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#FF5A1F] hover:bg-[#FF7038] text-white text-sm font-semibold transition"
                  >
                    Save Daily Goals
                  </button>
                </form>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}