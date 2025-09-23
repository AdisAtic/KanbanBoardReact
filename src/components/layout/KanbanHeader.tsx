import { Sun, Moon, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button-variants";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { LanguageSelector } from "@/components/ui/language-selector";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "next-themes";

interface KanbanHeaderProps {
  currentBoard: { name: string } | null;
  onAddTask: () => void;
  onEditBoard: () => void;
  onDeleteBoard: () => void;
  hasColumns: boolean;
}

export function KanbanHeader({ 
  currentBoard, 
  onAddTask, 
  onEditBoard, 
  onDeleteBoard,
  hasColumns 
}: KanbanHeaderProps) {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <header className="h-16 border-b border-border bg-card px-6 flex items-center justify-between">
      <div className="flex items-center">
        <h1 className="text-xl font-bold text-foreground">
          {currentBoard?.name || t('selectABoard')}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        {/* Language Selector */}
        <LanguageSelector />
        
        {/* Theme Toggle */}
        <div className="flex items-center bg-muted rounded-md p-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTheme("light")}
            className={`p-2 rounded ${theme === "light" ? "bg-background" : ""}`}
          >
            <Sun className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTheme("dark")}
            className={`p-2 rounded ${theme === "dark" ? "bg-background" : ""}`}
          >
            <Moon className="h-4 w-4" />
          </Button>
        </div>

        {/* Add New Task Button */}
        <Button
          onClick={onAddTask}
          disabled={!hasColumns}
          variant="primary-large"
          size="primary-large"
          className="disabled:opacity-25"
        >
          {t('addNewTask')}
        </Button>

        {/* Board Options */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={onEditBoard}>
              {t('editBoard')}
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={onDeleteBoard}
              className="text-destructive focus:text-destructive"
            >
              {t('deleteBoard')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}