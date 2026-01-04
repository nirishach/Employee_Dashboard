import { useEffect, useState } from "react";
import "../../utils/styles.css";
import SummaryCards from "./SummaryCards";
import EmployeeList from "./EmployeeList";
import EmployeeForm from "./EmployeeForm";
import SearchFilter from "./SearchFilter";
import { getEmployees } from "../../utils/localStorage";

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    const data = getEmployees();
    setEmployees(data);
    setFiltered(data);
  }, []);

  return (
    <div>
      <h1>Employee Management Dashboard</h1>

      <SummaryCards employees={employees} />

      <SearchFilter
        employees={employees}
        setFiltered={setFiltered}
      />

      <EmployeeForm
        employees={employees}
        setEmployees={setEmployees}
        editData={editData}
        setEditData={setEditData}
        setFiltered={setFiltered}
      />

      <EmployeeList
        employees={filtered}
        setEmployees={setEmployees}
        setEditData={setEditData}
        setFiltered={setFiltered}
      />
    </div>
  );
};

export default Dashboard;
