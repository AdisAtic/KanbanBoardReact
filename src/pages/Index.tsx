import { useState } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { KanbanSidebar } from "@/components/layout/KanbanSidebar";
import { KanbanHeader } from "@/components/layout/KanbanHeader";
import { KanbanBoard } from "@/components/kanban/KanbanBoard";
import { AddBoardModal } from "@/components/modals/AddBoardModal";
import { AddTaskModal } from "@/components/modals/AddTaskModal";
import { DeleteBoardModal } from "@/components/modals/DeleteBoardModal";
import { TaskModal } from "@/components/modals/TaskModal";
import { useKanbanData, type Task } from "@/hooks/useKanbanData";
import { toast } from "sonner";

const Index = () => {
  const {
    data,
    activeBoard,
    setActiveBoard,
    getCurrentBoard,
    createBoard,
    deleteBoard,
    createTask,
    updateTask,
    deleteTask,
    moveTask,
    reorderTasks
  } = useKanbanData();

  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [showAddBoardModal, setShowAddBoardModal] = useState(false);
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [showDeleteBoardModal, setShowDeleteBoardModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const currentBoard = getCurrentBoard();
  const hasColumns = (currentBoard?.columns.length || 0) > 0;

  const handleCreateBoard = (boardData: { name: string; columns: string[] }) => {
    createBoard(boardData);
    toast.success("Board created successfully!");
  };

  const handleDeleteBoard = () => {
    if (currentBoard) {
      deleteBoard(currentBoard.id);
      toast.success("Board deleted successfully!");
    }
  };

  const handleCreateTask = (taskData: { 
    title: string; 
    description: string; 
    subtasks: string[]; 
    status: string;
  }) => {
    createTask(taskData);
    toast.success("Task created successfully!");
  };

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setShowTaskModal(true);
  };

  const handleUpdateTask = (taskId: string, updates: Partial<Task>) => {
    updateTask(taskId, updates);
  };

  const handleEditTask = (task: Task) => {
    // For now, just show success message
    // In a full implementation, this would open an edit task modal
    toast.info("Edit task functionality coming soon!");
  };

  const handleDeleteTask = (taskId: string) => {
    deleteTask(taskId);
    toast.success("Task deleted successfully!");
  };

  const handleAddColumn = () => {
    // For now, just show info message
    // In a full implementation, this would open the edit board modal
    toast.info("Add column functionality coming soon! Use 'Edit Board' for now.");
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <KanbanSidebar
          boards={data.boards}
          activeBoard={activeBoard}
          onBoardSelect={setActiveBoard}
          onCreateBoard={() => setShowAddBoardModal(true)}
          isVisible={sidebarVisible}
          onToggleVisibility={() => setSidebarVisible(!sidebarVisible)}
        />

        <div className="flex-1 flex flex-col">
          <KanbanHeader
            currentBoard={currentBoard}
            onAddTask={() => setShowAddTaskModal(true)}
            onEditBoard={() => toast.info("Edit board functionality coming soon!")}
            onDeleteBoard={() => setShowDeleteBoardModal(true)}
            hasColumns={hasColumns}
          />

          <KanbanBoard
            board={currentBoard}
            onTaskClick={handleTaskClick}
            onAddColumn={handleAddColumn}
            onMoveTask={moveTask}
            onReorderTasks={reorderTasks}
          />
        </div>

        {/* Modals */}
        <AddBoardModal
          isOpen={showAddBoardModal}
          onClose={() => setShowAddBoardModal(false)}
          onSubmit={handleCreateBoard}
        />

        <AddTaskModal
          isOpen={showAddTaskModal}
          onClose={() => setShowAddTaskModal(false)}
          onSubmit={handleCreateTask}
          columns={currentBoard?.columns || []}
        />

        <DeleteBoardModal
          isOpen={showDeleteBoardModal}
          onClose={() => setShowDeleteBoardModal(false)}
          onConfirm={handleDeleteBoard}
          boardName={currentBoard?.name || ""}
        />

        <TaskModal
          isOpen={showTaskModal}
          onClose={() => {
            setShowTaskModal(false);
            setSelectedTask(null);
          }}
          task={selectedTask}
          columns={currentBoard?.columns || []}
          onUpdateTask={handleUpdateTask}
          onEditTask={handleEditTask}
          onDeleteTask={handleDeleteTask}
        />
      </div>
    </SidebarProvider>
  );
};

export default Index;
