"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Plus, Search, Trash2, LogOut, Sparkles, X, Calendar } from "lucide-react";
import { useRouter } from "next/navigation";

interface Food {
  _id: string;
  name: string;
  servingUnit: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  userId: string | null;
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
  mealType: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [date, setDate] = useState("");
  const [foods, setFoods] = useState<Food[]>([]);
  const [entries, setEntries] = useState<LogEntry[]>([]);
  const [search, setSearch] = useState("");
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [quantity, setQuantity] = useState("1");
  const [mealType, setMealType] = useState("Lunch");

  // Custom Food Modal State
  const [customOpen, setCustomOpen] = useState(false);
  const [customFood, setCustomFood] = useState({
    name: "",
    servingUnit: "100g",
    calories: "",
    protein: "",
    carbs: "",
    fat: "",
  });

  const loadFoods = async () => {
    const res = await fetch("/api/foods");
    if (res.status === 401) return router.push("/");
    if (!res.ok) return;
    const data = await res.json();
    setFoods(data.foods || []);
  };

  const loadLogs = async (targetDate: string) => {
    const res = await fetch(`/api/logs?date=${targetDate}`);
    if (res.status === 401) return router.push("/");
    if (!res.ok) return;
    const data = await res.json();
    setEntries(data.entries || []);
  };

