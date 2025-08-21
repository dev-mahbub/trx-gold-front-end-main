// utils/clipboardUtils.js
import { toast } from "sonner";

interface idProps {
  inviteId: string;
}

export const handleCopy = (inviteId: idProps) => {
  const referralURL = `https://trx-gold.com/auth/register?inviteId=${inviteId}`;
  navigator.clipboard
    .writeText(referralURL)
    .then(() => {
      toast.message("Invited URL Copied!", { className: "toast-gradient" });
    })
    .catch(() =>
      toast.message("Failed to copy.", { className: "toast-gradient" })
    );
};
