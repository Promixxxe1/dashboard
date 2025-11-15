// Import React and PropTypes
import React from "react";
import PropTypes from "prop-types";

// Default background color (if no color is chosen)
const DEFAULT_COLOR = "#e2e8f0"; // light gray-blue look

// FUNCTION COMPONENT: Card
function Card({ card, onToggle, onDelete }) {
  // Destructure values from the card object
  const { id, title, color, completed } = card;

  // If user didn’t pick a color, use the default one
  const bg = color || DEFAULT_COLOR;

  // JSX (display of each task card)
  return (
    <div
      className={`card ${completed ? "completed" : ""}`}
      style={{ backgroundColor: bg }}
      onClick={() => onToggle(id)} // toggle task when clicked
      role="button" // accessibility role
      tabIndex={0} // makes div focusable
      onKeyDown={(e) => {
        // allow Enter key to toggle
        if (e.key === "Enter") onToggle(id);
      }}
    >
      {/* Card header section */}
      <div className="card-header">
        <h3 className="card-title">{title}</h3>

        {/* Delete button */}
        <button
          className="card-delete"
          onClick={(e) => {
            e.stopPropagation(); // stop toggle when clicking delete
            onDelete(id); // remove this card
          }}
          aria-label={`Delete ${title}`}
        >
          ×
        </button>
      </div>

      {/* Badge showing task status */}
      <div className="card-badge">
        {completed ? (
          <span className="badge done">Completed</span>
        ) : (
          <span className="badge todo">To do</span>
        )}
      </div>
    </div>
  );
}

// PropTypes checking
Card.propTypes = {
  card: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    color: PropTypes.string,
    completed: PropTypes.bool.isRequired,
  }).isRequired,
  onToggle: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

// Export component
export default Card;
