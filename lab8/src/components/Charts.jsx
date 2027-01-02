function Charts({ students, onSelect }) {
  const passed = students.filter(
    s => s.result === "Pass"
  ).length;
  const failed = students.filter(
    s => s.result === "Fail"
  ).length;
  return (
    <div className="charts">
      <div
        onClick={() => onSelect("Pass")}
        className="chart-box"
      >
        <h3>Passed Students</h3>
        <h2>{passed}</h2>
        <div className="bar pass"
          style={{ width: `${passed * 30}px` }}>
        </div>
      </div>
      <div
        onClick={() => onSelect("Fail")}
        className="chart-box"
      >
        <h3>Failed Students</h3>
        <h2>{failed}</h2>
        <div className="bar fail"
          style={{ width: `${failed * 30}px` }}>
        </div>
      </div>

    </div>
  );
}
export default Charts;
