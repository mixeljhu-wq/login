import { Heart, Sparkles, PawPrint, Users, Gift, Crown } from 'lucide-react';

const categories = [
  {
    id: 1,
    icon: Heart,
    title: "Love & Romance",
    description: "Couple engravings and romantic jewelry",
    count: "150+ designs",
    gradient: "from-rose-500 to-pink-600"
  },
  {
    id: 2,
    icon: PawPrint,
    title: "Pet Portraits",
    description: "Celebrate your furry companions",
    count: "200+ designs",
    gradient: "from-amber-500 to-orange-600"
  },
  {
    id: 3,
    icon: Users,
    title: "Family Moments",
    description: "Cherish family memories forever",
    count: "120+ designs",
    gradient: "from-purple-500 to-indigo-600"
  },
  {
    id: 4,
    icon: Gift,
    title: "Special Occasions",
    description: "Birthdays, anniversaries & more",
    count: "180+ designs",
    gradient: "from-emerald-500 to-teal-600"
  },
  {
    id: 5,
    icon: Crown,
    title: "Premium Collection",
    description: "Luxury engraved masterpieces",
    count: "80+ designs",
    gradient: "from-violet-500 to-purple-600"
  },
  {
    id: 6,
    icon: Sparkles,
    title: "Custom Creations",
    description: "Design your unique piece",
    count: "Unlimited",
    gradient: "from-fuchsia-500 to-pink-600"
  }
];

export function Categories() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="relative p-12 bg-gradient-to-br from-rose-50 via-purple-50 to-amber-50 rounded-3xl border border-white/60 shadow-xl overflow-hidden">
        {/* Floating Heart Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <Heart className="absolute top-10 left-10 w-16 h-16 text-rose-200/30 fill-rose-200/30 animate-float" style={{animationDelay: '0s'}} />
          <Heart className="absolute top-20 right-20 w-12 h-12 text-purple-200/30 fill-purple-200/30 animate-float" style={{animationDelay: '1s'}} />
          <Heart className="absolute bottom-20 left-1/4 w-20 h-20 text-amber-200/30 fill-amber-200/30 animate-float" style={{animationDelay: '2s'}} />
          <Heart className="absolute bottom-32 right-1/4 w-14 h-14 text-pink-200/30 fill-pink-200/30 animate-float" style={{animationDelay: '1.5s'}} />
          <Heart className="absolute top-1/2 right-10 w-10 h-10 text-rose-200/30 fill-rose-200/30 animate-float" style={{animationDelay: '0.5s'}} />
          <Heart className="absolute bottom-10 left-1/3 w-8 h-8 text-purple-200/30 fill-purple-200/30 animate-float" style={{animationDelay: '2.5s'}} />
        </div>

        <div className="relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-rose-200 mb-4">
              <Sparkles className="w-4 h-4 text-rose-600" />
              <span className="text-sm text-gray-700">Browse Collections</span>
            </div>
            <h2 className="text-4xl md:text-5xl tracking-tight text-gray-900 mb-4">
              Explore Our
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-purple-600">
                Categories
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Find the perfect style for your personalized jewelry
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <div 
                  key={category.id}
                  className="group relative bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/80 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                >
                  <div className={`w-14 h-14 bg-gradient-to-r ${category.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="text-xl text-gray-900 mb-2">{category.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{category.description}</p>
                  <p className={`text-sm bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent`}>
                    {category.count}
                  </p>
                </div>
              );
            })}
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
