import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect, useState } from "react";
import { Button, Form } from "react-bootstrap";

const API = "http://localhost:4000";

function App() {
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState({
    name: "",
    age: "",
    email: "",
    department: "",
    phone_no: "",
    address: "",
    year: "",
  });

  const [editid, setEditId] = useState(null);
  const [editform, setEditForm] = useState({
    name: "",
    age: "",
    email: "",
    department: "",
    phone_no: "",
    address: "",
    year: "",
  });

  // Load Students
  async function load() {
    const res = await axios.get(`${API}/`);
    setPeople(res.data);
  }

  useEffect(() => {
    load();
  }, []);

  // Create Student
  async function addPerson(e) {
    e.preventDefault();
    if (
      !form.name ||
      !form.age ||
      !form.email ||
      !form.department ||
      !form.phone_no ||
      !form.address ||
      !form.year
    )
      return alert("Enter all required details");

    const res = await axios.post(`${API}/`, {
      ...form,
      age: Number(form.age),
      phone_no: Number(form.phone_no),
    });

    setPeople([...people, res.data]);
    setForm({
      name: "",
      age: "",
      email: "",
      department: "",
      phone_no: "",
      address: "",
      year: "",
    });
  }

  // Delete Student
  async function remove(id) {
    try {
      await axios.delete(`${API}/${id}`);
      setPeople(people.filter((s) => s._id !== id));
    } catch (e) {
      console.error(e);
      alert("Error deleting student");
    }
  }

  // Start Edit
  function StartEdit(s) {
    setEditId(s._id);
    setEditForm({
      name: s.name,
      age: s.age,
      email: s.email,
      department: s.department,
      phone_no: s.phone_no,
      address: s.address,
      year: s.year,
    });
  }

  // Save Edit
  async function saveEdit(id) {
    if (
      !editform.name ||
      !editform.age ||
      !editform.email ||
      !editform.department ||
      !editform.phone_no ||
      !editform.address ||
      !editform.year
    )
      return alert("Fill All The Given Fields");

    const res = await axios.put(`${API}/${id}`, {
      ...editform,
      age: Number(editform.age),
      phone_no: Number(editform.phone_no),
    });

    const updatedstudent = people.map((p) => (p._id === id ? res.data : p));

    setPeople(updatedstudent);
    setEditId(null);
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h2 className="text-center mb-4">BIT Students List</h2>
          <hr />
          <Form onSubmit={addPerson}>
            {["name", "age", "email", "department", "phone_no", "address", "year"].map(
              (field, i) => (
                <input
                  key={i}
                  type={field === "age" || field === "phone_no" ? "number" : "text"}
                  className="form-control mb-2"
                  placeholder={`Enter Your ${field}`}
                  value={form[field]}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                  required
                />
              )
            )}
            <Button type="submit" variant="success" className="w-100">
              Add Student
            </Button>
          </Form>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col">
          <h3 className="mb-3">Students Name List</h3>
          {people.length === 0 ? (
            <p>No students found</p>
          ) : (
            <table className="table table-bordered table-striped">
              <thead className="table-dark">
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Phone No</th>
                  <th>Address</th>
                  <th>Year</th>
                  <th style={{ width: "200px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {people.map((s) => (
                  <tr key={s._id}>
                    {editid === s._id ? (
                      <>
                        {Object.keys(editform).map((key, i) => (
                          <td key={i}>
                            <input
                              type={key === "age" || key === "phone_no" ? "number" : "text"}
                              className="form-control"
                              value={editform[key]}
                              onChange={(e) =>
                                setEditForm({ ...editform, [key]: e.target.value })
                              }
                            />
                          </td>
                        ))}
                        <td>
                          <Button
                            variant="success"
                            size="sm"
                            onClick={() => saveEdit(s._id)}
                          >
                            Save
                          </Button>{" "}
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setEditId(null)}
                          >
                            Cancel
                          </Button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td>{s.name}</td>
                        <td>{s.age}</td>
                        <td>{s.email}</td>
                        <td>{s.department}</td>
                        <td>{s.phone_no}</td>
                        <td>{s.address}</td>
                        <td>{s.year}</td>
                        <td>
                          <Button
                            variant="warning"
                            size="sm"
                            className="me-2"
                            onClick={() => StartEdit(s)}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => remove(s._id)}
                          >
                            Delete
                          </Button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
