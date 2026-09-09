import { Button, Paper, TextField } from "@mui/material";
import { useRef, type ChangeEvent } from "react";
import type { Dispatch } from "react";
import type { Student ,data} from "../utils/data";
interface props{
  students: Student[];
  setStudents: Dispatch<React.SetStateAction<Student[]>>
}
export const AddStudent = ({setStudents, students}:props) => {

  const formData = {
    id: students.length + 1,
    Name: "",
    age: 0,
    email: "",
    class: "",
  };
  
  const nameRef = useRef <HTMLInputElement>(null)
  const ageRef = useRef <HTMLInputElement>(null)
  const emailRef = useRef <HTMLInputElement>(null)
  const classRef = useRef <HTMLInputElement>(null)


  const handleNameChange =(e: ChangeEvent<HTMLInputElement>)=>{
    formData.Name = e.target.value;
  }
  const handleAgeChange =(e: ChangeEvent<HTMLInputElement>)=>{
    formData.age = parseInt(e.target.value);
  }
  const handleEmailChange =(e: ChangeEvent<HTMLInputElement>)=>{

    formData.email = e.target.value;
    console.log(e.target.value);
  }

  const handleClassChange =(e: ChangeEvent<HTMLInputElement>)=>{

    formData.class = e.target.value;
    console.log(e.target.value);
  }
  const handleSubmit = () => {
    setStudents( [...students, formData]);
 if (nameRef.current){
      nameRef.current.value="";
 }
 if (ageRef.current){
      ageRef.current.value="";
 }
 if (emailRef.current){
      emailRef.current.value="";
 }
 if (classRef.current){
      classRef.current.value="";
 }

 }


  return (
    <Paper
     sx={{
       width:400,
       padding: 5,
       marginTop: 5,
       gap: 2,
       display: 'flex',
       flexDirection: 'column'
              }}>

      <TextField
      inputRef={nameRef}
      onChange={handleNameChange}
      id="outlined-basic"
      label="Name"
      name="Name"
      variant="outlined"
       />
      <TextField
      inputRef={ageRef}
      onChange={handleAgeChange}
      id="outlined-basic"
      label="Age"
      name="Age"
      variant="outlined"
       />
      <TextField
      inputRef={emailRef}
      onChange={handleEmailChange}
      id="outlined-basic"
      label="Email"
      name="email"
      variant="outlined"
       />
      <TextField
      inputRef={classRef}
      onChange={handleClassChange}
      id="outlined-basic"
      label="Class"
      name="class"
      variant="outlined"
       />

      <Button onClick={handleSubmit} variant="contained" color="primary">Add Student</Button>

    </Paper>
  )
}
