import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Label,
  LabelList,
} from "recharts";

const formatNumber = (n) => {
  if (!n) return '0';
  return n.toLocaleString();
};

const DonationSummaryChart = ({ machinesSummary }) => {
  // Calculate totals from machinesSummary
  const totalRequiredAll = machinesSummary?.totalRequiredAll || 0;
  const totalCollectedAll = machinesSummary?.totalCollectedAll || 0;
  // clamp negative remaining to zero for display
  const totalRemainingAll = Math.max(machinesSummary?.totalRemainingAll || 0, 0);

  const data = [
    { name: "Targeted", value: totalRequiredAll },
    { name: "Collected", value: totalCollectedAll },
    { name: "Remaining", value: totalRemainingAll },
  ];
  return (
    <div style={{ width: "100%", height: 'clamp(250px, 60vw, 350px)', background: "#3b3b3b", padding: '12px', overflowX: "hidden", borderRadius: '4px', boxSizing: 'border-box' }}>
      <h3 style={{ color: "#fff", textAlign: "center", marginBottom: 8, fontSize: 'clamp(14px, 4vw, 18px)' }}>
        Total Donation Summary
      </h3>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 20, left: 10, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#777" />
          <XAxis dataKey="name" stroke="#fff" fontSize={12} />
          <YAxis
            stroke="#fff"
            tickFormatter={formatNumber}
            fontSize={12}
          />
          <Tooltip
            formatter={(value) => formatNumber(value)}
            contentStyle={{ backgroundColor: "#222", border: "none", color: "#fff", fontSize: '12px' }}
          />
          {/* Bars */}
          <Bar dataKey="value" name="Amount" fill="#0074b8">
            {/* Show numbers on top of bars */}
            <LabelList
              dataKey="value"
              position="top"
              formatter={formatNumber}
              style={{ fill: "#fff", fontSize: 'clamp(10px, 2vw, 12px)', fontWeight: "bold" }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DonationSummaryChart;