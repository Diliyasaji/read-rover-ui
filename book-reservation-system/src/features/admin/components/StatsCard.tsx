type Props = { label: string; value: string | number };
export default function StatsCard({ label, value }: Props) {
  return (
    <div style={{ border: "1px solid #e5e7eb", padding: 12, borderRadius: 8 }}>
      <div style={{ color: "#6b7280", fontSize: 12 }}>{label}</div>
      <div style={{ fontWeight: 600, fontSize: 20 }}>{value}</div>
    </div>
  );
}
