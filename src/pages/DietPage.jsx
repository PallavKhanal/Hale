import { useState } from "react";
import "../CSS/DietPage.css";

export default function DietPage() {
  const [preference, setPreference] = useState("");
  const [targetCalories, setTargetCalories] = useState(2000);
  const [mealPlans, setMealPlans] = useState([]);

  const basePlans = {
    "protein-meat": [
      { name: "Breakfast", items: "Oats + Protein Shake + Eggs", calories: 400, protein: 35 },
      { name: "Lunch", items: "Grilled Chicken + Rice + Veggies", calories: 550, protein: 45 },
      { name: "Dinner", items: "Salmon + Quinoa + Veggies", calories: 500, protein: 40 },
    ],
    "protein-veg": [
      { name: "Breakfast", items: "Oats + Protein Shake + Banana", calories: 350, protein: 30 },
      { name: "Lunch", items: "Tofu Stir Fry + Rice + Veggies", calories: 500, protein: 35 },
      { name: "Dinner", items: "Quinoa + Beans + Veggies", calories: 500, protein: 35 },
    ],
    "noProtein-meat": [
      { name: "Breakfast", items: "Oats + Eggs + Banana", calories: 350, protein: 25 },
      { name: "Lunch", items: "Grilled Chicken + Rice + Veggies", calories: 550, protein: 45 },
      { name: "Dinner", items: "Salmon + Quinoa + Veggies", calories: 500, protein: 40 },
    ],
    "noProtein-veg": [
      { name: "Breakfast", items: "Oats + Almonds + Banana", calories: 350, protein: 15 },
      { name: "Lunch", items: "Tofu Stir Fry + Rice + Veggies", calories: 500, protein: 25 },
      { name: "Dinner", items: "Quinoa + Beans + Veggies", calories: 500, protein: 25 },
    ],
  };

  function buildDiet(pref, target) {
    if (!pref || !basePlans[pref]) return;

    const baseTotal = basePlans[pref].reduce((sum, meal) => sum + meal.calories, 0);
    const scaleFactor = target / baseTotal;

    const days = [];
    for (let i = 1; i <= 7; i++) {
      const scaledMeals = basePlans[pref].map((meal) => ({
        ...meal,
        calories: Math.round(meal.calories * scaleFactor),
        protein: Math.round(meal.protein * scaleFactor),
      }));
      days.push({ day: `Day ${i}`, meals: scaledMeals });
    }

    setMealPlans(days);
  }

  return (
    <div className="diet-page-container">
      <h1>Diet & Nutrition Plans</h1>
      <p>Choose your dietary preference and target calories to see a customized 7-day plan.</p>

      <div className="preference-selector">
        <label>Select Preference:</label>
        <select
          value={preference}
          onChange={(e) => {
            setPreference(e.target.value);
            buildDiet(e.target.value, targetCalories);
          }}
        >
          <option value="">-- Select --</option>
          <option value="protein-meat">Protein Powder + Meat</option>
          <option value="protein-veg">Protein Powder + Vegetarian</option>
          <option value="noProtein-meat">No Protein Powder + Meat</option>
          <option value="noProtein-veg">No Protein Powder + Vegetarian</option>
        </select>
      </div>

      <div className="calorie-input">
        <label>Target Calories per Day:</label>
        <input
          type="number"
          value={targetCalories}
          onChange={(e) => {
            const cal = parseInt(e.target.value) || 0;
            setTargetCalories(cal);
            buildDiet(preference, cal);
          }}
        />
      </div>

      {mealPlans.length > 0 && (
        <div className="diet-plans">
          {mealPlans.map((dayPlan, idx) => (
            <div key={idx} className="day-plan">
              <h2>{dayPlan.day}</h2>
              <table className="meal-table">
                <thead>
                  <tr>
                    <th>Meal</th>
                    <th>Items</th>
                    <th>Calories</th>
                    <th>Protein (g)</th>
                  </tr>
                </thead>
                <tbody>
                  {dayPlan.meals.map((meal, index) => (
                    <tr key={index}>
                      <td>{meal.name}</td>
                      <td>{meal.items}</td>
                      <td>{meal.calories}</td>
                      <td>{meal.protein}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
