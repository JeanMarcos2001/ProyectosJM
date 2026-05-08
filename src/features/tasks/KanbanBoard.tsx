import * as React from 'react';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { TaskStatus } from '@/src/constants';
import { KanbanColumn } from './KanbanColumn';
import { Task } from '@/src/types';

interface KanbanBoardProps {
  tasks: Task[];
  onDragEnd: (result: DropResult) => void;
  onTaskClick?: (task: Task) => void;
}

const COLUMN_CONFIG = [
  { id: TaskStatus.NOT_STARTED, title: TaskStatus.NOT_STARTED, color: 'border-gray-400 object-cover' },
  { id: TaskStatus.PENDING, title: TaskStatus.PENDING, color: 'border-red-400 bg-red-100' },
  { id: TaskStatus.IN_PROGRESS, title: TaskStatus.IN_PROGRESS, color: 'border-blue-400 bg-blue-100' },
  { id: TaskStatus.UNDER_REVIEW, title: TaskStatus.UNDER_REVIEW, color: 'border-purple-400 bg-purple-100' },
  { id: TaskStatus.COMPLETED, title: TaskStatus.COMPLETED, color: 'border-green-400 bg-green-100' },
] as const;

export function KanbanBoard({ tasks, onDragEnd, onTaskClick }: KanbanBoardProps) {
  // Group tasks by category
  const columns = COLUMN_CONFIG.map(col => ({
    ...col,
    tasks: tasks
      .filter(t => t.status_id === col.id)
      .sort((a, b) => a.position - b.position)
  }));

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-6 overflow-x-auto pb-8 pt-2 px-8 min-h-[calc(100vh-300px)]">
        {columns.map(col => (
          <KanbanColumn
            key={col.id}
            id={col.id}
            title={col.title}
            tasks={col.tasks}
            count={col.tasks.length}
            indicatorColor={col.color}
            onTaskClick={onTaskClick}
          />
        ))}
      </div>
    </DragDropContext>
  );
}
