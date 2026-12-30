
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Car, User, PlusCircle, Bell, LayoutDashboard } from 'lucide-react';

const Header: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="glass border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="bg-blue-600 p-2 rounded-xl group-hover:rotate-12 transition-transform">
                <Car className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-extrabold text-white tracking-tight">Auto<span className="text-blue-500">Swift</span></span>
            </Link>
          </div>

          <nav className="hidden md:flex space-x-1 items-center">
            <Link to="/" className={`px-4 py-2 rounded-lg font-medium transition-colors ${isActive('/') ? 'text-blue-500' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}>Home</Link>
            <Link to="/cars" className={`px-4 py-2 rounded-lg font-medium transition-colors ${isActive('/cars') ? 'text-blue-500' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}>Inventory</Link>
            <Link to="/admin" className={`px-4 py-2 rounded-lg font-medium transition-colors ${isActive('/admin') ? 'text-blue-500' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}>
              <div className="flex items-center space-x-2">
                <LayoutDashboard size={16} />
                <span>Admin</span>
              </div>
            </Link>
          </nav>

          <div className="flex items-center space-x-5">
            <Link 
              to="/add-car" 
              className="bg-blue-600 text-white px-5 py-2.5 rounded-xl flex items-center space-x-2 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 active:scale-95"
            >
              <PlusCircle size={18} />
              <span className="font-semibold text-sm">Post Car</span>
            </Link>
            
            <Link to="/profile" className={`flex items-center space-x-2 p-1 rounded-full border-2 transition-all ${isActive('/profile') ? 'border-blue-500' : 'border-gray-700 hover:border-gray-500'}`}>
              <img 
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop" 
                className="w-8 h-8 rounded-full" 
                alt="Profile" 
              />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
