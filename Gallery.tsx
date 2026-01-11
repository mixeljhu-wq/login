import { ImageWithFallback } from './figma/ImageWithFallback';
import { Sparkles } from 'lucide-react';
import { CustomerPhotos } from './CustomerPhotos';

const galleryItems = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1758847277409-1f77eaef01a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBvd25lciUyMHBldCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NTczMjg3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Pet Portrait Keychain",
    category: "Pets"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1626260643680-498ad30ef65b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBvd25lciUyMGhhcHB5fGVufDF8fHx8MTc2NTczMjg3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Custom Cat Memory",
    category: "Pets"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1506014299253-3725319c0f69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBob2xkaW5nJTIwaGFuZHN8ZW58MXx8fHwxNzY1NzAxOTMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Couples Collection",
    category: "Couples"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1761210875101-1273b9ae5600?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdyYXZlZCUyMG5lY2tsYWNlJTIwcGVuZGFudHxlbnwxfHx8fDE3NjU3MzI4NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Engraved Pendant",
    category: "Necklaces"
  }
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-rose-200 mb-4">
          <Sparkles className="w-4 h-4 text-rose-600" />
          <span className="text-sm text-gray-700">Customer Favorites</span>
        </div>
        <h2 className="text-4xl md:text-5xl tracking-tight text-gray-900 mb-4">
          Moments We've
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-rose-600">
            Brought to Life
          </span>
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Real stories, real emotions, captured forever in beautiful jewelry
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {galleryItems.map((item, index) => (
          <div 
            key={item.id}
            className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            style={{
              animationDelay: `${index * 100}ms`
            }}
          >
            <div className="relative aspect-square overflow-hidden">
              <ImageWithFallback 
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-xs text-rose-300 mb-1">{item.category}</p>
                <p className="text-white">{item.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-8 bg-gradient-to-r from-rose-50 to-purple-50 rounded-3xl border border-white/60">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-3xl text-gray-900 mb-4">
              Ready to Create Something Special?
            </h3>
            <p className="text-gray-600 mb-6">
              Join thousands of happy customers who've transformed their memories into timeless keepsakes. 
              Every piece is handcrafted with precision and care.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-3 bg-gradient-to-r from-rose-600 to-purple-600 text-white rounded-full hover:shadow-lg transition-all">
                Get Started Now
              </button>
              <button className="px-6 py-3 bg-white border border-gray-300 rounded-full hover:shadow-lg transition-all">
                View All Products
              </button>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl">
                <div className="text-3xl text-rose-600 mb-1">5000+</div>
                <div className="text-sm text-gray-600">Happy Customers</div>
              </div>
              <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl">
                <div className="text-3xl text-purple-600 mb-1">100%</div>
                <div className="text-sm text-gray-600">Satisfaction</div>
              </div>
              <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl">
                <div className="text-3xl text-amber-600 mb-1">★ 4.9</div>
                <div className="text-sm text-gray-600">Rating</div>
              </div>
              <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl">
                <div className="text-3xl text-rose-600 mb-1">7-10</div>
                <div className="text-sm text-gray-600">Days Delivery</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Photos Scrolling Section */}
      <CustomerPhotos />
    </section>
  );
}