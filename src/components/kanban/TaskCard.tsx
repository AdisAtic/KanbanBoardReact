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

interface TaskCardProps {
  task: Task;
  onClick: (task: Task) => void;
}

export function TaskCard({ task, onClick }: TaskCardProps) {
  const completedSubtasks = task.subtasks.filter(subtask => subtask.isCompleted).length;
  const totalSubtasks = task.subtasks.length;

  return (
    <div
      className="bg-card rounded-lg p-6 shadow-sm border border-border cursor-pointer hover:shadow-md transition-shadow group"
      onClick={() => onClick(task)}
    >
      <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
        {task.title}
      </h3>
      
      {totalSubtasks > 0 && (
        <p className="text-sm text-muted-foreground">
          {completedSubtasks} of {totalSubtasks} subtasks
        </p>
      )}
    </div>
  );
}