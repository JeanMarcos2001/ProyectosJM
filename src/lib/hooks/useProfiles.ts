import { useEffect, useState } from 'react';
import { supabase } from '../supabase';

export function useProfiles() {
  const [profiles, setProfiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProfiles() {
      try {
        const { data, error } = await supabase.from('profiles').select('*');
        if (error) throw error;
        setProfiles(data || []);
      } catch (err) {
        console.error('Error fetching profiles', err);
      } finally {
        setLoading(false);
      }
    }
    fetchProfiles();
  }, []);

  return { profiles, loading };
}
