import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import MatrixPage from './pages/MatrixPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/matrix" element={<MatrixPage />} />
    </Routes>
  );
}

export default App;