// SummaryCards.jsx
// ...component code...
const SummaryCards = ({ employees }) => {
  const active = employees.filter(e => e.active).length;
  const inactive = employees.length - active;

  return (
    <div className="summary">
      <div className="summary-card">Total Employees: {employees.length}</div>
      <div className="summary-card">Active: {active}</div>
      <div className="summary-card">Inactive: {inactive}</div>
    </div>
  );
};

export default SummaryCards;
