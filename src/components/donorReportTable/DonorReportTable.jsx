import React from "react";
import "./DonorReportTable.css";

const formatPledgeDate = (val) => {
  if (!val) return "-";
  // if stored as dd-mm-yyyy
  if (typeof val === "string" && val.includes("-")) {
    return val.replace(/-/g, "/");
  }
  // if it's an object { dd, mm, yyyy }
  if (typeof val === "object") {
    const { dd = 0, mm = 0, yyyy = 0 } = val;
    if (!dd && !mm && !yyyy) return "-";
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(dd)}/${pad(mm)}/${yyyy}`;
  }
  return String(val);
};

const formatAmount = (n) =>
  n ? n.toLocaleString("en-PK", { maximumFractionDigits: 0 }) : "0";

const DonorReportTable = ({ donations = [] }) => {
  // donations: array of Donation entities returned by backend
  // Map each donation to a table row
  return (
    <section className="report-wrapper">
      <div className="report-card">
        <header className="report-header">
          <h2>Donor Detailed Report</h2>
          <p className="report-subtitle">Summary of pledges and donations by equipment</p>
        </header>

        <div className="report-table-container">
          <table className="report-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Occupation</th>
                <th>Donor Type</th>
                <th>Contact No.</th>
                <th>Institute / Organization</th>
                <th>Donation For (Equipment)</th>
                <th>Donation Type</th>
                <th>Method / Mode</th>
                <th>Pledge Date</th>
                <th>Amount</th>
                <th>Remaining</th>
              </tr>
            </thead>
            <tbody>
              {donations.length === 0 && (
                <tr>
                  <td colSpan={11} style={{ textAlign: "center", padding: 20 }}>
                    No donations yet
                  </td>
                </tr>
              )}
              {donations.map((d) => {
                const donor = d.donor || {};
                // Remaining per-donation not stored; show 0 (or compute if you have targets)
                const remaining = 0;
                return (
                  <tr key={d.id}>
                    <td>{donor.name || "-"}</td>
                    <td>{donor.occupation || "-"}</td>
                    <td>{donor.donorType || "-"}</td>
                    <td>{donor.contactNo || "-"}</td>
                    <td>{donor.instituteOrganization || "-"}</td>
                    <td>{d.donationFor || "-"}</td>
                    <td>{d.donationType || "-"}</td>
                    <td>{d.methodMode || d.method || "-"}</td>
                    <td>{formatPledgeDate(d.pledgeDate)}</td>
                    <td className="numeric">Rs {formatAmount(d.amount)}</td>
                    <td className="numeric">Rs {formatAmount(remaining)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default DonorReportTable;