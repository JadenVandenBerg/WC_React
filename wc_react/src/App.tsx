import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Elo from './pages/Elo'
import Season1 from './pages/Season1'
import Season2 from './pages/Season2'
import Season3 from './pages/Season3'
import Season4 from './pages/Season4'
import Dashboard from "./Dashboard";
import Victors from './pages/Victors';
import Trophies from './pages/Trophies';
import SeasonDetails from './pages/SeasonDetails';
import GameTable from './pages/GameTable';
import SeasonTable from './pages/SeasonTable';
import TotalRanking from './pages/TotalRanking';
import Season5 from './pages/Season5';
import CombinedElo from './pages/CombinedElo';
import HighestPeaks from './pages/HighestPeaks';
import HeadToHead from './pages/HeadToHead';
import Season6 from './pages/Season6';
import LowestLows from './pages/LowestLows';
import Season7 from './pages/Season7';
import Season8 from './pages/Season8';
import Season9 from './pages/Season9';


function App() {
  return (
    <div
      style={{
        minHeight: '100vh',
        margin: 0,
        padding: 0,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<Elo />} />
            <Route path="/victors" element={<Victors />} />
            <Route path="/trophies" element={<Trophies />} />
            <Route path="/seasonDetails/:id" element={<SeasonDetails />} />
            <Route path="/season1" element={<Season1 />} />
            <Route path="/season2" element={<Season2 />} />
            <Route path="/season3" element={<Season3 />} />
            <Route path="/season4" element={<Season4 />} />
            <Route path="/season5" element={<Season5 />} />
            <Route path="/season6" element={<Season6 />} />
            <Route path="/season7" element={<Season7 />} />
            <Route path="/season8" element={<Season8 />} />
            <Route path="/season9" element={<Season9 />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/gameTable" element={<GameTable />} />
            <Route path="/seasonTable" element={<SeasonTable />} />
            <Route path="/totalRanking" element={<TotalRanking />} />
            <Route path="/combinedElo" element={<CombinedElo />} />
            <Route path="/highestPeaks" element={<HighestPeaks />} />
            <Route path="/LowestLows" element={<LowestLows />} />
            <Route path="/headToHead" element={<HeadToHead />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;