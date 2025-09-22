import { TaskCard } from "./TaskCard";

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
      <div className="flex flex-col gap-5 min-h-[500px]">
        {column.tasks.map((task) => (
          <TaskCard 
            key={task.id} 
            task={task} 
            onClick={onTaskClick}
          />
        ))}
        
        {/* Add New Column placeholder when empty */}
        {column.tasks.length === 0 && (
          <div className="flex-1 border-2 border-dashed border-border rounded-lg flex items-center justify-center">
            <p className="text-muted-foreground text-sm">No tasks</p>
          </div>
        )}
      </div>
    </div>
  );
}