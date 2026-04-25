import { useState, useEffect, useRef } from "react";
import { PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600&display=swap');`;

const styles = `
  ${FONTS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #07080f; }
  .app {
    min-height: 100vh;
    background: #07080f;
    color: #e8e0d5;
    font-family: 'DM Sans', sans-serif;
    position: relative;
    overflow-x: hidden;
  }
  .app::before {
    content: '';
    position: fixed;
    top: -40%; left: -20%;
    width: 80%; height: 80%;
    background: radial-gradient(ellipse, rgba(220,38,38,0.07) 0%, transparent 65%);
    pointer-events: none; z-index: 0;
  }
  .app::after {
    content: '';
    position: fixed;
    bottom: -30%; right: -10%;
    width: 60%; height: 60%;
    background: radial-gradient(ellipse, rgba(59,130,246,0.06) 0%, transparent 65%);
    pointer-events: none; z-index: 0;
  }
  .header {
    text-align: center;
    padding: 52px 24px 36px;
    position: relative; z-index: 1;
    border-bottom: 1px solid rgba(255,255,255,0.05);
  }
  .header-pulse {
    display: inline-flex; align-items: center; gap: 10px;
    background: rgba(220,38,38,0.1);
    border: 1px solid rgba(220,38,38,0.25);
    border-radius: 100px; padding: 6px 16px;
    font-size: 12px; letter-spacing: 2px; text-transform: uppercase;
    color: #f87171; margin-bottom: 20px;
  }
  .pulse-dot {
    width: 7px; height: 7px;
    background: #ef4444; border-radius: 50%;
    animation: pulse 1.5s infinite;
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.8); }
  }
  h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(32px, 6vw, 64px);
    font-weight: 900; line-height: 1.05;
    color: #f5f0e8; letter-spacing: -1px;
  }
  h1 span { color: #ef4444; }
  .subtitle { margin-top: 12px; color: rgba(232,224,213,0.5); font-size: 15px; font-weight: 300; }
  .disclaimer {
    margin-top: 14px; display: inline-block;
    background: rgba(251,191,36,0.08);
    border: 1px solid rgba(251,191,36,0.2);
    border-radius: 8px; padding: 7px 16px;
    font-size: 11px; color: #fbbf24; letter-spacing: 0.3px;
  }
  .ai-badge {
    display: inline-flex; align-items: center; gap: 6px;
    background: rgba(139,92,246,0.1);
    border: 1px solid rgba(139,92,246,0.3);
    border-radius: 100px; padding: 5px 14px;
    font-size: 11px; color: #a78bfa; letter-spacing: 1.5px;
    text-transform: uppercase; margin-top: 10px; margin-left: 8px;
  }
  .main { max-width: 960px; margin: 0 auto; padding: 40px 20px 80px; position: relative; z-index: 1; }
  .form-section { margin-bottom: 36px; }
  .section-label {
    font-size: 10px; letter-spacing: 3px; text-transform: uppercase;
    color: rgba(232,224,213,0.35); margin-bottom: 16px;
    display: flex; align-items: center; gap: 10px;
  }
  .section-label::after { content: ''; flex: 1; height: 1px; background: rgba(255,255,255,0.06); }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 14px; }
  @media (max-width: 600px) { .grid-2, .grid-3 { grid-template-columns: 1fr; } }
  .field { display: flex; flex-direction: column; gap: 7px; }
  label { font-size: 12px; color: rgba(232,224,213,0.55); letter-spacing: 0.5px; font-weight: 500; }
  input, select {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.09);
    border-radius: 10px; padding: 11px 14px;
    color: #e8e0d5; font-family: 'DM Sans', sans-serif;
    font-size: 14px; transition: border-color 0.2s, background 0.2s;
    outline: none; width: 100%;
  }
  input:focus, select:focus {
    border-color: rgba(239,68,68,0.45);
    background: rgba(239,68,68,0.04);
  }
  select option { background: #1a1e2e; color: #e8e0d5; }
  .toggle-group { display: flex; gap: 8px; flex-wrap: wrap; }
  .toggle-btn {
    padding: 8px 16px; border-radius: 100px;
    border: 1px solid rgba(255,255,255,0.1);
    background: transparent; color: rgba(232,224,213,0.5);
    font-family: 'DM Sans', sans-serif; font-size: 13px;
    cursor: pointer; transition: all 0.18s;
  }
  .toggle-btn.active {
    background: rgba(239,68,68,0.15);
    border-color: rgba(239,68,68,0.4); color: #fca5a5;
  }
  .analyze-btn {
    width: 100%; padding: 16px;
    background: linear-gradient(135deg, #dc2626, #b91c1c);
    border: none; border-radius: 12px; color: white;
    font-family: 'Playfair Display', serif; font-size: 18px;
    font-weight: 700; cursor: pointer; transition: all 0.2s;
    margin-top: 10px; box-shadow: 0 8px 30px rgba(220,38,38,0.25);
  }
  .analyze-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 40px rgba(220,38,38,0.35); }
  .analyze-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

  /* RESULTS */
  .results { margin-top: 50px; animation: fadeUp 0.5s ease; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

  .risk-hero {
    background: linear-gradient(135deg, rgba(220,38,38,0.1), rgba(15,10,20,0.5));
    border: 1px solid rgba(220,38,38,0.2);
    border-radius: 20px; padding: 36px; margin-bottom: 28px;
    display: grid; grid-template-columns: 1fr 1fr; gap: 32px; align-items: center;
  }
  @media (max-width: 600px) { .risk-hero { grid-template-columns: 1fr; } }
  .risk-score-label { font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: rgba(232,224,213,0.4); margin-bottom: 8px; }
  .risk-score-value {
    font-family: 'Playfair Display', serif;
    font-size: 72px; font-weight: 900; line-height: 1; margin-bottom: 8px;
  }
  .risk-score-value.low { color: #4ade80; }
  .risk-score-value.moderate { color: #fbbf24; }
  .risk-score-value.high { color: #f97316; }
  .risk-score-value.critical { color: #ef4444; }
  .risk-badge {
    display: inline-block; padding: 4px 14px; border-radius: 100px;
    font-size: 12px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase;
  }
  .risk-badge.low { background: rgba(74,222,128,0.12); color: #4ade80; border: 1px solid rgba(74,222,128,0.25); }
  .risk-badge.moderate { background: rgba(251,191,36,0.12); color: #fbbf24; border: 1px solid rgba(251,191,36,0.25); }
  .risk-badge.high { background: rgba(249,115,22,0.12); color: #f97316; border: 1px solid rgba(249,115,22,0.25); }
  .risk-badge.critical { background: rgba(239,68,68,0.12); color: #ef4444; border: 1px solid rgba(239,68,68,0.25); }
  .age-info { margin-top: 18px; }
  .age-item { display: flex; gap: 12px; align-items: baseline; margin-bottom: 10px; }
  .age-item-label { font-size: 12px; color: rgba(232,224,213,0.45); min-width: 140px; }
  .age-item-value { font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 700; color: #e8e0d5; }
  .age-item-value small { font-family: 'DM Sans', sans-serif; font-size: 12px; color: rgba(232,224,213,0.4); margin-left: 4px; }

  .cards-row { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-bottom: 24px; }
  @media (max-width: 600px) { .cards-row { grid-template-columns: 1fr; } }
  .card {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 16px; padding: 24px;
  }
  .card-title {
    font-size: 11px; letter-spacing: 2.5px; text-transform: uppercase;
    color: rgba(232,224,213,0.35); margin-bottom: 18px;
  }
  .factor-bar { margin-bottom: 14px; }
  .factor-header { display: flex; justify-content: space-between; margin-bottom: 6px; }
  .factor-name { font-size: 13px; color: rgba(232,224,213,0.75); }
  .factor-pct { font-size: 12px; font-weight: 600; }
  .bar-track { height: 6px; background: rgba(255,255,255,0.07); border-radius: 100px; overflow: hidden; }
  .bar-fill { height: 100%; border-radius: 100px; transition: width 1s ease; }
  .full-card { border-radius: 16px; border: 1px solid rgba(255,255,255,0.07); padding: 24px; margin-bottom: 24px; background: rgba(255,255,255,0.02); }
  .food-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  @media (max-width: 480px) { .food-grid { grid-template-columns: 1fr; } }
  .food-item {
    background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07);
    border-radius: 12px; padding: 14px; display: flex; align-items: flex-start; gap: 12px;
  }
  .food-emoji { font-size: 26px; line-height: 1; }
  .food-name { font-size: 14px; font-weight: 500; color: #e8e0d5; margin-bottom: 3px; }
  .food-desc { font-size: 11px; color: rgba(232,224,213,0.4); line-height: 1.4; }
  .food-avoid { border-color: rgba(239,68,68,0.15); background: rgba(239,68,68,0.04); }
  .food-good { border-color: rgba(74,222,128,0.15); background: rgba(74,222,128,0.04); }
  .tip-item { display: flex; gap: 14px; padding: 14px 0; border-bottom: 1px solid rgba(255,255,255,0.05); align-items: flex-start; }
  .tip-item:last-child { border-bottom: none; }
  .tip-icon { font-size: 20px; min-width: 28px; text-align: center; margin-top: 2px; }
  .tip-title { font-size: 13px; font-weight: 600; color: #e8e0d5; margin-bottom: 3px; }
  .tip-body { font-size: 12px; color: rgba(232,224,213,0.45); line-height: 1.5; }

  /* ===== AI PANEL ===== */
  .ai-panel {
    border-radius: 20px;
    border: 1px solid rgba(139,92,246,0.3);
    background: linear-gradient(135deg, rgba(139,92,246,0.05), rgba(59,130,246,0.05));
    padding: 28px;
    margin-bottom: 24px;
    position: relative;
    overflow: hidden;
  }
  .ai-panel::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, rgba(139,92,246,0.5), transparent);
  }
  .ai-panel-header {
    display: flex; align-items: center; gap: 12px; margin-bottom: 20px;
  }
  .ai-icon {
    width: 38px; height: 38px; border-radius: 10px;
    background: linear-gradient(135deg, #7c3aed, #3b82f6);
    display: flex; align-items: center; justify-content: center;
    font-size: 18px; flex-shrink: 0;
  }
  .ai-panel-title { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; color: #f5f0e8; }
  .ai-panel-sub { font-size: 12px; color: rgba(139,92,246,0.8); margin-top: 2px; }
  .ai-content {
    font-size: 14px; line-height: 1.8; color: rgba(232,224,213,0.85);
    white-space: pre-wrap;
  }
  .ai-loading {
    display: flex; align-items: center; gap: 10px;
    color: rgba(139,92,246,0.8); font-size: 13px;
  }
  .ai-spinner {
    width: 18px; height: 18px; border-radius: 50%;
    border: 2px solid rgba(139,92,246,0.2);
    border-top-color: #7c3aed;
    animation: spin 0.8s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .ai-dots span {
    display: inline-block; width: 5px; height: 5px;
    border-radius: 50%; background: #7c3aed; margin: 0 2px;
    animation: dot-bounce 1.2s infinite;
  }
  .ai-dots span:nth-child(2) { animation-delay: 0.2s; }
  .ai-dots span:nth-child(3) { animation-delay: 0.4s; }
  @keyframes dot-bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-6px)} }

  /* ===== CHAT ===== */
  .chat-panel {
    border-radius: 20px;
    border: 1px solid rgba(139,92,246,0.2);
    background: rgba(10,8,20,0.6);
    margin-bottom: 24px;
    overflow: hidden;
  }
  .chat-header {
    padding: 18px 24px;
    border-bottom: 1px solid rgba(255,255,255,0.06);
    display: flex; align-items: center; gap: 10px;
  }
  .chat-header-icon { font-size: 18px; }
  .chat-header-title { font-size: 14px; font-weight: 600; color: #e8e0d5; }
  .chat-header-sub { font-size: 11px; color: rgba(139,92,246,0.7); margin-top: 1px; }
  .chat-messages {
    max-height: 380px; overflow-y: auto;
    padding: 20px 24px; display: flex; flex-direction: column; gap: 16px;
    scrollbar-width: thin; scrollbar-color: rgba(139,92,246,0.2) transparent;
  }
  .chat-msg { display: flex; gap: 12px; align-items: flex-start; }
  .chat-msg.user { flex-direction: row-reverse; }
  .chat-avatar {
    width: 30px; height: 30px; border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 14px; flex-shrink: 0;
  }
  .chat-avatar.ai { background: linear-gradient(135deg, #7c3aed, #3b82f6); }
  .chat-avatar.user { background: rgba(239,68,68,0.2); border: 1px solid rgba(239,68,68,0.3); }
  .chat-bubble {
    max-width: 80%; padding: 12px 16px;
    border-radius: 14px; font-size: 13px; line-height: 1.65;
  }
  .chat-bubble.ai {
    background: rgba(139,92,246,0.08);
    border: 1px solid rgba(139,92,246,0.15);
    color: rgba(232,224,213,0.88);
    border-top-left-radius: 4px;
    white-space: pre-wrap;
  }
  .chat-bubble.user {
    background: rgba(239,68,68,0.1);
    border: 1px solid rgba(239,68,68,0.2);
    color: rgba(232,224,213,0.88);
    border-top-right-radius: 4px;
  }
  .chat-input-row {
    padding: 16px 24px;
    border-top: 1px solid rgba(255,255,255,0.06);
    display: flex; gap: 10px;
  }
  .chat-input {
    flex: 1; background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.09);
    border-radius: 10px; padding: 10px 14px;
    color: #e8e0d5; font-family: 'DM Sans', sans-serif;
    font-size: 13px; outline: none; resize: none;
    transition: border-color 0.2s;
  }
  .chat-input:focus { border-color: rgba(139,92,246,0.4); }
  .chat-send-btn {
    padding: 10px 20px; border-radius: 10px;
    background: linear-gradient(135deg, #7c3aed, #4f46e5);
    border: none; color: white; font-family: 'DM Sans', sans-serif;
    font-size: 13px; font-weight: 600; cursor: pointer;
    transition: all 0.2s; white-space: nowrap;
  }
  .chat-send-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(124,58,237,0.3); }
  .chat-send-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
  .suggested-qs {
    padding: 0 24px 16px;
    display: flex; flex-wrap: wrap; gap: 8px;
  }
  .suggested-q {
    padding: 6px 12px; border-radius: 100px;
    border: 1px solid rgba(139,92,246,0.2);
    background: rgba(139,92,246,0.05);
    color: rgba(139,92,246,0.8); font-size: 11px;
    cursor: pointer; transition: all 0.15s;
    font-family: 'DM Sans', sans-serif;
  }
  .suggested-q:hover {
    background: rgba(139,92,246,0.12);
    border-color: rgba(139,92,246,0.4); color: #a78bfa;
  }
`;

// ─── risk scoring (same as original) ───
function computeRisk(data) {
  let score = 0;
  const factors = [];
  const age = parseInt(data.age) || 50;
  const systolic = parseInt(data.systolic) || 120;
  const diastolic = parseInt(data.diastolic) || 80;
  const bmi = parseFloat(data.bmi) || 22;

  const ageFactor = age < 40 ? 5 : age < 50 ? 15 : age < 60 ? 28 : age < 70 ? 45 : 62;
  factors.push({ name: "Age", value: ageFactor, color: "#60a5fa" }); score += ageFactor;

  const bpScore = systolic < 120 ? 5 : systolic < 130 ? 12 : systolic < 140 ? 22 : systolic < 160 ? 38 : 55;
  factors.push({ name: "Blood Pressure", value: bpScore, color: "#f87171" }); score += bpScore;

  const bmiScore = bmi < 18.5 ? 12 : bmi < 25 ? 3 : bmi < 30 ? 14 : bmi < 35 ? 28 : 42;
  factors.push({ name: "BMI / Weight", value: bmiScore, color: "#fb923c" }); score += bmiScore;

  const smokingMap = { none: 0, former: 10, occasional: 20, heavy: 40 };
  const sScore = smokingMap[data.smoking] || 0;
  if (sScore > 0) factors.push({ name: "Smoking", value: sScore, color: "#a78bfa" }); score += sScore;

  const exerciseMap = { daily: 0, "3x/week": 5, rarely: 20, never: 35 };
  const eScore = exerciseMap[data.exercise] || 0;
  if (eScore > 0) factors.push({ name: "Low Exercise", value: eScore, color: "#34d399" }); score += eScore;

  const dietMap = { healthy: 0, average: 10, poor: 25, "fast-food": 40 };
  const dScore = dietMap[data.diet] || 0;
  if (dScore > 0) factors.push({ name: "Poor Diet", value: dScore, color: "#fbbf24" }); score += dScore;

  if (data.diabetes) { score += 25; factors.push({ name: "Diabetes", value: 25, color: "#e879f9" }); }
  if (data.hypertension) { score += 20; factors.push({ name: "Hypertension", value: 20, color: "#f87171" }); }
  if (data.familyHistory) { score += 18; factors.push({ name: "Family History", value: 18, color: "#94a3b8" }); }
  if (data.prevHeart) { score += 35; factors.push({ name: "Previous Heart Event", value: 35, color: "#ef4444" }); }

  const normalized = Math.min(Math.round(score / 3.5), 99);
  const max = Math.max(...factors.map(f => f.value));
  return {
    score: normalized, rawScore: score,
    factors: factors.sort((a, b) => b.value - a.value).map(f => ({ ...f, pct: Math.round((f.value / max) * 100) })),
    age, systolic, bmi,
  };
}

function getLevel(score) {
  if (score < 25) return "low";
  if (score < 50) return "moderate";
  if (score < 75) return "high";
  return "critical";
}

function getLifeExpectancy(result, sex) {
  const base = sex === "female" ? 82 : 76;
  const reduction = (result.rawScore / 400) * 20;
  const expected = Math.max(base - reduction, 45);
  return { expected: Math.round(expected), healthy: base + 4, yearsLost: Math.round(Math.max(0, base - expected)) };
}

function getSurvivalCurve(result, age) {
  const level = getLevel(result.score);
  const decay = { low: 0.008, moderate: 0.018, high: 0.032, critical: 0.052 }[level];
  return Array.from({ length: 11 }, (_, i) => ({
    age: age + i * 5,
    survival: Math.round(Math.max(0, 100 * Math.exp(-decay * i * 5)))
  }));
}

const GOOD_FOODS = [
  { emoji: "🫐", name: "Blueberries", desc: "Rich in antioxidants, reduce inflammation & blood pressure" },
  { emoji: "🐟", name: "Fatty Fish", desc: "Omega-3s lower triglycerides and reduce heart failure risk" },
  { emoji: "🥬", name: "Leafy Greens", desc: "Nitrates in spinach/kale help dilate blood vessels" },
  { emoji: "🥑", name: "Avocado", desc: "Monounsaturated fats improve cholesterol profile" },
  { emoji: "🫘", name: "Legumes", desc: "High fiber lowers LDL, reduces cardiovascular events" },
  { emoji: "🌰", name: "Walnuts", desc: "Plant-based omega-3s and polyphenols support heart health" },
];
const BAD_FOODS = [
  { emoji: "🧂", name: "High-Sodium Foods", desc: "Salt raises blood pressure, worsens fluid retention" },
  { emoji: "🍔", name: "Processed Meats", desc: "Saturated fats and sodium accelerate arterial damage" },
  { emoji: "🥤", name: "Sugary Drinks", desc: "Spike insulin, raise triglycerides, contribute to obesity" },
  { emoji: "🧈", name: "Trans Fats", desc: "Raise LDL, lower HDL — worst fat for the heart" },
  { emoji: "🍟", name: "Fried Foods", desc: "Oxidized oils cause arterial inflammation" },
  { emoji: "🍺", name: "Excess Alcohol", desc: "Weakens heart muscle (cardiomyopathy) over time" },
];
const LIFESTYLE_TIPS = [
  { icon: "🚶", title: "30-min walk daily", body: "Even moderate walking reduces heart failure risk by 35% over 10 years." },
  { icon: "😴", title: "7–9 hours of sleep", body: "Sleep deprivation raises cortisol and blood pressure chronically." },
  { icon: "🧘", title: "Stress management", body: "Chronic stress raises adrenaline, inflaming coronary arteries." },
  { icon: "💊", title: "Medication adherence", body: "If prescribed BP or cholesterol meds — consistency is critical." },
  { icon: "🚭", title: "Quit smoking", body: "Within 1 year of quitting, heart disease risk drops by 50%." },
  { icon: "⚖️", title: "Weight management", body: "Losing just 5–10% body weight significantly improves cardiac function." },
];

// ─── CardioAI Engine (Groq) ───
async function callCardioAI(messages, systemPrompt) {
  try {
    const groqMessages = [
      { role: "system", content: systemPrompt },
      ...messages
    ];
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        max_tokens: 1000,
        messages: groqMessages,
      }),
    });
    if (!response.ok) {
      const err = await response.json();
      console.error("API Error:", err);
      return "Error: " + (err?.error?.message || "API call failed. Check your API key.");
    }
    const data = await response.json();
    return data.choices?.[0]?.message?.content || "Sorry, I could not generate a response.";
  } catch (e) {
    console.error("Fetch error:", e);
    return "Network error: " + e.message + " — Check browser console (F12) for details.";
  }
}

