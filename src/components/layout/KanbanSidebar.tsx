import { useState } from "react";
import { Plus, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button-variants";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { useLanguage } from "@/contexts/LanguageContext";
import KanbanLogo from "@/assets/kanban-logo.svg";

interface Board {
  id: string;
  name: string;
}

interface KanbanSidebarProps {
  boards: Board[];
  activeBoard: string;
  onBoardSelect: (boardId: string) => void;
  onCreateBoard: () => void;
  isVisible: boolean;
  onToggleVisibility: () => void;
}

export function KanbanSidebar({ 
  boards, 
  activeBoard, 
  onBoardSelect, 
  onCreateBoard,
  isVisible,
  onToggleVisibility 
}: KanbanSidebarProps) {
  const { t } = useLanguage();
  
  return (
    <>
      {isVisible && (
        <Sidebar
          collapsible="none"
          className="border-r border-border bg-sidebar flex-shrink-0"
          style={{ ["--sidebar-width" as any]: "240px" }}
        >
          <SidebarContent className="p-6">
            {/* Logo and Title */}
            <div className="flex items-center gap-4 mb-8">
              <img src={KanbanLogo} alt="Kanban" className="w-6 h-6" />
              <h1 className="text-2xl font-bold text-sidebar-foreground">{t('kanban')}</h1>
            </div>

            {/* Boards Section */}
            <SidebarGroup>
              <div className="mb-5">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                  {t('allBoards')} ({boards.length})
                </p>
              </div>
              
              <SidebarGroupContent>
                <SidebarMenu>
                  {boards.map((board) => (
                    <SidebarMenuItem key={board.id}>
                      <SidebarMenuButton 
                        asChild
                        className={`
                          w-full justify-start px-6 py-3 rounded-r-full mr-6 font-bold
                          ${activeBoard === board.id 
                            ? 'bg-primary text-primary-foreground' 
                            : 'text-muted-foreground hover:bg-primary hover:text-primary-foreground'
                          }
                        `}
                      >
                        <button onClick={() => onBoardSelect(board.id)}>
                          <svg width="16" height="16" className="mr-3">
                            <rect width="16" height="16" rx="2" fill="currentColor" opacity="0.75"/>
                          </svg>
                          {board.name}
                        </button>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                  
                  {/* Create New Board Button */}
                  <SidebarMenuItem>
                    <SidebarMenuButton 
                      asChild
                      className="w-full justify-start px-6 py-3 rounded-r-full mr-6 font-bold text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      <button onClick={onCreateBoard}>
                        <svg width="16" height="16" className="mr-3">
                          <rect width="16" height="16" rx="2" fill="currentColor" opacity="0.75"/>
                        </svg>
                        {t('createNewBoard')}
                      </button>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {/* Hide Sidebar Button */}
            <div className="mt-auto">
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggleVisibility}
                className="w-full justify-start text-muted-foreground hover:bg-sidebar-accent"
              >
                <EyeOff className="mr-3 h-4 w-4" />
                {t('hideSidebar')}
              </Button>
            </div>
          </SidebarContent>
        </Sidebar>
      )}
      
      {/* Show Sidebar Button when hidden */}
      {!isVisible && (
        <div className="fixed bottom-8 left-0 z-50">
          <Button
            onClick={onToggleVisibility}
            className="rounded-r-full pl-4 pr-6 py-4 bg-primary hover:bg-primary-hover"
            size="sm"
          >
            <Eye className="h-4 w-4" />
          </Button>
        </div>
      )}
    </>
  );
}