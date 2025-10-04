type Props = { title: string; author: string };

export const BookCard: React.FC<Props> = ({ title, author }) => {
  return (
    <div className="book-card">
      <strong>{title}</strong>
      <div className="stats-card-label">{author}</div>
    </div>
  );
};
