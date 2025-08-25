import React, { useState } from 'react';
import LoginForm from './components/LoginForm';
import Navigation from './components/Navigation';
import NewsSection from './components/sections/NewsSection';
import ArticlesSection from './components/sections/ArticlesSection';
import FestivalsSection from './components/sections/FestivalsSection';
import AboutSection from './components/sections/AboutSection';
import ContactSection from './components/sections/ContactSection';
import { User, LoginCredentials, NavigationTab } from './types/auth';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<NavigationTab>('news');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock successful login
    setUser({
      id: '1',
      email: credentials.email,
      name: credentials.email.split('@')[0].charAt(0).toUpperCase() + credentials.email.split('@')[0].slice(1),
      avatar: undefined
    });
    
    setIsLoading(false);
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('news');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'news':
        return <NewsSection />;
      case 'articles':
        return <ArticlesSection />;
      case 'festivals':
        return <FestivalsSection />;
      case 'about':
        return <AboutSection />;
      case 'contact':
        return <ContactSection />;
      default:
        return <NewsSection />;
    }
  };

  if (!user) {
    return <LoginForm onLogin={handleLogin} isLoading={isLoading} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation
        activeTab={activeTab}
        onTabChange={setActiveTab}
        user={user}
        onLogout={handleLogout}
      />
      <main className="transition-all duration-300 ease-in-out">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;