import { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import { Task } from '../../types';

export function useTasks(user: any) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user?.id) return; // Only connect/fetch if user is logged in
    
    fetchTasks();
    
    // Configurar realtime
    const channel = supabase
      .channel('tasks_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'projects_tasks' }, () => {
        fetchTasks();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user?.id]);

  const fetchTasks = async () => {
    try {
      // Asumimos que projects_tasks es la tabla y cruzamos con task_members para assignees
      const { data, error } = await supabase
        .from('projects_tasks')
        .select(`
          id,
          code,
          title,
          description,
          status_id,
          priority,
          due_date,
          position,
          task_members (
            profiles (
              id,
              full_name,
              avatar_url
            )
          ),
          task_steps (
            id,
            task_id,
            title,
            is_completed,
            order_index
          ),
          activity_log (
            id,
            action,
            new_value,
            created_at,
            profiles (
              full_name,
              avatar_url
            )
          )
        `);

      if (error) throw error;

      // Mapear al modelo de la UI
      if (data) {
        const mappedTasks: Task[] = data.map((t: any) => {
          const comments = t.activity_log?.filter((log: any) => log.action === 'comment').sort((a: any, b: any) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()) || [];
          
          return {
            id: t.id,
            code: t.code,
            title: t.title,
            subtitle: t.description,
            status_id: t.status_id,
            priority: t.priority,
            due_date: t.due_date,
            position: t.position || 0,
            assignees: t.task_members?.map((tm: any) => tm.profiles) || [],
            task_steps: t.task_steps?.sort((a: any, b: any) => a.order_index - b.order_index) || [],
            comments_count: comments.length,
            comments: comments,
            attachments_count: 0,
          };
        });
        setTasks(mappedTasks);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateTaskStatus = async (taskId: string, newStatus: string, newPosition: number, oldStatus: string) => {
    try {
      // Optimistic update
      setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status_id: newStatus as any, position: newPosition } : t));
      
      const { error } = await supabase
        .from('projects_tasks')
        .update({ status_id: newStatus, position: newPosition })
        .eq('id', taskId);

      if (error) throw error;
      
      if (user && oldStatus !== newStatus) {
        await supabase.from('activity_log').insert({
          task_id: taskId,
          user_id: user.id,
          action: 'status_change',
          old_value: oldStatus,
          new_value: newStatus
        });
      }
    } catch (err: any) {
      console.error('Error updating task', err);
      // Revertir (refetch) si falla
      fetchTasks();
    }
  };

  const createTask = async (data: any) => {
    try {
      // Basic generation of a code
      const code = `TSK-${Math.floor(Math.random() * 1000)}`;
      
      const { data: newTask, error } = await supabase
        .from('projects_tasks')
        .insert({
          title: data.title,
          description: data.description,
          priority: data.priority,
          due_date: data.due_date || null,
          category_id: data.category_id || null,
          template_id: data.template_id || null,
          status_id: 'pending',
          code: code,
          created_by: user?.id,
        })
        .select()
        .single();

      if (error) throw error;

      // Handle subtasks generation if a template was chosen
      if (data.template_id && newTask) {
        const { data: steps } = await supabase
          .from('template_steps')
          .select('*')
          .eq('template_id', data.template_id);
          
        if (steps && steps.length > 0) {
          const taskSteps = steps.map(step => ({
            task_id: newTask.id,
            title: step.title,
            description: step.description,
            order_index: step.order_index,
            is_completed: false,
          }));
          await supabase.from('task_steps').insert(taskSteps);
        }
      }

      fetchTasks();
    } catch (err: any) {
      console.error('Error creating task:', err);
      // Pudiéramos manejar el error en la UI, pero como MVP lanzamos el error o mostramos por consola
      throw err;
    }
  };

  const updateTaskStep = async (stepId: string, isCompleted: boolean) => {
    try {
      const { error } = await supabase
        .from('task_steps')
        .update({ is_completed: isCompleted, completed_at: isCompleted ? new Date().toISOString() : null })
        .eq('id', stepId);
      
      if (error) throw error;
      fetchTasks();
    } catch (err: any) {
      console.error('Error updating task step:', err);
    }
  };

  const updateTaskMembers = async (taskId: string, memberIds: string[]) => {
    try {
      // First, delete existing members
      await supabase.from('task_members').delete().eq('task_id', taskId);
      
      // Then insert new ones
      if (memberIds.length > 0) {
        const newMembers = memberIds.map(id => ({
          task_id: taskId,
          user_id: id,
          assigned_by: user?.id
        }));
        await supabase.from('task_members').insert(newMembers);
      }
      
      fetchTasks();
    } catch (err: any) {
      console.error('Error updating task members:', err);
    }
  };

  const addComment = async (taskId: string, content: string) => {
    try {
      const { error } = await supabase.from('activity_log').insert({
        task_id: taskId,
        user_id: user?.id,
        action: 'comment',
        new_value: content
      });
      if (error) throw error;
      fetchTasks();
    } catch (err: any) {
      console.error('Error adding comment:', err);
    }
  };

  return { tasks, loading, error, updateTaskStatus, createTask, updateTaskStep, updateTaskMembers, addComment };
}
