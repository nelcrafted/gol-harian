export const directions = ["kiri", "tengah", "kanan"];

export function shoot(choice, power) {
  const keeper = directions[Math.floor(Math.random() * directions.length)];
  if (power > 90) return { result: "meleset", keeper };
  if (choice === keeper && power < 75) return { result: "ditepis", keeper };
  return { result: "gol", keeper };
}
