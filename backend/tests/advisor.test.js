import { test, describe } from 'node:test';
import assert from 'node:assert';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import app from '../app.js';
import User from '../models/User.js';
import { llmClient } from '../services/llmClient.js';
import { compareOptions, isValidAdvice, getAdvice } from '../services/advisorService.js';

describe('Advisor Service & API Tests', () => {
  const userId = '65f1a2b3c4d5e6f7a8b9c0d1';
  const validToken = jwt.sign(
    { id: userId },
    process.env.JWT_SECRET || 'burnly_super_secret_jwt_key_change_in_production'
  );

  describe('compareOptions()', () => {
    test('ranks longer runway first, then earlier break-even, and preserves keep_plan on ties', () => {
      const mockSim = (inputs) => {
        if ((inputs.hiringTimeline || []).length === 0) {
          return { runwayMonths: 18, breakEvenMonth: 20, initialBurn: 40000 };
        }
        return { runwayMonths: 10, breakEvenMonth: 24, initialBurn: 60000 };
      };

      const res = compareOptions(
        {
          startingCash: 500000,
          hiringTimeline: [{ role: 'Engineer', count: 1, monthlySalary: 50000, startMonth: 2 }],
        },
        mockSim
      );

      assert.strictEqual(res.condition, 'caution');
      assert.strictEqual(res.best.id, 'freeze_hiring');
      assert.strictEqual(res.results[0].runwayMonths, 18);
    });

    test('ties keep the current plan first and classify healthy/urgent conditions', () => {
      const tieHealthy = compareOptions({}, () => ({ runwayMonths: 24, breakEvenMonth: 12 }));
      assert.strictEqual(tieHealthy.condition, 'healthy');
      assert.strictEqual(tieHealthy.best.id, 'keep_plan');

      const tieUrgent = compareOptions({}, () => ({ runwayMonths: 4, breakEvenMonth: null }));
      assert.strictEqual(tieUrgent.condition, 'urgent');
      assert.strictEqual(tieUrgent.best.id, 'keep_plan');
    });

    test('works end-to-end with Burnly runSimulation using revenueGrowthRate and hiringTimeline', () => {
      const res = compareOptions({
        startingCash: 600000,
        monthlyRevenue: 30000,
        revenueGrowthRate: 5,
        payrollSpend: 50000,
        marketingSpend: 40000,
        infrastructureSpend: 5000,
        opsSpend: 20000,
        founderSalary: 20000,
        hiringTimeline: [{ role: 'Sales', count: 2, monthlySalary: 40000, startMonth: 2 }],
      });

      assert.strictEqual(res.results.length, 4);
      assert.strictEqual(res.best.id, 'freeze_hiring');
      assert.ok(res.best.runwayMonths >= res.results[1].runwayMonths);
    });
  });

  describe('isValidAdvice()', () => {
    test('accepts clean advice without numbers or currency symbols', () => {
      assert.strictEqual(
        isValidAdvice({
          why: 'Freezing planned hiring preserves cash runway while keeping core operations steady.',
          tradeoff: 'Product and sales velocity may grow more slowly without new team members.',
          nextSteps: [
            'Review which open roles are essential before extending offers.',
            'Revisit hiring once recurring revenue covers fixed overhead.',
          ],
        }),
        true
      );
    });

    test('rejects advice containing digits, currency symbols, or percentages', () => {
      assert.strictEqual(
        isValidAdvice({
          why: 'This extends runway to 18 months.',
          tradeoff: 'Slower growth.',
          nextSteps: ['Cut costs.', 'Save scenario.'],
        }),
        false
      );
      assert.strictEqual(
        isValidAdvice({
          why: 'Saves ₹50,000 monthly.',
          tradeoff: 'Slower growth.',
          nextSteps: ['Cut costs.', 'Save scenario.'],
        }),
        false
      );
      assert.strictEqual(
        isValidAdvice({
          why: 'Reduces spend by fifteen % overall.',
          tradeoff: 'Slower growth.',
          nextSteps: ['Cut costs.', 'Save scenario.'],
        }),
        false
      );
    });
  });

  describe('getAdvice()', () => {
    test('returns Gemini explanation when llmClient returns valid JSON and omits sensitive fields', async () => {
      const originalLLM = llmClient.generateAdvisorLLM;
      let capturedPrompt = '';

      llmClient.generateAdvisorLLM = async ({ prompt }) => {
        capturedPrompt = prompt;
        return {
          why: 'Freezing planned hiring keeps your cash cushion intact longest.',
          tradeoff: 'Delivery capacity remains limited to the current team.',
          nextSteps: [
            'Pause non-critical hiring plans for now.',
            'Compare the saved scenarios side by side.',
          ],
        };
      };

      try {
        const res = await getAdvice({
          inputs: {
            startingCash: 500000,
            monthlyRevenue: 20000,
            revenueGrowthRate: 5,
            payrollSpend: 50000,
            marketingSpend: 10000,
            opsSpend: 10000,
            hiringTimeline: [{ role: 'Dev', count: 1, monthlySalary: 50000, startMonth: 2 }],
          },
          venture: {
            industry: 'Fintech',
            stage: 'Seed',
            email: 'secret@founder.com',
            password: 'hashed-password',
            token: 'secret-token',
          },
        });

        assert.strictEqual(res.advice.source, 'gemini');
        assert.strictEqual(res.best.id, 'freeze_hiring');
        assert.ok(!capturedPrompt.includes('secret@founder.com'));
        assert.ok(!capturedPrompt.includes('hashed-password'));
        assert.ok(!capturedPrompt.includes('secret-token'));
      } finally {
        llmClient.generateAdvisorLLM = originalLLM;
      }
    });

    test('falls back to rules when Gemini output fails validation or throws', async () => {
      const originalLLM = llmClient.generateAdvisorLLM;

      llmClient.generateAdvisorLLM = async () => ({
        why: 'Gives you 24 months of runway.',
        tradeoff: 'Less marketing.',
        nextSteps: ['Step one.', 'Step two.'],
      });

      try {
        const res = await getAdvice({
          inputs: { startingCash: 500000, payrollSpend: 50000 },
          venture: { industry: 'SaaS', stage: 'Pre-Seed' },
        });
        assert.strictEqual(res.advice.source, 'rules');
        assert.ok(res.advice.why.includes(res.best.label));
      } finally {
        llmClient.generateAdvisorLLM = originalLLM;
      }
    });
  });

  describe('POST /api/advisor', () => {
    test('rejects unauthenticated requests (401)', async () => {
      const res = await request(app).post('/api/advisor').send({ inputs: {} });
      assert.strictEqual(res.status, 401);
    });

    test('rejects missing inputs (400)', async () => {
      const originalFindById = User.findById;
      User.findById = () => ({ select: async () => ({ _id: userId, name: 'Sahil' }) });

      try {
        const res = await request(app)
          .post('/api/advisor')
          .set('Authorization', `Bearer ${validToken}`)
          .send({});
        assert.strictEqual(res.status, 400);
        assert.strictEqual(res.body.error, 'inputs object is required');
      } finally {
        User.findById = originalFindById;
      }
    });

    test('returns deterministic comparison and advice when authenticated (200)', async () => {
      const originalFindById = User.findById;
      const originalLLM = llmClient.generateAdvisorLLM;

      User.findById = () => ({ select: async () => ({ _id: userId, name: 'Sahil' }) });
      llmClient.generateAdvisorLLM = async () => ({
        why: 'Trimming operating costs extends runway without slowing customer acquisition.',
        tradeoff: 'Tighter overhead budgets may reduce tooling flexibility.',
        nextSteps: [
          'Audit recurring software and administrative subscriptions.',
          'Track monthly burn against your updated budget.',
        ],
      });

      try {
        const res = await request(app)
          .post('/api/advisor')
          .set('Authorization', `Bearer ${validToken}`)
          .send({
            inputs: {
              startingCash: 400000,
              monthlyRevenue: 15000,
              revenueGrowthRate: 5,
              payrollSpend: 40000,
              marketingSpend: 10000,
              opsSpend: 25000,
            },
            ventureId: 'sample-venture-1',
            venture: { industry: 'Fintech', stage: 'Seed' },
          });

        assert.strictEqual(res.status, 200);
        assert.ok(res.body.condition);
        assert.ok(res.body.best);
        assert.strictEqual(res.body.results.length, 4);
        assert.strictEqual(res.body.advice.source, 'gemini');
      } finally {
        User.findById = originalFindById;
        llmClient.generateAdvisorLLM = originalLLM;
      }
    });
  });
});
