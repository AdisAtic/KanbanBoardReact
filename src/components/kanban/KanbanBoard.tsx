import { KanbanColumn } from "./KanbanColumn";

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

interface Board {
  id: string;
  name: string;
  columns: Column[];
}

interface KanbanBoardProps {
  board: Board | null;
  onTaskClick: (task: Task) => void;
  onAddColumn: () => void;
}

export function KanbanBoard({ board, onTaskClick, onAddColumn }: KanbanBoardProps) {
  if (!board) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-lg font-bold text-muted-foreground mb-2">
            No board selected
          </h2>
          <p className="text-muted-foreground">
            Create a new board to get started
          </p>
        </div>
      </div>
    );
  }

  if (board.columns.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-lg font-bold text-muted-foreground mb-4">
            This board is empty. Create a new column to get started.
          </h2>
          <button
            onClick={onAddColumn}
            className="text-primary hover:text-primary-hover font-bold"
          >
            + Add New Column
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-background p-6 overflow-x-auto">
      <div className="flex gap-6 min-h-full">
        {board.columns.map((column) => (
          <KanbanColumn
            key={column.id}
            column={column}
            onTaskClick={onTaskClick}
          />
        ))}
        
        {/* Add New Column Button */}
        <div className="flex flex-col min-w-[280px] max-w-[280px]">
          <button
            onClick={onAddColumn}
            className="flex-1 bg-gradient-to-b from-muted/50 to-muted/25 border-2 border-dashed border-border rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary transition-colors min-h-[500px] mt-12"
          >
            <span className="text-2xl font-bold">+ New Column</span>
          </button>
        </div>
      </div>
    </div>
  );
}