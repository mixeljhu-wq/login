import { LoginRegister } from './components/LoginRegister';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-rose-50 via-amber-50 to-purple-50">
      {/* Creative Background Pattern */}
      <div className="fixed inset-0 opacity-40 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hearts" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M50 30 C50 15, 30 15, 30 30 C30 15, 10 15, 10 30 C10 50, 30 65, 50 80 C70 65, 90 50, 90 30 C90 15, 70 15, 70 30 C70 15, 50 15, 50 30 Z" 
                    fill="none" stroke="rgba(236, 72, 153, 0.1)" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hearts)" />
        </svg>
      </div>

      <div className="relative z-10">
        <Header />
        <LoginRegister />
        <Footer />
      </div>
    </div>
  );
}