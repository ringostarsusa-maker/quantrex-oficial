import { describe, it, expect } from 'vitest';

/**
 * Testes de Integração com Supabase
 * Valida configuração e credenciais
 */

describe('Supabase Integration - Configuration', () => {
  it('should have Supabase URL configured', () => {
    const url = process.env.SUPABASE_URL;
    expect(url).toBeDefined();
    expect(url).toMatch(/^https:\/\/.+\.supabase\.co$/);
  });

  it('should have Supabase Anon Key configured', () => {
    const key = process.env.SUPABASE_ANON_KEY;
    expect(key).toBeDefined();
    expect(key?.length).toBeGreaterThan(20);
    // Accept both JWT tokens and sb_publishable_ keys
    const isJWT = key?.includes('.');
    const isSbKey = key?.startsWith('sb_');
    expect(isJWT || isSbKey).toBe(true);
  });

  it('should have valid Supabase credentials format', () => {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_ANON_KEY;

    expect(url).toContain('supabase.co');
    // Accept both JWT tokens (with dots) and sb_publishable_ keys
    const isValidKey = key?.includes('.') || key?.startsWith('sb_');
    expect(isValidKey).toBe(true);
  });

  it('should create Supabase client with valid config', async () => {
    const { createClient } = await import('@supabase/supabase-js');
    
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_ANON_KEY;

    expect(() => {
      createClient(url!, key!);
    }).not.toThrow();
  });

  it('should have leadsService available', async () => {
    const { leadsService } = await import('./supabase');
    
    expect(leadsService).toBeDefined();
    expect(leadsService.createLead).toBeDefined();
    expect(leadsService.getLeadByEmail).toBeDefined();
    expect(leadsService.listLeads).toBeDefined();
  });

  it('should have billingService available', async () => {
    const { billingService } = await import('./supabase');
    
    expect(billingService).toBeDefined();
    expect(billingService.createBillingAccount).toBeDefined();
    expect(billingService.trackUsage).toBeDefined();
    expect(billingService.getMonthlyUsage).toBeDefined();
  });

  it('should have supabase client exported', async () => {
    const supabase = await import('./supabase');
    
    expect(supabase.default).toBeDefined();
  });

  /**
   * NOTA: Testes de CRUD com banco de dados real
   * 
   * Para testar operações CRUD (Create, Read, Update, Delete),
   * você precisa:
   * 
   * 1. Verificar se a chave SUPABASE_ANON_KEY está correta
   * 2. Confirmar que as RLS policies estão corretas
   * 3. Testar manualmente no Supabase SQL Editor
   * 
   * Comando para testar no Supabase:
   * SELECT * FROM service_pricing LIMIT 1;
   * 
   * Se retornar dados, as credenciais estão corretas.
   */
});
