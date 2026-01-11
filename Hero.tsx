import { Heart, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <div className="relative overflow-hidden">
      {/* Navigation */}
      <nav className="relative z-20 px-6 py-6 max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-rose-600 fill-rose-600" />
            <span className="text-2xl tracking-tight">Engraved Moments</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#products" className="text-gray-700 hover:text-rose-600 transition-colors">Products</a>
            <a href="#how-it-works" className="text-gray-700 hover:text-rose-600 transition-colors">How It Works</a>
            <a href="#gallery" className="text-gray-700 hover:text-rose-600 transition-colors">Gallery</a>
            <button className="px-6 py-2 bg-gradient-to-r from-rose-600 to-purple-600 text-white rounded-full hover:shadow-lg transition-all">
              Start Creating
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-rose-200">
              <Sparkles className="w-4 h-4 text-rose-600" />
              <span className="text-sm text-gray-700">Handcrafted with Love</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl tracking-tight text-gray-900">
              Engrave Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-purple-600 to-amber-600">
                Precious Moments
              </span>
            </h1>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              Transform your cherished memories into timeless jewelry. 
              Engrave photos of your loved ones, pets, or special moments 
              on beautifully crafted necklaces and keychains.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-gradient-to-r from-rose-600 to-purple-600 text-white rounded-full hover:shadow-xl transition-all transform hover:scale-105">
                Design Your Piece
              </button>
              <button className="px-8 py-4 bg-white/60 backdrop-blur-sm border border-gray-300 rounded-full hover:bg-white transition-all">
                View Collection
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="flex gap-4 items-center">
              {/* Image 1 */}
              <div className="flex-1 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-rose-400 to-purple-400 rounded-2xl blur-2xl opacity-20"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-xl transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1506014299253-3725319c0f69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBob2xkaW5nJTIwaGFuZHN8ZW58MXx8fHwxNzY1NzAxOTMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Couple holding hands"
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>

              {/* Image 2 */}
              <div className="flex-1 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400 rounded-2xl blur-2xl opacity-20"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1758847277409-1f77eaef01a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBvd25lciUyMHBldCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NTczMjg3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Pet with owner"
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>

              {/* Image 3 */}
              <div className="flex-1 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl blur-2xl opacity-20"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-xl transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1626260643680-498ad30ef65b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBvd25lciUyMGhhcHB5fGVufDF8fHx8MTc2NTczMjg3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Cat with owner"
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}