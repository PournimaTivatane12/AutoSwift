
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MOCK_CARS } from '../constants.tsx';
import { Phone, MessageSquare, MapPin, CheckCircle2, Share2, Info, ShoppingBag } from 'lucide-react';
import { geminiService } from '../geminiService.ts';

const CarDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const car = MOCK_CARS.find(c => c.id === id);
  const [activeImage, setActiveImage] = useState(car?.images[0] || '');
  const [aiDescription, setAiDescription] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    if (car) {
      setLoadingAi(true);
      geminiService.generateCarDescription(car)
        .then(desc => setAiDescription(desc))
        .catch(() => setAiDescription("The ultimate driving machine for pure enthusiasts."))
        .finally(() => setLoadingAi(false));
    }
  }, [car]);

  if (!car) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4 text-white">Car Not Found</h2>
        <Link to="/cars" className="text-blue-600 hover:underline">Return to all cars</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      <nav className="flex mb-8 text-sm text-gray-500">
        <Link to="/" className="hover:text-blue-600">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/cars" className="hover:text-blue-600">Inventory</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-300 font-medium">{car.make} {car.model}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-4">
            <div className="h-[450px] rounded-[2rem] overflow-hidden shadow-2xl border border-gray-800">
              <img src={activeImage} alt={car.model} className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="bg-gray-900 p-8 rounded-[2rem] border border-gray-800">
            <h2 className="text-2xl font-bold mb-6 text-white">Specifications</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'Make', value: car.make },
                { label: 'Model', value: car.model },
                { label: 'Year', value: car.year },
                { label: 'Transmission', value: car.transmission },
                { label: 'Fuel Type', value: car.fuelType },
                { label: 'Mileage', value: `${car.mileage.toLocaleString()} mi` },
              ].map((spec, i) => (
                <div key={i} className="space-y-1">
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">{spec.label}</p>
                  <p className="font-bold text-gray-200">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-900 p-8 rounded-[2rem] border border-gray-800">
            <h2 className="text-2xl font-bold mb-6 text-white">AI Experience Description</h2>
            <div className="bg-blue-600/5 p-6 rounded-2xl border border-blue-600/20">
              <div className="flex items-center space-x-2 mb-4 text-blue-500">
                <Info size={20} />
                <h3 className="font-bold text-sm tracking-widest uppercase">Intelligent Analysis</h3>
              </div>
              {loadingAi ? (
                <div className="animate-pulse space-y-2">
                  <div className="h-4 bg-blue-900/50 rounded w-3/4"></div>
                  <div className="h-4 bg-blue-900/50 rounded"></div>
                </div>
              ) : (
                <p className="text-gray-300 leading-relaxed italic text-sm">
                  {aiDescription}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gray-900 p-6 rounded-[2rem] border border-gray-800 sticky top-24 shadow-2xl">
            <div className="mb-8">
              <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">Reserved Price</span>
              <div className="text-4xl font-black text-blue-500 mt-1">
                ${car.price.toLocaleString()}
              </div>
            </div>

            <div className="space-y-4">
              <button 
                onClick={() => navigate(`/checkout/${car.id}`)}
                className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black flex items-center justify-center space-x-3 hover:bg-blue-500 transition shadow-xl shadow-blue-600/20 active:scale-95"
              >
                <ShoppingBag size={20} />
                <span>SECURE CHECKOUT</span>
              </button>
              
              <div className="grid grid-cols-2 gap-4">
                <button className="bg-gray-800 text-white py-4 rounded-2xl font-bold flex items-center justify-center space-x-2">
                  <Phone size={18} className="text-blue-500" />
                  <span>Call</span>
                </button>
                <a 
                  href={`https://wa.me/966500000000?text=I'm interested in the ${car.make} ${car.model}`}
                  className="bg-green-600/10 text-green-500 py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 border border-green-500/20"
                >
                  <MessageSquare size={18} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;
