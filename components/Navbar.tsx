
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Sun, Moon, LogIn, User, LogOut } from 'lucide-react';

interface UserInfo {
  email: string;
  role: 'admin' | 'user';
}

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onOpenLogin: () => void;
  currentUser: UserInfo | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  onNavigate, 
  currentPage, 
  isDarkMode, 
  toggleDarkMode, 
  onOpenLogin,
  currentUser,
  onLogout
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Projects', id: 'projects' },
    { name: 'Investors', id: 'investors' },
  ];

  // Only show Admin link if logged in as admin
  if (currentUser?.role === 'admin') {
    navLinks.push({ name: 'Admin', id: 'admin' });
  }

  const getBgColor = () => {
    if (isScrolled) return 'bg-white/95 dark:bg-stone-900/95 backdrop-blur-md shadow-sm py-3';
    return 'bg-transparent py-6';
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${getBgColor()}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        
        {/* Top Left: Auth Section */}
        <div className="flex items-center space-x-4">
          {!currentUser ? (
            <button 
              onClick={onOpenLogin}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                isScrolled 
                ? 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-amber-600 hover:text-white' 
                : 'bg-white/10 text-white hover:bg-white hover:text-stone-900'
              }`}
            >
              <LogIn size={14} />
              <span>Login</span>
            </button>
          ) : (
            <div className="flex items-center space-x-2">
              <div className={`flex items-center space-x-2 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                isScrolled 
                ? 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300' 
                : 'bg-white/10 text-white'
              }`}>
                <User size={14} className={currentUser.role === 'admin' ? 'text-amber-500' : 'text-blue-500'} />
                <span className="hidden sm:inline">{currentUser.email.split('@')[0]}</span>
                <span className="ml-1 opacity-50">({currentUser.role})</span>
              </div>
              <button 
                onClick={onLogout}
                className="p-2 text-stone-400 hover:text-red-500 transition-colors"
                title="Logout"
              >
                <LogOut size={16} />
              </button>
            </div>
          )}
        </div>

        {/* Center: Branding */}
        <div 
          className="flex flex-col items-center cursor-pointer absolute left-1/2 -translate-x-1/2" 
          onClick={() => onNavigate('home')}
        >
          <span className={`text-2xl font-serif font-bold tracking-tight transition-colors ${isScrolled ? 'text-stone-900 dark:text-stone-100' : 'text-white'}`}>
            MEHTA
          </span>
          <span className={`text-[9px] uppercase tracking-[0.4em] font-medium transition-colors ${isScrolled ? 'text-stone-500 dark:text-stone-400' : 'text-stone-300'}`}>
            Urban Developers
          </span>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-8">
          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`text-sm uppercase tracking-widest font-medium transition-colors ${
                  currentPage === link.id 
                    ? 'text-amber-600' 
                    : isScrolled ? 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100' : 'text-stone-200 hover:text-white'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={toggleDarkMode}
              className={`p-2 rounded-full transition-all ${isScrolled ? 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300' : 'bg-white/10 text-white'}`}
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <a 
              href="tel:+912212345678" 
              className={`hidden sm:flex items-center space-x-2 px-5 py-2 rounded-full border transition-all ${
                isScrolled 
                  ? 'border-stone-900 dark:border-stone-100 text-stone-900 dark:text-stone-100 hover:bg-stone-900 dark:hover:bg-stone-100 hover:text-white dark:hover:text-stone-900' 
                  : 'border-white text-white hover:bg-white hover:text-stone-900'
              }`}
            >
              <Phone size={16} />
              <span className="text-xs font-bold uppercase tracking-wider">Contact</span>
            </a>

            {/* Mobile Toggle */}
            <button 
              className="lg:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className={isScrolled ? 'text-stone-900 dark:text-stone-100' : 'text-white'} />
              ) : (
                <Menu className={isScrolled ? 'text-stone-900 dark:text-stone-100' : 'text-white'} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white dark:bg-stone-900 border-b dark:border-stone-800 shadow-xl p-8 flex flex-col space-y-6 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                onNavigate(link.id);
                setIsMenuOpen(false);
              }}
              className={`text-lg font-serif tracking-wide text-left ${
                currentPage === link.id ? 'text-amber-600' : 'text-stone-900 dark:text-stone-100'
              }`}
            >
              {link.name}
            </button>
          ))}
          <div className="pt-6 border-t dark:border-stone-800 flex flex-col space-y-4">
            <span className="text-stone-400 text-xs uppercase tracking-widest">Connect with us</span>
            <div className="flex space-x-4">
              <a href="tel:+912212345678" className="p-3 bg-stone-100 dark:bg-stone-800 rounded-full text-stone-600 dark:text-stone-300"><Phone size={20} /></a>
              <a href="https://wa.me/912212345678" target="_blank" rel="noopener noreferrer" className="p-3 bg-green-50 dark:bg-green-950/20 rounded-full text-green-600 dark:text-green-400">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.438 9.889-9.886.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.89 4.44-9.892 9.886-.001 2.125.593 3.456 1.574 5.111l-.973 3.548 3.585-.941zm11.366-4.527c-.312-.156-1.848-.912-2.134-1.017-.286-.104-.494-.156-.701.156-.207.312-.805 1.017-.987 1.225-.182.208-.364.234-.676.078-.312-.156-1.317-.487-2.51-1.552-.927-.827-1.553-1.848-1.735-2.16-.182-.312-.019-.482.137-.636.141-.139.312-.364.468-.547.156-.182.208-.312.312-.52.104-.208.052-.39-.026-.547-.078-.156-.701-1.693-.962-2.314-.253-.604-.512-.522-.7-.53l-.599-.011c-.208 0-.546.078-.832.39-.286.312-1.092 1.068-1.092 2.604 0 1.536 1.118 3.021 1.274 3.229.156.208 2.199 3.359 5.328 4.709.745.321 1.325.512 1.777.656.748.238 1.429.204 1.967.124.6-.089 1.848-.756 2.108-1.485.26-.729.26-1.354.182-1.485-.077-.13-.285-.208-.597-.364z"/></svg>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
