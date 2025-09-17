import { useEffect, useState } from "react";
import client from "../api/client";
import { Paper, Table, TableHead, TableRow, TableCell, TableBody, Stack, Button, TextField, Typography } from "@mui/material";
import CreateJobModal from "../components/CreateJobModal";
import EditJobModal from "../components/EditJobModal"

export default function JobsIndex() {
  const [jobs, setJobs] = useState([]);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);

  const [minSal, setMinSal] = useState("");
  const [maxSal, setMaxSal] = useState("");

  const [openEdit, setOpenEdit] = useState(false);
  const [editing, setEditing] = useState(null);

  const fetchJobs = async () => {
    const res = await client.get("/jobs", { params: {
      q,
      min_salary: minSal,
      max_salary: maxSal } });
    setJobs(res.data.jobs);
  };

  useEffect(() => { fetchJobs(); }, []);

  useEffect(() => {
    const id = setTimeout(() => fetchJobs(), 300)
    return () => clearTimeout(id);
  }, [q, minSal, maxSal]);

  return (
    <Stack spacing={2}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h5">Jobs</Typography>
        <Button variant="contained" onClick={() => setOpen(true)}>Create Job</Button>
      </Stack>

      <Stack direction="row" spacing={1}>
        <TextField size="small" placeholder="Search title/category..." value={q} onChange={(e) => setQ(e.target.value)} />
        <TextField size="small" placeholder="Min. salary" value={minSal} type="number" onChange={(e) => setMinSal(e.target.value)} sx={{ width: 130 }} />
        <TextField size="small" placeholder="Max. salary" value={maxSal} type="number" onChange={(e) => setMaxSal(e.target.value)} sx={{ width: 130 }} />
        <Button variant="outlined" onClick={fetchJobs}>Search</Button>
      </Stack>

      <Paper elevation={3}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Employment Type</TableCell>
              <TableCell>Experience Range</TableCell>
              <TableCell>Salary Range</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {jobs.map((j) => (
              <TableRow key={j.id}>
                <TableCell>{j.title}</TableCell>
                <TableCell>{j.category || "-"}</TableCell>
                <TableCell>{j.employment_type || "-"}</TableCell>
                <TableCell>{j.min_experience && j.max_experience
                ? `${j.min_experience} - ${j.max_experience} years`
                : "-" }</TableCell>
                <TableCell>{j.min_salary && j.max_salary
                ? `€ ${j.min_salary} - € ${j.max_salary}`
                : "-" }</TableCell>
                <TableCell>{j.status || "-"}</TableCell>
                <TableCell>
                  <Stack>
                    <Button size="small" onClick={() => { setEditing(j); setOpenEdit(true); }}>
                      Edit
                    </Button>
                    <Button
                      color="error"
                      size="small"
                      onClick={async () => {
                        if (window.confirm("Are you sure you want to delete this job?")) {
                          try {
                            await client.delete(`/jobs/${j.id}`);
                            setJobs((prev) => prev.filter((job) => job.id !== j.id));
                          } catch (err) {
                            console.error("Delete failed", err);
                          }
                        }
                      }}
                    >
                    Delete
                    </Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <CreateJobModal
        open={open}
        onClose={() => setOpen(false)}
        onSuccess={() => { setOpen(false); fetchJobs(); }}
      />
      {editing && (
      <EditJobModal
        open={openEdit}
        job={editing}
        onClose={() => setOpenEdit(false)}
        onSuccess={() => { setOpenEdit(false); setEditing(null); fetchJobs(); }}
      />
    )}
    </Stack>
  );
}
