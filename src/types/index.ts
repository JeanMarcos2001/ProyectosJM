import { TaskPriority, TaskStatus } from '../constants';

export interface User {
  id: string;
  full_name: string;
  avatar_url?: string;
  email: string;
}

export interface TaskStep {
  id: string;
  task_id: string;
  title: string;
  is_completed: boolean;
  order_index: number;
}

export interface TaskComment {
  id: string;
  new_value: string; // The comment text
  created_at: string;
  profiles: {
    full_name: string;
    avatar_url?: string;
  };
}

export interface Task {
  id: string;
  code: string; // ej. WEB-21
  title: string;
  subtitle?: string;
  status_id: TaskStatus;
  priority: TaskPriority;
  due_date?: string;
  assignees: User[];
  comments_count: number;
  comments?: TaskComment[];
  attachments_count: number;
  position: number;
  task_steps?: TaskStep[];
}
