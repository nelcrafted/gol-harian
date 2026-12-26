// Tanggal lokal (bukan UTC) dalam format YYYY-MM-DD
function format(date) {
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${m}-${d}`;
}

export const today = () => format(new Date());

function yesterday() {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  return format(date);
}

export function nextStreak(streak, lastDay) {
  if (lastDay === today()) return streak;
  return lastDay === yesterday() ? streak + 1 : 1;
}

export function activeStreak(streak, lastDay) {
  return lastDay === today() || lastDay === yesterday() ? streak : 0;
}
