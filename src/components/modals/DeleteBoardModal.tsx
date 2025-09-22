import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button-variants";

interface DeleteBoardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  boardName: string;
}

export function DeleteBoardModal({ isOpen, onClose, onConfirm, boardName }: DeleteBoardModalProps) {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-destructive">Delete this board?</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <p className="text-muted-foreground">
            Are you sure you want to delete the '{boardName}' board? This action will remove all columns and tasks and cannot be reversed.
          </p>

          <div className="flex gap-4">
            <Button 
              onClick={handleConfirm}
              variant="destructive" 
              size="primary-large"
              className="flex-1"
            >
              Delete
            </Button>
            <Button 
              onClick={onClose}
              variant="secondary-button" 
              size="primary-large"
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}