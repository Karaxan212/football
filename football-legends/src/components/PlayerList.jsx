import PlayerCard from './PlayerCard';
import { players } from '../data/players';

export default function PlayerList() {
  return (
    <>
      <h1 style={{ textAlign: 'center', fontSize: '4rem', margin: '3rem 0' }}>
        ЛЕГЕНДЫ ФУТБОЛА
      </h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '2.5rem'
      }}>
        {players.map(player => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </div>
    </>
  );
}