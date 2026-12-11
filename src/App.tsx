import { HashRouter, Route, Routes } from 'react-router-dom';
import { LangProvider } from './i18n/LangContext';
import HomePage from './pages/HomePage';
import RouteDetailPage from './pages/RouteDetailPage';
import OverviewPage from './pages/OverviewPage';
import PlacePage from './pages/PlacePage';
import PwaStatus from './components/PwaStatus';

export default function App() {
  return (
    <LangProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/overview" element={<OverviewPage />} />
          <Route path="/place/:id" element={<PlacePage />} />
          <Route path="/route/:id" element={<RouteDetailPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </HashRouter>
      <PwaStatus />
    </LangProvider>
  );
}
