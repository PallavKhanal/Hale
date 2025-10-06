import React, { useState } from "react";
import "../CSS/BodyPartSelector.css";

export default function BodyPartSelector({ bodyParts, setExercises, fetchData, exerciseOptions }) {
  const [activePart, setActivePart] = useState("all");

  const handleBodyPartClick = async (bodyPart) => {
    setActivePart(bodyPart); 
    try {
      let data;
      if (bodyPart === "all") {
        data = await fetchData("https://exercisedb.p.rapidapi.com/exercises", exerciseOptions);
      } else {
        data = await fetchData(
          `https://exercisedb.p.rapidapi.com/exercises/bodyPart/${bodyPart}`,
          exerciseOptions
        );
      }
      setExercises(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bodypart-selector">
      {bodyParts.map((part) => (
        <button
          key={part}
          className={`bodypart-btn ${activePart === part ? "active" : ""}`}
          onClick={() => handleBodyPartClick(part)}
        >
          {part}
        </button>
      ))}
    </div>
  );
}
