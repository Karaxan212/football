import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          GOAL LEGENDS
        </Link>
        <p className="tagline">Величайшие футболисты всех времён</p>
      </div>
    </header>
  );
}