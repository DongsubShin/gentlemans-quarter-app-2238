import React from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/admin', icon: 'lucide:layout-dashboard', label: 'Overview', section: 'Main' },
  { to: '/admin/queue', icon: 'lucide:users', label: 'Live Queue', section: 'Main' },
  { to: '/admin/clients', icon: 'lucide:contact-2', label: 'Client CRM', section: 'Management' },
  { to: '/admin/loyalty', icon: 'lucide:award', label: 'Loyalty Program', section: 'Management' },
];

export const AdminSidebar: React.FC = () => {
  return (
    <aside className="w-64 border-r border-gray-200 flex flex-col fixed h-full bg-white z-50">
      <div className="p-6">
        <span className="text-xl font-bold text-primary">The Gentleman's Quarter</span>
      </div>
      
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        <div className="pb-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-2 mb-2">Main</p>
          {navItems.filter(i => i.section === 'Main').map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end
              className={({ isActive }) => 
                `flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive ? 'bg-primary/10 text-primary' : 'text-gray-600 hover:bg-gray-50'
                }`
              }
            >
              <span className="iconify mr-3 text-lg" data-icon={item.icon}></span>
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="pb-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-2 mb-2">Management</p>
          {navItems.filter(i => i.section === 'Management').map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => 
                `flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive ? 'bg-primary/10 text-primary' : 'text-gray-600 hover:bg-gray-50'
                }`
              }
            >
              <span className="iconify mr-3 text-lg" data-icon={item.icon}></span>
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </aside>
  );
};