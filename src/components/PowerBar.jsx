export default function PowerBar({ value }) {
  return (
    <div className="power" role="meter" aria-label="Tenaga" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value)}>
      <div style={{ width: `${value}%` }} />
    </div>
  );
}
