import { useEffect, useState } from 'react';
import { supabase } from '../supabase';

export interface TemplateStep {
  id: string;
  template_id: string;
  title: string;
  description?: string;
  order_index: number;
  is_required: boolean;
}

export interface Template {
  id: string;
  category_id: string;
  name: string;
  description?: string;
  template_steps?: TemplateStep[];
}

export function useTemplates() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTemplates() {
      try {
        const { data, error } = await supabase
          .from('templates')
          .select(`
            *,
            template_steps (*)
          `);
        
        if (error) throw error;
        setTemplates(data || []);
      } catch (err) {
        console.error('Error fetching templates', err);
      } finally {
        setLoading(false);
      }
    }
    fetchTemplates();
  }, []);

  return { templates, loading };
}
