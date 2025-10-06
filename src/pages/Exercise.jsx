// Exercise.jsx
import { useEffect, useState } from "react";
import { exerciseOptions, fetchData } from "../utils/fetchData";
import Exercises from "../components/Exercises.jsx";
import BodyPartSelector from "../components/BodyPartSelector.jsx";
import "../CSS/Exercise.css";

export default function Exercise() {
  const [search, setSearch] = useState("");
  const [exercises, setExercises] = useState([]);
  const [bodyParts, setBodyParts] = useState([]);

  // Fetch body parts on mount
  useEffect(() => {
    const fetchBodyParts = async () => {
      try {
        const bodyPartsData = await fetchData(
          "https://exercisedb.p.rapidapi.com/exercises/bodyPartList",
          exerciseOptions
        );
        setBodyParts(["all", ...bodyPartsData]);
      } catch (err) {
        console.error(err);
      }
    };
    fetchBodyParts();
  }, []);

  // Handle search
const handleSearch = async () => {
  if (!search) return;

  try {
    // Fetch all exercises
    const allExercises = await fetchData(
      "https://exercisedb.p.rapidapi.com/exercises",
      exerciseOptions
    );

    // Filter by search
    const searchTerm = search.toLowerCase().trim();
    const searchedExercises = allExercises.filter((exercise) => {
      return (
        exercise.name.toLowerCase().includes(searchTerm) ||
        exercise.bodyPart.toLowerCase().includes(searchTerm) ||
        exercise.equipment.toLowerCase().includes(searchTerm) ||
        exercise.target.toLowerCase().includes(searchTerm)
      );
    });

    // Update state with results
    setExercises(searchedExercises);
    setSearch(""); // clear input
  } catch (err) {
    console.error(err);
  }
};


  return (
  <div className="exercise-page">
    <div className="exercise-container">
      <h2>Browse exercises by body part or search</h2>

      {/* Search input */}
      <div className="input-group">
        <input
          type="text"
          placeholder="Search for exercise"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {/* Body part selector */}
      {bodyParts.length > 0 && (
        <BodyPartSelector
          bodyParts={bodyParts}
          setExercises={setExercises}
          fetchData={fetchData}
          exerciseOptions={exerciseOptions}
        />
      )}

      {/* Exercises grid */}
      <Exercises exercises={exercises} />
    </div>
  </div>
);
}
