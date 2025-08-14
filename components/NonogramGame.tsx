import React, { useEffect, useState } from "react";
import Grid from "@/components/ui/grid";
import { parseCSV } from "@/utils/parseCSV";

const NonogramGame = () => {
  const [solution, setSolution] = useState<number[][] | null>(null);

  // Load default puzzle on mount
  useEffect(() => {
    fetch("/puzzles/default.csv")
      .then((res) => res.text())
      .then((text) => {
        const parsed = parseCSV(text);
        setSolution(parsed);
      })
      .catch((err) => console.error("Failed to load default puzzle:", err));
  }, []);

  // Handle file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const parsed = parseCSV(text);
      setSolution(parsed);
    };
    reader.readAsText(file);
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>🧠 Nonogram Puzzle</h2>
      <input type="file" accept=".csv" onChange={handleFileUpload} />
      {solution ? <Grid solution={solution} /> : <p>Loading puzzle...</p>}
    </div>
  );
};

export default NonogramGame;
