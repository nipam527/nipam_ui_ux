import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';

import Dashboard from './pages/Dashboard';
import Traffic from './pages/Traffic';
import Environment from './pages/Environment';
import Utilities from './pages/Utilities';
import Incidents from './pages/Incidents';
import Feedback from './pages/Feedback';
import Analytics from './pages/Analytics';
import Users from './pages/Users';
import Settings from './pages/Settings';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="traffic" element={<Traffic />} />
          <Route path="environment" element={<Environment />} />
          <Route path="utilities" element={<Utilities />} />
          <Route path="incidents" element={<Incidents />} />
          <Route path="feedback" element={<Feedback />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="users" element={<Users />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
