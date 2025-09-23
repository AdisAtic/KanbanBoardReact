import { useState } from "react";
import { X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button-variants";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from "@/contexts/LanguageContext";

interface Column {
  id: string;
  name: string;
}

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (taskData: { 
    title: string; 
    description: string; 
    subtasks: string[]; 
    status: string;
  }) => void;
  columns: Column[];
}

export function AddTaskModal({ isOpen, onClose, onSubmit, columns }: AddTaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [subtasks, setSubtasks] = useState(["", ""]);
  const [status, setStatus] = useState(columns[0]?.name || "");
  const [errors, setErrors] = useState<{ title?: string; subtasks?: string }>({});
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: { title?: string; subtasks?: string } = {};
    
    if (!title.trim()) {
      newErrors.title = t('cantBeEmpty');
    }
    
    if (subtasks.some(subtask => subtask.trim() && !subtask.trim())) {
      newErrors.subtasks = t('cantBeEmpty');
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    onSubmit({ 
      title, 
      description, 
      subtasks: subtasks.filter(subtask => subtask.trim()), 
      status 
    });
    
    setTitle("");
    setDescription("");
    setSubtasks(["", ""]);
    setStatus(columns[0]?.name || "");
    setErrors({});
    onClose();
  };

  const addSubtask = () => {
    setSubtasks([...subtasks, ""]);
  };

  const removeSubtask = (index: number) => {
    setSubtasks(subtasks.filter((_, i) => i !== index));
  };

  const updateSubtask = (index: number, value: string) => {
    const newSubtasks = [...subtasks];
    newSubtasks[index] = value;
    setSubtasks(newSubtasks);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">{t('addNewTaskModal')}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="task-title" className="text-sm font-bold text-muted-foreground">
              {t('title')}
            </Label>
            <Input
              id="task-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t('taskTitlePlaceholder')}
              className={`${errors.title ? 'border-destructive' : ''}`}
            />
            {errors.title && (
              <p className="text-xs text-destructive">{errors.title}</p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="task-description" className="text-sm font-bold text-muted-foreground">
              {t('description')}
            </Label>
            <Textarea
              id="task-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('taskDescriptionPlaceholder')}
              rows={4}
            />
          </div>

          {/* Subtasks */}
          <div className="space-y-2">
            <Label className="text-sm font-bold text-muted-foreground">
              {t('subtasks')}
            </Label>
            <div className="space-y-3">
              {subtasks.map((subtask, index) => (
                <div key={index} className="flex items-center gap-4">
                  <Input
                    value={subtask}
                    onChange={(e) => updateSubtask(index, e.target.value)}
                    placeholder={t('subtaskPlaceholder')}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeSubtask(index)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
            
            <Button
              type="button"
              variant="secondary-button"
              size="sm"
              onClick={addSubtask}
              className="w-full mt-3"
            >
              {t('addNewSubtask')}
            </Button>
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label className="text-sm font-bold text-muted-foreground">
              {t('status')}
            </Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {columns.map((column) => (
                  <SelectItem key={column.id} value={column.name}>
                    {column.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Submit Button */}
          <Button 
            type="submit" 
            variant="primary-large" 
            size="primary-large"
            className="w-full"
          >
            {t('createTask')}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}