import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell,
  LineChart, Line
} from "recharts";

function Charts({ students, onSelect }) {

  const departments = ["CSE", "ECE", "IT"];

  const barData = departments.map(dept => {
    const list = students.filter(
      s => s.department === dept
    );

    return {
      department: dept,
      average: list.length
        ? list.reduce((sum, s) => sum + s.marks, 0) / list.length
        : 0
    };
  });

  const pieData = [
    {
      name: "Pass",
      value: students.filter(s => s.result === "Pass").length
    },
    {
      name: "Fail",
      value: students.filter(s => s.result === "Fail").length
    }
  ];

  const lineData = [1, 2].map(sem => {
    const list = students.filter(
      s => s.semester === sem
    );

    return {
      semester: "Sem " + sem,
      average: list.length
        ? list.reduce((sum, s) => sum + s.marks, 0) / list.length
        : 0
    };
  });

  return (
    <div className="charts">

      <div className="chart">
        <h3>Department Average Marks</h3>

        <BarChart width={300} height={220} data={barData}>
          <XAxis dataKey="department" />
          <YAxis />
          <Tooltip />
          <Bar
            dataKey="average"
            fill="#3978d6"
            onClick={data => onSelect(data.department)}
          />
        </BarChart>
      </div>

      <div className="chart">
        <h3>Pass / Fail Distribution</h3>

        <PieChart width={300} height={220}>
          <Pie
            data={pieData}
            dataKey="value"
            outerRadius={80}
            label
            onClick={data => onSelect(data.name)}
          >
            <Cell fill="#27ae60" />
            <Cell fill="#e74c3c" />
          </Pie>
          <Tooltip />
        </PieChart>
      </div>

      <div className="chart">
        <h3>Semester Performance</h3>

        <LineChart width={300} height={220} data={lineData}>
          <XAxis dataKey="semester" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="average"
            stroke="#e67e22"
          />
        </LineChart>
      </div>

    </div>
  );
}

export default Charts;