"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  Play, 
  Pause, 
  SkipForward, 
  Check, 
  ChevronRight, 
  ChevronLeft, 
  Dumbbell, 
  Timer, 
  Zap, 
  User, 
  CheckCircle2, 
  Info,
  RefreshCw,
  Plus,
  Minus,
  Sun,
  Moon
} from "lucide-react";

// ==========================================
// 1. DATA TYPES & WORKOUT DATABASE
// ==========================================

interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rir: string;
  rest: number; // in seconds
  target: string;
  cue: string;
  defaultWeight: number; // in kg or bodyweight (0)
}

interface Day {
  title: string;
  subtitle: string;
  focus: string;
  exercises: Exercise[];
}

const WORKOUT_DATA: Day[] = [
  {
    title: "Day 1",
    subtitle: "Upper Body",
    focus: "Strength & Breadth (V-Taper)",
    exercises: [
      {
        name: "Incline Barbell Bench Press",
        sets: 3,
        reps: "6–8",
        rir: "2 RIR",
        rest: 180,
        target: "Upper Chest, Front Delts",
        cue: "Inhale down, brace core, press forcefully, exhale top.",
        defaultWeight: 60,
      },
      {
        name: "Neutral-Grip Lat Pulldown",
        sets: 3,
        reps: "8–10",
        rir: "2 RIR",
        rest: 120,
        target: "Lats (Width), Mid-Back",
        cue: "Inhale up; exhale drive elbows down to hips.",
        defaultWeight: 55,
      },
      {
        name: "Dumbbell Flat Bench Press",
        sets: 3,
        reps: "8–10",
        rir: "1–2 RIR",
        rest: 150,
        target: "Mid/Lower Chest",
        cue: "Inhale expand chest; exhale contract at convergence.",
        defaultWeight: 24,
      },
      {
        name: "Chest-Supported T-Bar Row",
        sets: 3,
        reps: "10–12",
        rir: "2 RIR",
        rest: 120,
        target: "Rhomboids, Rear Delts",
        cue: "Inhale stretch forward; exhale pull blades together.",
        defaultWeight: 40,
      },
      {
        name: "Dumbbell Lateral Raises",
        sets: 4,
        reps: "12–15",
        rir: "1 RIR",
        rest: 90,
        target: "Lateral Deltoids (Width)",
        cue: "Exhale fly out toward walls; control down.",
        defaultWeight: 10,
      },
    ]
  },
  {
    title: "Day 2",
    subtitle: "Lower Body",
    focus: "Posterior Chain & Core Focus",
    exercises: [
      {
        name: "Romanian Deadlift (RDL)",
        sets: 3,
        reps: "8–10",
        rir: "2 RIR",
        rest: 180,
        target: "Hamstrings, Glutes",
        cue: "Deep breath, brace, hinge hips straight back.",
        defaultWeight: 80,
      },
      {
        name: "Hack Squat",
        sets: 3,
        reps: "10–12",
        rir: "2 RIR",
        rest: 180,
        target: "Quadriceps Focus",
        cue: "Inhale brace down into deep knee flexion; drive up.",
        defaultWeight: 60,
      },
      {
        name: "Seated Leg Curl",
        sets: 3,
        reps: "12–15",
        rir: "1–2 RIR",
        rest: 90,
        target: "Hamstrings (Short Length)",
        cue: "Exhale pull heels under seat; slowly return.",
        defaultWeight: 45,
      },
      {
        name: "Standing Calf Raises",
        sets: 4,
        reps: "10–12",
        rir: "1 RIR",
        rest: 90,
        target: "Gastrocnemius",
        cue: "Exhale up on toes; 2s pause at bottom stretch.",
        defaultWeight: 50,
      },
    ]
  },
  {
    title: "Day 3",
    subtitle: "Push Day",
    focus: "Upper Chest & Shoulders",
    exercises: [
      {
        name: "Incline Dumbbell Press",
        sets: 3,
        reps: "8–10",
        rir: "1–2 RIR",
        rest: 150,
        target: "Upper Chest",
        cue: "Inhale lower to upper chest; exhale press over face.",
        defaultWeight: 26,
      },
      {
        name: "Standing Overhead Press",
        sets: 3,
        reps: "8–10",
        rir: "2 RIR",
        rest: 150,
        target: "Anterior Delts, Core",
        cue: "Brace glutes/core, inhale down, press overhead.",
        defaultWeight: 40,
      },
      {
        name: "Cable Crossover (Low-to-High)",
        sets: 3,
        reps: "12–15",
        rir: "1 RIR",
        rest: 90,
        target: "Upper Chest Upper Fibers",
        cue: "Exhale bring hands up/together; control back.",
        defaultWeight: 15,
      },
      {
        name: "Cable Lateral Raises",
        sets: 4,
        reps: "12–15",
        rir: "1 RIR",
        rest: 90,
        target: "Lateral Deltoids",
        cue: "Set wrist-height. Exhale pull out and upward.",
        defaultWeight: 10,
      },
      {
        name: "Overhead Cable Tricep Extensions",
        sets: 3,
        reps: "10–12",
        rir: "1–2 RIR",
        rest: 90,
        target: "Triceps Long Head",
        cue: "Inhale bend behind head; exhale lock out overhead.",
        defaultWeight: 20,
      },
    ]
  },
  {
    title: "Day 4",
    subtitle: "Pull Day",
    focus: "Mid-Back Thickness & Lat Width",
    exercises: [
      {
        name: "Weighted Pull-Ups",
        sets: 3,
        reps: "6–8",
        rir: "2 RIR",
        rest: 180,
        target: "Lats, Upper Back",
        cue: "Inhale bottom stretch; exhale chest to bar.",
        defaultWeight: 10,
      },
      {
        name: "Chest-Supported Pronated Row",
        sets: 3,
        reps: "8–10",
        rir: "2 RIR",
        rest: 120,
        target: "Rhomboids, Traps",
        cue: "Inhale extend arms; exhale row pulling with elbows.",
        defaultWeight: 45,
      },
      {
        name: "Single-Arm Cable Lat Pull-in",
        sets: 3,
        reps: "10–12",
        rir: "1–2 RIR",
        rest: 60,
        target: "Lower Lat Fibers",
        cue: "Inhale arm up/forward; exhale clip elbow to flank.",
        defaultWeight: 22,
      },
      {
        name: "Dumbbell Rear Delt Fly",
        sets: 4,
        reps: "15",
        rir: "1 RIR",
        rest: 90,
        target: "Rear Deltoids",
        cue: "Exhale move arms outward; inhale back to center.",
        defaultWeight: 8,
      },
      {
        name: "Incline Dumbbell Bicep Curl",
        sets: 3,
        reps: "10–12",
        rir: "1–2 RIR",
        rest: 90,
        target: "Biceps Long Head",
        cue: "Inhale bottom stretch; exhale curl keeping elbows back.",
        defaultWeight: 12,
      },
    ]
  },
  {
    title: "Day 5",
    subtitle: "Legs & Core",
    focus: "Quad Dominance Focus",
    exercises: [
      {
        name: "Barbell Back Squat",
        sets: 3,
        reps: "6–8",
        rir: "2 RIR",
        rest: 180,
        target: "Quads, Glutes, Core",
        cue: "Valsalva brace down, drop low, explode up.",
        defaultWeight: 80,
      },
      {
        name: "Leg Extensions",
        sets: 3,
        reps: "12–15",
        rir: "1 RIR",
        rest: 90,
        target: "Rectus Femoris (Quads)",
        cue: "Exhale extend legs straight; control down.",
        defaultWeight: 50,
      },
      {
        name: "Lying Leg Curl",
        sets: 3,
        reps: "10–12",
        rir: "2 RIR",
        rest: 90,
        target: "Hamstrings",
        cue: "Exhale curl heels to glutes; inhale extend.",
        defaultWeight: 40,
      },
      {
        name: "Hanging Knee Raises",
        sets: 3,
        reps: "12–15",
        rir: "1 RIR",
        rest: 60,
        target: "Rectus Abdominis",
        cue: "Exhale deeply, tilt your pelvis up toward chest.",
        defaultWeight: 0,
      },
    ]
  }
];

