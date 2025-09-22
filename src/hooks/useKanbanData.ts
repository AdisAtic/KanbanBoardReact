import { useState, useEffect } from "react";
import kanbanData from "@/data/kanban-data.json";

export interface Subtask {
  id: string;
  title: string;
  isCompleted: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: string;
  subtasks: Subtask[];
}

export interface Column {
  id: string;
  name: string;
  color: string;
  tasks: Task[];
}

export interface Board {
  id: string;
  name: string;
  columns: Column[];
}

export interface KanbanData {
  boards: Board[];
}

const STORAGE_KEY = "kanban-data";

export function useKanbanData() {
  const [data, setData] = useState<KanbanData>({ boards: [] });
  const [activeBoard, setActiveBoard] = useState<string>("");

  // Load data from localStorage or use default data
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsedData = JSON.parse(stored);
        setData(parsedData);
        if (parsedData.boards.length > 0) {
          setActiveBoard(parsedData.boards[0].id);
        }
      } catch (error) {
        console.error("Error parsing stored data:", error);
        setData(kanbanData as KanbanData);
        if (kanbanData.boards.length > 0) {
          setActiveBoard(kanbanData.boards[0].id);
        }
      }
    } else {
      setData(kanbanData as KanbanData);
      if (kanbanData.boards.length > 0) {
        setActiveBoard(kanbanData.boards[0].id);
      }
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const getCurrentBoard = () => {
    return data.boards.find(board => board.id === activeBoard) || null;
  };

  const createBoard = (boardData: { name: string; columns: string[] }) => {
    const newBoard: Board = {
      id: `board-${Date.now()}`,
      name: boardData.name,
      columns: boardData.columns.map((columnName, index) => ({
        id: `column-${Date.now()}-${index}`,
        name: columnName,
        color: ["#49C4E5", "#8471F2", "#67E2AE"][index % 3],
        tasks: []
      }))
    };

    setData(prev => ({
      ...prev,
      boards: [...prev.boards, newBoard]
    }));
    
    setActiveBoard(newBoard.id);
  };

  const deleteBoard = (boardId: string) => {
    setData(prev => ({
      ...prev,
      boards: prev.boards.filter(board => board.id !== boardId)
    }));
    
    if (activeBoard === boardId) {
      const remainingBoards = data.boards.filter(board => board.id !== boardId);
      setActiveBoard(remainingBoards.length > 0 ? remainingBoards[0].id : "");
    }
  };

  const updateBoard = (boardId: string, updates: Partial<Board>) => {
    setData(prev => ({
      ...prev,
      boards: prev.boards.map(board =>
        board.id === boardId ? { ...board, ...updates } : board
      )
    }));
  };

  const createTask = (taskData: { 
    title: string; 
    description: string; 
    subtasks: string[]; 
    status: string;
  }) => {
    const currentBoard = getCurrentBoard();
    if (!currentBoard) return;

    const targetColumn = currentBoard.columns.find(col => col.name === taskData.status);
    if (!targetColumn) return;

    const newTask: Task = {
      id: `task-${Date.now()}`,
      title: taskData.title,
      description: taskData.description,
      status: taskData.status,
      subtasks: taskData.subtasks.map((subtaskTitle, index) => ({
        id: `subtask-${Date.now()}-${index}`,
        title: subtaskTitle,
        isCompleted: false
      }))
    };

    const updatedColumns = currentBoard.columns.map(column =>
      column.id === targetColumn.id
        ? { ...column, tasks: [...column.tasks, newTask] }
        : column
    );

    updateBoard(currentBoard.id, { columns: updatedColumns });
  };

  const updateTask = (taskId: string, updates: Partial<Task>) => {
    const currentBoard = getCurrentBoard();
    if (!currentBoard) return;

    const updatedColumns = currentBoard.columns.map(column => ({
      ...column,
      tasks: column.tasks.map(task => {
        if (task.id === taskId) {
          const updatedTask = { ...task, ...updates };
          
          // If status changed, move task to the correct column
          if (updates.status && updates.status !== task.status) {
            return null; // Mark for removal from current column
          }
          
          return updatedTask;
        }
        return task;
      }).filter(Boolean) as Task[]
    }));

    // If status changed, add task to new column
    if (updates.status && updates.status !== currentBoard.columns.find(col => 
      col.tasks.some(task => task.id === taskId)
    )?.name) {
      const taskToMove = currentBoard.columns
        .flatMap(col => col.tasks)
        .find(task => task.id === taskId);
      
      if (taskToMove) {
        const updatedTask = { ...taskToMove, ...updates };
        const targetColumnIndex = updatedColumns.findIndex(col => col.name === updates.status);
        if (targetColumnIndex !== -1) {
          updatedColumns[targetColumnIndex].tasks.push(updatedTask);
        }
      }
    }

    updateBoard(currentBoard.id, { columns: updatedColumns });
  };

  const deleteTask = (taskId: string) => {
    const currentBoard = getCurrentBoard();
    if (!currentBoard) return;

    const updatedColumns = currentBoard.columns.map(column => ({
      ...column,
      tasks: column.tasks.filter(task => task.id !== taskId)
    }));

    updateBoard(currentBoard.id, { columns: updatedColumns });
  };

  const moveTask = (taskId: string, sourceColumnId: string, targetColumnId: string, targetIndex: number) => {
    const currentBoard = getCurrentBoard();
    if (!currentBoard) return;

    // Find the task to move
    const sourceColumn = currentBoard.columns.find(col => col.id === sourceColumnId);
    const taskToMove = sourceColumn?.tasks.find(task => task.id === taskId);
    if (!taskToMove) return;

    // Find target column name for status update
    const targetColumn = currentBoard.columns.find(col => col.id === targetColumnId);
    if (!targetColumn) return;

    // Update task status
    const updatedTask = { ...taskToMove, status: targetColumn.name };

    const updatedColumns = currentBoard.columns.map(column => {
      if (column.id === sourceColumnId) {
        // Remove task from source column
        return {
          ...column,
          tasks: column.tasks.filter(task => task.id !== taskId)
        };
      } else if (column.id === targetColumnId) {
        // Add task to target column at specific index
        const newTasks = [...column.tasks];
        newTasks.splice(targetIndex, 0, updatedTask);
        return {
          ...column,
          tasks: newTasks
        };
      }
      return column;
    });

    updateBoard(currentBoard.id, { columns: updatedColumns });
  };

  const reorderTasks = (columnId: string, sourceIndex: number, targetIndex: number) => {
    const currentBoard = getCurrentBoard();
    if (!currentBoard) return;

    const updatedColumns = currentBoard.columns.map(column => {
      if (column.id === columnId) {
        const newTasks = [...column.tasks];
        const [movedTask] = newTasks.splice(sourceIndex, 1);
        newTasks.splice(targetIndex, 0, movedTask);
        return {
          ...column,
          tasks: newTasks
        };
      }
      return column;
    });

    updateBoard(currentBoard.id, { columns: updatedColumns });
  };

  return {
    data,
    activeBoard,
    setActiveBoard,
    getCurrentBoard,
    createBoard,
    deleteBoard,
    updateBoard,
    createTask,
    updateTask,
    deleteTask,
    moveTask,
    reorderTasks
  };
}