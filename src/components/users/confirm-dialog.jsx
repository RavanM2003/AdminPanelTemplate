import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export function ConfirmDialog({ open, onOpenChange, onConfirm, title, description }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="rounded-[22px] border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-800">
          Bu əməliyyatı geri qaytarmaq mümkün deyil. Davam etməzdən əvvəl qərarınızı yenidən yoxlayın.
        </div>
        <div className="flex items-center justify-end gap-3">
          <Button variant="secondary" onClick={() => onOpenChange(false)}>Ləğv et</Button>
          <Button variant="danger" onClick={onConfirm}>Sil</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
