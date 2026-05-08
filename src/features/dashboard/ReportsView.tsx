import * as React from 'react';
import { supabase } from '@/src/lib/supabase';
import { useAuth } from '@/src/lib/AuthContext';
import { format } from 'date-fns';

export function ReportsView() {
  const { role } = useAuth();
  const isAdmin = role === 'maestro';

  const [logs, setLogs] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('activity_log')
        .select(`
          id, action, old_value, new_value, created_at,
          projects_tasks (title, code),
          profiles (full_name, email)
        `)
        .order('created_at', { ascending: false })
        .limit(50);
      
      if (data) setLogs(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (!isAdmin) {
    return (
      <div className="p-8 flex flex-col items-center justify-center text-center">
        <h3 className="text-lg font-medium text-brand-text-primary">Acceso Denegado</h3>
        <p className="text-sm text-brand-text-muted">Solo los usuarios maestro pueden ver los reportes y bitácora completa.</p>
      </div>
    );
  }

  if (loading) {
    return <div className="p-8 text-brand-text-muted">Cargando reportes...</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-brand-text-primary mb-1">Reportes y Auditoría</h1>
      <p className="text-sm text-brand-text-muted mb-6">Historial automático por cambios de estado, responsables y comentarios.</p>

      {logs.length === 0 ? (
        <div className="bg-gray-50 border border-brand-border rounded-xl p-8 text-center text-sm text-brand-text-muted">
          No hay actividad registrada aún en el sistema.
        </div>
      ) : (
        <div className="bg-white border border-brand-border rounded-xl overflow-hidden">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-50 border-b border-brand-border text-brand-text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Fecha</th>
                <th className="px-4 py-3 font-medium">Usuario</th>
                <th className="px-4 py-3 font-medium">Tarea</th>
                <th className="px-4 py-3 font-medium">Acción</th>
                <th className="px-4 py-3 font-medium">Detalle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {logs.map(log => (
                <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-brand-text-muted">
                    {format(new Date(log.created_at), 'dd MMM, HH:mm')}
                  </td>
                  <td className="px-4 py-3 text-brand-text-primary font-medium">
                    {log.profiles?.full_name || log.profiles?.email || 'Sistema'}
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded font-medium mr-2">{log.projects_tasks?.code}</span>
                    <span className="text-brand-text-primary">{log.projects_tasks?.title}</span>
                  </td>
                  <td className="px-4 py-3 capitalize text-brand-text-muted">
                    {log.action.replace('_', ' ')}
                  </td>
                  <td className="px-4 py-3 text-brand-text-muted">
                    {log.old_value && <span className="line-through mr-2 opacity-50">{log.old_value}</span>}
                    {log.new_value && <span className="font-medium text-brand-text-primary">{log.new_value}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
