type Props = { title: string; author: string };
export default function BookCard({ title, author }: Props) {
  return (
    <div style={{ border: "1px solid #e5e7eb", padding: 12, borderRadius: 8 }}>
      <strong>{title}</strong>
      <div style={{ color: "#6b7280" }}>{author}</div>
    </div>
  );
}
