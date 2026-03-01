import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  MdHome,
  MdShoppingBag,
  MdInventory,
  MdBarChart,
  MdSettings
} from 'react-icons/md';

const BottomMenu = () => {
  const menuItems = [
    { to: '/', icon: <MdHome />, label: 'Home' },
    { to: '/orders', icon: <MdShoppingBag />, label: 'Orders' },
    { to: '/inventory', icon: <MdInventory />, label: 'Inventory' },
    { to: '/reports', icon: <MdBarChart />, label: 'Reports' },
    { to: '/settings', icon: <MdSettings />, label: 'Settings' }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 md:hidden bg-white/10 backdrop-blur-lg border-t border-white/20 shadow-lg">
      <nav className="flex justify-around items-center px-4 py-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-300 ${
                isActive 
                  ? 'bg-green-600 text-white' 
                  : 'text-gray-700 hover:bg-white/10'
              }`
            }
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="text-xs font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default BottomMenu;