import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import type { Student } from "../utils/data"


interface props{
  students: Student[]
}

export const StudentTable =(props:props) =>{

    return(
        <TableContainer component={Paper}>
        <Table size  ="small" sx={{ border: 3, borderColor: 'secondary', width: '50%' }} aria-label="simple table">
      <TableHead>
        <TableRow>
          <TableCell>Name</TableCell>
          <TableCell>Age</TableCell>
          <TableCell>Email</TableCell>
          <TableCell>Class</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {props.students.map((item)=>{
          return(
            <TableRow>
              <TableCell>{item.Name}</TableCell>
              <TableCell>{item.age}</TableCell>
              <TableCell>{item.email}</TableCell>
              <TableCell>{item.class}</TableCell>
            </TableRow>
          )
        })}
      </TableBody>

    </Table>
    </TableContainer>
    )
}
