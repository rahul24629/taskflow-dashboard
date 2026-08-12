export default function Header({ completedCount, totalCount }) {
  return (
    <header className="header">
      <h1>TaskFlow Dashboard</h1>
      <span className="header__counter">
        {completedCount} / {totalCount} completed
      </span>
    </header>
  );
}
