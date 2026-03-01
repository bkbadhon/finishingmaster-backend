import React from "react";
import { NavLink } from "react-router-dom";
import { 
  MdDashboard,
  MdPeople,
  MdInventory,
  MdCategory,
  MdLocalShipping,
  MdPerson,
  MdGroup,
  MdAdminPanelSettings,
  MdAnalytics,
  MdSettings,
  MdBackup,
  MdHistory,
  MdNotifications,
  MdLogout,
  MdHome,
  MdShoppingCart,
  MdStore
} from "react-icons/md";

const Sidebar = ({ open }) => {
  const menuItems = [
    { to: "/", icon: <MdHome />, label: "Overview" },
    { to: "/dashboard", icon: <MdDashboard />, label: "Dashboard" },
    { to: "/orders", icon: <MdInventory />, label: "Orders" },
    { to: "/users", icon: <MdPeople />, label: "Users" },
    { to: "/products", icon: <MdInventory />, label: "Products" },
    { to: "/categories", icon: <MdCategory />, label: "Categories" },
    { to: "/suppliers", icon: <MdLocalShipping />, label: "Suppliers" },
    { to: "/customers", icon: <MdPerson />, label: "Customers" },
    { to: "/staff", icon: <MdGroup />, label: "Staff" },
    { to: "/roles-permissions", icon: <MdAdminPanelSettings />, label: "Roles & Permissions" },
    { to: "/analytics", icon: <MdAnalytics />, label: "Analytics" },
    { to: "/system-settings", icon: <MdSettings />, label: "System Settings" },
    { to: "/backup-restore", icon: <MdBackup />, label: "Backup & Restore" },
    { to: "/audit-logs", icon: <MdHistory />, label: "Audit Logs" },
    { to: "/notifications", icon: <MdNotifications />, label: "Notifications" },
    { to: "/logout", icon: <MdLogout />, label: "Logout" }
  ];

  return (
    <div
      className={`fixed md:static z-40 top-0 left-0 h-full w-72 bg-white backdrop-blur-lg border-r border-gray-200 shadow-xl text-gray-800 transform ${
        open ? "translate-x-0" : "-translate-x-full"
      } md:translate-x-0 transition-transform duration-300`}
    >
      {/* Logo Section */}
      <div className="p-6 text-xl font-bold border-b border-gray-200 bg-white">
        <div className="flex items-center gap-3">
          <MdStore className="text-2xl text-green-600" />
          <span className="text-gray-800">Finishing Master</span>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="p-4 space-y-1 overflow-y-auto max-h-[calc(100vh-80px)]">
        {menuItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? "bg-green-600 text-white shadow-lg" 
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <span className={`text-lg ${item.to === "/" ? "text-green-600" : "text-green-600"} ${({ isActive }) => isActive ? "text-white" : ""}`}>
              {item.icon}
            </span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 via-green-400 to-green-500"></div>
    </div>
  );
};

export default Sidebar;