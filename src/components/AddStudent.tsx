import { Button, Paper, TextField } from "@mui/material";
import type { ChangeEvent } from "react";
export const AddStudent = () => {


  const handleNameChange =(e: ChangeEvent<HTMLInputElement>)=>{

    console.log(e.target.value);
  }
  const handleAgeChange =(e: ChangeEvent<HTMLInputElement>)=>{

    console.log(e.target.value);
  }
  const handleEmailChange =(e: ChangeEvent<HTMLInputElement>)=>{

    console.log(e.target.value);
  }
  const handleClassChange =(e: ChangeEvent<HTMLInputElement>)=>{

    console.log(e.target.value);
  }



  return (
    <Paper sx={{ width:400, padding: 5, marginTop: 5 ,gap: 2, display: 'flex', flexDirection: 'column'}}>
      <TextField onChange={handleNameChange}  id="outlined-basic" label="Full Name" name="fullName" variant="outlined" />
      <TextField onChange={handleAgeChange} id="outlined-basic" label="Age" name="Age" variant="outlined" />
      <TextField onChange={handleEmailChange} id="outlined-basic" label="Email" name="email" variant="outlined" />
      <TextField onChange={handleClassChange} id="outlined-basic" label="Class" name="class" variant="outlined" />
      <Button variant="contained" color="primary">Add Student</Button>

    </Paper>
  )
}
