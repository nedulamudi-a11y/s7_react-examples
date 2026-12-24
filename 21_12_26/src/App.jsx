function App() {
  return (
    <div>
      <header>
        <h1>Student Dashboard</h1>
        <p>Welcome to the student portal</p>
      </header>

      <div className="dashboard">
        <div className="card">
          <h2>Attendance</h2>
          <h3>92%</h3>
        </div>

        <div className="card">
          <h2>CGPA</h2>
          <h3>8.7</h3>
        </div>

        <div className="card">
          <h2>Courses</h2>
          <h3>6</h3>
        </div>

        <div className="card">
          <h2>Projects</h2>
          <h3>4</h3>
        </div>

        <div className="card">
          <h2>Assignments</h2>
          <h3>12</h3>
        </div>

        <div className="card">
          <h2>Certificates</h2>
          <h3>5</h3>
        </div>

        <div className="card">
          <h2>Semesters</h2>
          <h3>6</h3>
        </div>

        <div className="card">
          <h2>Subjects</h2>
          <h3>24</h3>
        </div>

        <div className="card">
          <h2>Skills</h2>
          <h3>10</h3>
        </div>
      </div>

      <footer>© 2026 Student Portal</footer>
    </div>
  );
}

export default App;