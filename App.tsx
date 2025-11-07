import React, { useState, useCallback } from 'react';
import { Screen, User } from './types';
import { MOCK_USER } from './constants';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import ActionMap from './components/ActionMap';
import Challenges from './components/Challenges';
import Community from './components/Community';
import Profile from './components/Profile';
import BottomNav from './components/BottomNav';
import Header from './components/Header';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [activeScreen, setActiveScreen] = useState<Screen>(Screen.Dashboard);

  const handleLogin = (name: string, email: string, cep: string, ecoName: string) => {
    setUser({ ...MOCK_USER, name, email, cep, ecoName });
    setIsAuthenticated(true);
  };

  const renderScreen = useCallback(() => {
    if (!user) return null;
    switch (activeScreen) {
      case Screen.Dashboard:
        return <Dashboard user={user} />;
      case Screen.ActionMap:
        return <ActionMap />;
      case Screen.Challenges:
        return <Challenges />;
      case Screen.Community:
        return <Community />;
      case Screen.Profile:
        return <Profile user={user} />;
      default:
        return <Dashboard user={user} />;
    }
  }, [activeScreen, user]);

  if (!isAuthenticated) {
    return <Onboarding onLogin={handleLogin} />;
  }

  return (
    <div className="bg-cinza-claro font-sans h-screen w-full flex flex-col max-w-lg mx-auto shadow-2xl">
      {user && <Header user={user} />}
      <main className="flex-grow overflow-y-auto pb-20 bg-gray-50">
        {renderScreen()}
      </main>
      <BottomNav activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
    </div>
  );
};

export default App;