// ==========================================
// 2. MAIN FITNESS TRACKER COMPONENT
// ==========================================

export default function FitnessTracker() {
  const [mounted, setMounted] = useState(false);
  const [selectedDay, setSelectedDay] = useState(0);
  const [activeExerciseIndex, setActiveExerciseIndex] = useState(0);

  // ── Theme ──────────────────────────────────────────────
  const [isDark, setIsDark] = useState(true);

  const applyTheme = (dark: boolean) => {
    const theme = dark ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    document.body.style.background = dark ? "#09090b" : "#fafafa";
  };

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    applyTheme(next);
    localStorage.setItem("recompfit_theme", next ? "dark" : "light");
  };

  // Video guide visibility state
  const [showVideo, setShowVideo] = useState(false);

  // Core set logging local state
  const [checkedSets, setCheckedSets] = useState<Record<string, boolean>>({});
  const [loggedWeights, setLoggedWeights] = useState<Record<string, number>>({});
  const [loggedReps, setLoggedReps] = useState<Record<string, number>>({});

  // Rest Timer State
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [timerTotal, setTimerTotal] = useState(0);
  const [timerExerciseName, setTimerExerciseName] = useState("");

  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Reset video display when shifting exercise or day
  useEffect(() => {
    setShowVideo(false);
  }, [selectedDay, activeExerciseIndex]);

  // Sync state with LocalStorage on mount
  useEffect(() => {
    setMounted(true);
    try {
      const storedChecked  = localStorage.getItem("recompfit_checked_sets");
      const storedWeights  = localStorage.getItem("recompfit_logged_weights");
      const storedReps     = localStorage.getItem("recompfit_logged_reps");
      const storedDay      = localStorage.getItem("recompfit_selected_day");
      const storedExercise = localStorage.getItem("recompfit_selected_exercise");
      const storedTheme    = localStorage.getItem("recompfit_theme");

      if (storedChecked)  setCheckedSets(JSON.parse(storedChecked));
      if (storedWeights)  setLoggedWeights(JSON.parse(storedWeights));
      if (storedReps)     setLoggedReps(JSON.parse(storedReps));
      if (storedDay)      setSelectedDay(parseInt(storedDay, 10));
      if (storedExercise) setActiveExerciseIndex(parseInt(storedExercise, 10));

      // Apply saved theme (default dark)
      const dark = storedTheme !== "light";
      setIsDark(dark);
      applyTheme(dark);
    } catch (e) {
      console.error("Failed to load local storage state", e);
    }
  }, []);

  // Save states to local storage when modified
  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("recompfit_checked_sets", JSON.stringify(checkedSets));
  }, [checkedSets, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("recompfit_logged_weights", JSON.stringify(loggedWeights));
  }, [loggedWeights, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("recompfit_logged_reps", JSON.stringify(loggedReps));
  }, [loggedReps, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("recompfit_selected_day", selectedDay.toString());
    // Auto reset active exercise to 0 when changing day
    localStorage.setItem("recompfit_selected_exercise", activeExerciseIndex.toString());
  }, [selectedDay, activeExerciseIndex, mounted]);

  // Handle countdown interval
  useEffect(() => {
    if (timerActive && timerSeconds > 0) {
      timerIntervalRef.current = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev <= 1) {
            playDoubleBeep();
            setTimerActive(false);
            if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    }

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [timerActive, timerSeconds]);

  // Synthesis double beep buzzer using Web Audio API (No dependencies)
  const playDoubleBeep = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      
      // High tech chime 1
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(880, ctx.currentTime); // Node A5
      gain1.gain.setValueAtTime(0.12, ctx.currentTime);
      gain1.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start();
      osc1.stop(ctx.currentTime + 0.15);
      
      // High tech chime 2
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(1100, ctx.currentTime + 0.1); // Node C#6
      gain2.gain.setValueAtTime(0.12, ctx.currentTime + 0.1);
      gain2.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.3);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(ctx.currentTime + 0.1);
      osc2.stop(ctx.currentTime + 0.3);
    } catch (err) {
      console.warn("Audio Context error: ", err);
    }
  };

  if (!mounted) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0a0a0a] text-zinc-400">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw className="w-8 h-8 animate-spin text-emerald-500" />
          <p className="text-xs font-mono tracking-wider">BOOTING PROTOCOL...</p>
        </div>
      </div>
    );
  }

  const currentDay = WORKOUT_DATA[selectedDay];
  const activeExercise = currentDay.exercises[activeExerciseIndex];

  // Compute session-wide metrics
  const totalSetsInDay = currentDay.exercises.reduce((acc, ex) => acc + ex.sets, 0);
  const completedSetsInDay = currentDay.exercises.reduce((exAcc, ex, exIdx) => {
    let completedExSets = 0;
    for (let setIdx = 0; setIdx < ex.sets; setIdx++) {
      if (checkedSets[`${selectedDay}_${exIdx}_${setIdx}`]) {
        completedExSets++;
      }
    }
    return exAcc + completedExSets;
  }, 0);
  const workoutProgressPercentage = totalSetsInDay > 0 ? Math.round((completedSetsInDay / totalSetsInDay) * 100) : 0;

  // Toggle set checkbox
  const handleToggleSet = (setIndex: number) => {
    const key = `${selectedDay}_${activeExerciseIndex}_${setIndex}`;
    const willBeChecked = !checkedSets[key];

    setCheckedSets((prev) => ({
      ...prev,
      [key]: willBeChecked,
    }));

    // Auto trigger rest timer if checked
    if (willBeChecked) {
      startTimer(activeExercise.rest, activeExercise.name);
    }
  };

  // Adjust weight local logging state
  const handleWeightChange = (setIndex: number, delta: number) => {
    const key = `${selectedDay}_${activeExerciseIndex}_${setIndex}`;
    const currentVal = loggedWeights[key] !== undefined ? loggedWeights[key] : activeExercise.defaultWeight;
    const newVal = Math.max(0, currentVal + delta);
    setLoggedWeights((prev) => ({
      ...prev,
      [key]: newVal,
    }));
  };

  // Adjust reps local logging state
  const handleRepsChange = (setIndex: number, delta: number) => {
    const key = `${selectedDay}_${activeExerciseIndex}_${setIndex}`;
    // Get target reps lower bound (e.g. "6-8" -> 8)
    const targetRepText = activeExercise.reps;
    const parsedTarget = parseInt(targetRepText.split("–")[0], 10) || 10;
    const currentVal = loggedReps[key] !== undefined ? loggedReps[key] : parsedTarget;
    const newVal = Math.max(0, currentVal + delta);
    setLoggedReps((prev) => ({
      ...prev,
      [key]: newVal,
    }));
  };

  // Rest Timer Control
  const startTimer = (seconds: number, name: string) => {
    setTimerSeconds(seconds);
    setTimerTotal(seconds);
    setTimerExerciseName(name);
    setTimerActive(true);
  };

  const handlePauseTimer = () => setTimerActive(false);
  const handleResumeTimer = () => setTimerActive(true);
  const handleSkipTimer = () => {
    setTimerSeconds(0);
    setTimerActive(false);
  };
  const handleAddTimerTime = (amount: number) => {
    setTimerSeconds((prev) => prev + amount);
    setTimerTotal((prev) => prev + amount);
  };

  // Reset entire day completion
  const handleResetDay = () => {
    if (confirm("Reset completion progress and weight logs for the current workout day?")) {
      const newChecked = { ...checkedSets };
      const newWeights = { ...loggedWeights };
      const newReps = { ...loggedReps };

      currentDay.exercises.forEach((ex, exIdx) => {
        for (let sIdx = 0; sIdx < ex.sets; sIdx++) {
          const key = `${selectedDay}_${exIdx}_${sIdx}`;
          delete newChecked[key];
          delete newWeights[key];
          delete newReps[key];
        }
      });

      setCheckedSets(newChecked);
      setLoggedWeights(newWeights);
      setLoggedReps(newReps);
      setTimerSeconds(0);
      setTimerActive(false);
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div data-theme={isDark ? "dark" : "light"} className="w-full max-w-md mx-auto bg-zinc-950 border-x border-zinc-900 min-h-screen flex flex-col justify-between shadow-2xl relative font-sans">
      
      {/* 4.1 BIO HUD HEADER */}
      <header className="sticky top-0 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-900 p-4 z-40">
        <div className="flex justify-between items-start gap-3">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <Dumbbell className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-xs font-mono font-bold tracking-widest text-zinc-300">RECOMP.FIT</h1>
              <p className="text-[10px] font-mono text-zinc-500 uppercase">Aesthetic V-Taper Protocol</p>
            </div>
          </div>

          {/* Right side: user info + theme toggle */}
          <div className="flex flex-col items-end gap-1.5">
            <div className="flex items-center gap-2">
              <div className="text-right">
                <div className="flex items-center gap-1 text-[10px] text-zinc-400 font-mono">
                  <User className="w-3 h-3 text-emerald-500" />
                  <span>23M | 180cm | 73kg → 71kg</span>
                </div>
              </div>

              {/* ── Theme Toggle Pill ── */}
              <button
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className={`relative flex items-center w-14 h-7 rounded-full border p-0.5 transition-colors duration-300 ${
                  isDark
                    ? "bg-zinc-900 border-zinc-700"
                    : "bg-slate-200 border-slate-300"
                }`}
              >
                {/* Sliding knob */}
                <span
                  className={`no-theme-transition absolute top-0.5 flex items-center justify-center w-6 h-6 rounded-full shadow transition-all duration-300 ${
                    isDark
                      ? "left-0.5 bg-zinc-700 text-amber-400"
                      : "left-[calc(100%-1.625rem)] bg-white text-amber-500"
                  }`}
                >
                  {isDark ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
                </span>
                {/* Track icons */}
                <Sun  className={`absolute left-1.5 w-3 h-3 transition-opacity duration-300 ${isDark ? "opacity-20 text-zinc-500" : "opacity-0"}`} />
                <Moon className={`absolute right-1.5 w-3 h-3 transition-opacity duration-300 ${isDark ? "opacity-0" : "opacity-20 text-zinc-500"}`} />
              </button>
            </div>
            <span className="text-[9px] text-emerald-500/80 font-mono tracking-wider">Upper Chest / Delts / Lat Width</span>
          </div>
        </div>

        {/* Completion Progress Bar */}
        <div className="mt-3.5">
          <div className="flex justify-between text-[10px] font-mono mb-1 text-zinc-400">
            <span>WORKOUT PROGRESS</span>
            <span className="text-emerald-400">{workoutProgressPercentage}% ({completedSetsInDay}/{totalSetsInDay} sets)</span>
          </div>
          <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800/50">
            <div 
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500 ease-out" 
              style={{ width: `${workoutProgressPercentage}%` }}
            />
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-grow p-4 flex flex-col gap-4 overflow-y-auto">
        
        {/* 4.2 DAY SELECTOR TAB BAR */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {WORKOUT_DATA.map((day, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSelectedDay(idx);
                setActiveExerciseIndex(0);
              }}
              className={`flex-shrink-0 flex flex-col px-3.5 py-2.5 rounded-xl border text-left transition-all duration-300 ${
                selectedDay === idx
                  ? "bg-zinc-900/90 border-emerald-500/50 text-zinc-100 shadow-[0_0_12px_rgba(16,185,129,0.15)]"
                  : "bg-zinc-900/30 border-zinc-900 text-zinc-500 hover:text-zinc-300"
              }`}
            >
              <span className="text-[9px] font-mono tracking-widest text-emerald-400 uppercase">{day.title}</span>
              <span className="text-xs font-bold font-sans mt-0.5 whitespace-nowrap">{day.subtitle}</span>
            </button>
          ))}
        </div>

        {/* Day Target Focus Callout */}
        <div className="bg-zinc-900/40 border border-zinc-900 rounded-xl p-3 flex justify-between items-center">
          <div>
            <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest block">Session Objective</span>
            <span className="text-xs font-semibold text-zinc-300 font-sans">{currentDay.focus}</span>
          </div>
          <button 
            onClick={handleResetDay}
            className="p-2 rounded-lg bg-zinc-900/80 border border-zinc-800 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700 transition"
            title="Reset active day"
          >
            <RefreshCw className="w-3 h-3" />
          </button>
        </div>



        {/* 4.4 EXERCISE HUD & NAVIGATION */}
        <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-4 flex flex-col gap-3">
          
          <div className="flex justify-between items-center gap-3">
            <button
              disabled={activeExerciseIndex === 0}
              onClick={() => setActiveExerciseIndex(prev => prev - 1)}
              className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 disabled:opacity-30 transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            <div className="text-center flex-grow">
              <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase">
                EXERCISE {activeExerciseIndex + 1} OF {currentDay.exercises.length}
              </span>
              <h2 className="text-base font-bold text-zinc-200 mt-0.5 tracking-tight line-clamp-1 leading-snug">
                {activeExercise.name}
              </h2>
            </div>

            <button
              disabled={activeExerciseIndex === currentDay.exercises.length - 1}
              onClick={() => setActiveExerciseIndex(prev => prev + 1)}
              className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 disabled:opacity-30 transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* METRIC GRID */}
          <div className="grid grid-cols-4 gap-2 bg-zinc-950/60 p-2.5 rounded-xl border border-zinc-900">
            <div className="flex flex-col items-center justify-center p-1.5 bg-zinc-900/40 rounded-lg">
              <span className="text-[8px] font-mono text-zinc-500 tracking-wider uppercase">SETS</span>
              <span className="text-sm font-bold text-zinc-200 font-mono mt-0.5">{activeExercise.sets}</span>
            </div>
            <div className="flex flex-col items-center justify-center p-1.5 bg-zinc-900/40 rounded-lg">
              <span className="text-[8px] font-mono text-zinc-500 tracking-wider uppercase">REPS</span>
              <span className="text-sm font-bold text-zinc-200 font-mono mt-0.5">{activeExercise.reps}</span>
            </div>
            <div className="flex flex-col items-center justify-center p-1.5 bg-zinc-900/40 rounded-lg">
              <span className="text-[8px] font-mono text-zinc-500 tracking-wider uppercase">TARGET</span>
              <span className="text-[11px] font-bold text-emerald-400 mt-1 font-mono tracking-tighter">{activeExercise.rir}</span>
            </div>
            <div className="flex flex-col items-center justify-center p-1.5 bg-zinc-900/40 rounded-lg">
              <span className="text-[8px] font-mono text-zinc-500 tracking-wider uppercase">REST</span>
              <span className="text-sm font-bold text-zinc-200 font-mono mt-0.5">{activeExercise.rest}s</span>
            </div>
          </div>

          {/* 4.5 SCIENTIFIC CUES BOX */}
          <div className="bg-emerald-950/10 border border-emerald-900/20 rounded-xl p-3 flex gap-2.5 items-start">
            <Info className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
            <div>
              <span className="text-[9px] font-mono text-emerald-500 tracking-wider uppercase block font-semibold">Movement Cue & Breathing</span>
              <p className="text-xs text-zinc-300 leading-relaxed font-sans mt-0.5">
                {activeExercise.cue}
              </p>
            </div>
          </div>

          {/* VIDEO GUIDE BUTTON & COLLAPSIBLE VIDEO */}
          <div className="flex flex-col gap-2">
            {/* Toggle button */}
            <button
              onClick={() => setShowVideo(!showVideo)}
              className={`w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-mono font-bold transition-all duration-300 ${
                showVideo
                  ? "bg-emerald-950/20 border-emerald-800/50 text-emerald-400"
                  : "bg-zinc-950 border-zinc-800 text-zinc-300 hover:text-zinc-100 hover:border-zinc-700"
              }`}
            >
              <Play className={`w-3 h-3 ${ showVideo ? "fill-emerald-500 text-emerald-500" : "text-emerald-500 fill-emerald-500/20" }`} />
              <span>{showVideo ? "HIDE FORM VIDEO" : "WATCH FORM VIDEO"}</span>
            </button>

            {/* Collapsible inline YouTube search-list embed — never shows "unavailable" */}
            {showVideo && (
              <div className="flex flex-col rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 shadow-[0_0_20px_rgba(0,0,0,0.6)]">
                {/* Label bar */}
                <div className="flex items-center justify-between px-3 py-2 bg-zinc-900/80 border-b border-zinc-800">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-[9px] font-mono tracking-widest text-zinc-400 uppercase">
                      Form Guide — {activeExercise.name}
                    </span>
                  </div>
                  {/* Open on YouTube fallback */}
                  <a
                    href={`https://www.youtube.com/results?search_query=${encodeURIComponent(activeExercise.name + " proper form tutorial hypertrophy")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[9px] font-mono text-zinc-500 hover:text-zinc-200 underline transition"
                  >
                    Open on YouTube ↗
                  </a>
                </div>

                {/* YouTube search-list embed — always shows results, never blocked */}
                <div className="relative w-full aspect-video">
                  <iframe
                    key={activeExercise.name}
                    src={`https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(activeExercise.name + " proper form tutorial")}&autoplay=1&mute=1`}
                    title={`${activeExercise.name} Form Demo`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
              </div>
            )}
          </div>

        </div>

        {/* 4.6 INTERACTIVE SET TRACKER TABLE */}
        <div className="flex flex-col gap-2.5">
          <div className="flex justify-between items-center px-1">
            <span className="text-xs font-mono font-bold tracking-wider text-zinc-400">SET PERFORMANCE LOG</span>
            <span className="text-[9px] font-mono text-zinc-500">Tap circle to complete set & start rest</span>
          </div>

          <div className="flex flex-col gap-2">
            {Array.from({ length: activeExercise.sets }).map((_, setIdx) => {
              const key = `${selectedDay}_${activeExerciseIndex}_${setIdx}`;
              const isChecked = !!checkedSets[key];
              const loggedWeight = loggedWeights[key] !== undefined ? loggedWeights[key] : activeExercise.defaultWeight;
              const targetRepText = activeExercise.reps;
              const parsedTargetRep = parseInt(targetRepText.split("–")[0], 10) || 10;
              const loggedRep = loggedReps[key] !== undefined ? loggedReps[key] : parsedTargetRep;

              return (
                <div 
                  key={setIdx}
                  className={`flex items-center justify-between p-3 rounded-xl border transition-all duration-300 ${
                    isChecked 
                      ? "bg-emerald-950/10 border-emerald-500/30 text-zinc-200" 
                      : "bg-zinc-900/20 border-zinc-900/60 text-zinc-400 hover:border-zinc-800"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-mono font-bold border ${
                      isChecked
                        ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400"
                        : "bg-zinc-950 border-zinc-800 text-zinc-500"
                    }`}>
                      {setIdx + 1}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-zinc-300 block">SET {setIdx + 1}</span>
                      <span className="text-[9px] font-mono text-zinc-500 uppercase">Target: {activeExercise.reps} reps</span>
                    </div>
                  </div>

                  {/* Log Inputs */}
                  <div className="flex items-center gap-4">
                    {/* Weight Control */}
                    <div className="flex flex-col items-center">
                      <span className="text-[8px] font-mono text-zinc-500 uppercase mb-0.5">WEIGHT</span>
                      <div className="flex items-center gap-1 bg-zinc-950 rounded-lg border border-zinc-900 p-0.5">
                        <button
                          disabled={isChecked}
                          onClick={() => handleWeightChange(setIdx, -2.5)}
                          className="p-1 text-zinc-500 hover:text-zinc-300 disabled:opacity-30"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-mono font-bold text-zinc-300 px-1 w-10 text-center">
                          {loggedWeight}
                          <span className="text-[9px] font-normal text-zinc-500 ml-0.5">kg</span>
                        </span>
                        <button
                          disabled={isChecked}
                          onClick={() => handleWeightChange(setIdx, 2.5)}
                          className="p-1 text-zinc-500 hover:text-zinc-300 disabled:opacity-30"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    {/* Reps Control */}
                    <div className="flex flex-col items-center">
                      <span className="text-[8px] font-mono text-zinc-500 uppercase mb-0.5">REPS</span>
                      <div className="flex items-center gap-1 bg-zinc-950 rounded-lg border border-zinc-900 p-0.5">
                        <button
                          disabled={isChecked}
                          onClick={() => handleRepsChange(setIdx, -1)}
                          className="p-1 text-zinc-500 hover:text-zinc-300 disabled:opacity-30"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-mono font-bold text-zinc-300 px-1 w-6 text-center">
                          {loggedRep}
                        </span>
                        <button
                          disabled={isChecked}
                          onClick={() => handleRepsChange(setIdx, 1)}
                          className="p-1 text-zinc-500 hover:text-zinc-300 disabled:opacity-30"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    {/* Status Circle Button */}
                    <button
                      onClick={() => handleToggleSet(setIdx)}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 ${
                        isChecked
                          ? "bg-emerald-500 text-zinc-950 hover:bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.3)]"
                          : "bg-zinc-900 hover:bg-zinc-800 text-zinc-400 border border-zinc-850 hover:border-zinc-700"
                      }`}
                    >
                      {isChecked ? (
                        <Check className="w-5 h-5 stroke-[3]" />
                      ) : (
                        <div className="w-2.5 h-2.5 rounded-full border border-zinc-500" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4.7 QUICK SESSION OVERVIEW */}
        <div className="mt-2 flex flex-col gap-2">
          <span className="text-xs font-mono font-bold tracking-wider text-zinc-400 px-1">WORKOUT ROUTINE ROADMAP</span>
          <div className="flex flex-col gap-1.5">
            {currentDay.exercises.map((ex, idx) => {
              let exerciseCompleted = true;
              for (let s = 0; s < ex.sets; s++) {
                if (!checkedSets[`${selectedDay}_${idx}_${s}`]) {
                  exerciseCompleted = false;
                  break;
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => setActiveExerciseIndex(idx)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-left transition ${
                    activeExerciseIndex === idx
                      ? "bg-zinc-900/60 border-zinc-800 text-zinc-200"
                      : "bg-transparent border-transparent text-zinc-500 hover:text-zinc-400"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {exerciseCompleted ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    ) : (
                      <span className="w-4 h-4 rounded-full border border-zinc-800 flex items-center justify-center text-[8px] font-mono text-zinc-600">
                        {idx + 1}
                      </span>
                    )}
                    <div>
                      <span className={`text-xs font-medium block ${activeExerciseIndex === idx ? "text-zinc-200" : "text-zinc-400"}`}>
                        {ex.name}
                      </span>
                      <span className="text-[9px] font-mono text-zinc-500 uppercase">{ex.sets} sets • {ex.reps} reps • {ex.target}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-zinc-600" />
                </button>
              );
            })}
          </div>
        </div>

        {/* 4.8 SCIENCE PROTOCOL CORNER */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-4 mt-2 flex flex-col gap-2">
          <div className="flex items-center gap-1.5 text-zinc-400">
            <Zap className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-[10px] font-mono tracking-wider font-bold uppercase">Evidence-Based Hypertrophy Parameters</span>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-1.5 text-[11px] text-zinc-400 leading-normal font-sans">
            <div className="flex flex-col bg-zinc-900/30 p-2 rounded-xl border border-zinc-900">
              <span className="text-[8px] font-mono text-emerald-500 uppercase font-semibold">V-TAPER GOLDEN RATIO</span>
              <p className="mt-1 text-zinc-300">Aim for a shoulder-to-waist circumference ratio of 1.618. Prioritize lat width and lateral delts to broaden the top width.</p>
            </div>
            <div className="flex flex-col bg-zinc-900/30 p-2 rounded-xl border border-zinc-900">
              <span className="text-[8px] font-mono text-emerald-500 uppercase font-semibold">MECHANICAL TENSION & RIR</span>
              <p className="mt-1 text-zinc-300">Mechanical tension is the main driver. Working at 1–2 RIR (Reps in Reserve) maximizes motor unit recruitment safely.</p>
            </div>
          </div>
        </div>

      </main>

      {/* 4.9 BOTTOM REST TIMER / OVERLAY */}
      {timerSeconds > 0 && (
        <div className="sticky bottom-0 left-0 right-0 bg-zinc-950/95 backdrop-blur-md border-t border-zinc-900 p-4 z-40 flex items-center justify-between shadow-[0_-10px_20px_rgba(0,0,0,0.4)]">
          <div className="flex items-center gap-3">
            
            {/* Visual Circular Timer countdown representation */}
            <div className="relative w-11 h-11 flex items-center justify-center">
              <svg className="absolute w-full h-full transform -rotate-90">
                <circle
                  cx="22"
                  cy="22"
                  r="19"
                  className="stroke-zinc-800"
                  strokeWidth="3.5"
                  fill="transparent"
                />
                <circle
                  cx="22"
                  cy="22"
                  r="19"
                  className="stroke-emerald-500 transition-all duration-300"
                  strokeWidth="3.5"
                  fill="transparent"
                  strokeDasharray={119.38}
                  strokeDashoffset={119.38 - (119.38 * timerSeconds) / timerTotal}
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-xs font-mono font-bold text-zinc-200 z-10">
                {timerSeconds}s
              </span>
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <Timer className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase font-semibold">ATP RECOVERY WINDOW</span>
              </div>
              <p className="text-[11px] text-zinc-300 font-medium line-clamp-1 mt-0.5">
                Resting: {timerExerciseName}
              </p>
            </div>
          </div>

          {/* Timer Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleAddTimerTime(30)}
              className="px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-[10px] font-mono font-bold text-zinc-300 hover:text-zinc-100 hover:border-zinc-700 transition"
              title="Add 30 seconds"
            >
              +30S
            </button>
            
            {timerActive ? (
              <button
                onClick={handlePauseTimer}
                className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-zinc-100 transition"
                title="Pause"
              >
                <Pause className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleResumeTimer}
                className="p-2 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/30 transition"
                title="Resume"
              >
                <Play className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={handleSkipTimer}
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-750 transition"
              title="Skip"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
