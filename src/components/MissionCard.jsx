export default function MissionCard({ mission, done, onClaim }) {
  return (
    <div className="mission">
      <div>
        <strong>{mission.name}</strong>
        <small>{mission.target}, hadiah {mission.reward} tendangan</small>
      </div>
      <button disabled={done} onClick={() => onClaim(mission)}>
        {done ? "Selesai ✓" : "Sudah selesai"}
      </button>
    </div>
  );
}
