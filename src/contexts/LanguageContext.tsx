import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'sv';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

interface LanguageProviderProps {
  children: React.ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('kanban-language');
    return (saved as Language) || 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('kanban-language', lang);
  };

  const t = (key: string): string => {
    const translations = getTranslations(language);
    return translations[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

function getTranslations(language: Language): Record<string, string> {
  const translations = {
    en: {
      // Navigation and Layout
      'kanban': 'kanban',
      'allBoards': 'ALL BOARDS',
      'hideSidebar': 'Hide Sidebar',
      'selectABoard': 'Select a Board',
      'createNewBoard': '+ Create New Board',
      'addNewTask': '+ Add New Task',
      'editBoard': 'Edit Board',
      'deleteBoard': 'Delete Board',
      'newColumn': '+ New Column',
      
      // Board Management
      'addNewBoard': 'Add New Board',
      'createNewBoardBtn': 'Create New Board',
      'name': 'Name',
      'columns': 'Columns',
      'addNewColumn': '+ Add New Column',
      'cantBeEmpty': "Can't be empty",
      
      // Task Management
      'addNewTaskModal': 'Add New Task',
      'createTask': 'Create Task',
      'title': 'Title',
      'description': 'Description',
      'subtasks': 'Subtasks',
      'addNewSubtask': '+ Add New Subtask',
      'status': 'Status',
      'currentStatus': 'Current Status',
      'editTask': 'Edit Task',
      'deleteTask': 'Delete Task',
      'subtasksCount': 'Subtasks',
      'of': 'of',
      'subtasksProgress': 'subtasks',
      
      // Delete Confirmations
      'deleteBoardTitle': 'Delete this board?',
      'deleteBoardConfirm': "Are you sure you want to delete the '{boardName}' board? This action will remove all columns and tasks and cannot be reversed.",
      'delete': 'Delete',
      'cancel': 'Cancel',
      
      // Empty States
      'noBoardSelected': 'No board selected',
      'createNewBoardToStart': 'Create a new board to get started',
      'boardEmpty': 'This board is empty. Create a new column to get started.',
      'addNewColumnBtn': '+ Add New Column',
      'dropTasksHere': 'Drop tasks here',
      
      // Toast Messages
      'boardCreatedSuccess': 'Board created successfully!',
      'boardDeletedSuccess': 'Board deleted successfully!',
      'taskCreatedSuccess': 'Task created successfully!',
      'taskDeletedSuccess': 'Task deleted successfully!',
      'editBoardComingSoon': 'Edit board functionality coming soon!',
      'editTaskComingSoon': 'Edit task functionality coming soon!',
      'addColumnComingSoon': 'Add column functionality coming soon! Use \'Edit Board\' for now.',
      
      // Placeholders
      'boardNamePlaceholder': 'e.g. Web Design',
      'taskTitlePlaceholder': 'e.g. Take coffee break',
      'taskDescriptionPlaceholder': "e.g. It's always good to take a break. This 15 minute break will recharge the batteries a little.",
      'columnPlaceholder': 'e.g. Todo',
      'subtaskPlaceholder': 'e.g. Make coffee',
      
      // Default column names
      'todo': 'Todo',
      'doing': 'Doing',
      'done': 'Done',
      'now': 'Now',
      
      // Language selector
      'language': 'Language',
      'english': 'English',
      'swedish': 'Svenska',
      
      // 404 Page
      'pageNotFound': 'Oops! Page not found',
      'returnToHome': 'Return to Home'
    },
    
    sv: {
      // Navigation and Layout
      'kanban': 'kanban',
      'allBoards': 'ALLA BOARDS',
      'hideSidebar': 'Göm Sidofält',
      'selectABoard': 'Välj en Board',
      'createNewBoard': '+ Skapa Ny Board',
      'addNewTask': '+ Lägg till Ny Uppgift',
      'editBoard': 'Redigera Board',
      'deleteBoard': 'Ta bort Board',
      'newColumn': '+ Ny Kolumn',
      
      // Board Management
      'addNewBoard': 'Lägg till Ny Board',
      'createNewBoardBtn': 'Skapa Ny Board',
      'name': 'Namn',
      'columns': 'Kolumner',
      'addNewColumn': '+ Lägg till Ny Kolumn',
      'cantBeEmpty': 'Kan inte vara tom',
      
      // Task Management
      'addNewTaskModal': 'Lägg till Ny Uppgift',
      'createTask': 'Skapa Uppgift',
      'title': 'Titel',
      'description': 'Beskrivning',
      'subtasks': 'Deluppgifter',
      'addNewSubtask': '+ Lägg till Ny Deluppgift',
      'status': 'Status',
      'currentStatus': 'Nuvarande Status',
      'editTask': 'Redigera Uppgift',
      'deleteTask': 'Ta bort Uppgift',
      'subtasksCount': 'Deluppgifter',
      'of': 'av',
      'subtasksProgress': 'deluppgifter',
      
      // Delete Confirmations
      'deleteBoardTitle': 'Ta bort denna board?',
      'deleteBoardConfirm': "Är du säker på att du vill ta bort '{boardName}' boarden? Denna åtgärd kommer att ta bort alla kolumner och uppgifter och kan inte ångras.",
      'delete': 'Ta bort',
      'cancel': 'Avbryt',
      
      // Empty States
      'noBoardSelected': 'Ingen board vald',
      'createNewBoardToStart': 'Skapa en ny board för att komma igång',
      'boardEmpty': 'Denna board är tom. Skapa en ny kolumn för att komma igång.',
      'addNewColumnBtn': '+ Lägg till Ny Kolumn',
      'dropTasksHere': 'Släpp uppgifter här',
      
      // Toast Messages
      'boardCreatedSuccess': 'Board skapad framgångsrikt!',
      'boardDeletedSuccess': 'Board borttagen framgångsrikt!',
      'taskCreatedSuccess': 'Uppgift skapad framgångsrikt!',
      'taskDeletedSuccess': 'Uppgift borttagen framgångsrikt!',
      'editBoardComingSoon': 'Redigera board-funktionalitet kommer snart!',
      'editTaskComingSoon': 'Redigera uppgift-funktionalitet kommer snart!',
      'addColumnComingSoon': 'Lägg till kolumn-funktionalitet kommer snart! Använd \'Redigera Board\' tills vidare.',
      
      // Placeholders
      'boardNamePlaceholder': 't.ex. Webbdesign',
      'taskTitlePlaceholder': 't.ex. Ta en kaffepaus',
      'taskDescriptionPlaceholder': 't.ex. Det är alltid bra att ta en paus. Denna 15-minuters paus kommer att ladda batterierna lite.',
      'columnPlaceholder': 't.ex. Att göra',
      'subtaskPlaceholder': 't.ex. Gör kaffe',
      
      // Default column names
      'todo': 'Att göra',
      'doing': 'Pågår',
      'done': 'Klart',
      'now': 'Nu',
      
      // Language selector
      'language': 'Språk',
      'english': 'English',
      'swedish': 'Svenska',
      
      // 404 Page
      'pageNotFound': 'Hoppsan! Sidan hittades inte',
      'returnToHome': 'Återgå till Hem'
    }
  };
  
  return translations[language] || translations.en;
}