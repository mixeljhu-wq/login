import { ImageWithFallback } from './figma/ImageWithFallback';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const customerPhotos = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1609840534416-d42f9b2bdabf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjByb21hbnRpYyUyMGpld2Vscnl8ZW58MXx8fHwxNzY1NzMyODcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Couple with jewelry"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1758847277409-1f77eaef01a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBvd25lciUyMHBldCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NTczMjg3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Dog with owner"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1626260643680-498ad30ef65b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBvd25lciUyMGhhcHB5fGVufDF8fHx8MTc2NTczMjg3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Cat with owner"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1506014299253-3725319c0f69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBob2xkaW5nJTIwaGFuZHN8ZW58MXx8fHwxNzY1NzAxOTMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Couple holding hands"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1761210875101-1273b9ae5600?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdyYXZlZCUyMG5lY2tsYWNlJTIwcGVuZGFudHxlbnwxfHx8fDE3NjU3MzI4NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Engraved necklace"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1572081503349-3e96e33a6f68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZXljaGFpbiUyMGN1c3RvbXxlbnwxfHx8fDE3NjU2MzQ2MDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Custom keychain"
  }
];

export function CustomerPhotos() {
  // Duplicate the photos array to create seamless loop
  const duplicatedPhotos = [...customerPhotos, ...customerPhotos];

  return (
    <div className="py-8 overflow-hidden">
      <div className="relative">
        {/* Left Arrow */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10 pointer-events-none">
          <div className="w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </div>
        </div>

        {/* Right Arrow */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 z-10 pointer-events-none">
          <div className="w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </div>
        </div>

        {/* Scrolling container */}
        <div className="flex gap-4 animate-scroll">
          {duplicatedPhotos.map((photo, index) => (
            <div
              key={`${photo.id}-${index}`}
              className="flex-shrink-0 w-52 h-64 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300"
            >
              <ImageWithFallback
                src={photo.image}
                alt={photo.alt}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}