import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState(null);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5001/students")

      .then((res) => res.json())
      .then((data) => setStudents(data));
  }, []);

  const handleSelect = (id) => {
    const s = students.find((st) => st.id === id);
    setSelected(s);
    setEditMode(false);
  };

  const handleChange = (e) => {
    setSelected({ ...selected, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    fetch(`http://localhost:5000/students/${selected.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(selected),
    }).then(() => window.location.reload());
  };

  const handleDelete = () => {
    const updated = students.filter((s) => s.id !== selected.id);
    setStudents(updated);
    setSelected(null);
  };

  const handleAdd = () => {
    const newStudent = {
      id: students.length + 1,
      name: "New Student",
      branch: "CSE",
      year: "1st Year",
      skills: "Skill",
      email: "email@gmail.com",
    };
    setStudents([...students, newStudent]);
  };

  return (
    <div className="container">
      <h1>🎓 Student Portfolio</h1>

      <div className="top-bar">
        <select onChange={(e) => handleSelect(Number(e.target.value))}>
          <option>Select Student</option>
          {students.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>

        <button className="add-btn" onClick={handleAdd}>➕ Add</button>
      </div>

      {selected && (
        <div className="card">
          <div className="header"></div>

          <div className="avatar">
            {selected.name.substring(0, 2).toUpperCase()}
          </div>

          <div className="info">
            {editMode ? (
              <>
                <input name="name" value={selected.name} onChange={handleChange}/>
                <input name="email" value={selected.email} onChange={handleChange}/>
                <input name="skills" value={selected.skills} onChange={handleChange}/>
                <input name="branch" value={selected.branch} onChange={handleChange}/>
                <input name="year" value={selected.year} onChange={handleChange}/>

                <button onClick={handleSave}>💾 Save</button>
              </>
            ) : (
              <>
                <h2>{selected.name}</h2>
                <p>{selected.email}</p>

                <div className="skills">
                  {selected.skills.split(",").map((s, i) => (
                    <span key={i}>{s}</span>
                  ))}
                </div>

                <p><b>Branch:</b> {selected.branch}</p>
                <p><b>Year:</b> {selected.year}</p>

                <div className="btn-group">
                  <button onClick={() => setEditMode(true)}>✏ Edit</button>
                  <button className="delete" onClick={handleDelete}>❌ Delete</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;