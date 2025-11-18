import React, { useState } from "react";
import "./App.css";

function App() {
  // 5x5 grid → 2D array
  const [grid, setGrid] = useState(
    Array.from({ length: 5 }, () => Array(5).fill(false))
  );

  // Toggle cell
  const handleClick = (rowIndex, colIndex) => {
    const newGrid = grid.map((row, r) =>
      row.map((cell, c) => {
        if (r === rowIndex && c === colIndex) {
          return !cell; // toggle
        }
        return cell;
      })
    );
    setGrid(newGrid);
  };

  return (
    <div className="container">
      <h2>React Grid / Matrix Demo</h2>

      <div className="grid">
        {grid.map((row, rIndex) =>
          row.map((cell, cIndex) => (
            <div
              key={`${rIndex}-${cIndex}`}
              className={`cell ${cell ? "active" : ""}`}
              onClick={() => handleClick(rIndex, cIndex)}
            >
              {rIndex},{cIndex}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
