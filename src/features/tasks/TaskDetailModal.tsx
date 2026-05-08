import * as React from 'react';
import { Modal } from '@/src/components/ui/Modal';
import { Task } from '@/src/types';
import { Badge } from '@/src/components/ui/Badge';
import { format } from 'date-fns';
import { CheckSquare, Square, Plus, MessageSquare, Send } from 'lucide-react';
import { useProfiles } from '@/src/lib/hooks/useProfiles';
import { supabase } from '@/src/lib/supabase';
import { useAuth } from '@/src/lib/AuthContext';

interface TaskDetailModalProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  onStepToggle?: (stepId: string, isCompleted: boolean) => void;
  onMembersUpdate?: (taskId: string, memberIds: string[]) => void;
}

export function TaskDetailModal({ task, isOpen, onClose, onStepToggle, onMembersUpdate }: TaskDetailModalProps) {
  const { user } = useAuth();
  const { profiles } = useProfiles();
  const [isAssigning, setIsAssigning] = React.useState(false);
  const [comments, setComments] = React.useState<any[]>([]);
  const [newComment, setNewComment] = React.useState('');
  const [loadingComments, setLoadingComments] = React.useState(false);

  React.useEffect(() => {
    if (task && isOpen) {
      fetchComments();
    }
  }, [task?.id, isOpen]);

  const fetchComments = async () => {
    if (!task) return;
    setLoadingComments(true);
    const { data } = await supabase
      .from('comments')
      .select('*, profiles(full_name, avatar_url)')
      .eq('task_id', task.id)
      .order('created_at', { ascending: true });
    if (data) setComments(data);
    setLoadingComments(false);
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !task || !user) return;
    
    const { data } = await supabase.from('comments').insert({
      task_id: task.id,
      user_id: user.id,
      content: newComment.trim()
    }).select('*, profiles(full_name, avatar_url)').single();
    
    if (data) {
      setComments([...comments, data]);
      setNewComment('');
    }
  };

  if (!task) return null;

  const completedSteps = task.task_steps?.filter(s => s.is_completed).length || 0;
  const totalSteps = task.task_steps?.length || 0;
  const progress = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

  const handleToggleMember = (userId: string) => {
    if (!onMembersUpdate) return;
    const currentMemberIds = task.assignees?.map(a => a.id) || [];
    const newMemberIds = currentMemberIds.includes(userId)
      ? currentMemberIds.filter(id => id !== userId)
      : [...currentMemberIds, userId];
    onMembersUpdate(task.id, newMemberIds);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={task.code + ' - ' + task.title} className="max-w-2xl">
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Badge variant={task.priority.toLowerCase() as any} className="capitalize">
            {task.priority}
          </Badge>
          <span className="text-sm text-brand-text-muted capitalize">Estado: {task.status_id.replace('-', ' ')}</span>
        </div>

        <div>
          <h3 className="text-sm font-medium text-brand-text-primary mb-2">Descripción</h3>
          <p className="text-sm text-brand-text-muted whitespace-pre-wrap min-h-[60px] bg-gray-50 p-3 rounded-md border border-brand-border">
            {task.subtitle || 'Sin descripción'}
          </p>
        </div>

        {totalSteps > 0 && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-brand-text-primary">Subtareas ({completedSteps}/{totalSteps})</h3>
              <span className="text-xs font-medium text-brand-text-muted">{progress}% completado</span>
            </div>
            
            <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden mb-3">
              <div 
                className="h-full bg-blue-500 rounded-full transition-all" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <div className="space-y-2">
              {task.task_steps?.map(step => (
                <div 
                  key={step.id} 
                  className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-colors"
                >
                  <button 
                    onClick={() => onStepToggle?.(step.id, !step.is_completed)}
                    className="text-gray-400 hover:text-blue-500 transition-colors shrink-0"
                  >
                    {step.is_completed ? <CheckSquare size={18} className="text-blue-500" /> : <Square size={18} />}
                  </button>
                  <span className={`text-sm ${step.is_completed ? 'line-through text-gray-400' : 'text-brand-text-primary'}`}>
                    {step.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 border-t border-brand-border pt-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-brand-text-primary">Asignados</h3>
              <button 
                onClick={() => setIsAssigning(!isAssigning)}
                className="text-xs text-blue-500 hover:text-blue-600 font-medium flex items-center gap-1"
              >
                <Plus size={14} /> Asignar
              </button>
            </div>
            
            {isAssigning && (
              <div className="mb-3 p-2 bg-gray-50 rounded-md border border-brand-border">
                <div className="text-xs font-medium text-brand-text-primary mb-2">Seleccionar participantes:</div>
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {profiles.map(user => {
                    const isAssigned = task.assignees?.some(a => a.id === user.id);
                    return (
                      <button
                        key={user.id}
                        onClick={() => handleToggleMember(user.id)}
                        className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-sm transition-colors text-left ${isAssigned ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-200 text-brand-text-primary'}`}
                      >
                        <div className={`w-4 h-4 rounded border flex flex-shrink-0 items-center justify-center ${isAssigned ? 'bg-blue-500 border-blue-500' : 'border-gray-300'}`}>
                          {isAssigned && <CheckSquare size={12} className="text-white" />}
                        </div>
                        <span className="truncate">{user.full_name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {task.assignees && task.assignees.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {task.assignees.map(user => (
                  <div key={user.id} className="flex items-center gap-2 bg-gray-50 px-2 py-1 rounded-md border border-brand-border">
                    {user.avatar_url ? (
                      <img src={user.avatar_url} alt={user.full_name} className="w-5 h-5 rounded-full" />
                    ) : (
                      <div className="w-5 h-5 rounded-full bg-brand-text-primary text-white flex items-center justify-center text-[10px] font-bold">
                        {user.full_name?.charAt(0)}
                      </div>
                    )}
                    <span className="text-sm text-brand-text-primary truncate max-w-[100px]">{user.full_name}</span>
                  </div>
                ))}
              </div>
            ) : (
              <span className="text-sm text-brand-text-muted">Sin asignar</span>
            )}
          </div>
          <div>
            <h3 className="text-sm font-medium text-brand-text-primary mb-2">Fecha límite</h3>
            <span className="text-sm text-brand-text-muted">
              {task.due_date ? format(new Date(task.due_date), 'dd MMM, yy') : 'Sin fecha'}
            </span>
          </div>
        </div>

        {/* Comentarios */}
        <div className="border-t border-brand-border pt-4">
          <h3 className="text-sm font-medium text-brand-text-primary mb-3 flex items-center gap-2">
            <MessageSquare size={16} />
            Comentarios ({comments.length})
          </h3>
          
          <div className="space-y-4 mb-4 max-h-[200px] overflow-y-auto pr-2">
            {loadingComments ? (
              <p className="text-xs text-brand-text-muted">Cargando...</p>
            ) : comments.length === 0 ? (
              <p className="text-xs text-brand-text-muted italic">No hay comentarios aún.</p>
            ) : (
              comments.map(comment => (
                <div key={comment.id} className="flex gap-3">
                  <img src={comment.profiles?.avatar_url || `https://ui-avatars.com/api/?name=${comment.profiles?.full_name}`} alt="" className="w-8 h-8 rounded-full shrink-0" />
                  <div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-sm font-medium text-brand-text-primary">{comment.profiles?.full_name}</span>
                      <span className="text-xs text-brand-text-muted">{format(new Date(comment.created_at), 'dd MMM HH:mm')}</span>
                    </div>
                    <p className="text-sm text-brand-text-muted bg-gray-50 p-2 rounded-md border border-gray-100">{comment.content}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleAddComment} className="flex gap-2">
            <input 
              type="text" 
              value={newComment}
              onChange={e => setNewComment(e.target.value)}
              placeholder="Escribe un comentario..."
              className="flex-1 px-3 py-2 text-sm border border-brand-border rounded-md focus:outline-none focus:ring-1 focus:ring-brand-accent transition-shadow"
            />
            <button 
              type="submit"
              disabled={!newComment.trim()}
              className="bg-brand-text-primary text-white p-2 rounded-md hover:bg-gray-800 transition-colors disabled:opacity-50 flex items-center justify-center"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </Modal>
  );
}
