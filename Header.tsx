import { Heart, ShoppingCart, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="relative py-6 px-6 border-b border-white/40 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          {/* Logo/Brand */}
          <a href="#" className="flex items-center gap-2 group">
            <Heart className="w-8 h-8 text-rose-600 fill-rose-600 group-hover:scale-110 transition-transform" />
            <span className="text-2xl tracking-tight">Engraved Moments</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-700 hover:text-rose-600 transition-colors">Shop</a>
            <a href="#" className="text-gray-700 hover:text-rose-600 transition-colors">Collections</a>
            <a href="#" className="text-gray-700 hover:text-rose-600 transition-colors">About</a>
            <a href="#" className="text-gray-700 hover:text-rose-600 transition-colors">Contact</a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-white/60 rounded-full transition-colors">
              <ShoppingCart className="w-6 h-6 text-gray-700" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-rose-600 to-purple-600 text-white text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-white/60 rounded-full transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-6 pt-6 border-t border-gray-300 space-y-4">
            <a href="#" className="block text-gray-700 hover:text-rose-600 transition-colors">Shop</a>
            <a href="#" className="block text-gray-700 hover:text-rose-600 transition-colors">Collections</a>
            <a href="#" className="block text-gray-700 hover:text-rose-600 transition-colors">About</a>
            <a href="#" className="block text-gray-700 hover:text-rose-600 transition-colors">Contact</a>
          </nav>
        )}
      </div>
    </header>
  );
}
