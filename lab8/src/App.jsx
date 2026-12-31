import { useState, useEffect } from "react";
import { getStudents } from "./api";
import Charts from "./components/Charts";
import DataTable from "./components/DataTable";

function App() {

  const [students, setStudents] = useState([]);
  const [department, setDepartment] = useState("All");
  const [semester, setSemester] = useState("All");
  const [selected, setSelected] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getStudents()
      .then(data => setStudents(data))
      .catch(() => setError("Unable to load data"))
      .finally(() => setLoading(false));
  }, []);

  const filtered = students.filter(s =>
    (department === "All" || s.department === department) &&
    (semester === "All" || s.semester === Number(semester)) &&
    (selected === "" ||
      s.department === selected ||
      s.result === selected)
  );

  if (loading) return <h2>Loading...</h2>;

  if (error) return <h2>{error}</h2>;

  const passed = filtered.filter(
    s => s.result === "Pass"
  ).length;

  const failed = filtered.filter(
    s => s.result === "Fail"
  ).length;

  const average = filtered.length
    ? filtered.reduce((sum, s) => sum + s.marks, 0) / filtered.length
    : 0;

  return (
    <div className="container">

      <h1>University Student Performance Dashboard</h1>
      <p>Academic Performance Analysis</p>

      <div className="filters">

        <label>Department:</label>

        <select
          value={department}
          onChange={e => {
            setDepartment(e.target.value);
            setSelected("");
          }}
        >
          <option>All</option>
          <option>CSE</option>
          <option>ECE</option>
          <option>IT</option>
        </select>

        <label>Semester:</label>

        <select
          value={semester}
          onChange={e => {
            setSemester(e.target.value);
            setSelected("");
          }}
        >
          <option>All</option>
          <option value="1">1</option>
          <option value="2">2</option>
        </select>

        <button onClick={() => {
          setDepartment("All");
          setSemester("All");
          setSelected("");
        }}>
          Reset
        </button>

      </div>

      <div className="cards">

        <div>
          <h3>Total Students</h3>
          <h2>{filtered.length}</h2>
        </div>

        <div>
          <h3>Passed</h3>
          <h2>{passed}</h2>
        </div>

        <div>
          <h3>Failed</h3>
          <h2>{failed}</h2>
        </div>

        <div>
          <h3>Average Marks</h3>
          <h2>{average.toFixed(2)}</h2>
        </div>

      </div>

      <h2>Performance Charts</h2>

      <Charts
        students={filtered}
        onSelect={setSelected}
      />

      {selected && (
        <button onClick={() => setSelected("")}>
          Clear Chart Selection
        </button>
      )}

      <DataTable students={filtered} />

    </div>
  );
}

export default App;