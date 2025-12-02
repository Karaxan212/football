import { Routes, Route } from 'react-router-dom';
import PlayerList from './components/PlayerList';
import PlayerDetail from './components/PlayerDetail';
import './index.css';

export default function App() {
  return (
    <div className="container">
      <Routes>
        <Route path="/" element={<PlayerList />} />
        <Route path="/player/:id" element={<PlayerDetail />} />
      </Routes>
    </div>
  );
}