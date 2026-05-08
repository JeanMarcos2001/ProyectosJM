import * as React from 'react';
import { KpiCard } from './KpiCard';

interface DashboardHeaderProps {
  metrics: {
    activeTasks: number;
    completedTasks: number;
    reviewTasks: number;
    overdueTasks: number;
  };
}

export function DashboardHeader({ metrics }: DashboardHeaderProps) {
  return (
    <div className="mb-6">
      <div className="mb-6 pt-6 px-8">
        <h2 className="text-2xl font-bold text-brand-text-primary mb-1">¡Bienvenido de nuevo, David!</h2>
        <p className="text-sm text-brand-text-muted">Mantente al tanto de tus tareas, monitorea el progreso y rastrea el estado.</p>
      </div>

      <div className="grid grid-cols-4 gap-4 px-8">
        <KpiCard title="Tareas activas" value={metrics.activeTasks.toString()} icon="tasks" />
        <KpiCard title="Tareas en revisión" value={metrics.reviewTasks.toString()} icon="projects" />
        <KpiCard title="Tareas finalizadas" value={metrics.completedTasks.toString()} icon="target" />
        <KpiCard title="Tareas vencidas" value={metrics.overdueTasks.toString()} icon="users" />
      </div>
    </div>
  );
}
