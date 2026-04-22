import StudentRow from "./StudentRow";

function StudentTable({ students, setStudents }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Score</th>
          <th>Status</th>
          <th>Update</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student, index) => (
          <StudentRow
            key={index}
            student={student}
            index={index}
            students={students}
            setStudents={setStudents}
          />
        ))}
      </tbody>
    </table>
  );
}

export default StudentTable;