import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import StatCard from "../components/StatCrad";

const overviewData = [
  { name: "Jan", value: 10 },
  { name: "Feb", value: 20 },
  { name: "Mar", value: 35 },
  { name: "Apr", value: 25 },
  { name: "May", value: 38 },
  { name: "Jun", value: 30 },
  { name: "Jul", value: 42 },
];

const monthlyData = [
  { month: "Jan", green: 2500, red: 3000, gray: 1500 },
  { month: "Feb", green: 3500, red: 2600, gray: 1800 },
  { month: "Mar", green: 3200, red: 2400, gray: 1300 },
  { month: "Apr", green: 3000, red: 3500, gray: 1200 },
  { month: "May", green: 3400, red: 2300, gray: 1700 },
  { month: "Jun", green: 2000, red: 2600, gray: 1400 },
];

const Overview = () => {
  return (
    <div className="space-y-8">
      
      {/* 🔥 OVERVIEW LINE CHART */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Overview</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={overviewData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#16a34a"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ✅ STAT CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Production"
          value="12,450 Units"
          growth="+5.2% from last month"
        />
        <StatCard
          title="Active Orders"
          value="342"
          growth="+2.1% from last month"
        />
        <StatCard
          title="Pending Tasks"
          value="28"
          growth="+1.5% from last week"
        />
        <StatCard
          title="Efficiency Rate"
          value="94.7%"
          growth="+1.8% from last month"
        />
      </div>

      {/* 📊 MONTHLY PRODUCTION BAR CHART */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Monthly Production</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="green" fill="#16a34a" radius={[6, 6, 0, 0]} />
              <Bar dataKey="red" fill="#dc2626" radius={[6, 6, 0, 0]} />
              <Bar dataKey="gray" fill="#6b7280" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};

export default Overview;