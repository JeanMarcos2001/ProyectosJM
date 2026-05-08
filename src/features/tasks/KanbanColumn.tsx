import * as React from 'react';
import { Droppable } from '@hello-pangea/dnd';
import { Task } from '@/src/types';
import { TaskCard } from './TaskCard';
import { cn } from '@/src/lib/utils';

interface KanbanColumnProps {
  key?: React.Key;
  id: string;
  title: string;
  tasks: Task[];
  count: number;
  indicatorColor: string;
  onTaskClick?: (task: Task) => void;
}

export function KanbanColumn({ id, title, tasks, count, indicatorColor, onTaskClick }: KanbanColumnProps) {
  return (
    <div className="flex flex-col w-[320px] shrink-0">
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <span className={cn("w-2.5 h-2.5 rounded-full border-2", indicatorColor)}></span>
            <h3 className="font-semibold text-sm text-brand-text-primary capitalize">{title}</h3>
          </div>
          <span className="bg-gray-100 text-gray-600 text-xs font-semibold px-2 py-0.5 rounded-full">
            {count}
          </span>
        </div>
      </div>

      <Droppable droppableId={id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={cn(
              "flex-1 min-h-[150px] transition-colors rounded-xl p-1.5",
              snapshot.isDraggingOver ? "bg-gray-50/80 dashed-border" : "bg-transparent"
            )}
            style={{
              border: snapshot.isDraggingOver ? '2px dashed #e2e8f0' : '2px solid transparent'
            }}
          >
            {tasks.map((task, index) => (
              <TaskCard key={task.id} task={task} index={index} onClick={onTaskClick} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
