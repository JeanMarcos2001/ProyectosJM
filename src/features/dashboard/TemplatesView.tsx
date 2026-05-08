import * as React from 'react';
import { supabase } from '@/src/lib/supabase';
import { useAuth } from '@/src/lib/AuthContext';
import { LayoutTemplate, Plus, Tag } from 'lucide-react';
import { Badge } from '@/src/components/ui/Badge';

export function TemplatesView() {
  const { role } = useAuth();
  const isAdmin = role === 'maestro';
  
  const [categories, setCategories] = React.useState<any[]>([]);
  const [templates, setTemplates] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  
  React.useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const { data: cats } = await supabase.from('categories').select('*');
      const { data: tmpls } = await supabase.from('templates').select('*, categories(*)');
      if (cats) setCategories(cats);
      if (tmpls) setTemplates(tmpls);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-brand-text-muted">Cargando plantillas...</div>;
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-brand-text-primary">Plantillas y Categorías</h1>
          <p className="text-sm text-brand-text-muted mt-1">Administra los tipos de trabajo y sus etapas.</p>
        </div>
        {isAdmin && (
          <div className="flex gap-2">
            <button className="bg-white border border-brand-border text-brand-text-primary px-3 py-1.5 rounded-md text-sm font-medium hover:bg-gray-50 flex items-center gap-2">
              <Tag size={16} /> Nueva Categoría
            </button>
            <button className="bg-brand-text-primary text-white px-3 py-1.5 rounded-md text-sm font-medium hover:bg-gray-800 flex items-center gap-2">
              <Plus size={16} /> Nueva Plantilla
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h2 className="text-lg font-semibold text-brand-text-primary mb-4">Categorías</h2>
          {categories.length === 0 ? (
            <div className="bg-gray-50 border border-brand-border rounded-xl p-6 text-center text-sm text-brand-text-muted">
              No hay categorías definidas.
            </div>
          ) : (
            <div className="space-y-3">
              {categories.map(cat => (
                <div key={cat.id} className="bg-white border border-brand-border rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-brand-text-primary">{cat.name}</h3>
                    <p className="text-xs text-brand-text-muted">{cat.description}</p>
                  </div>
                  <Badge variant="low">Activa</Badge>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-lg font-semibold text-brand-text-primary mb-4">Plantillas</h2>
          {templates.length === 0 ? (
            <div className="bg-gray-50 border border-brand-border rounded-xl p-6 text-center text-sm text-brand-text-muted">
              No hay plantillas creadas.
            </div>
          ) : (
            <div className="space-y-3">
              {templates.map(tpl => (
                <div key={tpl.id} className="bg-white border border-brand-border rounded-xl p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-brand-text-primary">{tpl.name}</h3>
                    {tpl.categories && <span className="text-xs font-medium text-brand-text-muted bg-gray-100 px-2 py-0.5 rounded">{tpl.categories.name}</span>}
                  </div>
                  <p className="text-xs text-brand-text-muted">{tpl.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
