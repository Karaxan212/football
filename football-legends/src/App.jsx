import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PlayerList from "./components/PlayerList";
import PlayerDetail from "./components/PlayerDetail";
import "./index.css";

export default function App() {
  return (
    <>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<PlayerList />} />
          <Route path="/player/:id" element={<PlayerDetail />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}