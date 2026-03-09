import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { LogEntryForm } from "@/pages/LogEntry";

interface LogEntryModalProps {
  open: boolean;
  onClose: () => void;
}

export default function LogEntryModal({ open, onClose }: LogEntryModalProps) {
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        data-ocid="log.modal"
        className="rounded-3xl max-w-md w-full p-0 overflow-hidden"
      >
        <DialogHeader className="px-5 pt-5 pb-0">
          <DialogTitle className="font-display text-xl font-semibold">
            Log Period Entry 🌸
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[80vh]">
          <div className="px-5 py-4">
            <LogEntryForm onSuccess={onClose} compact />
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
