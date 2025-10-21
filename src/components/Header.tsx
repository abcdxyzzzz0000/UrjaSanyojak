import { useState } from 'react';
import { Menu, X, Leaf, MapPin, Users, Zap, Phone, Mail } from 'lucide-react';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/20 backdrop-blur-md border-b border-emerald-100/30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-sky-600 bg-clip-text text-transparent">
                UrjaSanyojak
              </h1>
              <p className="text-xs text-gray-500 -mt-1">CBG Revolution</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#how-it-works" className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 transition-colors duration-200 font-medium">
              <MapPin className="w-4 h-4" />
              How It Works
            </a>
            <a href="#why-join" className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 transition-colors duration-200 font-medium">
              <Users className="w-4 h-4" />
              Why Join
            </a>
            <a href="#feasibility" className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 transition-colors duration-200 font-medium">
              <Zap className="w-4 h-4" />
              Feasibility Check
            </a>
            <a href="#testimonials" className="text-gray-700 hover:text-emerald-600 transition-colors duration-200 font-medium">
              Success Stories
            </a>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a href="#contact" className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 transition-colors duration-200">
              <Phone className="w-4 h-4" />
              <span className="text-sm">Contact</span>
            </a>
            <button className="px-6 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-full font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
              Start Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 transition-colors duration-200"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-white/20 backdrop-blur-md border-b border-emerald-100/30 shadow-lg">
            <nav className="px-4 py-6 space-y-4">
              <a
                href="#how-it-works"
                className="flex items-center gap-3 text-gray-700 hover:text-emerald-600 transition-colors duration-200 font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <MapPin className="w-5 h-5" />
                How It Works
              </a>
              <a
                href="#why-join"
                className="flex items-center gap-3 text-gray-700 hover:text-emerald-600 transition-colors duration-200 font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <Users className="w-5 h-5" />
                Why Join
              </a>
              <a
                href="#feasibility"
                className="flex items-center gap-3 text-gray-700 hover:text-emerald-600 transition-colors duration-200 font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <Zap className="w-5 h-5" />
                Feasibility Check
              </a>
              <a
                href="#testimonials"
                className="flex items-center gap-3 text-gray-700 hover:text-emerald-600 transition-colors duration-200 font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <Mail className="w-5 h-5" />
                Success Stories
              </a>
              <div className="pt-4 border-t border-gray-200">
                <a
                  href="#contact"
                  className="flex items-center gap-3 text-gray-700 hover:text-emerald-600 transition-colors duration-200 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Phone className="w-5 h-5" />
                  Contact Us
                </a>
                <button
                  className="w-full mt-3 px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Start Feasibility Check
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};