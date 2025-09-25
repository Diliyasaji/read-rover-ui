type Props = { title?: string; subtitle?: string };
export default function AdminHeader({ title = "Admin", subtitle = "Overview" }: Props) {
  return (
    <header style={{ marginBottom: 16 }}>
      <h1 style={{ margin: 0 }}>{title}</h1>
      <small style={{ color: "#6b7280" }}>{subtitle}</small>
    </header>
  );
}
