import { describe, it, expect } from 'vitest';

describe('Supabase Client - Frontend Credentials', () => {
  it('should have VITE_SUPABASE_URL in environment', () => {
    const url = import.meta.env.VITE_SUPABASE_URL;
    expect(url).toBeDefined();
    expect(url).toContain('supabase.co');
  });

  it('should have VITE_SUPABASE_ANON_KEY in environment', () => {
    const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
    expect(key).toBeDefined();
    expect(key?.length).toBeGreaterThan(0);
  });

  it('should create Supabase client successfully', async () => {
    const { supabase } = await import('./supabase-client');
    expect(supabase).toBeDefined();
  });
});
