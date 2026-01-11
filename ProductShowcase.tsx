import { Heart, Key, Gem, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

const categories = [
  { id: 'necklaces', name: 'Necklaces', icon: Heart },
  { id: 'bracelets', name: 'Bracelets', icon: Gem },
  { id: 'keychains', name: 'Keychains', icon: Key },
  { id: 'rings', name: 'Rings', icon: Sparkles }
];

const products = {
  necklaces: [
    {
      id: 1,
      title: "Heart Photo Necklace",
      price: "$49.99",
      image: "https://images.unsplash.com/photo-1761210875101-1273b9ae5600?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdyYXZlZCUyMG5lY2tsYWNlJTIwcGVuZGFudHxlbnwxfHx8fDE3NjU3MzI4NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 2,
      title: "Circular Pet Portrait",
      price: "$54.99",
      image: "https://images.unsplash.com/photo-1758847277409-1f77eaef01a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBvd25lciUyMHBldCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NTczMjg3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 3,
      title: "Couple's Memory Pendant",
      price: "$59.99",
      image: "https://images.unsplash.com/photo-1609840534416-d42f9b2bdabf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjByb21hbnRpYyUyMGpld2Vscnl8ZW58MXx8fHwxNzY1NzMyODcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 4,
      title: "Square Engraved Pendant",
      price: "$52.99",
      image: "https://images.unsplash.com/photo-1506014299253-3725319c0f69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBob2xkaW5nJTIwaGFuZHN8ZW58MXx8fHwxNzY1NzAxOTMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 5,
      title: "Rose Gold Heart",
      price: "$64.99",
      image: "https://images.unsplash.com/photo-1626260643680-498ad30ef65b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBvd25lciUyMGhhcHB5fGVufDF8fHx8MTc2NTczMjg3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 6,
      title: "Custom Bar Necklace",
      price: "$47.99",
      image: "https://images.unsplash.com/photo-1761210875101-1273b9ae5600?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdyYXZlZCUyMG5lY2tsYWNlJTIwcGVuZGFudHxlbnwxfHx8fDE3NjU3MzI4NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 7,
      title: "Oval Photo Locket",
      price: "$56.99",
      image: "https://images.unsplash.com/photo-1609840534416-d42f9b2bdabf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjByb21hbnRpYyUyMGpld2Vscnl8ZW58MXx8fHwxNzY1NzMyODcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 8,
      title: "Diamond Cut Circle",
      price: "$69.99",
      image: "https://images.unsplash.com/photo-1758847277409-1f77eaef01a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBvd25lciUyMHBldCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NTczMjg3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ],
  bracelets: [
    {
      id: 9,
      title: "Chain Link Bracelet",
      price: "$44.99",
      image: "https://images.unsplash.com/photo-1506014299253-3725319c0f69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBob2xkaW5nJTIwaGFuZHN8ZW58MXx8fHwxNzY1NzAxOTMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 10,
      title: "Charm Photo Bracelet",
      price: "$52.99",
      image: "https://images.unsplash.com/photo-1626260643680-498ad30ef65b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBvd25lciUyMGhhcHB5fGVufDF8fHx8MTc2NTczMjg3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 11,
      title: "Bangle Engraved",
      price: "$58.99",
      image: "https://images.unsplash.com/photo-1761210875101-1273b9ae5600?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdyYXZlZCUyMG5lY2tsYWNlJTIwcGVuZGFudHxlbnwxfHx8fDE3NjU3MzI4NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 12,
      title: "Leather Photo Band",
      price: "$39.99",
      image: "https://images.unsplash.com/photo-1609840534416-d42f9b2bdabf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjByb21hbnRpYyUyMGpld2Vscnl8ZW58MXx8fHwxNzY1NzMyODcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 13,
      title: "Beaded Memory",
      price: "$49.99",
      image: "https://images.unsplash.com/photo-1758847277409-1f77eaef01a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBvd25lciUyMHBldCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NTczMjg3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 14,
      title: "Cuff Bracelet",
      price: "$62.99",
      image: "https://images.unsplash.com/photo-1506014299253-3725319c0f69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBob2xkaW5nJTIwaGFuZHN8ZW58MXx8fHwxNzY1NzAxOTMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 15,
      title: "Adjustable Photo Band",
      price: "$45.99",
      image: "https://images.unsplash.com/photo-1626260643680-498ad30ef65b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBvd25lciUyMGhhcHB5fGVufDF8fHx8MTc2NTczMjg3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 16,
      title: "Tennis Bracelet",
      price: "$74.99",
      image: "https://images.unsplash.com/photo-1761210875101-1273b9ae5600?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdyYXZlZCUyMG5lY2tsYWNlJTIwcGVuZGFudHxlbnwxfHx8fDE3NjU3MzI4NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ],
  keychains: [
    {
      id: 17,
      title: "Pet Portrait Keychain",
      price: "$29.99",
      image: "https://images.unsplash.com/photo-1758847277409-1f77eaef01a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBvd25lciUyMHBldCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NTczMjg3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 18,
      title: "Heart Shape Chain",
      price: "$24.99",
      image: "https://images.unsplash.com/photo-1626260643680-498ad30ef65b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBvd25lciUyMGhhcHB5fGVufDF8fHx8MTc2NTczMjg3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 19,
      title: "Rectangle Photo Tag",
      price: "$27.99",
      image: "https://images.unsplash.com/photo-1572081503349-3e96e33a6f68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZXljaGFpbiUyMGN1c3RvbXxlbnwxfHx8fDE3NjU2MzQ2MDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 20,
      title: "Circle Engraved",
      price: "$26.99",
      image: "https://images.unsplash.com/photo-1609840534416-d42f9b2bdabf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjByb21hbnRpYyUyMGpld2Vscnl8ZW58MXx8fHwxNzY1NzMyODcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 21,
      title: "Leather Tag Chain",
      price: "$32.99",
      image: "https://images.unsplash.com/photo-1506014299253-3725319c0f69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBob2xkaW5nJTIwaGFuZHN8ZW58MXx8fHwxNzY1NzAxOTMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 22,
      title: "Double-Sided Photo",
      price: "$34.99",
      image: "https://images.unsplash.com/photo-1758847277409-1f77eaef01a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBvd25lciUyMHBldCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NTczMjg3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 23,
      title: "Star Shape Chain",
      price: "$28.99",
      image: "https://images.unsplash.com/photo-1626260643680-498ad30ef65b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBvd25lciUyMGhhcHB5fGVufDF8fHx8MTc2NTczMjg3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 24,
      title: "Paw Print Keychain",
      price: "$31.99",
      image: "https://images.unsplash.com/photo-1572081503349-3e96e33a6f68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZXljaGFpbiUyMGN1c3RvbXxlbnwxfHx8fDE3NjU2MzQ2MDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ],
  rings: [
    {
      id: 25,
      title: "Signet Photo Ring",
      price: "$79.99",
      image: "https://images.unsplash.com/photo-1761210875101-1273b9ae5600?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdyYXZlZCUyMG5lY2tsYWNlJTIwcGVuZGFudHxlbnwxfHx8fDE3NjU3MzI4NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 26,
      title: "Band Ring Engraved",
      price: "$69.99",
      image: "https://images.unsplash.com/photo-1609840534416-d42f9b2bdabf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjByb21hbnRpYyUyMGpld2Vscnl8ZW58MXx8fHwxNzY1NzMyODcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 27,
      title: "Photo Stone Ring",
      price: "$89.99",
      image: "https://images.unsplash.com/photo-1506014299253-3725319c0f69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBob2xkaW5nJTIwaGFuZHN8ZW58MXx8fHwxNzY1NzAxOTMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 28,
      title: "Stackable Memory",
      price: "$54.99",
      image: "https://images.unsplash.com/photo-1626260643680-498ad30ef65b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBvd25lciUyMGhhcHB5fGVufDF8fHx8MTc2NTczMjg3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 29,
      title: "Spinner Photo Ring",
      price: "$74.99",
      image: "https://images.unsplash.com/photo-1758847277409-1f77eaef01a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBvd25lciUyMHBldCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NTczMjg3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 30,
      title: "Vintage Style Ring",
      price: "$84.99",
      image: "https://images.unsplash.com/photo-1761210875101-1273b9ae5600?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdyYXZlZCUyMG5lY2tsYWNlJTIwcGVuZGFudHxlbnwxfHx8fDE3NjU3MzI4NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 31,
      title: "Minimalist Band",
      price: "$64.99",
      image: "https://images.unsplash.com/photo-1609840534416-d42f9b2bdabf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjByb21hbnRpYyUyMGpld2Vscnl8ZW58MXx8fHwxNzY1NzMyODcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 32,
      title: "Wide Photo Ring",
      price: "$94.99",
      image: "https://images.unsplash.com/photo-1506014299253-3725319c0f69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBob2xkaW5nJTIwaGFuZHN8ZW58MXx8fHwxNzY1NzAxOTMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ]
};

export function ProductShowcase() {
  const [activeCategory, setActiveCategory] = useState('necklaces');

  return (
    <section id="products" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-purple-200 mb-4">
          <Sparkles className="w-4 h-4 text-purple-600" />
          <span className="text-sm text-gray-700">Our Collection</span>
        </div>
        <h2 className="text-4xl md:text-5xl tracking-tight text-gray-900 mb-4">
          Treasures That Tell
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-purple-600">
            Your Story
          </span>
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Each piece is carefully crafted to preserve your most precious memories
        </p>
      </div>

      {/* Category Buttons */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full transition-all duration-300 flex items-center gap-2 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-rose-600 to-purple-600 text-white shadow-lg scale-105'
                  : 'bg-white/60 backdrop-blur-sm border border-gray-300 text-gray-700 hover:shadow-md hover:scale-105'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{category.name}</span>
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products[activeCategory as keyof typeof products].map((product) => (
          <div 
            key={product.id}
            className="group relative bg-white/40 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/60 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
          >
            <div className="relative h-64 overflow-hidden">
              <ImageWithFallback 
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            
            <div className="p-5 space-y-2">
              <h3 className="text-lg text-gray-900">{product.title}</h3>
              <div className="flex items-center justify-between">
                <span className="text-xl text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-purple-600">{product.price}</span>
                <button className="px-4 py-2 bg-gradient-to-r from-rose-600 to-purple-600 text-white text-sm rounded-full hover:shadow-lg transition-all">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}