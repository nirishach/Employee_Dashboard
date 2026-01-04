import { useEffect, useState } from "react";
import "../../utils/styles.css";
import { saveEmployees } from "../../utils/localStorage";
import states from "../../utils/states";

const EmployeeForm = ({ employees, setEmployees, editData, setEditData, setFiltered }) => {
  const [form, setForm] = useState({
    name: "",
    gender: "",
    dob: "",
    state: "",
    active: true,
    image: ""
  });

  useEffect(() => {
    if (editData) setForm(editData);
  }, [editData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.gender) {
      alert("All fields required");
      return;
    }

    let updated;
    if (editData) {
      updated = employees.map(emp =>
        emp.id === editData.id ? form : emp
      );
    } else {
      updated = [...employees, { ...form, id: Date.now() }];
    }

    setEmployees(updated);
    setFiltered(updated);
    saveEmployees(updated);
    setEditData(null);
  };

  return (
    <div className="controls">
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <select
          onChange={(e) => setForm({ ...form, gender: e.target.value })}
          value={form.gender}
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        <input
          type="date"
          value={form.dob}
          onChange={(e) => setForm({ ...form, dob: e.target.value })}
          placeholder="Date of Birth"
        />

        <select
          value={form.state}
          onChange={(e) => setForm({ ...form, state: e.target.value })}
        >
          <option value="">Select State</option>
          {states.map((state) => (
            <option key={state} value={state}>{state}</option>
          ))}
        </select>


        <div style={{ margin: '10px 0' }}>
          <label>
            <input
              type="radio"
              name="active"
              checked={form.active === true}
              onChange={() => setForm({ ...form, active: true })}
            /> Active
          </label>
          <label style={{ marginLeft: 16 }}>
            <input
              type="radio"
              name="active"
              checked={form.active === false}
              onChange={() => setForm({ ...form, active: false })}
            /> Inactive
          </label>
        </div>

        {/* <input
          type="file"
          accept="image/*"
          onChange={async (e) => {
            const file = e.target.files[0];
            if (file) {
              const reader = new FileReader();
              reader.onloadend = () => {
                setForm((prev) => ({ ...prev, image: reader.result }));
              };
              reader.readAsDataURL(file);
            }
          }}
        />
        {form.image && (
          <img src={form.image} alt="Profile Preview" style={{ width: 40, height: 40, borderRadius: '50%', marginTop: 8 }} />
        )} */}

        <button type="submit">
          {editData ? "Update" : "Add"} Employee
        </button>
      </form>
    </div>
  );
};

export default EmployeeForm;
