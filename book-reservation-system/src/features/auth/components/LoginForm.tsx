type Props = { onSubmit?: (email: string, password: string) => void };

export default function LoginForm({ onSubmit }: Props) {
  function handle(e: React.FormEvent) {
    e.preventDefault();
    onSubmit?.("demo@example.com", "password");
  }
  return (
    <form onSubmit={handle} className="form-grid">
      <input placeholder="email" />
      <input placeholder="password" type="password" />
      <button type="submit" className="btn">Sign in</button>
    </form>
  );
}
