
import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  TextField,
} from "@mui/material";
import { getBookById, updateBookByAdmin } from "../../../services/adminServices";
import "./EditBook.css";

const CATEGORY_OPTIONS = [
  { value: 1, label: "Fiction" },
  { value: 2, label: "NonFiction" },
  { value: 3, label: "Science" },
  { value: 4, label: "Technology" },
  { value: 5, label: "History" },
  { value: 6, label: "Biography" },
  { value: 7, label: "Fantasy" },
  { value: 8, label: "Mystery" },
];

type Props = {
  open: boolean;
  onClose: () => void;
  bookId: number | string | null;
  onSaved?: () => void;
};

type BookFormModel = {
  id: number;
  title: string;
  author: string;
  description: string;
  category: number;
  noOfCopies: number;
  isbn?: string;
};

function getErrMsg(e: unknown): string {
  if (typeof e === "string") return e;
  if (e && typeof e === "object" && "message" in e) {
    return String((e as { message?: unknown }).message ?? "Unexpected error");
  }
  return "Unexpected error";
}

export default function EditBook({ open, onClose, bookId, onSaved }: Props) {
  const [model, setModel] = useState<BookFormModel | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (!open || bookId == null) return;

    const idNum = Number(bookId);
    if (!Number.isFinite(idNum) || idNum <= 0) {
      setErr("Invalid Book ID");
      setModel(null);
      return;
    }

    let mounted = true;
    setLoading(true);
    setErr(null);

    (async () => {
      try {
        const b = await getBookById(idNum);
        if (!mounted) return;

        setModel({
          id: Number(b.id),
          title: String(b.title ?? ""),
          author: String(b.author ?? ""),
          description: String(b.description ?? ""),
          category: Number(b.category ?? 0),
          noOfCopies: Number(b.noOfCopies ?? 0),
          isbn: b.isbn as string | undefined,
        });
      } catch (e) {
        if (mounted) setErr(getErrMsg(e));
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => { mounted = false; };
  }, [open, bookId]);

  function update<K extends keyof BookFormModel>(key: K, val: BookFormModel[K]) {
    if (!model) return;
    setModel({ ...model, [key]: val });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!model) return;

    if (!model.title.trim() || !model.author.trim() || !model.description.trim()) {
      setErr("Title, Author, and Description are required.");
      return;
    }
    if (model.category < 1) {
      setErr("Invalid category value.");
      return;
    }
    if (model.noOfCopies < 0) {
      setErr("Number of copies cannot be negative.");
      return;
    }

    setSaving(true);
    setErr(null);

    const payload = {
      title: model.title.trim(),
      author: model.author.trim(),
      description: model.description.trim(),
      category: Number(model.category),
      noOfCopies: Number(model.noOfCopies),
    };

    try {
      await updateBookByAdmin(model.id, payload);
      onSaved?.();
      onClose();
    } catch (e) {
      setErr(getErrMsg(e));
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      /* If you're on MUI v5, use classes={{ paper: "ebd-dialog-paper" }} */
      slotProps={{ paper: { className: "ebd-dialog-paper" } }}
    >
      <DialogTitle className="ebd-title">Update Book</DialogTitle>

      <form onSubmit={onSubmit}>
        <DialogContent dividers className="ebd-content">
          {err && <Alert severity="error" className="ebd-alert">{err}</Alert>}

          {loading || !model ? (
            <div className="ebd-loading">Loading…</div>
          ) : (
            <div className="ebd-fields">
              <div className="ebd-field ebd-col-span-2">
                <TextField
                  label="Title"
                  value={model.title}
                  onChange={(e) => update("title", e.target.value)}
                  fullWidth
                  required
                />
              </div>

              <div className="ebd-field ebd-col-span-2">
                <TextField
                  label="Author"
                  value={model.author}
                  onChange={(e) => update("author", e.target.value)}
                  fullWidth
                  required
                />
              </div>

              <div className="ebd-field ebd-col-span-2">
                <TextField
                  label="Description"
                  value={model.description}
                  onChange={(e) => update("description", e.target.value)}
                  fullWidth
                  multiline
                  minRows={3}
                  required
                />
              </div>

              <div className="ebd-field">
                <TextField
                  select
                  label="Category"
                  value={model.category}
                  onChange={(e) => update("category", Number(e.target.value))}
                  fullWidth
                  required
                >
                  {CATEGORY_OPTIONS.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </MenuItem>
                  ))}
                </TextField>
              </div>

              <div className="ebd-field">
                <TextField
                  type="number"
                  label="Total Stock"
                  value={model.noOfCopies}
                  onChange={(e) => update("noOfCopies", Number(e.target.value))}
                  inputProps={{ min: 0 }}
                  fullWidth
                  required
                />
              </div>
            </div>
          )}
        </DialogContent>

        <DialogActions className="ebd-actions">
          <Button variant="outlined" onClick={onClose}>Cancel</Button>
          <Button variant="contained" type="submit" disabled={saving || loading}>
            {saving ? "Saving…" : "Save"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
