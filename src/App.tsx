import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { ManagerDashboardPage } from './pages/ManagerDashboardPage';
import { TenantDashboardPage } from './pages/TenantDashboardPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { LoadingSpinner } from './components/common/LoadingSpinner';

// Protected Route Component
const ProtectedRoute: React.FC<{
  children: React.ReactNode;
  requiredUserType?: 'manager' | 'tenant';
}> = ({ children, requiredUserType }) => {
  const { isAuthenticated, userType, isHydrated } = useAuth();

  // Avoid redirecting before we know hydration state
  if (!isHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="md" text="Loading..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredUserType && userType !== requiredUserType) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

function AppRoutes() {
  const { isAuthenticated, userType, userId, login } = useAuth();

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route
        path="/login"
        element={
          isAuthenticated ? (
            <Navigate
              to={
                userType === 'manager'
                  ? '/manager/dashboard'
                  : '/tenant/dashboard'
              }
              replace
            />
          ) : (
            <LoginPage onLogin={login} />
          )
        }
      />

      {/* Protected Routes */}
      <Route
        path="/manager/dashboard"
        element={
          <ProtectedRoute requiredUserType="manager">
            <ManagerDashboardPage managerId={userId || 'pm-001'} />
          </ProtectedRoute>
        }
      />

      <Route
        path="/tenant/dashboard"
        element={
          <ProtectedRoute requiredUserType="tenant">
            <TenantDashboardPage tenantId={userId || 'tenant-001'} />
          </ProtectedRoute>
        }
      />

      {/* Property Detail Route */}
      <Route path="/property/:id" element={<PropertyDetailPage />} />

      {/* 404 - Redirect to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
