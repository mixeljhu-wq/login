import { Heart, Mail, Send } from 'lucide-react';

export function Newsletter() {
  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <div className="relative p-12 bg-gradient-to-r from-rose-50 to-purple-50 rounded-3xl border border-white/60 shadow-xl overflow-hidden">
        {/* Floating Heart Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <Heart className="absolute top-8 left-12 w-20 h-20 text-rose-200/30 fill-rose-200/30 animate-float" style={{animationDelay: '0s'}} />
          <Heart className="absolute top-16 right-16 w-14 h-14 text-purple-200/30 fill-purple-200/30 animate-float" style={{animationDelay: '1.2s'}} />
          <Heart className="absolute bottom-16 left-20 w-16 h-16 text-pink-200/30 fill-pink-200/30 animate-float" style={{animationDelay: '2.4s'}} />
          <Heart className="absolute bottom-12 right-24 w-18 h-18 text-rose-200/30 fill-rose-200/30 animate-float" style={{animationDelay: '1.8s'}} />
          <Heart className="absolute top-1/2 left-1/4 w-12 h-12 text-purple-200/30 fill-purple-200/30 animate-float" style={{animationDelay: '0.6s'}} />
          <Heart className="absolute top-1/3 right-1/3 w-10 h-10 text-pink-200/30 fill-pink-200/30 animate-float" style={{animationDelay: '2s'}} />
          <Heart className="absolute bottom-1/4 right-1/4 w-14 h-14 text-rose-200/30 fill-rose-200/30 animate-float" style={{animationDelay: '1.4s'}} />
        </div>

        <div className="relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-rose-500 to-purple-500 rounded-2xl shadow-lg">
              <Mail className="w-8 h-8 text-white" />
            </div>

            {/* Heading */}
            <h2 className="text-3xl md:text-4xl tracking-tight text-gray-900">
              Subscribe to Our Newsletter
            </h2>
            
            {/* Description */}
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get exclusive updates on new designs, special offers, and heartwarming customer stories. 
              Be the first to know about our limited edition collections!
            </p>

            {/* Form */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto mt-8">
              <div className="flex-1 relative">
                <input 
                  type="email" 
                  placeholder="Enter your email address"
                  className="w-full px-6 py-4 bg-white/80 backdrop-blur-sm border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
                />
              </div>
              <button className="px-8 py-4 bg-gradient-to-r from-rose-600 to-purple-600 text-white rounded-full hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2">
                <span>Subscribe</span>
                <Send className="w-4 h-4" />
              </button>
            </div>

            {/* Privacy note */}
            <p className="text-xs text-gray-500">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
