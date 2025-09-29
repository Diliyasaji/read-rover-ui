type Props = { label: string; value: string | number };

export const StatsCard: React.FC<Props> = ({ label, value }) => {
  return (
    <div className="card">
      <div className="stats-card-label">{label}</div>
      <div className="stats-card-value">{value}</div>
    </div>
  );
};
