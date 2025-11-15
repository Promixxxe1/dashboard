// Import React and useState
import React, { useState } from "react";
// Import PropTypes for props checking
import PropTypes from "prop-types";

// FUNCTION COMPONENT: CardForm
function CardInput({ onAdd }) {
  // Create state for the title and color inputs
  const [title, setTitle] = useState("");
  const [color, setColor] = useState("#ffd166"); // default yellowish color

  // Function runs when form is submitted
  function handleSubmit(e) {
    e.preventDefault(); // stops page refresh

    // If input is empty, don't add anything
    if (!title.trim()) {
      return;
    }

    // Pass the title and color to parent (App.jsx)
    onAdd({
      title: title.trim(),
      color: color,
    });

    // Clear the title input after adding
    setTitle("");
  }

  // JSX (what shows up on screen)
  return (
    <form className="card-form" onSubmit={handleSubmit}>
      {/* Task title input */}
      <input
        className="input-title"
        type="text"
        placeholder="Enter task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* Color picker input */}
      <input
        className="input-color"
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
        title="Choose a color"
      />

      {/* Submit button */}
      <button className="btn-add" type="submit">
        Add Task
      </button>
    </form>
  );
}

// PropTypes validation
CardInput.propTypes = {
  onAdd: PropTypes.func.isRequired,
};

// Export component
export default CardInput;
