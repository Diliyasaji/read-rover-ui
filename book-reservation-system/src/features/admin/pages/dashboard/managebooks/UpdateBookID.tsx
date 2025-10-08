import { useState } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from "@mui/material";
import "./EditBook.css";

type Props = {
  open: boolean;
  onClose: () => void;
  onConfirm: (bookId: string) => void;
};

export default function UpdateBookIdDialog({ open, onClose, onConfirm }: Props) {
  const [bookId, setBookId] = useState("");

  function confirm() {
    const id = bookId.trim();
    if (id) {
      onConfirm(id);
      setBookId("");
      onClose();
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      slotProps={{ paper: { className: "ebd-dialog-paper" } }}
    >
      <DialogTitle className="ebd-title">Enter Book ID</DialogTitle>
      <DialogContent dividers className="ebd-content">
        <TextField
          label="Book ID"
          placeholder="e.g. 7b6e5d2c-..."
          value={bookId}
          onChange={(e) => setBookId(e.target.value)}
          fullWidth
        />
      </DialogContent>
      <DialogActions className="ebd-actions">
        <Button variant="outlined" onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={confirm} disabled={!bookId.trim()}>Continue</Button>
      </DialogActions>
    </Dialog>
  );
}
