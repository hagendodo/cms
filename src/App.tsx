import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Import pages using absolute paths
import LoginPage from '@/pages/auth/login-page';
import HomePage from '@/pages/home/home-page';
import DashboardPage from '@/pages/dashboard/dashboard-page';

// Import the new ProtectedRoute component
import ProtectedRoute from '@/components/protected-route';
import ProfilePage from './pages/profile/profile-page';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* === Public Routes === */}
        {/* These routes are accessible to everyone */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* === Protected Routes === */}
        {/* This wrapper checks for authentication. 
          Any route nested inside will only be rendered if the user is logged in.
          Otherwise, they will be redirected to the 'redirectPath' (defaulting to '/').
        */}
        <Route element={<ProtectedRoute redirectPath="/" />}>
          <Route path="/admin" element={<DashboardPage />} />
          <Route path="/admin/profile" element={<ProfilePage />} />
          {/* You can add more protected routes here, e.g.: */}
          {/* <Route path="/profile" element={<ProfilePage />} /> */}
          {/* <Route path="/settings" element={<SettingsPage />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;