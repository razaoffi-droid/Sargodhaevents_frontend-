import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#0074b8", "#f5a623"]; // Cash, Pledge

const DonationTypePieChart = ({ donations }) => {
  // We only include Cash and Pledge in the pie chart. Ignore other types.
  const types = ["Cash", "Pledge"];

  // initialize counts to zero so both slices always exist
  const donationsByType = { Cash: 0, Pledge: 0 };
  if (Array.isArray(donations) && donations.length > 0) {
    donations.forEach((donation) => {
      const raw = donation.donationType || donation.donation_type || '';
      const s = String(raw).toLowerCase();
      if (s.includes('cash')) {
        donationsByType.Cash += Number(donation.amount) || 0;
      } else if (s.includes('pledge')) {
        donationsByType.Pledge += Number(donation.amount) || 0;
      }
      // ignore any other donation types (e.g., "Give Once")
    });
  }

  const total = donationsByType.Cash + donationsByType.Pledge;
  const data = types.map((key) => ({
    name: key,
    value: donationsByType[key] || 0,
    percent: total > 0 ? ((donationsByType[key] || 0) / total) * 100 : 0,
  }));

  // If no Cash/Pledge data at all, show placeholder
  const displayData = total > 0 ? data : [{ name: 'No data', value: 0, percent: 0 }];
  return (
    <section
      style={{
        width: "100%",
        maxWidth: "100%",
        height: 'clamp(300px, 70vw, 420px)',
        padding: '12px',
        boxSizing: "border-box",
        background: "radial-gradient(circle, #4b4b4b 0, #2f2f2f 70%)",
        overflow: "hidden",
        borderRadius: '4px',
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#fff",
          marginTop: 4,
          marginBottom: 12,
          letterSpacing: 2,
          fontWeight: "700",
          fontSize: 'clamp(14px, 4vw, 18px)',
        }}
      >
        Donation Type wise Summary
      </h2>

      <ResponsiveContainer width="100%" height="85%">
        <PieChart>
          <Pie
            data={displayData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius="70%"
            paddingAngle={1}
            // show name and percent on slice
            // label={({ name, percent }) => `${name} ${percent.toFixed(0)}%`}
            label={({ name, percent }) => `${name} ${(percent).toFixed(1)}%`}
          >
            {displayData.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload || !payload.length) return null;
              const p = payload[0].payload;
              return (
                <div style={{ background: '#222', color: '#fff', padding: 8, borderRadius: 4 }}>
                  <div style={{ fontWeight: 700 }}>{p.name}</div>
                  <div>Rs {Number(p.value).toLocaleString('en-PK')}</div>
                  <div>{p.percent ? p.percent.toFixed(1) : 0}%</div>
                </div>
              );
            }}
            // disable default styling
            wrapperStyle={{}}
          />
          <Legend
            verticalAlign="bottom"
            iconType="circle"
            wrapperStyle={{ color: "#fff" }}
          />
        </PieChart>
      </ResponsiveContainer>
    </section>
  );
};

export default DonationTypePieChart;