import React, { useState, useEffect } from "react";
import Timer from "../components/Timer.jsx";
import "../CSS/StartWorkout.css"; // 

const exerciseOptions = {
  method: "GET",
  headers: {
    "X-RapidAPI-Key": "735e0c8b18msh8c09689cc747db2p134450jsnf7c39b57f89e",
    "X-RapidAPI-Host": "exercisedb.p.rapidapi.com",
  },
};

const StartWorkout = () => {
  const [bodyParts, setBodyParts] = useState([]);
  const [selectedBodyPart, setSelectedBodyPart] = useState("");
  const [allExercises, setAllExercises] = useState([]);
  const [filteredExercises, setFilteredExercises] = useState([]);
  const [selectedExercise, setSelectedExercise] = useState("");
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");
  const [workoutPlan, setWorkoutPlan] = useState([]);

  // To Fetch exercises
  useEffect(() => {
    const fetchExercises = async () => {
      try {
        const response = await fetch(
          "https://exercisedb.p.rapidapi.com/exercises",
          exerciseOptions
        );
        const data = await response.json();
        setAllExercises(data);
        setFilteredExercises(data);
      } catch (error) {
        console.error("Error fetching exercises:", error);
      }
    };
    fetchExercises();
  }, []);

  // Fetch body parts
  useEffect(() => {
    const fetchBodyParts = async () => {
      try {
        const response = await fetch(
          "https://exercisedb.p.rapidapi.com/exercises/bodyPartList",
          exerciseOptions
        );
        const data = await response.json();
        setBodyParts(data);
      } catch (error) {
        console.error("Error fetching body parts:", error);
      }
    };
    fetchBodyParts();
  }, []);

  // Filter by body part
  useEffect(() => {
    if (!selectedBodyPart) {
      setFilteredExercises(allExercises);
    } else {
      const filtered = allExercises.filter(
        (ex) => ex.bodyPart.toLowerCase() === selectedBodyPart.toLowerCase()
      );
      setFilteredExercises(filtered);
    }
  }, [selectedBodyPart, allExercises]);

  const addExercise = () => {
    if (!selectedExercise || !sets || !reps) return;
    const exerciseData = { name: selectedExercise, sets, reps };
    setWorkoutPlan([...workoutPlan, exerciseData]);
    setSelectedExercise("");
    setSets("");
    setReps("");
  };

  return (
    <div className="workout-container">
      <div className="workout-card">
        <h2 className="title">🏋️ Start Workout</h2>

        <div className="form">
          
          {/* Body Part */}
          <select
            className="dropdown"
            value={selectedBodyPart}
            onChange={(e) => setSelectedBodyPart(e.target.value)}
          >
            <option value="">All Body Parts</option>
            {bodyParts.map((bp, idx) => (
              <option key={idx} value={bp}>
                {bp}
              </option>
            ))}
          </select>

          
          {/* Exercise */}
          <select
            className="dropdown"
            value={selectedExercise}
            onChange={(e) => setSelectedExercise(e.target.value)}
          >
            <option value="">Select Exercise</option>
            {filteredExercises.map((ex, idx) => (
              <option key={idx} value={ex.name}>
                {ex.name}
              </option>
            ))}
          </select>

          <div className="input-row">
            <input
              type="number"
              placeholder="Sets"
              value={sets}
              onChange={(e) => setSets(e.target.value)}
              className="input"
            />
            <input
              type="number"
              placeholder="Reps"
              value={reps}
              onChange={(e) => setReps(e.target.value)}
              className="input"
            />
          </div>

          <button onClick={addExercise} className="btn">
            ➕ Add Exercise
          </button>
        </div>

        
        {/* Workout Plan */}
        <div className="plan">
          <h3 className="subtitle">📋 Workout Plan</h3>
          {workoutPlan.length === 0 ? (
            <p className="empty">No exercises added yet.</p>
          ) : (
            <ul>
              {workoutPlan.map((ex, idx) => (
                <li key={idx} className="plan-item">
                  <span>{ex.name}</span>
                  <span className="sets-reps">
                    {ex.sets} x {ex.reps}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        
        {/* Timer */}
        <div className="timer-section">
          <Timer />
        </div>
      </div>
    </div>
  );
};

export default StartWorkout;
