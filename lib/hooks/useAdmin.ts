//lib/hooks/useAdmin.ts

import { useEffect, useState } from 'react';
import { useAuth } from '../../app/context/AuthContext';
import { createClient } from '../supabase/client';

export function useAdmin() {
  const { user, loading: authLoading } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAdmin();
  }, [user]);

  const checkAdmin = async () => {
    if (!user) {
      setIsAdmin(false);
      setLoading(false);
      return;
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from('admins')
      .select('*')
      .eq('id', user.id)
      .single();

    setIsAdmin(!!data && !error);
    setLoading(false);
  };

  return { isAdmin, loading: loading || authLoading };
}