import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button-variants";
import { useLanguage } from "@/contexts/LanguageContext";

interface DeleteBoardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  boardName: string;
}

export function DeleteBoardModal({ isOpen, onClose, onConfirm, boardName }: DeleteBoardModalProps) {
  const { t } = useLanguage();
  
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-destructive">{t('deleteBoardTitle')}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <p className="text-muted-foreground">
            {t('deleteBoardConfirm').replace('{boardName}', boardName)}
          </p>

          <div className="flex gap-4">
            <Button 
              onClick={handleConfirm}
              variant="destructive" 
              size="primary-large"
              className="flex-1"
            >
              {t('delete')}
            </Button>
            <Button 
              onClick={onClose}
              variant="secondary-button" 
              size="primary-large"
              className="flex-1"
            >
              {t('cancel')}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}