function buildProfileSummary(form, result, level) {
  const conditions = [
    form.diabetes && "diabetes",
    form.hypertension && "hypertension",
    form.familyHistory && "family history of heart disease",
    form.prevHeart && "previous heart event",
  ].filter(Boolean);

  return `
Patient Profile:
- Age: ${form.age}, Sex: ${form.sex}
- BMI: ${result.bmi} (Weight: ${form.weight}kg, Height: ${form.height}cm)
- Blood Pressure: ${form.systolic}/${form.diastolic} mmHg
- Smoking: ${form.smoking}, Exercise: ${form.exercise}, Diet: ${form.diet}
- Medical conditions: ${conditions.length ? conditions.join(", ") : "none reported"}
- Calculated Risk Score: ${result.score}% (${level} risk)
- Top risk factors: ${result.factors.slice(0, 3).map(f => f.name).join(", ")}
`.trim();
}

// ─── AI Analysis Panel ───
function AIAnalysisPanel({ form, result, level }) {
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const profile = buildProfileSummary(form, result, level);
    const systemPrompt = `You are a knowledgeable cardiovascular health educator. You provide clear, empathetic, and actionable heart health insights based on patient profiles. You always remind users this is educational only and not medical advice. Be warm, direct, and specific — avoid generic advice. Format your response in clean readable paragraphs (no markdown headers or bullet points, just flowing text). Keep it under 250 words.`;
    const userMsg = `Based on this patient profile, provide a personalized cardiovascular health assessment. Focus on their specific risk factors, what they mean practically, and 2-3 concrete first steps they should take:\n\n${profile}`;

    callCardioAI([{ role: "user", content: userMsg }], systemPrompt)
      .then(text => { setAnalysis(text); setLoading(false); })
      .catch(() => { setAnalysis("Unable to load AI analysis. Please try again."); setLoading(false); });
  }, []);

  return (
    <div className="ai-panel">
      <div className="ai-panel-header">
        <div className="ai-icon">🤖</div>
        <div>
          <div className="ai-panel-title">CardioAI Analysis</div>
          <div className="ai-panel-sub">Personalized assessment by CardioAI Engine v1.0</div>
        </div>
      </div>
      {loading ? (
        <div className="ai-loading">
          <div className="ai-spinner" />
          <span>CardioAI is analyzing your health profile</span>
          <div className="ai-dots"><span /><span /><span /></div>
        </div>
      ) : (
        <div className="ai-content">{analysis}</div>
      )}
    </div>
  );
}

