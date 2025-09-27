export default function Footer() {
  return (
    <footer style={{ padding: 12, borderTop: "1px solid #eee", marginTop: 16 }}>
      <small>&copy; {new Date().getFullYear()} Book Reservation</small>
    </footer>
  );
}
