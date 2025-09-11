import { useState, useEffect } from "react"
import client from "../api/client"
import { Stack, Typography, Button, Paper, Table, TableHead, TableRow, TableBody, TableCell, Avatar } from "@mui/material"

export default function EditJobModal() {
  const [candidates, setCandidates] = useState([]);

  const fetchCandidates = async () => {
    const res = await client.get("/candidates");
    setCandidates(res.data);
  }

  useEffect(() => { fetchCandidates(); }, []);

  return(
    <Stack spacing={2}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h5">Candidates</Typography>
        <Button variant="outlined" onClick={fetchCandidates}>Refresh</Button>
      </Stack>

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Avatar</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>City</TableCell>
              <TableCell>Country</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {candidates.map((c) => (
              <TableRow key={c.id}>
                <TableCell>
                  <Avatar
                    src={c.avatar}
                    alt={c.name}
                  />
                </TableCell>
                <TableCell>{c.name}</TableCell>
                <TableCell>{c.email}</TableCell>
                <TableCell>{c.city}</TableCell>
                <TableCell>{c.country}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Stack>
  )
}
