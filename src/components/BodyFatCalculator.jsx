import React, { useState } from "react";
import "../CSS/BodyFatCalculator.css"

export default function BodyFatCalculator() {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [neck, setNeck] = useState("");
  const [waist, setWaist] = useState("");
  const [hip, setHip] = useState("");
  const [goal, setGoal] = useState("cutting");
  const [activity, setActivity] = useState("moderate");
  const [results, setResults] = useState(null);

  const handleCalculate = () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    const n = parseFloat(neck);
    const wa = parseFloat(waist);
    const hi = parseFloat(hip);

    if (!h || !w || !n || !wa || (gender === "female" && !hi)) {
      alert("Please fill in all required fields.");
      return;
    }

    // Body fat percentage (US Navy Method)
    let bodyFat = 0;
    if (gender === "male") {
      bodyFat =
        495 /
          (1.0324 -
            0.19077 * Math.log10(wa - n) +
            0.15456 * Math.log10(h)) -
        450;
    } else {
      bodyFat =
        495 /
          (1.29579 -
            0.35004 * Math.log10(wa + hi - n) +
            0.221 * Math.log10(h)) -
        450;
    }

    bodyFat = Math.max(2, Math.min(50, bodyFat)); // Clamp to realistic range

    const leanMass = w * (1 - bodyFat / 100);
    const fatMass = w - leanMass;

    // Basal Metabolic Rate (Mifflin-St Jeor)
    const bmr =
      gender === "male"
        ? 10 * w + 6.25 * h - 5 * age + 5
        : 10 * w + 6.25 * h - 5 * age - 161;

    // Activity multipliers they’re the standard activity multipliers used in the Harris-Benedict or Mifflin-St Jeor TDEE (Total Daily Energy Expenditure) equations.

    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      veryActive: 1.9,
    };

    const maintenanceCalories = bmr * activityMultipliers[activity];

    // Goal adjustments
    let dailyCalories = maintenanceCalories;
    let protein = 2 * weight; // 2g per kg lean mass

    if (goal === "cutting") dailyCalories -= 500;
    if (goal === "bulking") dailyCalories += 500;

    // Weight change projection
    const dailyDeficit = maintenanceCalories - dailyCalories;
    const weeklyChangeKg = dailyDeficit * 7 / 7700;
    const projectedWeight = w + weeklyChangeKg * 4; // in 4 weeks

    let timeframe = "Maintain current weight";
    if (goal !== "maintain") {
      const targetChangeKg = goal === "cutting" ? -5 : 5; // Example: aim for ±5kg
      const weeksNeeded = Math.abs(targetChangeKg / weeklyChangeKg);
      timeframe = `${Math.round(weeksNeeded)} weeks to reach target (~${w + targetChangeKg}kg)`;
    }

    setResults({
      bodyFat: bodyFat.toFixed(1),
      leanMass: leanMass.toFixed(1),
      fatMass: fatMass.toFixed(1),
      maintenanceCalories: Math.round(maintenanceCalories),
      dailyCalories: Math.round(dailyCalories),
      protein: Math.round(protein),
      projectedWeight: projectedWeight.toFixed(1),
      timeframe,
    });
  };

  return (
    <div className="calculator-container1">
      <h2>Body Fat & Fitness Calculator</h2>
      <div className="input-group">
        <label>Age: <input type="number" value={age} onChange={e => setAge(e.target.value)} /></label>
        <label>Gender: 
          <select value={gender} onChange={e => setGender(e.target.value)}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </label>
        <label>Weight (kg): <input type="number" value={weight} onChange={e => setWeight(e.target.value)} /></label>
        <label>Height (cm): <input type="number" value={height} onChange={e => setHeight(e.target.value)} /></label>
        <label>Neck (cm): <input type="number" value={neck} onChange={e => setNeck(e.target.value)} /></label>
        <label>Waist (cm): <input type="number" value={waist} onChange={e => setWaist(e.target.value)} /></label>
        {gender === "female" && (
          <label>Hip (cm): <input type="number" value={hip} onChange={e => setHip(e.target.value)} /></label>
        )}
        <label>Activity Level: 
          <select value={activity} onChange={e => setActivity(e.target.value)}>
            <option value="sedentary">Sedentary</option>
            <option value="light">Lightly Active</option>
            <option value="moderate">Moderately Active</option>
            <option value="active">Active</option>
            <option value="veryActive">Very Active</option>
          </select>
        </label>
        <label>Goal: 
          <select value={goal} onChange={e => setGoal(e.target.value)}>
            <option value="cutting">Cutting</option>
            <option value="bulking">Bulking</option>
            <option value="maintain">Stay Healthy</option>
          </select>
        </label>
      </div>
      <button onClick={handleCalculate}>Calculate</button>

      {results && (
        <div className="results">
          <p>Body Fat: <strong>{results.bodyFat}%</strong></p>
          <p>Lean Mass: <strong>{results.leanMass} kg</strong></p>
          <p>Fat Mass: <strong>{results.fatMass} kg</strong></p>
          <p>Maintenance Calories: <strong>{results.maintenanceCalories} kcal/day</strong></p>
          <p>Recommended Calories: <strong>{results.dailyCalories} kcal/day</strong></p>
          <p>Protein Goal: <strong>{results.protein} g/day</strong></p>
          <p>Projected Weight (4 weeks): <strong>{results.projectedWeight} kg</strong></p>
          <p>Estimated Timeframe: <strong>{results.timeframe}</strong></p>
        </div>
      )}
    </div>
  );
}
