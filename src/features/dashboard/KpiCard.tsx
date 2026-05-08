import * as React from 'react';
import { Users, LayoutTemplate, SquareCheckBig, Target } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface KpiCardProps {
  title: string;
  value: string;
  icon: 'users' | 'projects' | 'tasks' | 'target';
  linkText?: string;
  className?: string;
}

export function KpiCard({ title, value, icon, linkText = 'Ver Detalles >', className }: KpiCardProps) {
  const IconComponent = {
    users: Users,
    projects: LayoutTemplate,
    tasks: SquareCheckBig,
    target: Target,
  }[icon];

  return (
    <div className={cn("bg-white rounded-xl p-5 border border-brand-border shadow-sm flex flex-col justify-between h-32 hover:shadow-md transition-shadow", className)}>
      <div className="flex items-center justify-between">
        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-brand-text-primary">
          <IconComponent size={16} />
        </div>
        <a href="#" className="text-xs text-brand-text-muted hover:text-brand-text-primary transition-colors font-medium">
          {linkText}
        </a>
      </div>
      <div>
        <h3 className="text-3xl font-semibold text-brand-text-primary mb-1">{value}</h3>
        <p className="text-xs text-brand-text-muted">{title}</p>
      </div>
    </div>
  );
}
