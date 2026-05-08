/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const THEME = {
  colors: {
    background: '#F8FAFC',
    surface: '#FFFFFF',
    text: {
      primary: '#111827',
      muted: '#6B7280',
    },
    border: '#E5E7EB',
    accent: '#285626',
    status: {
      completed: '#DCFCE7',
      pending: '#FEE2E2',
      progress: '#FEF3C7',
      review: '#F3E8FF',
      notStarted: '#F3F4F6',
      info: '#DBEAFE',
    },
    priority: {
      urgent: {
        bg: '#FEE2E2',
        text: '#991B1B',
      },
      high: {
        bg: '#FFEDD5',
        text: '#9A3412',
      },
      medium: {
        bg: '#F3E8FF',
        text: '#6B21A8',
      },
      low: {
        bg: '#DCFCE7',
        text: '#166534',
      },
      none: {
        bg: '#F3F4F6',
        text: '#374151',
      }
    }
  },
  radius: {
    sm: '8px',
    md: '12px',
    lg: '20px',
  },
  shadow: '0 8px 24px rgba(15, 23, 42, 0.06)',
};

export enum TaskPriority {
  URGENT = 'Urgente',
  HIGH = 'Alta',
  MEDIUM = 'Media',
  LOW = 'Baja',
  NONE = 'Sin prioridad',
}

export enum TaskStatus {
  NOT_STARTED = 'No iniciada',
  PENDING = 'Pendiente',
  IN_PROGRESS = 'En progreso',
  UNDER_REVIEW = 'En revision',
  COMPLETED = 'Completada',
  BLOCKED = 'Bloqueada',
}

export const STATUS_CONFIG = {
  [TaskStatus.NOT_STARTED]: { color: 'bg-status-not-started', label: 'No iniciada' },
  [TaskStatus.PENDING]: { color: 'bg-status-pending', label: 'Pendiente' },
  [TaskStatus.IN_PROGRESS]: { color: 'bg-status-progress', label: 'En progreso' },
  [TaskStatus.UNDER_REVIEW]: { color: 'bg-status-review', label: 'En revision' },
  [TaskStatus.COMPLETED]: { color: 'bg-status-completed', label: 'Completada' },
  [TaskStatus.BLOCKED]: { color: 'bg-red-100', label: 'Bloqueada' },
};
