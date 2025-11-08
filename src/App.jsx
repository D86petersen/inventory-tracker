import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Printers from './pages/Printers';
import Consumables from './pages/Consumables';
import Backup from './pages/Backup';
import SettingsConversion from './pages/SettingsConversion';
import Reports from './pages/Reports';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="printers" element={<Printers />} />
            <Route path="consumables" element={<Consumables />} />
            <Route path="backup" element={<Backup />} />
            <Route path="settings-conversion" element={<SettingsConversion />} />
            <Route path="reports" element={<Reports />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
