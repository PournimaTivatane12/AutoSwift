
import React from 'react';
import { Link } from 'react-router-dom';
import { Car } from '../types.ts';
import { Gauge, Calendar, ShieldCheck, Heart } from 'lucide-react';

interface Props {
  car: Car;
}

const CarCard: React.FC<Props> = ({ car }) => {
  return (
    <div className="group relative bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10">
      <Link to={`/car/${car.id}`} className="block">
        <div className="relative h-56 overflow-hidden">
          <img 
            src={car.images[0]} 
            alt={`${car.make} ${car.model}`}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60"></div>
          
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1 text-[10px] uppercase tracking-widest font-bold rounded-full shadow-lg ${car.condition === 'New' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300'}`}>
              {car.condition}
            </span>
          </div>

          <button className="absolute top-4 right-4 p-2 bg-gray-900/50 backdrop-blur-md rounded-full text-white hover:text-red-500 transition-colors">
            <Heart size={18} fill="currentColor" className="fill-transparent hover:fill-red-500" />
          </button>
        </div>
        
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                {car.make} {car.model}
              </h3>
              <p className="text-gray-500 text-sm">{car.year} • {car.transmission}</p>
            </div>
            <div className="text-right">
              <span className="block text-2xl font-black text-blue-500">
                ${car.price.toLocaleString()}
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-gray-800">
            <div className="flex items-center text-gray-400 text-xs space-x-2">
              <Gauge size={14} className="text-blue-500" />
              <span>{car.mileage.toLocaleString()} mi</span>
            </div>
            <div className="flex items-center text-gray-400 text-xs space-x-2">
              <ShieldCheck size={14} className="text-blue-500" />
              <span>Verified</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default CarCard;
