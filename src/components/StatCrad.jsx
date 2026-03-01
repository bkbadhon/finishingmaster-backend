import React from "react";

const StatCard = ({ title, value, growth }) => {
  // growth থেকে শুধু পার্সেন্টেজ অংশ আলাদা করা
  const percentageMatch = growth?.match(/[+-]?\d+\.?\d*%/);
  const percentage = percentageMatch ? percentageMatch[0] : "";
  const restText = percentage ? growth.replace(percentage, "") : growth;

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h4 className="text-gray-800 font-semibold text-lg">{title}</h4>
      <h2 className="text-2xl text-gray-700 font-bold mt-2">{value}</h2>
      <p className="text-sm mt-1">
        <span className="text-green-600 font-medium">{percentage}</span>
        <span className="text-gray-700">{restText}</span>
      </p>
    </div>
  );
};

export default StatCard;