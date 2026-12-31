
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, Users, Car, DollarSign, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { MOCK_CARS } from '../constants.tsx';

const AdminDashboard: React.FC = () => {
  const data = [
    { name: 'Jan', sales: 4000 },
    { name: 'Feb', sales: 3000 },
    { name: 'Mar', sales: 2000 },
    { name: 'Apr', sales: 2780 },
    { name: 'May', sales: 1890 },
    { name: 'Jun', sales: 2390 },
  ];

  const stats = [
    { title: 'Total Listings', value: '1,248', icon: <Car />, color: 'bg-blue-100 text-blue-600', trend: '+12%', trendUp: true },
    { title: 'Total Sales', value: '$2.4M', icon: <DollarSign />, color: 'bg-green-100 text-green-600', trend: '+5.4%', trendUp: true },
    { title: 'New Users', value: '452', icon: <Users />, color: 'bg-purple-100 text-purple-600', trend: '-2.1%', trendUp: false },
    { title: 'Financing Requests', value: '18', icon: <TrendingUp />, color: 'bg-orange-100 text-orange-600', trend: '+18%', trendUp: true },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 animate-fade-in">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-gray-500">Overview of platform performance and operations</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold">Export Reports</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, i) => (
          <div key={i} className="bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-800">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.color}`}>
                {stat.icon}
              </div>
              <div className={`flex items-center text-sm ${stat.trendUp ? 'text-green-600' : 'text-red-600'}`}>
                {stat.trend}
                {stat.trendUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
              </div>
            </div>
            <p className="text-gray-500 text-sm mb-1">{stat.title}</p>
            <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
        <div className="bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-800">
          <h3 className="text-xl font-bold mb-8 text-white">Monthly Sales Stats</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1f2937" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#1f2937', color: '#fff' }} />
                <Bar dataKey="sales" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-800">
          <h3 className="text-xl font-bold mb-8 text-white">Interest & Visit Requests</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1f2937" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#1f2937', color: '#fff' }} />
                <Line type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 rounded-2xl shadow-sm border border-gray-800 overflow-hidden">
        <div className="p-6 border-b border-gray-800 flex justify-between items-center">
          <h3 className="text-xl font-bold text-white">Latest Listings</h3>
          <button className="text-blue-600 text-sm font-bold">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-800 text-gray-400 text-sm">
              <tr>
                <th className="px-6 py-4 font-medium uppercase tracking-wider">Vehicle</th>
                <th className="px-6 py-4 font-medium uppercase tracking-wider">Seller</th>
                <th className="px-6 py-4 font-medium uppercase tracking-wider">Price</th>
                <th className="px-6 py-4 font-medium uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 font-medium uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 font-medium uppercase tracking-wider text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {MOCK_CARS.slice(0, 10).map((car) => (
                <tr key={car.id} className="hover:bg-gray-800 transition">
                  <td className="px-6 py-4 font-medium text-white">{car.make} {car.model} {car.year}</td>
                  <td className="px-6 py-4 text-gray-400">Elite Motors</td>
                  <td className="px-6 py-4 text-blue-500 font-bold">${car.price.toLocaleString()}</td>
                  <td className="px-6 py-4 text-gray-500 text-sm">Yesterday</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-green-900/30 text-green-500 text-xs font-bold rounded-full">Active</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="text-gray-400 hover:text-white px-2 font-bold transition">Edit</button>
                    <button className="text-red-500/80 hover:text-red-500 px-2 font-bold transition">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
