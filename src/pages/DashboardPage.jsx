import React, { useEffect, useState } from 'react';
import axios from 'axios';
import DonationSummaryChart from '../components/donationSummaryChart/DonationSummaryChart';
import DetailedDonationSummaryChart from '../components/detailedDonationSummaryChart/DetailedDonationSummaryChart';
import DonationTypePieChart from '../components/donationTypePieChart/DonationTypePieChart';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

const DashboardPage = ({ onNavigateToForm, onNavigateToReport, onLogout, donations: donationsProp, machinesSummary: machinesSummaryProp }) => {
  const adminUser = localStorage.getItem('adminUser') || 'Admin';

  const [donations, setDonations] = useState(donationsProp || []);
  const [machinesSummary, setMachinesSummary] = useState(machinesSummaryProp || null);
  const [loading, setLoading] = useState(false);

  const fetchDonations = async () => {
    try {
      const res = await axios.get(`${API_URL}/donations`);
      setDonations(res.data || []);
    } catch (err) {
      console.error('Error fetching donations in Dashboard:', err);
    }
  };

  const fetchMachinesSummary = async () => {
    try {
      const res = await axios.get(`${API_URL}/donations/machines/summary`);
      setMachinesSummary(res.data || null);
    } catch (err) {
      console.error('Error fetching machines summary in Dashboard:', err);
    }
  };

  useEffect(() => {
    // Always fetch fresh data when dashboard mounts
    setLoading(true);
    Promise.all([fetchDonations(), fetchMachinesSummary()]).finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#1a1a1a', padding: '12px' }}>
      {/* Navigation Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
          padding: '12px 16px',
          background: '#222',
          borderRadius: '4px',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div style={{ color: '#fff', fontSize: 'clamp(12px, 3vw, 14px)' }}>
          Welcome, <strong>{adminUser}</strong>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          <button
            onClick={onNavigateToForm}
            style={{
              padding: '8px 12px',
              fontSize: 'clamp(11px, 2.5vw, 14px)',
              fontWeight: 'bold',
              color: '#fff',
              background: '#0074b8',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              transition: 'background 0.3s',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => (e.target.style.background = '#005a94')}
            onMouseLeave={(e) => (e.target.style.background = '#0074b8')}
          >
            ← Form
          </button>
          <button
            onClick={onNavigateToReport}
            style={{
              padding: '8px 12px',
              fontSize: 'clamp(11px, 2.5vw, 14px)',
              fontWeight: 'bold',
              color: '#fff',
              background: '#10a37f',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              transition: 'background 0.3s',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => (e.target.style.background = '#0c7a61')}
            onMouseLeave={(e) => (e.target.style.background = '#10a37f')}
          >
            Reports
          </button>
          <button
            onClick={onLogout}
            style={{
              padding: '8px 12px',
              fontSize: 'clamp(11px, 2.5vw, 14px)',
              fontWeight: 'bold',
              color: '#fff',
              background: '#dc3545',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              transition: 'background 0.3s',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => (e.target.style.background = '#c82333')}
            onMouseLeave={(e) => (e.target.style.background = '#dc3545')}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Dashboard Title */}
      <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px', fontSize: 'clamp(20px, 5vw, 32px)' }}>
        Admin Dashboard
      </h1>

      {/* Charts and Tables Grid */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
        {/* Total Donation Summary */}
        <div style={{ marginBottom: '20px', width: '100%' }}>
          <DonationSummaryChart machinesSummary={machinesSummary} />
        </div>

        {/* Detailed Summary */}
        <div style={{ marginBottom: '20px', width: '100%' }}>
          <DetailedDonationSummaryChart machinesSummary={machinesSummary} />
        </div>

        {/* Donation Type wise Summary (Pie Chart) */}
        <div style={{ marginBottom: '20px', width: '100%' }}>
          <DonationTypePieChart donations={donations} />
        </div>

        {/* Donor Detailed Report was moved to the Reports page */}
      </div>
    </div>
  );
};

export default DashboardPage;
