// Importing React and useState hook
import React, { useState, useEffect } from "react";

// Importing our components
import Card from "./components/Card";
import CardInput  from "./components/CardInput";

// Importing CSS (you can merge into your own index.css)
import "./index.css";

// Function to generate a simple random unique ID for each task
function generateId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

// MAIN APP COMPONENT
function App() {
  // Create a state variable called "cards" to hold all our tasks
  const [cards, setCards] = useState(() => {
    // Load saved tasks from localStorage when the app first loads
    const saved = localStorage.getItem("myTasks");
    return saved ? JSON.parse(saved) : [];
  });

  // useEffect runs when "cards" changes, to keep localStorage updated
  useEffect(() => {
    localStorage.setItem("myTasks", JSON.stringify(cards));
  }, [cards]);

  // Function to add a new card
  function addCard(newCard) {
    // Create a new card object with a unique ID
    const card = {
      id: generateId(),
      title: newCard.title,
      color: newCard.color,
      completed: false,
    };
    // Add the new card to the start of the list
    setCards([card, ...cards]);
  }

  // Function to toggle (mark as done or not done)
  function toggleCard(id) {
    const updatedCards = cards.map((c) => {
      if (c.id === id) {
        return { ...c, completed: !c.completed }; // flip true/false
      } else {
        return c;
      }
    });
    setCards(updatedCards);
  }

  // Function to delete a card
  function deleteCard(id) {
    const filteredCards = cards.filter((c) => c.id !== id);
    setCards(filteredCards);
  }

  // Count total and completed tasks
  const total = cards.length;
  const completed = cards.filter((c) => c.completed).length;

  // JSX structure (the visual layout)
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>My Task Dashboard</h1>
        <div className="counts">
          <p>Total: {total}</p>
          <p>Completed: {completed}</p>
        </div>
      </header>

      <section className="form-section">
        {/* The CardInput passes data back up using the onAdd function */}
        <CardInput onAdd={addCard} />
      </section>

      <main>
        {cards.length === 0 ? (
          <p className="empty">No tasks yet. Add one above.</p>
        ) : (
          <div className="grid">
            {cards.map((c) => (
              <Card
                key={c.id}
                card={c}
                onToggle={toggleCard}
                onDelete={deleteCard}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
