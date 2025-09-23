import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { TaskCard } from "./TaskCard";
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
  color: string;
  tasks: Task[];
}

interface KanbanColumnProps {
  column: Column;
  onTaskClick: (task: Task) => void;
}

export function KanbanColumn({ column, onTaskClick }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });
  const { t } = useLanguage();

  const taskIds = column.tasks.map(task => task.id);

  return (
    <div className="flex flex-col min-w-[280px] max-w-[280px]">
      {/* Column Header */}
      <div className="flex items-center gap-3 mb-6">
        <div 
          className="w-4 h-4 rounded-full"
          style={{ backgroundColor: column.color }}
        />
        <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">
          {column.name} ({column.tasks.length})
        </h2>
      </div>

      {/* Tasks */}
      <div 
        ref={setNodeRef}
        className={`flex flex-col gap-5 min-h-[500px] rounded-lg transition-colors ${
          isOver ? 'bg-muted/50' : ''
        }`}
      >
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          {column.tasks.map((task) => (
            <TaskCard 
              key={task.id} 
              task={task} 
              onClick={onTaskClick}
            />
          ))}
        </SortableContext>
        
        {/* Add New Column placeholder when empty */}
        {column.tasks.length === 0 && (
          <div className="flex-1 border-2 border-dashed border-border rounded-lg flex items-center justify-center">
            <p className="text-muted-foreground text-sm">{t('dropTasksHere')}</p>
          </div>
        )}
      </div>
    </div>
  );
}