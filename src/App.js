import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import DonationForm from './components/donationForm/DonationForm';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import DonorReportPage from './pages/DonorReportPage';

function AppRouter({ donations, setDonations, machinesSummary, setMachinesSummary }) {
  const navigate = useNavigate();

  const isAdmin = Boolean(localStorage.getItem('authToken'));

  const handleLoginSuccess = () => {
    // after login, go to dashboard
    navigate('/dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('adminUser');
    navigate('/form');
  };

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/form" replace />} />
      <Route
        path="/form"
        element={
          <DonationForm
            onDonationsUpdate={setDonations}
            onMachinesSummaryUpdate={setMachinesSummary}
          />
        }
      />
      <Route
        path="/login"
        element={<LoginPage onLoginSuccess={handleLoginSuccess} />}
      />
      <Route
        path="/dashboard"
        element={isAdmin ? (
          <DashboardPage
            onNavigateToForm={() => navigate('/form')}
            onLogout={handleLogout}
            donations={donations}
            machinesSummary={machinesSummary}
            onNavigateToReport={() => navigate('/report')}
          />
        ) : (
          <Navigate to="/login" replace />
        )}
      />
      <Route
        path="/report"
        element={isAdmin ? (
          <DonorReportPage
            onNavigateToDashboard={() => navigate('/dashboard')}
            onLogout={handleLogout}
            donations={donations}
            setDonations={setDonations}
          />
        ) : (
          <Navigate to="/login" replace />
        )}
      />
    </Routes>
  );
}

function App() {
  const [donations, setDonations] = useState([]);
  const [machinesSummary, setMachinesSummary] = useState(null);

  // On mount, try to fetch initial data? We'll let components fetch as needed.
  useEffect(() => {}, []);

  return (
    <BrowserRouter>
      <AppRouter
        donations={donations}
        setDonations={setDonations}
        machinesSummary={machinesSummary}
        setMachinesSummary={setMachinesSummary}
      />
    </BrowserRouter>
  );
}

export default App;
