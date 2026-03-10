import React from 'react';
import { AdminSidebar } from '../../components/layout/AdminSidebar';

export const AdminDashboard: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
            <p className="text-gray-500">Welcome back, Admin</p>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-400 hover:text-gray-600 bg-white rounded-full border border-gray-200">
              <span className="iconify" data-icon="lucide:bell"></span>
            </button>
            <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">
              AD
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Today\'s Revenue', value: '$1,240', icon: 'lucide:dollar-sign', color: 'text-green-600' },
            { label: 'Active Bookings', value: '12', icon: 'lucide:calendar', color: 'text-blue-600' },
            { label: 'Queue Length', value: '4', icon: 'lucide:users', color: 'text-orange-600' },
            { label: 'Loyalty Members', value: '842', icon: 'lucide:award', color: 'text-purple-600' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg bg-gray-50 ${stat.color}`}>
                  <span className="iconify text-xl" data-icon={stat.icon}></span>
                </div>
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">+12%</span>
              </div>
              <h3 className="text-gray-500 text-sm font-medium">{stat.label}</h3>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};