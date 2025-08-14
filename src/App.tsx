import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Dashboard from './components/Dashboard/Dashboard';
import Appointments from './components/Appointments/Appointments';
import Prescriptions from './components/Prescriptions/Prescriptions';
import Messages from './components/Messages/Messages';
import Payments from './components/Payments/Payments';
import CarePlans from './components/CarePlans/CarePlans';
import Layout from './components/Layout/Layout';
import PrivateRoute from './components/Auth/PrivateRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-slate-50">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={
              <PrivateRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </PrivateRoute>
            } />
            <Route path="/appointments" element={
              <PrivateRoute>
                <Layout>
                  <Appointments />
                </Layout>
              </PrivateRoute>
            } />
            <Route path="/prescriptions" element={
              <PrivateRoute>
                <Layout>
                  <Prescriptions />
                </Layout>
              </PrivateRoute>
            } />
            <Route path="/messages" element={
              <PrivateRoute>
                <Layout>
                  <Messages />
                </Layout>
              </PrivateRoute>
            } />
            <Route path="/payments" element={
              <PrivateRoute>
                <Layout>
                  <Payments />
                </Layout>
              </PrivateRoute>
            } />
            <Route path="/care-plans" element={
              <PrivateRoute>
                <Layout>
                  <CarePlans />
                </Layout>
              </PrivateRoute>
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;