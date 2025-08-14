import React from "react";

type Props = {
  solution: number[][];
};

const Grid = ({ solution }: Props) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${solution[0].length}, 30px)`,
        gap: "2px",
        marginTop: "1rem",
      }}
    >
      {solution.flatMap((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <div
            key={`${rowIndex}-${colIndex}`}
            style={{
              width: 30,
              height: 30,
              border: "1px solid #ccc",
              backgroundColor: "#eee", // Placeholder — you’ll add interactivity later
            }}
          />
        ))
      )}
    </div>
  );
};

export default Grid;
