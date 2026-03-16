"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface StockChartProps {
  data: {
    date: string;
    close: number;
  }[];
}

/**
 * Displays a responsive line chart of historical stock closing prices.
 * Uses the Recharts library to visualize the provided time-series data.
 */
export default function StockChart({ data }: StockChartProps) {
  return (
    <div className="mt-6 h-80 w-full">
      {/* Responsive container ensures the chart scales with its parent element */}
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="close"
            stroke="#2563eb"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}