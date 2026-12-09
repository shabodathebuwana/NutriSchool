
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import MealMenu from './pages/MealMenu';
import MealRecords from './pages/MealRecords';
import MonthlyReports from './pages/MonthlyReports';
import UserManagement from './pages/UserManagement';
import SchoolSettings from './pages/SchoolSettings';
import NutritionOfficer from './pages/NutritionOfficer';
import CommentsSuggestions from './pages/CommentsSuggestions';

import Navbar from './components/Navbar';
import './AppLayout.css';

function AppLayout() {
  return (
    <div className="nutri-app-layout">
      <Navbar />

      <main className="nutri-main-content">
        <Outlet />
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/meal-menu" element={<MealMenu />} />
          <Route path="/meal-records" element={<MealRecords />} />
          <Route path="/monthly-reports" element={<MonthlyReports />} />
          <Route path="/user-management" element={<UserManagement />} />
          <Route path="/school-settings" element={<SchoolSettings />} />
          <Route path="/comments-suggestions" element={<CommentsSuggestions />} />
          <Route path="/nutrition-officer" element={<NutritionOfficer />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
