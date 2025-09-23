import { useState } from "react";
import { X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button-variants";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/contexts/LanguageContext";

interface AddBoardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (boardData: { name: string; columns: string[] }) => void;
}

export function AddBoardModal({ isOpen, onClose, onSubmit }: AddBoardModalProps) {
  const { t } = useLanguage();
  const [boardName, setBoardName] = useState("");
  const [columns, setColumns] = useState([t('todo'), t('doing')]);
  const [errors, setErrors] = useState<{ name?: string; columns?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: { name?: string; columns?: string } = {};
    
    if (!boardName.trim()) {
      newErrors.name = t('cantBeEmpty');
    }
    
    if (columns.some(col => !col.trim())) {
      newErrors.columns = t('cantBeEmpty');
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    onSubmit({ name: boardName, columns: columns.filter(col => col.trim()) });
    setBoardName("");
    setColumns([t('todo'), t('doing')]);
    setErrors({});
    onClose();
  };

  const addColumn = () => {
    setColumns([...columns, ""]);
  };

  const removeColumn = (index: number) => {
    setColumns(columns.filter((_, i) => i !== index));
  };

  const updateColumn = (index: number, value: string) => {
    const newColumns = [...columns];
    newColumns[index] = value;
    setColumns(newColumns);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">{t('addNewBoard')}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Board Name */}
          <div className="space-y-2">
            <Label htmlFor="board-name" className="text-sm font-bold text-muted-foreground">
              {t('name')}
            </Label>
            <Input
              id="board-name"
              value={boardName}
              onChange={(e) => setBoardName(e.target.value)}
              placeholder={t('boardNamePlaceholder')}
              className={`${errors.name ? 'border-destructive' : ''}`}
            />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name}</p>
            )}
          </div>

          {/* Columns */}
          <div className="space-y-2">
            <Label className="text-sm font-bold text-muted-foreground">
              {t('columns')}
            </Label>
            <div className="space-y-3">
              {columns.map((column, index) => (
                <div key={index} className="flex items-center gap-4">
                  <Input
                    value={column}
                    onChange={(e) => updateColumn(index, e.target.value)}
                    placeholder={t('columnPlaceholder')}
                    className={`flex-1 ${errors.columns ? 'border-destructive' : ''}`}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeColumn(index)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
            {errors.columns && (
              <p className="text-xs text-destructive">{errors.columns}</p>
            )}
            
            <Button
              type="button"
              variant="secondary-button"
              size="sm"
              onClick={addColumn}
              className="w-full mt-3"
            >
              {t('addNewColumn')}
            </Button>
          </div>

          {/* Submit Button */}
          <Button 
            type="submit" 
            variant="primary-large" 
            size="primary-large"
            className="w-full"
          >
            {t('createNewBoardBtn')}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}