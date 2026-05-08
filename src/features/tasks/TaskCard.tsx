import * as React from 'react';
import { format } from 'date-fns';
import { Calendar, MessageSquare, Paperclip } from 'lucide-react';
import { Draggable } from '@hello-pangea/dnd';
import { Task } from '@/src/types';
import { Badge } from '@/src/components/ui/Badge';
import { Avatar, AvatarGroup } from '@/src/components/ui/Avatar';
import { cn } from '@/src/lib/utils';

interface TaskCardProps {
  key?: React.Key;
  task: Task;
  index: number;
  onClick?: (task: Task) => void;
}

export function TaskCard({ task, index, onClick }: TaskCardProps) {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={cn(
            "bg-white rounded-xl p-4 border border-brand-border shadow-sm mb-3 group transition-all cursor-pointer",
            snapshot.isDragging ? "shadow-lg scale-105 rotate-2" : "hover:shadow-md"
          )}
          onClick={() => onClick && onClick(task)}
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-brand-text-muted flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                {task.code}
              </span>
              <Badge variant={task.priority.toLowerCase() as any} className="capitalize hidden sm:inline-flex">
                {task.priority}
              </Badge>
            </div>
          </div>

          <h4 className="font-semibold text-sm text-brand-text-primary mb-1 line-clamp-2">{task.title}</h4>
          {task.subtitle && (
            <p className="text-xs text-brand-text-muted mb-4 line-clamp-1">{task.subtitle}</p>
          )}

          {task.task_steps && task.task_steps.length > 0 && (
            <div className="mb-4">
              <div className="flex justify-between text-xs mb-1 font-medium text-brand-text-muted">
                <span>Progreso</span>
                <span>{Math.round((task.task_steps.filter(s => s.is_completed).length / task.task_steps.length) * 100)}%</span>
              </div>
              <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500 rounded-full transition-all" 
                  style={{ width: `${Math.round((task.task_steps.filter(s => s.is_completed).length / task.task_steps.length) * 100)}%` }}
                ></div>
              </div>
            </div>
          )}

          <div className="flex items-center gap-4 text-xs font-medium text-brand-text-muted mb-4 border border-gray-100 rounded-md p-2 bg-gray-50/50 w-fit">
            {task.due_date && (
              <div className="flex items-center gap-1.5">
                <Calendar size={14} className="text-gray-400" />
                <span>Vence: {format(new Date(task.due_date), 'dd MMM, yy')}</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-dashed border-gray-100">
            <AvatarGroup max={3}>
              {task.assignees.map((user) => (
                <Avatar key={user.id} src={user.avatar_url} alt={user.full_name} title={user.full_name} className="w-6 h-6" />
              ))}
            </AvatarGroup>

            <div className="flex items-center gap-3 text-brand-text-muted text-xs">
               <div className="flex items-center gap-1">
                <Paperclip size={14} className="text-gray-400" />
                <span>{task.attachments_count}</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageSquare size={14} className="text-gray-400" />
                <span>{task.comments_count}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
}
