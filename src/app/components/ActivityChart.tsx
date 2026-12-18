
"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const activityData = [
  { day: "Mon", users: 40 },
  { day: "Tue", users: 65 },
  { day: "Wed", users: 50 },
  { day: "Thu", users: 85 },
  { day: "Fri", users: 70 },
  { day: "Sat", users: 95 },
  { day: "Sun", users: 55 },
];

export default function ActivityChart() {
  return (
    <div className="bg-white p-6 rounded-xl shadow mt-8">
      <h2 className="text-xl font-bold text-gray-900">
        Weekly Activity
      </h2>

      <p className="text-gray-500 text-sm mt-1">
        User activity over the last 7 days
      </p>

      <div className="w-full h-72 mt-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={activityData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />

            <Bar
              dataKey="users"
              fill="#3B82F6"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
