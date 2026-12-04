import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import OutlineButton from "@/components/ui/custom/OutlineButton/OutlineButton";

interface AppDialogProps {
  children: React.ReactNode;
  /** Accessible name of the dialog, announced by screen readers. */
  title: string;
  isTriggerVisible?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AppDialog({
  children,
  title,
  isTriggerVisible,
  open,
  onOpenChange,
}: AppDialogProps) {
  const formOpenHander = () => {
    onOpenChange(true);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        {isTriggerVisible && (
          <OutlineButton onClick={formOpenHander}>
            Zapisz się na szkolenie
          </OutlineButton>
        )}
      </DialogTrigger>

      <DialogContent
        overlayClassName="backdrop-blur-md bg-transparent"
        className="w-[95vw] max-w-3xl! border border-gray-500 md:w-3/4"
        // There's no separate description; the title names the dialog.
        aria-describedby={undefined}
      >
        <DialogTitle className="sr-only">{title}</DialogTitle>
        {children}
      </DialogContent>
    </Dialog>
  );
}
