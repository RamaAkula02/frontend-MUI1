
import React from 'react'
import Table from '@mui/material/Table';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableBody from '@mui/material/TableBody';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';

const TableComponet = () => {
  return (
    <TableContainer component={Paper}>
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>Id</TableCell>
                    <TableCell>Name</TableCell>
                    <TableCell>Age</TableCell>
                    <TableCell>Action</TableCell>
                </TableRow>
            </TableHead>

            <TableBody>
                <TableRow>
                    <TableCell>1</TableCell>
                    <TableCell>John Doe</TableCell>
                    <TableCell>26</TableCell>
                    <TableCell>
                        <IconButton>
                            <EditIcon/>
                        </IconButton>
                    </TableCell>
                </TableRow>

                <TableRow>
                    <TableCell>2</TableCell>
                    <TableCell>Ram</TableCell>
                    <TableCell>25</TableCell>
                    <TableCell>
                        <IconButton>
                            <EditIcon/>
                        </IconButton>
                    </TableCell>
                </TableRow>
            </TableBody>

        </Table>
        
    </TableContainer>
  )
}

export default TableComponet
