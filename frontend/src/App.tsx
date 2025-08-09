import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/common/Layout';
import ProtectedRoute from './components/common/ProtectedRoute';
import LoginForm from './components/auth/LoginForm';
import RegisterForm from './components/auth/RegisterForm';
import Home from './pages/Home';
import RoomDetails from './pages/RoomDetails';
import MyVisits from './pages/MyVisits';
import AdminRooms from './pages/admin/AdminRooms';
import AdminVisits from './pages/admin/AdminVisits';

const AppRoutes: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <Routes>
      {/* Public routes */}
      <Route 
        path="/login" 
        element={user ? <Navigate to="/" replace /> : <LoginForm />} 
      />
      <Route 
        path="/register" 
        element={user ? <Navigate to="/" replace /> : <RegisterForm />} 
      />
      
      {/* Protected routes */}
      <Route path="/" element={
        <Layout>
          <Home />
        </Layout>
      } />
      
      <Route path="/rooms/:id" element={
        <Layout>
          <RoomDetails />
        </Layout>
      } />
      
      <Route path="/visits/my" element={
        <ProtectedRoute>
          <Layout>
            <MyVisits />
          </Layout>
        </ProtectedRoute>
      } />
      
      {/* Admin routes */}
      <Route path="/admin/rooms" element={
        <ProtectedRoute adminOnly>
          <Layout>
            <AdminRooms />
          </Layout>
        </ProtectedRoute>
      } />
      
      <Route path="/admin/visits" element={
        <ProtectedRoute adminOnly>
          <Layout>
            <AdminVisits />
          </Layout>
        </ProtectedRoute>
      } />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;