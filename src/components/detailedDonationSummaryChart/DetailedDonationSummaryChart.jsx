import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LabelList,
} from "recharts";

const formatNumber = (n) => {
  if (!n) return '0';
  return n.toLocaleString('en-PK');
};

const DetailedDonationSummaryChart = ({ machinesSummary }) => {
  // Transform backend data into chart format
  const machineData = (machinesSummary?.machines || []).map((machine) => ({
    name: machine.machine || 'Unknown',
    targeted: machine.requiredAmount || 0,
    collected: machine.collectedAmount || 0,
    remaining: Math.max(machine.remainingAmount || 0, 0),
  }));

  // If no data, show placeholder
  const displayData = machineData.length > 0 ? machineData : [];
  return (
    <div
      style={{
        width: "100%",
        height: 'clamp(300px, 80vw, 450px)',
        background: "linear-gradient(90deg,#2f2f2f,#4a4a4a)",
        padding: '12px',
        borderRadius: '4px',
        boxSizing: 'border-box',
        overflowX: 'auto',
      }}
    >
      <h3
        style={{
          color: "#fff",
          textAlign: "center",
          marginBottom: 8,
          letterSpacing: 1,
          fontSize: 'clamp(14px, 4vw, 18px)',
        }}
      >
        Detailed Summary
      </h3>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={displayData}
          margin={{ top: 20, right: 20, left: 30, bottom: 60 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#777" />
          <XAxis
            dataKey="name"
            stroke="#fff"
            interval={0}
            angle={-45}
            textAnchor="end"
            height={60}
            fontSize={11}
          />
          <YAxis
            stroke="#fff"
            tickFormatter={formatNumber}
            fontSize={11}
          />
          <Tooltip
            formatter={(value) => formatNumber(value)}
            contentStyle={{
              backgroundColor: "#222",
              border: "none",
              color: "#fff",
              fontSize: '12px',
            }}
          />
          <Legend
            wrapperStyle={{ color: "#fff", fontSize: '12px' }}
          />

          {/* Targeted (Blue) */}
          <Bar dataKey="targeted" name="Targeted" fill="#0074b8">
            <LabelList
              dataKey="targeted"
              position="top"
              formatter={formatNumber}
              style={{ fill: "#fff", fontSize: 'clamp(9px, 1.5vw, 11px)' }}
            />
          </Bar>

          {/* Collected (Yellow/Orange) */}
          <Bar dataKey="collected" name="Collected" fill="#f5a623">
            <LabelList
              dataKey="collected"
              position="top"
              formatter={formatNumber}
              style={{ fill: "#fff", fontSize: 'clamp(9px, 1.5vw, 11px)' }}
            />
          </Bar>

          {/* Remaining (Green) */}
          <Bar dataKey="remaining" name="Remaining" fill="#2e8b57">
            <LabelList
              dataKey="remaining"
              position="top"
              formatter={formatNumber}
              style={{ fill: "#fff", fontSize: 'clamp(9px, 1.5vw, 11px)' }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DetailedDonationSummaryChart;