// ─── Chat Panel ───
const SUGGESTED_QUESTIONS = [
  "What should I do first to lower my risk?",
  "How dangerous is my blood pressure level?",
  "Can I reverse my risk with lifestyle changes?",
  "What symptoms should I watch out for?",
];

function ChatPanel({ form, result, level }) {
  const profile = buildProfileSummary(form, result, level);
  const systemPrompt = `You are a compassionate cardiovascular health educator. You have access to this patient's health profile:\n\n${profile}\n\nAnswer their questions in a warm, clear, and specific way based on their profile. Always reference their actual numbers when relevant. Keep responses concise (2-4 sentences). Remind them occasionally that this is educational, not medical advice.`;

  const [messages, setMessages] = useState([
    { role: "ai", text: `Hi! I've analyzed your heart health profile. Your risk score is ${result.score}% (${level} risk). Feel free to ask me anything about your results, risk factors, or what steps you can take. I'm here to help!` }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const send = async (text) => {
    const q = text || input.trim();
    if (!q || loading) return;
    setInput("");
    const newMessages = [...messages, { role: "user", text: q }];
    setMessages(newMessages);
    setLoading(true);

    const apiMessages = newMessages
      .filter(m => m.role !== "ai" || newMessages.indexOf(m) > 0)
      .map(m => ({ role: m.role === "ai" ? "assistant" : "user", content: m.text }));

    try {
      const reply = await callCardioAI(apiMessages, systemPrompt);
      setMessages(prev => [...prev, { role: "ai", text: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "ai", text: "Sorry, I couldn't respond right now. Please try again." }]);
    }
    setLoading(false);
  };

  return (
    <div className="chat-panel">
      <div className="chat-header">
        <div className="chat-header-icon">💬</div>
        <div>
          <div className="chat-header-title">Ask CardioAI Assistant</div>
          <div className="chat-header-sub">CardioAI Engine v1.0 — ask anything about your results</div>
        </div>
      </div>
      <div className="chat-messages">
        {messages.map((m, i) => (
          <div key={i} className={`chat-msg ${m.role}`}>
            <div className={`chat-avatar ${m.role}`}>{m.role === "ai" ? "🤖" : "👤"}</div>
            <div className={`chat-bubble ${m.role}`}>{m.text}</div>
          </div>
        ))}
        {loading && (
          <div className="chat-msg ai">
            <div className="chat-avatar ai">🤖</div>
            <div className="chat-bubble ai">
              <div className="ai-dots"><span /><span /><span /></div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      <div className="suggested-qs">
        {SUGGESTED_QUESTIONS.map(q => (
          <button key={q} className="suggested-q" onClick={() => send(q)}>{q}</button>
        ))}
      </div>
      <div className="chat-input-row">
        <input
          className="chat-input"
          placeholder="Ask about your results, risk factors, next steps…"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && !e.shiftKey && send()}
        />
        <button className="chat-send-btn" onClick={() => send()} disabled={loading || !input.trim()}>
          Send →
        </button>
      </div>
    </div>
  );
}

// ─── Main App ───
export default function App() {
  const [form, setForm] = useState({
    age: "", sex: "male", weight: "", height: "",
    systolic: "", diastolic: "",
    smoking: "none", exercise: "3x/week", diet: "average",
    diabetes: false, hypertension: false, familyHistory: false, prevHeart: false,
  });
  const [result, setResult] = useState(null);
  const [bmi, setBmi] = useState(null);

  useEffect(() => {
    const w = parseFloat(form.weight), h = parseFloat(form.height) / 100;
    if (w > 0 && h > 0) setBmi((w / (h * h)).toFixed(1));
    else setBmi(null);
  }, [form.weight, form.height]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggle = (k) => setForm(f => ({ ...f, [k]: !f[k] }));

  const analyze = () => {
    const data = { ...form, bmi: bmi || 22 };
    setResult(computeRisk(data));
    setTimeout(() => document.getElementById("results")?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const level = result ? getLevel(result.score) : null;
  const lifeExp = result ? getLifeExpectancy(result, form.sex) : null;
  const survivalData = result ? getSurvivalCurve(result, parseInt(form.age) || 50) : [];
  const levelColors = { low: "#4ade80", moderate: "#fbbf24", high: "#f97316", critical: "#ef4444" };

  return (
    <div className="app">
      <style>{styles}</style>
      <header className="header">
        <div className="header-pulse"><span className="pulse-dot" />Cardiac Risk Analyzer</div>
        <h1>Heart <span>Failure</span><br />Risk Analysis</h1>
        <p className="subtitle">Personalized assessment based on your health profile</p>
        <div style={{ marginTop: 10 }}>
          <span className="disclaimer">⚠️ For educational purposes only — not a medical diagnosis.</span>
          <span className="ai-badge">✦ CardioAI Engine</span>
        </div>
      </header>

      <main className="main">
        {/* BASIC INFO */}
        <div className="form-section">
          <div className="section-label">Personal Information</div>
          <div className="grid-3">
            <div className="field"><label>Age</label><input type="number" placeholder="e.g. 45" value={form.age} onChange={e => set("age", e.target.value)} /></div>
            <div className="field"><label>Sex</label>
              <select value={form.sex} onChange={e => set("sex", e.target.value)}>
                <option value="male">Male</option><option value="female">Female</option>
              </select>
            </div>
            <div className="field"><label>Weight (kg)</label><input type="number" placeholder="e.g. 75" value={form.weight} onChange={e => set("weight", e.target.value)} /></div>
            <div className="field"><label>Height (cm)</label><input type="number" placeholder="e.g. 170" value={form.height} onChange={e => set("height", e.target.value)} /></div>
            <div className="field"><label>Systolic BP (mmHg)</label><input type="number" placeholder="e.g. 120" value={form.systolic} onChange={e => set("systolic", e.target.value)} /></div>
            <div className="field"><label>Diastolic BP (mmHg)</label><input type="number" placeholder="e.g. 80" value={form.diastolic} onChange={e => set("diastolic", e.target.value)} /></div>
          </div>
          {bmi && <p style={{ marginTop: 10, fontSize: 13, color: parseFloat(bmi) < 18.5 || parseFloat(bmi) >= 30 ? "#f97316" : "#4ade80" }}>
            📊 BMI: {bmi} — {parseFloat(bmi) < 18.5 ? "Underweight" : parseFloat(bmi) < 25 ? "Normal" : parseFloat(bmi) < 30 ? "Overweight" : "Obese"}
          </p>}
        </div>

        {/* LIFESTYLE */}
        <div className="form-section">
          <div className="section-label">Lifestyle Factors</div>
          <div className="grid-3">
            <div className="field"><label>Smoking</label>
              <select value={form.smoking} onChange={e => set("smoking", e.target.value)}>
                <option value="none">Non-smoker</option><option value="former">Former smoker</option>
                <option value="occasional">Occasional</option><option value="heavy">Heavy smoker</option>
              </select>
            </div>
            <div className="field"><label>Exercise frequency</label>
              <select value={form.exercise} onChange={e => set("exercise", e.target.value)}>
                <option value="daily">Daily</option><option value="3x/week">3x / week</option>
                <option value="rarely">Rarely</option><option value="never">Never</option>
              </select>
            </div>
            <div className="field"><label>Diet quality</label>
              <select value={form.diet} onChange={e => set("diet", e.target.value)}>
                <option value="healthy">Healthy / whole foods</option><option value="average">Average / mixed</option>
                <option value="poor">Poor / processed</option><option value="fast-food">Fast food / junk</option>
              </select>
            </div>
          </div>
        </div>

        {/* MEDICAL HISTORY */}
        <div className="form-section">
          <div className="section-label">Medical History</div>
          <div className="toggle-group">
            {[["diabetes","🩸 Diabetes"],["hypertension","💉 Hypertension"],["familyHistory","🧬 Family Heart History"],["prevHeart","❤️‍🩹 Previous Heart Event"]].map(([key, label]) => (
              <button key={key} className={`toggle-btn ${form[key] ? "active" : ""}`} onClick={() => toggle(key)}>{label}</button>
            ))}
          </div>
        </div>

        <button className="analyze-btn" onClick={analyze}>Analyze My Heart Risk →</button>

        {/* RESULTS */}
        {result && (
          <div className="results" id="results">
            <div style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "rgba(232,224,213,0.3)", marginBottom: 20, marginTop: 10 }}>— Your Results</div>

            {/* HERO */}
            <div className="risk-hero">
              <div>
                <div className="risk-score-label">Overall Risk Score</div>
                <div className={`risk-score-value ${level}`}>{result.score}<span style={{ fontSize: 28, fontFamily: "'DM Sans'" }}>%</span></div>
                <div className={`risk-badge ${level}`}>{level} risk</div>
                <p style={{ marginTop: 14, fontSize: 13, color: "rgba(232,224,213,0.5)", lineHeight: 1.6, maxWidth: 280 }}>
                  {level === "low" && "Your heart health indicators look good. Keep up your current habits and monitor regularly."}
                  {level === "moderate" && "Some risk factors present. Lifestyle improvements now can meaningfully reduce your long-term risk."}
                  {level === "high" && "Several significant risk factors detected. Medical consultation and lifestyle changes are strongly advised."}
                  {level === "critical" && "Multiple critical risk factors present. Please consult a cardiologist soon."}
                </p>
              </div>
              <div>
                <div className="age-info">
                  <div className="age-item">
                    <span className="age-item-label">Estimated Life Expectancy</span>
                    <span className="age-item-value" style={{ color: levelColors[level] }}>{lifeExp.expected}<small>yrs</small></span>
                  </div>
                  <div className="age-item">
                    <span className="age-item-label">Healthy Baseline</span>
                    <span className="age-item-value">{lifeExp.healthy}<small>yrs</small></span>
                  </div>
                  {lifeExp.yearsLost > 0 && (
                    <div className="age-item">
                      <span className="age-item-label">Potential Years Lost</span>
                      <span className="age-item-value" style={{ color: "#ef4444" }}>{lifeExp.yearsLost}<small>yrs</small></span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* AI ANALYSIS — NEW */}
            <AIAnalysisPanel form={form} result={result} level={level} />

            {/* SURVIVAL CURVE */}
            <div className="full-card">
              <div className="card-title">10-Year Survival Probability</div>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={survivalData} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
                  <defs>
                    <linearGradient id="survGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={levelColors[level]} stopOpacity={0.25} />
                      <stop offset="95%" stopColor={levelColors[level]} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="age" stroke="rgba(255,255,255,0.2)" tick={{ fill: "rgba(232,224,213,0.4)", fontSize: 11 }} />
                  <YAxis stroke="rgba(255,255,255,0.2)" tick={{ fill: "rgba(232,224,213,0.4)", fontSize: 11 }} domain={[0, 100]} tickFormatter={v => `${v}%`} />
                  <Tooltip contentStyle={{ background: "#1a1e2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#e8e0d5", fontSize: 12 }} formatter={v => [`${v}%`, "Survival"]} />
                  <Area type="monotone" dataKey="survival" stroke={levelColors[level]} strokeWidth={2.5} fill="url(#survGrad)" dot={{ fill: levelColors[level], r: 4, strokeWidth: 0 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* RISK FACTORS + PIE */}
            <div className="cards-row">
              <div className="card">
                <div className="card-title">Top Risk Factors</div>
                {result.factors.slice(0, 6).map(f => (
                  <div className="factor-bar" key={f.name}>
                    <div className="factor-header">
                      <span className="factor-name">{f.name}</span>
                      <span className="factor-pct" style={{ color: f.color }}>{f.pct}%</span>
                    </div>
                    <div className="bar-track"><div className="bar-fill" style={{ width: `${f.pct}%`, background: f.color }} /></div>
                  </div>
                ))}
              </div>
              <div className="card">
                <div className="card-title">Risk Breakdown</div>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={result.factors} dataKey="value" cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3}>
                      {result.factors.map((f, i) => <Cell key={i} fill={f.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: "#1a1e2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#e8e0d5", fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 14px", marginTop: 4 }}>
                  {result.factors.map((f, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <div style={{ width: 8, height: 8, borderRadius: 2, background: f.color, flexShrink: 0 }} />
                      <span style={{ fontSize: 10, color: "rgba(232,224,213,0.5)" }}>{f.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* AI CHAT — NEW */}
            <ChatPanel form={form} result={result} level={level} />

            {/* FOODS */}
            <div className="full-card">
              <div className="card-title">✅ Heart-Protective Foods — Eat More</div>
              <div className="food-grid">
                {GOOD_FOODS.map(f => (
                  <div className="food-item food-good" key={f.name}>
                    <span className="food-emoji">{f.emoji}</span>
                    <div><div className="food-name">{f.name}</div><div className="food-desc">{f.desc}</div></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="full-card">
              <div className="card-title">❌ Foods to Avoid or Reduce</div>
              <div className="food-grid">
                {BAD_FOODS.map(f => (
                  <div className="food-item food-avoid" key={f.name}>
                    <span className="food-emoji">{f.emoji}</span>
                    <div><div className="food-name">{f.name}</div><div className="food-desc">{f.desc}</div></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="full-card">
              <div className="card-title">💡 Lifestyle Recommendations</div>
              {LIFESTYLE_TIPS.map(t => (
                <div className="tip-item" key={t.title}>
                  <span className="tip-icon">{t.icon}</span>
                  <div><div className="tip-title">{t.title}</div><div className="tip-body">{t.body}</div></div>
                </div>
              ))}
            </div>

            <p style={{ textAlign: "center", fontSize: 12, color: "rgba(232,224,213,0.25)", marginTop: 32, lineHeight: 1.7 }}>
              This tool uses a risk-scoring model + CardioAI Engine for educational insights.<br />
              Results are estimates only. Always consult a qualified healthcare professional for medical advice.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
