
import React, { useState, useEffect } from 'react';
import { Project } from './types';
import { INITIAL_PROJECTS } from './constants';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Investors from './pages/Investors';
import Admin from './pages/Admin';
import LoginModal from './components/LoginModal';
import StickyContactBar from './components/StickyContactBar';

interface UserInfo {
  email: string;
  role: 'admin' | 'user';
}

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  
  // Auth State
  const [currentUser, setCurrentUser] = useState<UserInfo | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Persistence: Check localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('mehta_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
    
    // Check theme
    const savedTheme = localStorage.getItem('mehta_theme');
    if (savedTheme === 'light') {
      setIsDarkMode(false);
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('mehta_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('mehta_theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const handleLogin = (email: string, role: 'admin' | 'user') => {
    const user = { email, role };
    setCurrentUser(user);
    localStorage.setItem('mehta_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('mehta_user');
    if (currentPage === 'admin') {
      setCurrentPage('home');
    }
  };

  // Restricted Page Logic
  const renderPage = () => {
    if (selectedProject) {
      return (
        <ProjectDetail 
          project={selectedProject} 
          onBack={() => setSelectedProject(null)} 
        />
      );
    }

    // Redirect non-admins from admin page
    if (currentPage === 'admin' && currentUser?.role !== 'admin') {
      setCurrentPage('home');
      return (
        <Home 
          projects={projects} 
          onProjectClick={(p) => setSelectedProject(p)} 
          onNavigate={(p) => setCurrentPage(p)}
        />
      );
    }

    switch (currentPage) {
      case 'home':
        return (
          <Home 
            projects={projects} 
            onProjectClick={(p) => setSelectedProject(p)} 
            onNavigate={(p) => setCurrentPage(p)}
          />
        );
      case 'projects':
        return (
          <Projects 
            projects={projects} 
            onProjectClick={(p) => setSelectedProject(p)} 
          />
        );
      case 'investors':
        return <Investors />;
      case 'admin':
        return <Admin projects={projects} setProjects={setProjects} />;
      default:
        return <Home projects={projects} onProjectClick={(p) => setSelectedProject(p)} onNavigate={(p) => setCurrentPage(p)} />;
    }
  };

  const handleNavigate = (page: string) => {
    setSelectedProject(null);
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <div className="flex flex-col min-h-screen transition-colors duration-500">
      <Navbar 
        currentPage={currentPage} 
        onNavigate={handleNavigate} 
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        onOpenLogin={() => setIsLoginModalOpen(true)}
        currentUser={currentUser}
        onLogout={handleLogout}
      />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
      
      <StickyContactBar />
      
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        onLogin={handleLogin}
      />
    </div>
  );
};

export default App;
