import React from 'react';

const Dashboard = () => {
  const stats = [
    {
      title: "Total Orders",
      value: "150",
    },
    {
      title: "Pending Orders",
      value: "45",
    },
    {
      title: "Completed Orders",
      value: "105",
    },
    {
      title: "Revenue",
      value: "$12,450",
    }
  ];

  return (
    <div className="min-h-screen bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] bg-repeat p-4">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-black mb-2 drop-shadow-lg">Cay Keg Dashboard</h1>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="flex flex-col items-center">
            {/* Glassmorphism Box - শুধু নাম্বারের জন্য */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-xl w-full flex justify-center items-center mb-3">
              <p className="text-5xl font-bold text-green-600">{stat.value}</p>
            </div>
            {/* Title - বক্সের বাইরে */}
            <p className="text-black font-medium text-lg">{stat.title}</p>
          </div>
        ))}
      </div>

      {/* Chart and Report Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Mini Chart - Orders Overview */}
        <div className="lg:col-span-2 bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <h3 className="text-black font-semibold mb-4">Orders Overview</h3>
          <div className="flex items-end justify-between h-40">
            {[65, 45, 85, 55, 75, 45, 70].map((height, index) => (
              <div key={index} className="w-12">
                <div 
                  className="bg-gradient-to-t from-green-500 to-green-400 rounded-t-lg hover:from-green-600 hover:to-green-500 transition-all duration-300 cursor-pointer"
                  style={{ height: `${height}px` }}
                >
                  <div className="w-full h-full opacity-0 hover:opacity-100 bg-black/20 rounded-t-lg flex items-end justify-center pb-1 text-xs text-white transition-opacity">
                    {height}%
                  </div>
                </div>
                <p className="text-center text-black/60 text-xs mt-2">Day {index + 1}</p>
              </div>
            ))}
          </div>
        </div>

        {/* View Report Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 flex flex-col items-center justify-center">
          <h3 className="text-black text-xl font-semibold mb-2">View Full Report</h3>
          <p className="text-black/60 text-sm text-center mb-4">Get detailed analytics and insights</p>
          <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
            View Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;