import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, LogOut, User as UserIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../hooks/useAuth';
import { auth, googleProvider, signInWithPopup, signOut } from '../lib/firebase';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user } = useAuth();

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${
        isScrolled ? 'bg-offwhite/80 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-sage-500 rounded-lg flex items-center justify-center">
            <ShoppingBag className="text-offwhite w-6 h-6" />
          </div>
          <span className={`text-xl font-display font-bold tracking-tight ${isScrolled ? 'text-sage-900' : 'text-white'}`}>
            NOMAD GEAR
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Collections', 'Destinations'].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              className={`text-sm font-medium transition-colors hover:text-sage-400 ${
                isScrolled ? 'text-sage-700' : 'text-white/90'
              }`}
            >
              {item}
            </a>
          ))}
          
          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || ''} className="w-8 h-8 rounded-full border border-white/20" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-sage-200 flex items-center justify-center">
                    <UserIcon className="w-4 h-4 text-sage-600" />
                  </div>
                )}
                <span className={`text-sm font-semibold ${isScrolled ? 'text-sage-900' : 'text-white'}`}>
                  {user.displayName?.split(' ')[0]}
                </span>
              </div>
              <button 
                onClick={handleLogout}
                className={`p-2 rounded-full transition-all ${
                  isScrolled ? 'hover:bg-sage-100 text-sage-900' : 'hover:bg-white/10 text-white'
                }`}
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button 
              onClick={handleLogin}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                isScrolled 
                  ? 'bg-sage-500 text-offwhite hover:bg-sage-600' 
                  : 'bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
              }`}
            >
              Sign In
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
          {isMobileMenuOpen ? (
            <X className={isScrolled ? 'text-sage-900' : 'text-white'} />
          ) : (
            <Menu className={isScrolled ? 'text-sage-900' : 'text-white'} />
          )}
        </button>
      </div>
    </div>

    <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-offwhite shadow-xl p-6 flex flex-col gap-4 md:hidden"
          >
            {['Collections', 'Destinations'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-lg font-medium text-sage-700 hover:text-sage-500"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            {!user && (
              <button 
                onClick={() => { handleLogin(); setIsMobileMenuOpen(false); }}
                className="w-full py-4 bg-sage-500 text-white rounded-xl font-bold"
              >
                Sign In
              </button>
            )}
            {user && (
              <button 
                onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }}
                className="w-full py-4 border border-sage-200 text-sage-700 rounded-xl font-bold flex items-center justify-center gap-2"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
