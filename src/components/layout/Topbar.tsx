import * as React from 'react';
import { Plus, Bell, Settings } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { useAuth } from '@/src/lib/AuthContext';

interface TopbarProps {
  onNewTask?: () => void;
}

export function Topbar({ onNewTask }: TopbarProps) {
  const { user } = useAuth();

  return (
    <header className="h-16 flex items-center justify-between px-8 border-b border-brand-border bg-brand-bg sticky top-0 z-10 w-full">
      <div className="flex items-center gap-2 text-sm text-brand-text-muted">
        <span className="font-medium text-brand-text-primary">Taskify</span>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4">
           <button className="text-brand-text-muted hover:text-brand-text-primary transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <div className="h-6 w-px bg-brand-border"></div>
          <div className="flex items-center gap-2">
            <Avatar 
              src={user?.user_metadata?.avatar_url} 
              alt={user?.email || "User"} 
              fallback={user?.email ? user.email.charAt(0).toUpperCase() : "U"} 
            />
          </div>
        </div>

        <button 
          onClick={onNewTask}
          className="bg-brand-text-primary text-white flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md hover:bg-gray-800 transition-colors shadow-sm"
        >
          <Plus size={16} />
          Crear tarea
        </button>
      </div>
    </header>
  );
}
