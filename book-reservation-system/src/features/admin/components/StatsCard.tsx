type Props = { label: string; value: string | number };

export default function StatsCard({ label, value }: Props) {
  return (
    <div className="card">
      <div className="stats-card__label">{label}</div>
      <div className="stats-card__value">{value}</div>
    </div>
  );
}
