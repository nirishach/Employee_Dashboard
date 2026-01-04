
import { useState } from "react";

const SearchFilter = ({ employees, setFiltered }) => {
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("");
  const [status, setStatus] = useState("");

  const filterEmployees = (searchVal, genderVal, statusVal) => {
    let filtered = employees;
    if (searchVal) {
      const value = searchVal.toLowerCase();
      filtered = filtered.filter(emp =>
        emp.name.toLowerCase().includes(value)
      );
    }
    if (genderVal) {
      filtered = filtered.filter(emp => emp.gender === genderVal);
    }
    if (statusVal) {
      filtered = filtered.filter(emp =>
        statusVal === "active" ? emp.active : !emp.active
      );
    }
    setFiltered(filtered);
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    filterEmployees(value, gender, status);
  };

  const handleGender = (e) => {
    const value = e.target.value;
    setGender(value);
    filterEmployees(search, value, status);
  };

  const handleStatus = (e) => {
    const value = e.target.value;
    setStatus(value);
    filterEmployees(search, gender, value);
  };

  return (
    <div className="controls" style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
      <input
        placeholder="Search by name"
        value={search}
        onChange={handleSearch}
        style={{ width: 180 }}
      />
      <select value={gender} onChange={handleGender}>
        <option value="">All Genders</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>
      <select value={status} onChange={handleStatus}>
        <option value="">All Status</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
    </div>
  );
};

export default SearchFilter;
