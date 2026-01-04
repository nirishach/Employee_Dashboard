import { saveEmployees } from "../../utils/localStorage";
import "../../utils/styles.css";

const EmployeeList = ({ employees, setEmployees, setEditData, setFiltered }) => {

  // 🔹 Update employee list everywhere
  const updateEmployees = (updated) => {
    setEmployees(updated);
    setFiltered(updated);
    saveEmployees(updated);
  };

  // 🔹 Delete employee
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      const updated = employees.filter(emp => emp.id !== id);
      updateEmployees(updated);
    }
  };

  // 🔹 Toggle active status
  const toggleActiveStatus = (id) => {
    const updated = employees.map(emp =>
      emp.id === id ? { ...emp, active: !emp.active } : emp
    );
    updateEmployees(updated);
  };

  // 🔹 Update profile image
  const handleImageChange = (id, file) => {
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const updated = employees.map(emp =>
        emp.id === id ? { ...emp, image: reader.result } : emp
      );
      updateEmployees(updated);
    };
    reader.readAsDataURL(file);
  };

  // 🔹 Remove profile image
  const removeImage = (id) => {
    const updated = employees.map(emp =>
      emp.id === id ? { ...emp, image: "" } : emp
    );
    updateEmployees(updated);
  };

  // 🔹 Print employee details
  const handlePrintEmployee = (emp) => {
    const printWindow = window.open("", "", "width=600,height=600");

    printWindow.document.write(`
      <html>
        <head>
          <title>Employee Details</title>
          <style>
            body { font-family: Arial; padding: 24px; }
            img { width: 80px; height: 80px; border-radius: 50%; }
            .row { margin-bottom: 8px; }
            .label { font-weight: bold; }
          </style>
        </head>
        <body>
          <h2>Employee Details</h2>
          ${emp.image ? `<img src="${emp.image}" />` : ""}
          <div class="row"><span class="label">ID:</span> ${emp.id}</div>
          <div class="row"><span class="label">Name:</span> ${emp.name}</div>
          <div class="row"><span class="label">Gender:</span> ${emp.gender}</div>
          <div class="row"><span class="label">DOB:</span> ${emp.dob}</div>
          <div class="row"><span class="label">State:</span> ${emp.state}</div>
          <div class="row"><span class="label">Status:</span> ${emp.active ? "Active" : "Inactive"}</div>
          <button onclick="window.print()">Print</button>
        </body>
      </html>
    `);

    printWindow.document.close();
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Employee ID</th>
          <th>Profile Image</th>
          <th>Full Name</th>
          <th>Gender</th>
          <th>DOB</th>
          <th>State</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {employees.map(emp => (
          <tr key={emp.id}>
            <td>{emp.id}</td>

            <td>
              {emp.image && (
                <img
                  src={emp.image}
                  alt={emp.name}
                  className="profile-img"
                />
              )}
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  handleImageChange(emp.id, e.target.files[0])
                }
              />
              {emp.image && (
                <button className="remove" onClick={() => removeImage(emp.id)}>
                  Remove
                </button>
              )}
            </td>

            <td>{emp.name}</td>
            <td>{emp.gender}</td>
            <td>{emp.dob}</td>
            <td>{emp.state}</td>

            <td>
              <input
                type="checkbox"
                checked={emp.active}
                onChange={() => toggleActiveStatus(emp.id)}
              />
              {emp.active ? "Active" : "Inactive"}
            </td>

            <td className="actions">
              <button className="edit" onClick={() => setEditData(emp)}>Edit</button>
              <button className="delete" onClick={() => handleDelete(emp.id)}>Delete</button>
              <button className="print" onClick={() => handlePrintEmployee(emp)}>Print</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default EmployeeList;
