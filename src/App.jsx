import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { name: "Aman", score: 78 },
    { name: "Riya", score: 55 },
    { name: "Karan", score: 32 },
    { name: "Neha", score: 90 }
  ]);

  // 📊 Calculations
  const totalStudents = students.length;
  const passedStudents = students.filter(s => s.score >= 40).length;
  const avgScore =
    totalStudents > 0
      ? Math.floor(
          students.reduce((sum, s) => sum + s.score, 0) / totalStudents
        )
      : 0;

  return (
    <div className="container">
      <Header />

      {/* ➕ Add Student Form */}
      <AddStudentForm setStudents={setStudents} />

      {/* 📊 Stats Section */}
      <div className="stats">
        <div className="stat-box">
          <p>TOTAL</p>
          <h2>{totalStudents}</h2>
        </div>

        <div className="stat-box">
          <p>PASSED</p>
          <h2>{passedStudents}</h2>
        </div>

        <div className="stat-box">
          <p>AVG SCORE</p>
          <h2>{avgScore}</h2>
        </div>
      </div>

      {/* 📋 Table */}
      <StudentTable students={students} setStudents={setStudents} />
    </div>
  );
}

export default App;