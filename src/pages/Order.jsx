import React from 'react';
import { 
  MdFilterList,
  MdSearch,
  MdChevronLeft,
  MdChevronRight
} from 'react-icons/md';

const Order = () => {
  const orders = [
    {
      id: "ORD-150",
      customer: "Acme Brewing Co.",
      status: "Completed",
      date: "2024-05-20"
    },
    {
      id: "ORD-151",
      customer: "Hops & Barley Inc.",
      status: "Pending",
      date: "2024-05-21"
    },
    {
      id: "ORD-152",
      customer: "Craft Kegs Ltd.",
      status: "In Progress",
      date: "2024-05-22"
    }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case "Completed":
        return "bg-green-100 text-green-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "In Progress":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] p-4 pb-24">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Order List</h1>
      </div>

      {/* Filter Bar - Mobile Responsive */}
      <div className="mb-4 flex flex-col sm:flex-row gap-3 sm:justify-between sm:items-center">
        <button className="flex items-center justify-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors w-full sm:w-auto">
          <MdFilterList className="text-gray-600" />
          <span className="text-gray-700">Filter</span>
        </button>
        
        <div className="relative w-full sm:w-auto">
          <MdSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input 
            type="text"
            placeholder="Search orders..."
            className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white/90 backdrop-blur-sm"
          />
        </div>
      </div>

      {/* Orders Table - Mobile Responsive */}
      <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden">
        {/* Mobile View - Card Layout */}
        <div className="block md:hidden">
          {orders.map((order) => (
            <div key={order.id} className="p-4 border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <span className="font-semibold text-gray-900">{order.id}</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </div>
              <p className="text-sm text-gray-700 mb-1">{order.customer}</p>
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs text-gray-500">{order.date}</span>
                <button className="text-green-600 hover:text-green-800 font-medium text-sm transition-colors">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop View - Table */}
        <table className="w-full hidden md:table">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600">Order ID</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600">Customer</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600">Status</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600">Date</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-xs font-medium text-gray-900">{order.id}</td>
                <td className="px-4 py-3 text-xs text-gray-700">{order.customer}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-gray-700">{order.date}</td>
                <td className="px-4 py-3">
                  <button className="text-green-600 hover:text-green-800 font-medium text-xs transition-colors">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="px-4 py-3 bg-gray-50/80 backdrop-blur-sm border-t border-gray-200 flex items-center justify-between">
          <p className="text-xs sm:text-sm text-gray-600">Page 1 of 5</p>
          <div className="flex gap-2">
            <button className="p-1.5 sm:p-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 transition-colors disabled:opacity-50" disabled>
              <MdChevronLeft className="text-gray-600 text-sm sm:text-base" />
            </button>
            <button className="p-1.5 sm:p-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 transition-colors">
              <MdChevronRight className="text-gray-600 text-sm sm:text-base" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Order;