import { useState } from "react";
import Header from "./components/Header";
import StudentList from "./components/StudentList";
import StudentDetails from "./components/StudentDetails";
import Modal from "./components/Modal";
import "./App.css";
function App() {
  const students = [
    {
      name: "Rahul",
      registerNo: "101",
      department: "CSE",
      cgpa: 8.5,
      status: "Pass"
    },
    {
      name: "Priya",
      registerNo: "102",
      department: "ECE",
      cgpa: 9.1,
      status: "Pass"
    },
    {
      name: "Arjun",
      registerNo: "103",
      department: "CSE",
      cgpa: 6.8,
      status: "Pass"
    },
    {
      name: "Sneha",
      registerNo: "104",
      department: "IT",
      cgpa: 5.2,
      status: "Needs Improvement"
    }
  ];
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  function handleView(student) {
    setSelectedStudent(student);
    setIsModalOpen(true);
  }
  function handleClose() {
    setIsModalOpen(false);
    setSelectedStudent(null);
  }
  return (
    <div className="app">
      <Header />
      <h2 className="heading">Student Records</h2>
      <StudentList
        students={students}
        onView={handleView}
      />
      <Modal
        isOpen={isModalOpen}
        onClose={handleClose}
      >
        <StudentDetails student={selectedStudent} />
      </Modal>
    </div>
  );
}
export default App;