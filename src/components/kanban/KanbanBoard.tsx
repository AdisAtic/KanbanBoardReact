import { DndContext, DragEndEvent, DragOverEvent, DragStartEvent, DragOverlay, closestCorners } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { useState } from 'react';
import { KanbanColumn } from "./KanbanColumn";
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

interface Board {
  id: string;
  name: string;
  columns: Column[];
}

interface KanbanBoardProps {
  board: Board | null;
  onTaskClick: (task: Task) => void;
  onAddColumn: () => void;
  onMoveTask: (taskId: string, sourceColumnId: string, targetColumnId: string, targetIndex: number) => void;
  onReorderTasks: (columnId: string, sourceIndex: number, targetIndex: number) => void;
}

export function KanbanBoard({ board, onTaskClick, onAddColumn, onMoveTask, onReorderTasks }: KanbanBoardProps) {
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const { t } = useLanguage();

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = board?.columns
      .flatMap(column => column.tasks)
      .find(task => task.id === active.id);
    
    if (task) {
      setActiveTask(task);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);
    
    if (!over || !board) return;

    const activeTaskId = active.id as string;
    const overContainerId = over.id as string;

    // Find source column and task index
    const sourceColumn = board.columns.find(column => 
      column.tasks.some(task => task.id === activeTaskId)
    );
    
    if (!sourceColumn) return;

    const sourceTaskIndex = sourceColumn.tasks.findIndex(task => task.id === activeTaskId);

    // Check if dropping on a column (container)
    const targetColumn = board.columns.find(column => column.id === overContainerId);
    
    if (targetColumn) {
      // Dropping on a column
      if (sourceColumn.id !== targetColumn.id) {
        // Moving between columns
        onMoveTask(activeTaskId, sourceColumn.id, targetColumn.id, targetColumn.tasks.length);
      }
    } else {
      // Dropping on a task
      const targetTask = board.columns
        .flatMap(column => column.tasks)
        .find(task => task.id === overContainerId);
      
      if (targetTask) {
        const targetColumn = board.columns.find(column => 
          column.tasks.some(task => task.id === targetTask.id)
        );
        
        if (targetColumn) {
          const targetTaskIndex = targetColumn.tasks.findIndex(task => task.id === targetTask.id);
          
          if (sourceColumn.id === targetColumn.id) {
            // Reordering within same column
            if (sourceTaskIndex !== targetTaskIndex) {
              onReorderTasks(sourceColumn.id, sourceTaskIndex, targetTaskIndex);
            }
          } else {
            // Moving between columns
            onMoveTask(activeTaskId, sourceColumn.id, targetColumn.id, targetTaskIndex);
          }
        }
      }
    }
  };
  if (!board) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-lg font-bold text-muted-foreground mb-2">
            {t('noBoardSelected')}
          </h2>
          <p className="text-muted-foreground">
            {t('createNewBoardToStart')}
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
            {t('boardEmpty')}
          </h2>
          <button
            onClick={onAddColumn}
            className="text-primary hover:text-primary-hover font-bold"
          >
            {t('addNewColumnBtn')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <DndContext
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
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
              <span className="text-2xl font-bold">{t('newColumn')}</span>
            </button>
          </div>
        </div>
      </div>
      
      <DragOverlay>
        {activeTask ? (
          <div className="rotate-3">
            <TaskCard task={activeTask} onClick={() => {}} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}