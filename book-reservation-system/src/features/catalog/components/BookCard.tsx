type Props = { title: string; author: string };

export default function BookCard({ title, author }: Props) {
  return (
    <div className="book-card">
      <strong>{title}</strong>
      <div className="text-muted">{author}</div>
    </div>
  );
}
