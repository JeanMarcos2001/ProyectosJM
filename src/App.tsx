/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from 'react';
import { useState } from 'react';
import { DropResult } from '@hello-pangea/dnd';
import { AppShell } from './components/layout/AppShell';
import { DashboardHeader } from './features/dashboard/DashboardHeader';
import { KanbanBoard } from './features/tasks/KanbanBoard';
import { TaskModal } from './features/tasks/TaskModal';
import { TaskDetailModal } from './features/tasks/TaskDetailModal';
import { TemplatesView } from './features/dashboard/TemplatesView';
import { ReportsView } from './features/dashboard/ReportsView';
import { TaskStatus } from './constants';
import { useAuth } from './lib/AuthContext';
import { Login } from './features/auth/Login';
import { useTasks } from './lib/hooks/useTasks';
import { Task } from './types';

export default function App() {
  const { user, role, loading: authLoading } = useAuth();
  const { tasks, loading: tasksLoading, error, updateTaskStatus, createTask, updateTaskStep, updateTaskMembers, addComment } = useTasks(user);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  // Keep selectedTask up to date when tasks list refreshes
  React.useEffect(() => {
    if (selectedTask) {
      const updated = tasks.find(t => t.id === selectedTask.id);
      if (updated) {
        setSelectedTask(updated);
      }
    }
  }, [tasks, selectedTask?.id]);
  const [activePage, setActivePage] = useState('kanban');

  if (authLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-brand-bg text-brand-text-muted">Cargando...</div>;
  }

  if (!user) {
    return <Login />;
  }

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const draggedTask = tasks.find(t => t.id === draggableId);

    // Actualizamos el estado optimisticamente mediante el hook
    if (draggedTask) {
      updateTaskStatus(draggableId, destination.droppableId, destination.index, draggedTask.status_id);
    }
  };

  const currentDate = new Date();
  
  const metrics = {
    activeTasks: tasks.filter(t => t.status_id === TaskStatus.IN_PROGRESS).length,
    completedTasks: tasks.filter(t => t.status_id === TaskStatus.COMPLETED).length,
    reviewTasks: tasks.filter(t => t.status_id === TaskStatus.UNDER_REVIEW).length,
    overdueTasks: tasks.filter(t => t.due_date && new Date(t.due_date) < currentDate && t.status_id !== TaskStatus.COMPLETED).length,
  };

  return (
    <AppShell activePage={activePage} onNavigate={setActivePage} onNewTask={() => setIsTaskModalOpen(true)}>
      <DashboardHeader metrics={metrics} />
      
      {activePage === 'kanban' ? (
        <>
          {error ? (
            <div className="px-8 text-red-500">Error al cargar tareas: {error}</div>
          ) : tasksLoading ? (
            <div className="px-8 text-brand-text-muted">Cargando tareas...</div>
          ) : (
            <KanbanBoard tasks={tasks} onDragEnd={onDragEnd} onTaskClick={setSelectedTask} />
          )}
        </>
      ) : activePage === 'templates' ? (
        <TemplatesView />
      ) : activePage === 'reports' ? (
        <ReportsView />
      ) : (
        <div className="px-8 py-12 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-gray-400">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-brand-text-primary mb-1">Sección en construcción</h3>
          <p className="text-brand-text-muted">Esta vista está planeada para el próximo lanzamiento (MVP 2).</p>
        </div>
      )}

      <TaskModal 
        isOpen={isTaskModalOpen} 
        onClose={() => setIsTaskModalOpen(false)}
        onSubmit={async (data) => {
          await createTask(data);
        }}
      />

      <TaskDetailModal
        isOpen={!!selectedTask}
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
        onStepToggle={updateTaskStep}
        onMembersUpdate={updateTaskMembers}
      />
    </AppShell>
  );
}
