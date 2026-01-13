
import React, { useState } from 'react';
import { findStudentById } from './services/dataService';
import { AppState, StudentRecord } from './types';
import Layout from './components/Layout';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    isLoggedIn: false,
    currentUser: null,
    error: null,
  });

  const handleLogin = (id: string) => {
    const student = findStudentById(id);
    if (student) {
      setState({
        isLoggedIn: true,
        currentUser: student,
        error: null,
      });
    } else {
      setState({
        ...state,
        error: "מספר תעודת הזהות לא נמצא. אנא בדוק שוב את המספר שהזנת.",
      });
    }
  };

  const handleLogout = () => {
    setState({
      isLoggedIn: false,
      currentUser: null,
      error: null,
    });
  };

  return (
    <Layout>
      {!state.isLoggedIn ? (
        <Login onLogin={handleLogin} error={state.error} />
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
