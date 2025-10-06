import { useState } from "react";
import "../CSS/PlanBuilder.css";

export default function PlanBuilder() {
  const [times, setTimes] = useState("");
  const [plan, setPlan] = useState({ workout: [], diet: [], cardio: [] });

  function buildPlan() {
    let workout = [];
    let diet = [];
    let cardio = [];

    if (times === "twice") {
      workout = [
        "Day 1: Full Body Strength Training\n- Squats\n- Bench Press\n- Deadlifts\n- Overhead Press\n- Pull-Ups",
        "Day 2: Full Body Hypertrophy Training\n- Leg Press\n- Incline Dumbbell Press\n- Romanian Deadlifts\n- Lateral Raises\n- Barbell Curls\n- Tricep Extensions",
      ];
      diet = [
        {
          day: "Day 1",
          meals: [
            "Breakfast: Oats with protein powder",
            "Lunch: Chicken wrap",
            "Dinner: Rice, chicken, veggies",
          ],
        },
        {
          day: "Day 2",
          meals: [
            "Breakfast: Protein shake + banana",
            "Lunch: Tuna sandwich",
            "Dinner: Grilled fish with rice",
          ],
        },
      ];
      cardio = ["20 min jog after Day 1", "15 min cycling after Day 2"];
    } else if (times === "thrice") {
      workout = [
        "Day 1: Push (Chest, Shoulders, Triceps)\n- Bench Press\n- Overhead Press\n- Incline Dumbbell Press\n- Lateral Raises\n- Tricep Dips",
        "Day 2: Pull (Back, Biceps)\n- Deadlifts\n- Barbell Rows\n- Lat Pulldowns\n- Face Pulls\n- Barbell Curls",
        "Day 3: Legs + Core\n- Squats\n- Romanian Deadlifts\n- Leg Press\n- Calf Raises\n- Plank\n- Hanging Leg Raises",
      ];
      diet = [
        {
          day: "Day 1",
          meals: [
            "Breakfast: Oats + eggs",
            "Lunch: Grilled chicken with veggies",
            "Dinner: Rice + beef stir fry",
          ],
        },
        {
          day: "Day 2",
          meals: [
            "Breakfast: Protein shake",
            "Lunch: Salmon + salad",
            "Dinner: Chicken curry + rice",
          ],
        },
        {
          day: "Day 3",
          meals: [
            "Breakfast: Yogurt + granola",
            "Lunch: Turkey wrap",
            "Dinner: Rice + tofu + veggies",
          ],
        },
      ];
      cardio = ["20 min jog on Day 2", "HIIT sprint session after Day 3"];
    } else if (times === "four") {
      workout = [
        "Day 1: Upper Body (Strength)\n- Bench Press\n- Overhead Press\n- Barbell Rows\n- Pull-Ups\n- Barbell Curls",
        "Day 2: Lower Body (Strength)\n- Squats\n- Deadlifts\n- Lunges\n- Leg Press\n- Calf Raises",
        "Day 3: Upper Body (Hypertrophy)\n- Incline Dumbbell Press\n- Lateral Raises\n- Dumbbell Flys\n- Cable Rows\n- Hammer Curls\n- Tricep Extensions",
        "Day 4: Lower Body (Hypertrophy + Core)\n- Romanian Deadlifts\n- Bulgarian Split Squats\n- Leg Extensions\n- Hamstring Curls\n- Hanging Leg Raises\n- Decline Sit-Ups",
      ];
      diet = [
        {
          day: "Day 1",
          meals: ["Eggs + oats", "Chicken rice bowl", "Grilled fish + veggies"],
        },
        {
          day: "Day 2",
          meals: ["Smoothie bowl", "Turkey sandwich", "Beef + potatoes"],
        },
        {
          day: "Day 3",
          meals: ["Protein pancakes", "Chicken salad", "Rice + tofu stir fry"],
        },
        {
          day: "Day 4",
          meals: ["Greek yogurt + fruit", "Salmon rice bowl", "Lentils + rice"],
        },
      ];
      cardio = [
        "15 min bike after Day 1",
        "20 min incline walk after Day 2",
        "HIIT session after Day 3",
        "Light jog on Day 4",
      ];
    } else if (times === "five") {
      workout = [
        "Day 1: Push (Chest/Shoulders/Triceps)\n- Bench Press\n- Overhead Press\n- Dumbbell Flys\n- Lateral Raises\n- Tricep Pushdowns",
        "Day 2: Pull (Back/Biceps)\n- Deadlifts\n- Pull-Ups\n- Barbell Rows\n- Face Pulls\n- Preacher Curls",
        "Day 3: Legs\n- Squats\n- Romanian Deadlifts\n- Leg Press\n- Calf Raises\n- Lunges",
        "Day 4: Upper (Strength)\n- Incline Bench Press\n- Barbell Rows\n- Overhead Press\n- Lat Pulldowns\n- Bicep Curls",
        "Day 5: Lower + Core\n- Bulgarian Split Squats\n- Hamstring Curls\n- Calf Raises\n- Hanging Leg Raises\n- Ab Rollouts",
      ];
      diet = [
        {
          day: "Day 1",
          meals: ["Oats + whey", "Chicken wrap", "Grilled fish + rice"],
        },
        {
          day: "Day 2",
          meals: ["Protein shake", "Beef burrito bowl", "Chicken curry + rice"],
        },
        {
          day: "Day 3",
          meals: ["Egg whites + toast", "Tuna salad", "Rice + lentils"],
        },
        {
          day: "Day 4",
          meals: ["Greek yogurt", "Turkey sandwich", "Baked salmon + quinoa"],
        },
        {
          day: "Day 5",
          meals: ["Smoothie bowl", "Chicken salad", "Rice + beef stir fry"],
        },
      ];
      cardio = [
        "20 min jog on Day 2",
        "15 min rowing on Day 3",
        "20 min cycling on Day 4",
        "10 min stair sprints on Day 5",
      ];
    } else if (times === "six") {
      workout = [
        "Day 1: Chest + Triceps\n- Bench Press\n- Incline Dumbbell Press\n- Chest Flys\n- Skull Crushers\n- Tricep Dips",
        "Day 2: Back + Biceps\n- Deadlifts\n- Pull-Ups\n- Barbell Rows\n- Hammer Curls\n- Concentration Curls",
        "Day 3: Legs\n- Squats\n- Romanian Deadlifts\n- Leg Extensions\n- Hamstring Curls\n- Calf Raises",
        "Day 4: Shoulders + Abs\n- Overhead Press\n- Arnold Press\n- Lateral Raises\n- Hanging Leg Raises\n- Plank",
        "Day 5: Push (Hypertrophy)\n- Incline Dumbbell Press\n- Overhead Press\n- Dumbbell Flys\n- Tricep Pushdowns\n- Dips",
        "Day 6: Pull (Hypertrophy)\n- Barbell Rows\n- Lat Pulldowns\n- Dumbbell Shrugs\n- Face Pulls\n- Bicep Curls",
      ];
      diet = [
        {
          day: "Day 1",
          meals: ["Egg whites + oats", "Chicken wrap", "Salmon rice bowl"],
        },
        {
          day: "Day 2",
          meals: ["Protein shake", "Tuna salad", "Rice + lentils"],
        },
        {
          day: "Day 3",
          meals: ["Smoothie bowl", "Turkey sandwich", "Chicken curry + rice"],
        },
        {
          day: "Day 4",
          meals: ["Greek yogurt + granola", "Chicken salad", "Beef stir fry"],
        },
        {
          day: "Day 5",
          meals: ["Protein pancakes", "Turkey wrap", "Rice + tofu"],
        },
        {
          day: "Day 6",
          meals: ["Eggs + toast", "Chicken burrito bowl", "Grilled fish + rice"],
        },
      ];
      cardio = [
        "15 min jog after Day 1",
        "20 min cycling after Day 2",
        "HIIT sprints after Day 3",
        "Light jog on Day 4",
        "20 min incline walk after Day 5",
        "15 min rowing on Day 6",
      ];
    } else if (times === "seven") {
      workout = [
        "Day 1: Chest\n- Bench Press\n- Incline Dumbbell Press\n- Chest Flys\n- Push-Ups",
        "Day 2: Back\n- Deadlifts\n- Pull-Ups\n- Barbell Rows\n- Lat Pulldowns",
        "Day 3: Shoulders\n- Overhead Press\n- Arnold Press\n- Lateral Raises\n- Rear Delt Flys",
        "Day 4: Arms (Biceps + Triceps)\n- Barbell Curls\n- Hammer Curls\n- Skull Crushers\n- Tricep Extensions",
        "Day 5: Legs (Quads + Glutes)\n- Squats\n- Leg Press\n- Bulgarian Split Squats\n- Step-Ups",
        "Day 6: Legs (Hamstrings + Calves)\n- Romanian Deadlifts\n- Hamstring Curls\n- Calf Raises\n- Hip Thrusts",
        "Day 7: Core + Active Recovery\n- Hanging Leg Raises\n- Ab Rollouts\n- Russian Twists\n- Plank\n- Light Jog or Yoga",
      ];
      diet = [
        {
          day: "Day 1",
          meals: ["Eggs + oats", "Chicken wrap", "Rice + veggies + salmon"],
        },
        {
          day: "Day 2",
          meals: ["Protein shake", "Beef burrito", "Rice + lentils"],
        },
        {
          day: "Day 3",
          meals: ["Smoothie bowl", "Turkey sandwich", "Tofu + rice stir fry"],
        },
        {
          day: "Day 4",
          meals: ["Greek yogurt", "Chicken salad", "Fish curry + rice"],
        },
        {
          day: "Day 5",
          meals: ["Egg whites + toast", "Tuna wrap", "Rice + beef stir fry"],
        },
        {
          day: "Day 6",
          meals: ["Protein pancakes", "Turkey burrito bowl", "Lentils + rice"],
        },
        {
          day: "Day 7",
          meals: ["Oats + whey", "Chicken sandwich", "Rice + veggie curry"],
        },
      ];
      cardio = [
        "15 min jog on Day 1",
        "20 min cycling on Day 2",
        "15 min HIIT after Day 3",
        "10 min jump rope on Day 4",
        "20 min stair walk on Day 5",
        "15 min rowing on Day 6",
        "30 min light yoga on Day 7",
      ];
    }

    setPlan({ workout, diet, cardio });
  }

  return (
    <div className="plan-builder-container">
      <h2>Build Your Fitness Plan</h2>
      <label htmlFor="days">How many days per week do you want to train?</label>
      <select
        id="days"
        value={times}
        onChange={(e) => setTimes(e.target.value)}
      >
        <option value="">-- Select --</option>
        <option value="twice">2 days</option>
        <option value="thrice">3 days</option>
        <option value="four">4 days</option>
        <option value="five">5 days</option>
        <option value="six">6 days</option>
        <option value="seven">7 days</option>
      </select>

      <button onClick={buildPlan}>Build a Plan</button>

      {plan.workout.length > 0 && (
        <div className="plan-output">
          

          <div className="plan-section">
            <h3>Workout Plan</h3>
            <ul>
              {plan.workout.map((day, index) => (
                <li key={index}>
                  <pre>{day}</pre>
                </li>
              ))}
            </ul>
          </div>

          

          <div className="plan-section">
            <h3>Diet Plan</h3>
            {plan.diet.map((day, index) => (
              <div key={index} className="diet-day">
                <strong>{day.day}</strong>
                <ul>
                  {day.meals.map((meal, idx) => (
                    <li key={idx}>{meal}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          
          
          <div className="plan-section">
            <h3>Cardio Plan</h3>
            {plan.cardio.map((session, index) => (
              <div key={index} className="cardio-item">
                {session}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
