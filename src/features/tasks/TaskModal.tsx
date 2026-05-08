import * as React from 'react';
import { Modal } from '@/src/components/ui/Modal';
import { TaskStatus, TaskPriority } from '@/src/constants';
import { supabase } from '@/src/lib/supabase';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<void>;
}

export function TaskModal({ isOpen, onClose, onSubmit }: TaskModalProps) {
  const [title, setTitle] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [priority, setPriority] = React.useState(TaskPriority.MEDIUM);
  const [dueDate, setDueDate] = React.useState('');
  const [categoryId, setCategoryId] = React.useState('');
  const [templateId, setTemplateId] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  
  const [categories, setCategories] = React.useState<any[]>([]);
  const [templates, setTemplates] = React.useState<any[]>([]);

  React.useEffect(() => {
    if (isOpen) {
      fetchCategories();
      fetchTemplates();
    }
  }, [isOpen]);

  const fetchCategories = async () => {
    const { data } = await supabase.from('categories').select('*');
    if (data) setCategories(data);
  };
  
  const fetchTemplates = async () => {
    const { data } = await supabase.from('templates').select('*');
    if (data) setTemplates(data);
  };

  const handleCategoryChange = (val: string) => {
    setCategoryId(val);
    setTemplateId(''); // reset current template if category changes
  };

  const filteredTemplates = categoryId 
    ? templates.filter(t => t.category_id === categoryId) 
    : templates;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit({ title, description, priority, due_date: dueDate, category_id: categoryId, template_id: templateId });
    setLoading(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Nueva Tarea" className="max-w-md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-brand-text-primary mb-1">Título</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 border border-brand-border rounded-md focus:outline-none focus:ring-1 focus:ring-brand-accent transition-shadow"
            placeholder="Ej. Revisar diseño web"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-brand-text-primary mb-1">Descripción</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 border border-brand-border rounded-md focus:outline-none focus:ring-1 focus:ring-brand-accent transition-shadow resize-none h-24"
            placeholder="Detalles sobre la tarea..."
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-brand-text-primary mb-1">Categoría</label>
            <select
              value={categoryId}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="w-full px-3 py-2 border border-brand-border rounded-md focus:outline-none focus:ring-1 focus:ring-brand-accent transition-shadow"
            >
              <option value="">Selecciona categoría</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-text-primary mb-1">Plantilla</label>
            <select
              value={templateId}
              onChange={(e) => setTemplateId(e.target.value)}
              className="w-full px-3 py-2 border border-brand-border rounded-md focus:outline-none focus:ring-1 focus:ring-brand-accent transition-shadow"
            >
              <option value="">Sin plantilla</option>
              {filteredTemplates.map(tpl => (
                <option key={tpl.id} value={tpl.id}>{tpl.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-brand-text-primary mb-1">Prioridad</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as TaskPriority)}
              className="w-full px-3 py-2 border border-brand-border rounded-md focus:outline-none focus:ring-1 focus:ring-brand-accent transition-shadow"
            >
              <option value={TaskPriority.LOW}>Baja</option>
              <option value={TaskPriority.MEDIUM}>Media</option>
              <option value={TaskPriority.HIGH}>Alta</option>
              <option value={TaskPriority.URGENT}>Urgente</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-brand-text-primary mb-1">Fecha límite</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full px-3 py-2 border border-brand-border rounded-md focus:outline-none focus:ring-1 focus:ring-brand-accent transition-shadow"
            />
          </div>
        </div>

        <div className="pt-4 flex justify-end gap-3 border-t border-brand-border">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-brand-text-muted hover:text-brand-text-primary"
            disabled={loading}
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={loading}
            className="bg-brand-text-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors disabled:opacity-50"
          >
            {loading ? 'Creando...' : 'Crear tarea'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
