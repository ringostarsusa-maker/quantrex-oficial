import { describe, it, expect } from 'vitest';

describe('Supabase Integration', () => {
  it('should have Supabase credentials configured', () => {
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

    expect(supabaseUrl).toBeDefined();
    expect(supabaseAnonKey).toBeDefined();
    expect(supabaseUrl).toMatch(/^https:\/\/.+\.supabase\.co$/);
    expect(supabaseAnonKey?.length).toBeGreaterThan(0);
  });

  it('should validate Supabase URL format', () => {
    const supabaseUrl = process.env.SUPABASE_URL;
    
    if (supabaseUrl) {
      expect(supabaseUrl).toContain('supabase.co');
      expect(supabaseUrl).toMatch(/^https:\/\//);
    }
  });

  it('should have valid anon key format', () => {
    const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
    
    if (supabaseAnonKey) {
      // Supabase anon keys can be JWT tokens or sb_publishable_ keys
      expect(supabaseAnonKey.length).toBeGreaterThan(20);
      const isJWT = supabaseAnonKey.includes('.');
      const isSbKey = supabaseAnonKey.startsWith('sb_');
      expect(isJWT || isSbKey).toBe(true);
    }
  });

  it('should create Supabase client configuration', () => {
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

    const config = {
      url: supabaseUrl,
      key: supabaseAnonKey,
    };

    expect(config.url).toBeDefined();
    expect(config.key).toBeDefined();
    expect(config.url).toMatch(/supabase\.co/);
  });
});
