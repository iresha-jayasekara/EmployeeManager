'use client'
import * as React from 'react';
import {PUT,DELETE} from '@/app/api/todos/route'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Switch from '@mui/material/Switch';
import DeleteIcon from '@mui/icons-material/Delete';
import { withStyles } from "@material-ui/core/styles";
import { TaskContext } from '../theam/page';

const label = { inputProps: { 'aria-label': 'Switch demo' } };




export default function BasicTable(props:any) {
    const theme = React.useContext(TaskContext);
    const StyledTableCell = withStyles({
        root: {
          color: theme
        }
    })(TableCell);
    const {data}  = props

    const editTask = async (e:any)=>{
        await PUT(Number(e.target.id))
    }

    const deleteTask = async (e:any)=>{
        await DELETE(Number(e.target.id))
    }

    
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Id</TableCell>
            <TableCell align="left">Title</TableCell>
            <TableCell align="left">Description</TableCell>
            <TableCell align="left">Completed</TableCell>
            <TableCell align="left"></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data?.map((row:any) => (
            <TableRow
              key={row.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TaskContext.Provider value={row.completed ? 'green':'red'} >
              <StyledTableCell component="th" scope="row">
                {row.id}
              </StyledTableCell>
              <StyledTableCell align="left">
                {row.title}
              </StyledTableCell>
              <TableCell align="left">{row?.description}</TableCell>
              <TableCell align="left">
              {row.completed ? <Switch {...label} defaultChecked id={row.id.toString()} onChange={editTask} /> :<Switch {...label}  id={row.id.toString()} onChange={editTask}/>}
              </TableCell>
              <TableCell align="left"><DeleteIcon id={row.id.toString()} onClick={deleteTask}/></TableCell>
              </TaskContext.Provider>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}