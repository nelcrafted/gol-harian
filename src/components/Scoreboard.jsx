export default function Scoreboard({ kicks, goals, xp, streak }) {
  const items = { Tendangan: kicks, Gol: goals, XP: xp, "Streak (hari)": streak };
  return (
    <dl className="score">
      {Object.entries(items).map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
