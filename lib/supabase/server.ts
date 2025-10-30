// lib/supabase/server.ts (CORRECTED VERSION)

import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';

// Export as createClient to match sitemap import
export const createClient = () => {
  return createServerComponentClient({ cookies });
};

// Also keep createServerClient for compatibility
export const createServerClient = createClient;