type Props = { title?: string; subtitle?: string };

export default function AdminHeader({ title = "Admin", subtitle = "Overview" }: Props) {
  return (
    <header className="admin-header">
      <h1 className="admin-header__title">{title}</h1>
      <small className="admin-header__subtitle">{subtitle}</small>
    </header>
  );
}
