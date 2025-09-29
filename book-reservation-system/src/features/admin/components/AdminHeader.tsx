type Props = { title?: string; subtitle?: string };

export const AdminHeader: React.FC<Props> = ({ title = "Admin", subtitle = "Overview" }) => {
  return (
    <header className="admin-header">
      <h1 className="admin-header-title">{title}</h1>
      <small className="admin-header-subtitle">{subtitle}</small>
    </header>
  );
};
