import React from "react";
import "../CSS/ExerciseCard.css"

export default function ExerciseCard({ exercise }) {
  return (
    <div className="exercise-card">
      <h3>{exercise.name}</h3>
      <p><strong>Body Part:</strong> {exercise.bodyPart}</p>
      <p><strong>Target:</strong> {exercise.target}</p>
      <p><strong>Equipment:</strong> {exercise.equipment}</p>
      <p><strong>Description:</strong> {exercise.description}</p>
    </div>
  );
}
