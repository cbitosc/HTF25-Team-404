import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import DashboardContent from './components/DashboardContent';
import PatientManagement from './components/PatientManagement';
import AppointmentScheduling from './components/AppointmentScheduling';
import RoleDemo from './components/RoleDemo';
import Navigation from './components/Navigation';

const AppContent: React.FC = () => {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');

  if (!user) {
    return <LoginPage />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <div className="space-y-8">
            <DashboardContent />
            <RoleDemo />
          </div>
        );
      case 'patients':
        return <PatientManagement />;
      case 'appointments':
        return <AppointmentScheduling />;
      case 'records':
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Medical Records</h2>
            <p className="text-gray-600">Medical records management coming soon...</p>
          </div>
        );
      case 'lab':
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Lab Tests</h2>
            <p className="text-gray-600">Lab test management coming soon...</p>
          </div>
        );
      case 'staff':
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Staff Management</h2>
            <p className="text-gray-600">Staff management coming soon...</p>
          </div>
        );
      default:
        return (
          <div className="space-y-8">
            <DashboardContent />
            <RoleDemo />
          </div>
        );
    }
  };

  return (
    <Dashboard>
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      {renderPage()}
    </Dashboard>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
