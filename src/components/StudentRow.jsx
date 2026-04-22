import { useState } from "react";

function StudentRow({ student, index, students, setStudents }) {
  const [tempScore, setTempScore] = useState(student.score);

  // Handle input change (only local state)
  const handleChange = (e) => {
    setTempScore(e.target.value);
  };

  // Save button logic
  const handleSave = () => {
    const newStudents = [...students];
    newStudents[index].score = Number(tempScore);
    setStudents(newStudents);
  };

  return (
    <tr>
      <td>{student.name}</td>

      <td>{student.score}</td>

      <td className={student.score >= 40 ? "pass" : "fail"}>
        {student.score >= 40 ? "Pass" : "Fail"}
      </td>

      <td>
        <input
          type="number"
          value={tempScore}
          onChange={handleChange}
        />

        <button onClick={handleSave}>Save</button>
      </td>
    </tr>
  );
}

export default StudentRow;