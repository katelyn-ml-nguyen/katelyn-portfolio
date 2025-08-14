export const parseCSV = (csvText: string): number[][] => {
  return csvText
    .trim()
    .split("\n")
    .map((row) =>
      row
        .split(",")
        .map((cell) => (cell.trim() === "1" ? 1 : 0))
    );
};
