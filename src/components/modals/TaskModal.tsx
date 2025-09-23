import { useState } from "react";
import { MoreVertical } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button-variants";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/contexts/LanguageContext";

interface Task {
  id: string;
  title: string;
  description: string;
  status: string;
  subtasks: {
    id: string;
    title: string;
    isCompleted: boolean;
  }[];
}

interface Column {
  id: string;
  name: string;
}

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: Task | null;
  columns: Column[];
  onUpdateTask: (taskId: string, updates: Partial<Task>) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
}

export function TaskModal({ 
  isOpen, 
  onClose, 
  task, 
  columns, 
  onUpdateTask,
  onEditTask,
  onDeleteTask
}: TaskModalProps) {
  const { t } = useLanguage();
  
  if (!task) return null;
  
  const completedSubtasks = task.subtasks.filter(subtask => subtask.isCompleted).length;
  const totalSubtasks = task.subtasks.length;

  const handleSubtaskToggle = (subtaskId: string) => {
    const updatedSubtasks = task.subtasks.map(subtask =>
      subtask.id === subtaskId
        ? { ...subtask, isCompleted: !subtask.isCompleted }
        : subtask
    );
    onUpdateTask(task.id, { subtasks: updatedSubtasks });
  };

  const handleStatusChange = (newStatus: string) => {
    onUpdateTask(task.id, { status: newStatus });
  };

  const handleEdit = () => {
    onEditTask(task);
    onClose();
  };

  const handleDelete = () => {
    onDeleteTask(task.id);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="flex flex-row items-start justify-between space-y-0">
          <DialogTitle className="text-lg font-bold pr-8">{task.title}</DialogTitle>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleEdit}>
                {t('editTask')}
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={handleDelete}
                className="text-destructive focus:text-destructive"
              >
                {t('deleteTask')}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Description */}
          {task.description && (
            <p className="text-muted-foreground text-sm leading-relaxed">
              {task.description}
            </p>
          )}

          {/* Subtasks */}
          {totalSubtasks > 0 && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-muted-foreground">
                {t('subtasksCount')} ({completedSubtasks} {t('of')} {totalSubtasks})
              </h3>
              
              <div className="space-y-2">
                {task.subtasks.map((subtask) => (
                  <div 
                    key={subtask.id}
                    className="flex items-center space-x-3 p-3 bg-muted rounded-md hover:bg-muted/80 transition-colors"
                  >
                    <Checkbox
                      id={subtask.id}
                      checked={subtask.isCompleted}
                      onCheckedChange={() => handleSubtaskToggle(subtask.id)}
                    />
                    <label 
                      htmlFor={subtask.id}
                      className={`text-sm flex-1 cursor-pointer ${
                        subtask.isCompleted 
                          ? 'line-through text-muted-foreground' 
                          : 'text-foreground'
                      }`}
                    >
                      {subtask.title}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Status */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-muted-foreground">
              {t('currentStatus')}
            </label>
            <Select value={task.status} onValueChange={handleStatusChange}>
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
        </div>
      </DialogContent>
    </Dialog>
  );
}