import { useParams, Link } from 'react-router-dom';
import { players } from '../data/players';

export default function PlayerDetail() {
  const { id } = useParams();
  const player = players.find(p => p.id === Number(id));

  if (!player) return <h2>Игрок не найден</h2>;

  return (
    <div className="detail-page">
      <Link to="/" className="back-btn">НАЗАД</Link>

      <div className="detail-grid">
        <img src={player.image} alt={player.name} />

        <div>
          <h1 style={{ fontSize: '4.5rem', marginBottom: '1rem' }}>
            {player.name}
          </h1>
          <p style={{ fontSize: '1.8rem', color: '#00ff9d', marginBottom: '1.5rem' }}>
            {player.country} — {player.club}
          </p>
          <p style={{ fontSize: '1.4rem', lineHeight: '1.8', marginBottom: '2rem' }}>
            {player.bio}
          </p>

          <div className="stats">
            <div className="stat">
              <strong>{player.goals}</strong>
              <span>Голы</span>
            </div>
            <div className="stat">
              <strong>{player.assists}</strong>
              <span>Ассисты</span>
            </div>
            <div className="stat">
              <strong>{player.trophies}</strong>
              <span>Трофеи</span>
            </div>
            <div className="stat">
              <strong>{player.position}</strong>
              <span>Позиция</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}