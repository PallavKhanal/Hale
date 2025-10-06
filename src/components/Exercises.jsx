import React from "react";
import ExerciseCard from "./ExerciseCard.jsx";
import "../CSS/Exercises.css"

export default function Exercises({ exercises }) {
  if (!exercises.length) return <p>No exercises yet. Try searching or picking a body part.</p>;

  return (
    <div>
      {exercises.map((ex) => (
        <ExerciseCard key={ex.id} exercise={ex} />
      ))}
    </div>
  );
}
