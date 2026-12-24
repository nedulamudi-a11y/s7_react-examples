import Header from './Components/Header'
import StudentCard from './Components/StudentCard'
import Footer from './Components/Footer'

function App() {
  return (
    <>
      <Header />

      <main className="grid">
        <StudentCard title="Attendance" value="92%" />
        <StudentCard title="CGPA" value="8.7" />
        <StudentCard title="Courses" value="6" />
        <StudentCard title="Projects" value="4" />
        <StudentCard title="Assignments" value="12" />
        <StudentCard title="Certificates" value="5" />
      </main>

      <Footer />
    </>
  );
}

export default App;