import { Link } from 'react-router-dom';

export default function PlayerCard({ player }) {
  return (
    <Link to={`/player/${player.id}`}>
      <div className="player-card">
        <img src={player.image} alt={player.name} />
        <div className="player-info">
          <h3>{player.name}</h3>
          <p>{player.country} • {player.club}</p>
          <p style={{ fontSize: '0.9rem', marginTop: '0.5rem', color: '#00ff9d' }}>
            {player.position}
          </p>
        </div>
      </div>
    </Link>
  );
}