  useEffect(() => {
    setDate(new Date().toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    if (!date) return;
    loadLogs(date);
  }, [date]);

  useEffect(() => {
    loadFoods();
  }, []);

  useEffect(() => {
    loadLogs(date);
  }, [date]);

  const handleLogFood = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFood) return;
    const res = await fetch("/api/logs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date, food: selectedFood, quantity: Number(quantity), mealType }),
    });
    const data = await res.json();
    setEntries(data.entries || []);
    setSelectedFood(null);
    setQuantity("1");
  };

  const handleDeleteEntry = async (entryId: string) => {
    const res = await fetch("/api/logs", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date, entryId }),
    });
    const data = await res.json();
    setEntries(data.entries || []);
  };

  const handleCreateCustomFood = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/foods", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(customFood),
    });
    if (res.ok) {
      await loadFoods();
      setCustomOpen(false);
      setCustomFood({ name: "", servingUnit: "100g", calories: "", protein: "", carbs: "", fat: "" });
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "logout" }),
    });
    router.push("/");
  };

  // Daily Totals
  const totals = entries.reduce(
    (acc, item) => ({
      calories: acc.calories + item.calories,
      protein: Number((acc.protein + item.protein).toFixed(1)),
      carbs: Number((acc.carbs + item.carbs).toFixed(1)),
      fat: Number((acc.fat + item.fat).toFixed(1)),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const filteredFoods = foods.filter((f) => f.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-obsidian-950 text-zinc-100 pb-20">
      {/* Top Bar */}
      <header className="border-b border-white/10 bg-obsidian-900/80 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-ember-500 flex items-center justify-center">
              <Flame className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="font-bold text-xl">
              EMBER<span className="text-ember-500">.OS</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-obsidian-800 border border-white/10 px-3.5 py-2 rounded-xl">
              <Calendar className="w-4 h-4 text-ember-500" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-transparent text-sm text-white outline-none"
              />
            </div>

            <button
              onClick={handleLogout}
              className="p-2.5 rounded-xl bg-obsidian-800 hover:bg-red-500/20 text-zinc-400 hover:text-red-400 transition"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-10 space-y-10">
        {/* Macro Overview Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { label: "Calories", val: totals.calories, goal: 2200, unit: "kcal", highlight: true },
            { label: "Protein", val: totals.protein, goal: 150, unit: "g" },
            { label: "Carbs", val: totals.carbs, goal: 220, unit: "g" },
            { label: "Fats", val: totals.fat, goal: 70, unit: "g" },
          ].map((stat) => {
            const pct = Math.min(100, Math.round((stat.val / stat.goal) * 100));
            return (
              <div
                key={stat.label}
                className={`rounded-3xl p-6 border ${stat.highlight
                  ? "bg-gradient-to-br from-ember-500/20 via-obsidian-900 to-obsidian-900 border-ember-500/40"
                  : "bg-obsidian-900 border-white/10"
                  }`}
              >
                <div className="text-xs uppercase tracking-wider text-zinc-400">{stat.label}</div>
                <div className="text-3xl sm:text-4xl font-black mt-2">
                  {stat.val}
                  <span className="text-sm font-normal text-zinc-500 ml-1">
                    / {stat.goal} {stat.unit}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-obsidian-800 mt-4 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    className="h-full bg-ember-500 rounded-full"
                  />
                </div>
              </div>
            );
          })}
        </section>

        {/* Main 2-Column Workspace */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT: Food Catalog (Defaults + User's Custom Foods) */}
          <div className="lg:col-span-5 rounded-3xl bg-obsidian-900 border border-white/10 p-6 flex flex-col h-[640px]">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="text-lg font-bold">Quick Add Food</h2>
              <button
                onClick={() => setCustomOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-ember-500 hover:bg-ember-400 text-white text-xs font-semibold flex items-center gap-1.5 transition"
              >
                <Plus className="w-4 h-4" /> Add Custom Food
              </button>
            </div>

            {/* Search Input */}
            <div className="relative mb-4">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search paneer, roti, rice, or custom..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-obsidian-800 border border-white/10 focus:border-ember-500 outline-none text-sm"
              />
            </div>

            {/* Scrollable Food List */}
            <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
              {filteredFoods.map((food) => (
                <button
                  key={food._id}
                  onClick={() => setSelectedFood(food)}
                  className="w-full text-left p-4 rounded-2xl bg-obsidian-800/70 hover:bg-obsidian-800 border border-white/5 hover:border-ember-500/40 transition flex items-center justify-between group"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-white group-hover:text-ember-400 transition">
                        {food.name}
                      </span>
                      {food.userId && (
                        <span className="px-2 py-0.5 rounded-md bg-ember-500/20 text-ember-400 text-[10px] font-bold">
                          PERSONAL
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-zinc-400 mt-1">
                      {food.servingUnit} • P: {food.protein}g | C: {food.carbs}g | F: {food.fat}g
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-ember-500 text-sm">{food.calories} kcal</div>
                    <div className="text-[11px] text-zinc-500">+ Log</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Today's Intake Timeline */}
          <div className="lg:col-span-7 rounded-3xl bg-obsidian-900 border border-white/10 p-6 flex flex-col h-[640px]">
            <h2 className="text-lg font-bold mb-4">Logged Intake ({date})</h2>

            {entries.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center text-zinc-500">
                <Sparkles className="w-10 h-10 text-ember-500/40 mb-3" />
                <p className="font-medium text-zinc-300">No meals logged for this date yet.</p>
                <p className="text-sm mt-1">Select any item from the left catalog to log your fuel.</p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                {entries.map((entry) => (
                  <div
                    key={entry._id}
                    className="p-4 rounded-2xl bg-obsidian-800 border border-white/5 flex items-center justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-white/5 text-zinc-400 text-[11px] font-medium">
                          {entry.mealType}
                        </span>
                        <span className="font-semibold text-white">{entry.name}</span>
                        <span className="text-xs text-ember-400 font-semibold">× {entry.quantity}</span>
                      </div>
                      <div className="text-xs text-zinc-400 mt-1.5">
                        {entry.servingUnit} • Protein: <strong className="text-zinc-200">{entry.protein}g</strong> •
                        Carbs: <strong className="text-zinc-200">{entry.carbs}g</strong> • Fat:{" "}
                        <strong className="text-zinc-200">{entry.fat}g</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-extrabold text-ember-500">{entry.calories} kcal</span>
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
        </section>
      </main>

      {/* MODAL 1: Confirm Quantity & Meal Type */}
      <AnimatePresence>
        {selectedFood && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.form
              onSubmit={handleLogFood}
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              className="w-full max-w-md rounded-3xl bg-obsidian-900 border border-white/10 p-7 relative"
            >
              <button
                type="button"
                onClick={() => setSelectedFood(null)}
                className="absolute top-6 right-6 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-xl font-bold">{selectedFood.name}</h3>
              <p className="text-xs text-zinc-400 mt-1">Base Serving: {selectedFood.servingUnit}</p>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div>
                  <label className="text-xs text-zinc-400 uppercase">Quantity / Servings</label>
                  <input
                    type="number"
                    step="0.25"
                    min="0.25"
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full mt-1.5 px-4 py-3 rounded-xl bg-obsidian-800 border border-white/10 focus:border-ember-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-400 uppercase">Meal</label>
                  <select
                    value={mealType}
                    onChange={(e) => setMealType(e.target.value)}
                    className="w-full mt-1.5 px-4 py-3 rounded-xl bg-obsidian-800 border border-white/10 focus:border-ember-500 outline-none"
                  >
                    <option>Breakfast</option>
                    <option>Lunch</option>
                    <option>Dinner</option>
                    <option>Snack</option>
                  </select>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-2xl bg-obsidian-800/80 border border-ember-500/20 flex justify-between text-sm">
                <span>Calculated Calories:</span>
                <strong className="text-ember-500">
                  {Math.round(selectedFood.calories * (Number(quantity) || 1))} kcal
                </strong>
              </div>

              <button className="w-full mt-6 py-3.5 rounded-xl bg-ember-500 hover:bg-ember-400 text-white font-semibold transition">
                Add to Daily Log
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL 2: Add Personal Custom Food Item */}
      <AnimatePresence>
        {customOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.form
              onSubmit={handleCreateCustomFood}
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              className="w-full max-w-md rounded-3xl bg-obsidian-900 border border-white/10 p-7 relative"
            >
              <button
                type="button"
                onClick={() => setCustomOpen(false)}
                className="absolute top-6 right-6 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-xs text-ember-500 font-bold uppercase tracking-wider">PERSONAL VAULT</span>
              <h3 className="text-xl font-bold mt-1">Add New Food Item</h3>
              <p className="text-xs text-zinc-400 mt-1">
                Saved privately to your personal catalog alongside default foods.
              </p>

              <div className="space-y-4 mt-5">
                <div>
                  <label className="text-xs text-zinc-400 uppercase">Food Name *</label>
                  <input
                    required
                    placeholder="e.g. Homemade Besan Chilla"
                    value={customFood.name}
                    onChange={(e) => setCustomFood({ ...customFood, name: e.target.value })}
                    className="w-full mt-1 px-4 py-2.5 rounded-xl bg-obsidian-800 border border-white/10 focus:border-ember-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs text-zinc-400 uppercase">Serving Size / Unit *</label>
                  <input
                    required
                    placeholder="e.g. 1 piece (80g) or 100g"
                    value={customFood.servingUnit}
                    onChange={(e) => setCustomFood({ ...customFood, servingUnit: e.target.value })}
                    className="w-full mt-1 px-4 py-2.5 rounded-xl bg-obsidian-800 border border-white/10 focus:border-ember-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-zinc-400 uppercase">Calories (kcal) *</label>
                    <input
                      type="number"
                      step="any"
                      required
                      value={customFood.calories}
                      onChange={(e) => setCustomFood({ ...customFood, calories: e.target.value })}
                      className="w-full mt-1 px-4 py-2.5 rounded-xl bg-obsidian-800 border border-white/10 focus:border-ember-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-zinc-400 uppercase">Protein (g) *</label>
                    <input
                      type="number"
                      step="any"
                      required
                      value={customFood.protein}
                      onChange={(e) => setCustomFood({ ...customFood, protein: e.target.value })}
                      className="w-full mt-1 px-4 py-2.5 rounded-xl bg-obsidian-800 border border-white/10 focus:border-ember-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-zinc-400 uppercase">Carbs (g) *</label>
                    <input
                      type="number"
                      step="any"
                      required
                      value={customFood.carbs}
                      onChange={(e) => setCustomFood({ ...customFood, carbs: e.target.value })}
                      className="w-full mt-1 px-4 py-2.5 rounded-xl bg-obsidian-800 border border-white/10 focus:border-ember-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-zinc-400 uppercase">Fats (g) *</label>
                    <input
                      type="number"
                      step="any"
                      required
                      value={customFood.fat}
                      onChange={(e) => setCustomFood({ ...customFood, fat: e.target.value })}
                      className="w-full mt-1 px-4 py-2.5 rounded-xl bg-obsidian-800 border border-white/10 focus:border-ember-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <button className="w-full mt-6 py-3.5 rounded-xl bg-ember-500 hover:bg-ember-400 text-white font-semibold transition">
                Save to My Food List
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}