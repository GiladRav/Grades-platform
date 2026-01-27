
import React, { useState } from 'react';
import { findStudentById } from './services/dataService';
import { AppState, StudentRecord } from './types';
import Layout from './components/Layout';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashboard';

const ADMIN_ID = 'Edugaming84';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    isLoggedIn: false,
    isAdmin: false,
    currentUser: null,
    error: null,
  });

  const handleLogin = (id: string) => {
    // Check for admin login
    if (id === ADMIN_ID) {
      setState({
        isLoggedIn: true,
        isAdmin: true,
        currentUser: null,
        error: null,
      });
      return;
    }

    const student = findStudentById(id);
    if (student) {
      setState({
        isLoggedIn: true,
        isAdmin: false,
        currentUser: student,
        error: null,
      });
    } else {
      setState({
        ...state,
        error: "מזהה סטודנט לא נמצא. אנא בדוק שוב את המזהה שהזנת.",
      });
    }
  };

  const handleLogout = () => {
    setState({
      isLoggedIn: false,
      isAdmin: false,
      currentUser: null,
      error: null,
    });
  };

  return (
    <Layout>
      {!state.isLoggedIn ? (
        <Login onLogin={handleLogin} error={state.error} />
      ) : state.isAdmin ? (
        <AdminDashboard onLogout={handleLogout} />
      ) : (
        state.currentUser && (
          <Dashboard 
            student={state.currentUser} 
            onLogout={handleLogout} 
          />
        )
      )}
    </Layout>
  );
};

export default App;
