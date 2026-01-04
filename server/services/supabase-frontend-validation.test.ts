import { describe, it, expect } from 'vitest';

describe('Supabase Frontend Credentials Validation', () => {
  it('should have VITE_SUPABASE_URL configured', () => {
    const url = process.env.VITE_SUPABASE_URL;
    expect(url).toBeDefined();
    expect(url).toContain('supabase.co');
  });

  it('should have VITE_SUPABASE_ANON_KEY configured', () => {
    const key = process.env.VITE_SUPABASE_ANON_KEY;
    expect(key).toBeDefined();
    expect(key?.length).toBeGreaterThan(20);
  });

  it('should be able to create Supabase client with frontend credentials', async () => {
    const { createClient } = await import('@supabase/supabase-js');
    
    const url = process.env.VITE_SUPABASE_URL;
    const key = process.env.VITE_SUPABASE_ANON_KEY;

    expect(url).toBeDefined();
    expect(key).toBeDefined();

    const client = createClient(url!, key!);
    expect(client).toBeDefined();
  });

  it('should be able to query service_pricing with frontend credentials', async () => {
    const { createClient } = await import('@supabase/supabase-js');
    
    const url = process.env.VITE_SUPABASE_URL;
    const key = process.env.VITE_SUPABASE_ANON_KEY;

    const client = createClient(url!, key!);
    
    const { data, error } = await client
      .from('service_pricing')
      .select('*')
      .limit(1);

    expect(error).toBeNull();
    expect(Array.isArray(data)).toBe(true);
  });
});
