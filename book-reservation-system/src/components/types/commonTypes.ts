export interface ConfirmDialogProps {
  open: boolean;
  title?: React.ReactNode;
  message: React.ReactNode;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
}