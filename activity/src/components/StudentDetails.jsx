function StudentDetails({ student }) {
  if (!student) return null;

  return (
    <div>
   <h2 id="modal-title">Student Details</h2>

      <p><b>Name:</b> {student.name}</p>

      <p><b>Register Number:</b>
        {student.registerNo}
      </p>

      <p><b>Department:</b>
        {student.department}
      </p>

      <p><b>CGPA:</b> {student.cgpa}</p>

      <p><b>Academic Status:</b>
        {student.status}
      </p>
    </div>
  );
}

export default StudentDetails;