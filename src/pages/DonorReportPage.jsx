import React, { useEffect, useState } from 'react';
import axios from 'axios';
import DonorReportTable from '../components/donorReportTable/DonorReportTable';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

const DonorReportPage = ({ onNavigateToDashboard, onLogout, donations: donationsProp, setDonations }) => {
  const adminUser = localStorage.getItem('adminUser') || 'Admin';
  const [donations, setLocalDonations] = useState(donationsProp || []);
  const [loading, setLoading] = useState(false);

  const fetchDonations = async () => {
    try {
      const res = await axios.get(`${API_URL}/donations`);
      const data = res.data || [];
      setLocalDonations(data);
      if (typeof setDonations === 'function') setDonations(data);
    } catch (err) {
      console.error('Error fetching donations for report page:', err);
    }
  };

  useEffect(() => {
    // fetch if no donations passed in
    if (!donationsProp || donationsProp.length === 0) {
      setLoading(true);
      fetchDonations().finally(() => setLoading(false));
    } else {
      setLocalDonations(donationsProp);
    }
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#f6f7fb', padding: 12, boxSizing: 'border-box' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
          padding: '10px 12px',
          background: '#fff',
          borderRadius: 6,
          boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
          gap: 10,
          flexWrap: 'wrap'
        }}
      >
        <div style={{ color: '#111', fontSize: 'clamp(14px, 3vw, 16px)' }}>
          Donor Report — <strong>{adminUser}</strong>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            onClick={onNavigateToDashboard}
            style={{ padding: '8px 12px', background: '#0074b8', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}
          >
            ← Dashboard
          </button>
          <button
            onClick={onLogout}
            style={{ padding: '8px 12px', background: '#dc3545', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}
          >
            Logout
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        {loading ? (
          <div style={{ padding: 20, textAlign: 'center' }}>Loading donations...</div>
        ) : (
          <DonorReportTable donations={donations} />
        )}
      </div>
    </div>
  );
};

export default DonorReportPage;
