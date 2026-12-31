function DataTable({ students }) {
  return (
    <div>
      <h2>Student Details</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Semester</th>
            <th>Marks</th>
            <th>Result</th>
          </tr>
        </thead>

        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.department}</td>
              <td>{s.semester}</td>
              <td>{s.marks}</td>
              <td>{s.result}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {students.length === 0 && (
        <p>No student records found.</p>
      )}
    </div>
  );
}

export default DataTable;