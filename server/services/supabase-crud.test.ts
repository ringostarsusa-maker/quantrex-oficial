import { describe, it, expect } from 'vitest';
import { leadsService, billingService, supabase } from './supabase';

/**
 * Testes CRUD com Supabase - SIMPLIFICADOS
 * Testes independentes sem dependências entre eles
 */

describe('Supabase CRUD Operations - SIMPLIFIED', () => {
  describe('Service Pricing - Read Operations', () => {
    it('should fetch all services from pricing table', async () => {
      const { data, error } = await supabase
        .from('service_pricing')
        .select('*');

      expect(error).toBeNull();
      expect(Array.isArray(data)).toBe(true);
      expect(data!.length).toBeGreaterThanOrEqual(6);
    });

    it('should have Claude pricing configured', async () => {
      const { data, error } = await supabase
        .from('service_pricing')
        .select('*')
        .eq('service', 'claude')
        .single();

      expect(error).toBeNull();
      expect(data?.base_price).toBe(0.01);
      expect(data?.unit).toBe('per message');
    });

    it('should have all required services', async () => {
      const { data, error } = await supabase
        .from('service_pricing')
        .select('service');

      expect(error).toBeNull();
      const services = data?.map(s => s.service) || [];
      
      expect(services).toContain('claude');
      expect(services).toContain('typeform');
      expect(services).toContain('gmail');
      expect(services).toContain('calendar');
      expect(services).toContain('drive');
      expect(services).toContain('calendly');
      
    });
  });

  describe('Leads Service - Create Operation', () => {
    it('should create a new lead', async () => {
      const testEmail = `test-${Date.now()}@quantrex.com`;
      
      const lead = await leadsService.createLead({
        email: testEmail,
        name: 'Test Lead',
        company: 'Test Company',
        industry: 'Technology',
        painPoints: 'Manual processes',
        timeWasted: 10,
        moneyLost: 5000,
        employeeCount: 50,
        wantReduceHeadcount: true,
        mainChallenge: 'Automation',
        score: 85,
        priority: 'high',
        source: 'test',
        notes: 'Test lead',
      });

      expect(lead).toBeDefined();
      expect(lead.id).toBeDefined();
      expect(lead.email).toBe(testEmail);
      expect(lead.score).toBe(85);

      // Cleanup
      await supabase.from('leads').delete().eq('id', lead.id);
    });
  });

  describe('Leads Service - Read Operations', () => {
    it('should list leads', async () => {
      const leads = await leadsService.listLeads({ limit: 10 });

      expect(Array.isArray(leads)).toBe(true);
    });

    it('should list leads with priority filter', async () => {
      const leads = await leadsService.listLeads({
        priority: 'high',
        limit: 10,
      });

      expect(Array.isArray(leads)).toBe(true);
    });
  });

  describe('Billing Service - Create Operation', () => {
    it('should create billing account', async () => {
      const testUserId = `user-${Date.now()}`;
      const testEmail = `billing-${Date.now()}@quantrex.com`;

      const account = await billingService.createBillingAccount(
        testUserId,
        testEmail
      );

      expect(account).toBeDefined();
      expect(account.user_id).toBe(testUserId);
      expect(account.email).toBe(testEmail);
      expect(account.status).toBe('active');

      // Cleanup
      await supabase.from('billing_accounts').delete().eq('user_id', testUserId);
    });
  });

  describe('Billing Service - Usage Tracking', () => {
    it('should track usage', async () => {
      const testUserId = `user-${Date.now()}`;
      const testEmail = `billing-${Date.now()}@quantrex.com`;

      // Create billing account first
      await billingService.createBillingAccount(testUserId, testEmail);

      // Track usage
      const log = await billingService.trackUsage(
        testUserId,
        'claude',
        5,
        0.05
      );

      expect(log).toBeDefined();
      expect(log.service).toBe('claude');
      expect(log.quantity).toBe(5);
      expect(log.cost_base).toBe(0.05);
      expect(log.cost_with_markup).toBe(0.0625); // 0.05 * 1.25

      // Cleanup
      await supabase.from('usage_logs').delete().eq('user_id', testUserId);
      await supabase.from('billing_accounts').delete().eq('user_id', testUserId);
    });
  });

  describe('Supabase Connection - Health Check', () => {
    it('should connect to Supabase successfully', async () => {
      const { data, error } = await supabase
        .from('service_pricing')
        .select('id')
        .limit(1);

      expect(error).toBeNull();
      expect(Array.isArray(data)).toBe(true);
    });

    it('should have Supabase URL configured', () => {
      const url = process.env.SUPABASE_URL;
      expect(url).toBeDefined();
      expect(url).toContain('supabase.co');
    });

    it('should have Supabase Anon Key configured', () => {
      const key = process.env.SUPABASE_ANON_KEY;
      expect(key).toBeDefined();
      expect(key?.length).toBeGreaterThan(20);
    });
  });
});
