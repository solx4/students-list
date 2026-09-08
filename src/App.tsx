import { useEffect, useState } from "react";
import { AddStudent } from "./components/AddStudent";
import { StudentTable } from "./components/StudentTable"
import { data, type Student } from "./utils/data";

function App() {

  const [student, setStudents] = useState<Student[]>(() => {
    const savedStudents = localStorage.getItem("students");
    return savedStudents ? JSON.parse(savedStudents) : data;
  });

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(student));
  }, [student]);
  

  return (
    <>

    <StudentTable students={student}  />
    <AddStudent students={student} setStudents={setStudents} />


    </>
  )
}
export default App;
