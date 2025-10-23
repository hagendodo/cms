import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/auth/login-page";
import HomePage from "./pages/home/home-page";
import DashboardPage from "./pages/dashboard/dashboard-page";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
