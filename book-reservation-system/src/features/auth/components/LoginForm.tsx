type Props = { onSubmit?: (email: string, password: string) => void };
export default function LoginForm({ onSubmit }: Props) {
  function handle(e: React.FormEvent) {
    e.preventDefault();
    onSubmit?.("demo@example.com", "password");
  }
  return (
    <form onSubmit={handle} style={{ display: "grid", gap: 8, maxWidth: 320 }}>
      <input placeholder="email" />
      <input placeholder="password" type="password" />
      <button type="submit">Sign in</button>
    </form>
  );
}
