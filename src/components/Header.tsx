import { Menu, X, User, SlidersHorizontal, Moon, Sun } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export function Header({ darkMode, onToggleDarkMode }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className={`backdrop-blur-md border-b sticky top-0 z-50 transition-colors duration-300 ${
      darkMode 
        ? 'bg-slate-900/90 border-slate-700' 
        : 'bg-white/80 border-gray-100'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <span className={`text-xl transition-colors duration-300 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>praszo</span>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <button className={`text-sm transition-colors flex items-center gap-1 ${
                darkMode 
                  ? 'text-gray-300 hover:text-white' 
                  : 'text-gray-900 hover:text-gray-600'
              }`}>
                Properties
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </nav>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button className={`px-5 py-2 text-sm transition-colors ${
              darkMode 
                ? 'text-gray-300 hover:text-white' 
                : 'text-gray-700 hover:text-gray-900'
            }`}>
              Login
            </button>
            <button className={`px-5 py-2 text-sm transition-colors ${
              darkMode 
                ? 'text-gray-300 hover:text-white' 
                : 'text-gray-700 hover:text-gray-900'
            }`}>
              Signup
            </button>
            <button className={`p-2 transition-colors ${
              darkMode 
                ? 'text-gray-300 hover:text-white' 
                : 'text-gray-700 hover:text-gray-900'
            }`}>
              <SlidersHorizontal className="w-5 h-5" />
            </button>
            
            {/* Dark Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              className={`p-2 rounded-lg transition-all duration-300 ${
                darkMode 
                  ? 'bg-slate-800 text-yellow-300 hover:bg-slate-700' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            {/* Mobile Dark Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              className={`p-2 rounded-lg transition-all duration-300 ${
                darkMode 
                  ? 'bg-slate-800 text-yellow-300' 
                  : 'bg-gray-100 text-gray-700'
              }`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 transition-colors ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className={`md:hidden border-t py-4 transition-colors duration-300 ${
            darkMode ? 'border-slate-700' : 'border-gray-100'
          }`}>
            <nav className="flex flex-col gap-4">
              <button className={`text-left transition-colors py-2 ${
                darkMode 
                  ? 'text-gray-300 hover:text-white' 
                  : 'text-gray-700 hover:text-gray-900'
              }`}>
                Properties
              </button>
              <div className={`flex flex-col gap-3 pt-4 border-t ${
                darkMode ? 'border-slate-700' : 'border-gray-100'
              }`}>
                <button className={`px-5 py-2 transition-colors text-left ${
                  darkMode 
                    ? 'text-gray-300 hover:text-white' 
                    : 'text-gray-700 hover:text-gray-900'
                }`}>
                  Login
                </button>
                <button className={`px-5 py-2 transition-colors text-left ${
                  darkMode 
                    ? 'text-gray-300 hover:text-white' 
                    : 'text-gray-700 hover:text-gray-900'
                }`}>
                  Signup
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
