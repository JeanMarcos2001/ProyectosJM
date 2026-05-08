import * as React from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

interface AppShellProps {
  children: React.ReactNode;
  activePage?: string;
  onNavigate?: (pageId: string) => void;
  onNewTask?: () => void;
}

export function AppShell({ children, activePage, onNavigate, onNewTask }: AppShellProps) {
  return (
    <div className="min-h-screen bg-brand-bg flex">
      <Sidebar activePage={activePage} onNavigate={onNavigate} />
      <div className="flex-1 ml-64 flex flex-col">
        <Topbar onNewTask={onNewTask} />
        <main className="flex-1 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
