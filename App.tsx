import React, { useState, useEffect } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { BlackBoxPage } from './components/BlackBoxPage';
import { LoginPage } from './components/LoginPage';
import { ConfigProvider } from './context/ConfigContext';
import { ThemeProvider } from './context/ThemeContext';

const AppContent: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  // Handle Startup Sequence
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 6000); // Extended to 6 seconds loading screen
    return () => clearTimeout(timer);
  }, []);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setShowLogin(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowLogin(false);
  };

  if (isLoading) {
    return <LoadingScreen showBars={true} />;
  }

  if (showLogin) {
    return (
      <LoginPage 
        onLoginSuccess={handleLoginSuccess} 
        onCancel={() => setShowLogin(false)} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-black text-white font-['Raleway']">
      <BlackBoxPage 
        isLoggedIn={isLoggedIn} 
        onLogin={() => setShowLogin(true)}
        onLogout={handleLogout}
      />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <ConfigProvider>
        <AppContent />
      </ConfigProvider>
    </ThemeProvider>
  );
};

export default App;