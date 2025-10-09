import React from "react";
import {
  TextField,
  Button,
  Snackbar,
  Alert,
  Stack,
  Grid,
} from "@mui/material";
import "./BookCatalog.css";
import "./EditBookDialog.css";

type Sev = "success" | "error" | "info" | "warning";

export interface FormState {
  Isbn: string;
  title: string;
  author: string;
  description: string;
  category: number | string;
  addCopies?: number | string;
  removeCopies?: number | string;
  coverImageUrl?: string;
}

interface Props {
  form: FormState;
  set: (key: keyof FormState, val: unknown) => void;
  onClose: () => void;
  onSubmit: () => Promise<void>;
  onUpdated?: () => void;
}

const UpdateBookDialog: React.FC<Props> = ({
  form,
  set,
  onClose,
  onSubmit,
  onUpdated,
}) => {
  const [sn, setSn] = React.useState<{ open: boolean; msg: string; sev: Sev }>({
    open: false,
    msg: "",
    sev: "success",
  });

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    try {
      await onSubmit();
      setSn({ open: true, msg: "Book updated successfully", sev: "success" });
      onUpdated?.();
    } catch (err: any) {
      const msg =
        typeof err?.response?.data === "string"
          ? err.response.data
          : err?.response?.data?.message || err?.message || "Failed to update book";
      setSn({ open: true, msg, sev: "error" });
    }
  };

  return (
    <form className="updateBookForm" id="edit-book-form" onSubmit={handleSubmit}>
      <Grid container spacing={1}>
        <Grid size={12}>
          <TextField
            label="ISBN"
            value={form.Isbn}
            fullWidth
            InputProps={{ readOnly: true }}
          />
        </Grid>

        <Grid size={12}>
          <TextField
            label="Title"
            value={form.title}
            onChange={(e) => set("title", e.target.value)}
            fullWidth
          />
        </Grid>

        <Grid size={12}>
          <TextField
            label="Author"
            value={form.author}
            onChange={(e) => set("author", e.target.value)}
            fullWidth
          />
        </Grid>

        <Grid size={12}>
          <TextField
            label="Description"
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            fullWidth
            multiline
            minRows={3}
          />
        </Grid>

        <Grid size={12}>
          <TextField
            label="Category Id"
            type="number"
            value={form.category}
            onChange={(e) => set("category", e.target.value)}
            fullWidth
          />
        </Grid>

        <Grid size={12}>
          <TextField
            label="Add Copies"
            type="number"
            value={form.addCopies ?? ""}
            onChange={(e) =>
              set("addCopies", e.target.value === "" ? "" : Number(e.target.value))
            }
            fullWidth
            inputProps={{ min: 0 }}
          />
        </Grid>

        <Grid size={12}>
          <TextField
            label="Remove Copies"
            type="number"
            value={form.removeCopies ?? ""}
            onChange={(e) =>
              set(
                "removeCopies",
                e.target.value === "" ? "" : Number(e.target.value)
              )
            }
            fullWidth
            inputProps={{ min: 0 }}
          />
        </Grid>

        <Grid size={12}>
          <TextField
            label="Cover Image URL"
            value={form.coverImageUrl || ""}
            onChange={(e) => set("coverImageUrl", e.target.value)}
            fullWidth
          />
        </Grid>
      </Grid>

      <Stack direction="row" justifyContent="flex-end" spacing={1.5} sx={{ mt: 3 }}>
        <Button variant="outlined" type="button" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="contained" type="submit">
          Update
        </Button>
      </Stack>

      <Snackbar
        open={sn.open}
        autoHideDuration={3500}
        onClose={() => setSn((s) => ({ ...s, open: false }))}
      >
        <Alert
          severity={sn.sev}
          onClose={() => setSn((s) => ({ ...s, open: false }))}
          sx={{ width: "100%" }}
        >
          {sn.msg}
        </Alert>
      </Snackbar>
    </form>
  );
};

export default UpdateBookDialog;
