import * as React from 'react';
import { LayoutDashboard, CheckSquare, Calendar, MessageSquare, BarChart2, GitCommit, Bell, Users, Inbox, Plug, HelpCircle, Settings, LayoutTemplate, LogOut } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Avatar } from '../ui/Avatar';
import { useAuth } from '@/src/lib/AuthContext';

function NavItem({ icon, label, active, badge, badgeColor, onClick }: { icon: React.ReactNode, label: string, active?: boolean, badge?: string, badgeColor?: string, onClick?: () => void }) {
  return (
    <li>
      <button
        onClick={onClick}
        className={cn(
          "w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors",
          active 
            ? "bg-white text-brand-text-primary shadow-sm font-medium" 
            : "text-brand-text-muted hover:bg-gray-100 hover:text-brand-text-primary"
        )}
      >
        <div className="flex items-center gap-3">
          {icon}
          <span className="text-sm">{label}</span>
        </div>
        {badge && (
          <span className={cn("px-1.5 py-0.5 rounded text-[10px] font-bold text-white", badgeColor)}>
            {badge}
          </span>
        )}
      </button>
    </li>
  );
}

export function Sidebar({ activePage, onNavigate }: { activePage?: string, onNavigate?: (pageId: string) => void }) {
  const { user, signOut } = useAuth();

  return (
    <aside className="w-64 bg-brand-bg border-r border-brand-border h-screen flex flex-col fixed left-0 top-0 overflow-y-auto">
      <div className="p-4 flex items-center gap-2 mb-2">
        <div className="w-8 h-8 bg-brand-text-primary rounded-md flex items-center justify-center text-white font-bold">
          T
        </div>
        <div>
          <h1 className="font-semibold text-brand-text-primary leading-tight">Taskify</h1>
          <p className="text-xs text-brand-text-muted">workspace@ensil.com</p>
        </div>
      </div>

      <div className="px-4 mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Buscar"
            className="w-full bg-white border border-brand-border rounded-md pl-8 pr-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-brand-accent transition-shadow"
          />
          <svg className="w-4 h-4 text-brand-text-muted absolute left-2.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-8">
        <div>
          <h2 className="px-3 text-xs font-medium text-brand-text-muted uppercase tracking-wider mb-2">Principal</h2>
          <ul className="space-y-0.5">
            <NavItem icon={<LayoutDashboard size={18} />} label="Resumen" active={activePage === 'dashboard'} onClick={() => onNavigate?.('dashboard')} />
            <NavItem icon={<CheckSquare size={18} />} label="Tareas y Proyectos" active={activePage === 'kanban'} onClick={() => onNavigate?.('kanban')} />
            <NavItem icon={<LayoutTemplate size={18} />} label="Plantillas" active={activePage === 'templates'} onClick={() => onNavigate?.('templates')} />
            <NavItem icon={<BarChart2 size={18} />} label="Reportes" active={activePage === 'reports'} onClick={() => onNavigate?.('reports')} />
          </ul>
        </div>

        <div>
          <h2 className="px-3 text-xs font-medium text-brand-text-muted uppercase tracking-wider mb-2">Herramientas</h2>
          <ul className="space-y-0.5">
            <NavItem icon={<Bell size={18} />} label="Notificaciones" badge="9" badgeColor="bg-red-500" active={activePage === 'notifications'} onClick={() => onNavigate?.('notifications')} />
            <NavItem icon={<Users size={18} />} label="Personas" active={activePage === 'people'} onClick={() => onNavigate?.('people')} />
          </ul>
        </div>
      </nav>

      <div className="mt-auto p-3">
        <ul className="space-y-0.5 mb-4">
          <NavItem icon={<Settings size={18} />} label="Configuración" active={activePage === 'settings'} onClick={() => onNavigate?.('settings')} />
        </ul>
        
        <div className="pt-4 border-t border-brand-border flex items-center justify-between px-3">
          <div className="flex items-center gap-3 min-w-0">
            <Avatar src={user?.user_metadata?.avatar_url} alt={user?.email || "User"} fallback={user?.email ? user.email.charAt(0).toUpperCase() : "U"} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-brand-text-primary truncate">{user?.user_metadata?.full_name || "Usuario"}</p>
              <p className="text-xs text-brand-text-muted truncate">{user?.email}</p>
            </div>
          </div>
          <button 
            onClick={signOut} 
            title="Cerrar sesión"
            className="p-1.5 text-brand-text-muted hover:text-red-600 hover:bg-red-50 rounded-md transition-colors shrink-0 cursor-pointer"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </aside>
  );
}
