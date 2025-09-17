import { useEffect, useState } from "react";
import client from "../api/client";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, Stack, Alert,
  Autocomplete
} from "@mui/material";

export default function EditJobModal({ open, job, onClose, onSuccess }) {
  const [form, setForm] = useState({
    title: "",
    category: "",
    employment_type: "",
    location: "",
    posted_at: "",
    status: "draft",
    description: "",
    min_experience: "",
    max_experience: "",
    min_salary: "",
    max_salary: ""
  });
  const [errors, setErrors] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (job) {
      setForm({
        title: job.title || "",
        category: job.category || "",
        employment_type: job.employment_type || "",
        location: job.location || "",
        posted_at: job.posted_at || "",
        status: job.status || "published",
        description: job.description || "",
        min_experience: job.min_experience || "",
        max_experience: job.max_experience || "",
        min_salary: job.min_salary || "",
        max_salary: job.max_salary || ""
      });
    }
  }, [job]);

  const updateField = (k) => (e) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async () => {
    setSaving(true);
    setErrors([]);
    try {
      const res = await client.patch(`/jobs/${job.id}`, { job: form });
      if (res.status === 200) onSuccess();
    } catch (err) {
      const apiErrors = err?.response?.data?.errors;
      setErrors(Array.isArray(apiErrors) ? apiErrors : ["Failed to update job."]);
    } finally {
      setSaving(false);
    }
  };

  const status = ["draft", "published", "archived"]

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Edit Job</DialogTitle>
      <DialogContent dividers>
        {errors.length > 0 && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {errors.join(" ")}
          </Alert>
        )}
        <Stack spacing={2}>
          <TextField label="Title" value={form.title} onChange={updateField("title")} />
          <TextField label="Category" value={form.category} onChange={updateField("category")} />
          <TextField label="Employment type" value={form.employment_type} onChange={updateField("employment_type")} />
          <TextField label="Location" value={form.location} onChange={updateField("location")} />
          <TextField label="Min Experience (years)" type="number" value={form.min_experience} onChange={updateField("min_experience")} />
          <TextField label="Max Experience (years)" type="number" value={form.max_experience} onChange={updateField("max_experience")} />
          <TextField label="Min Salary (€)" type="number" value={form.min_salary} onChange={updateField("min_salary")} />
          <TextField label="Max Salary (€)" type="number" value={form.max_salary} onChange={updateField("max_salary")} />
          <Autocomplete options={status} renderInput={(params) => (
            <TextField {...params} label="Status (draft/published/archived)" />
          )} value={form.status}
          onChange={(event, newValue) =>
            setForm((f) => ({ ...f, status: newValue || "" }))
          } />
          <TextField label="Description" multiline rows={4} value={form.description} onChange={updateField("description")} />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={submit} disabled={saving}>
          {saving ? "Saving…" : "Save changes"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
