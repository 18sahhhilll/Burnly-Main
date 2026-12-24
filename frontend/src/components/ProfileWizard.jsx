import React, { useState } from 'react';
import {
  Building2,
  Users,
  IndianRupee,
  TrendingUp,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';
import { useVenture } from '../context/VentureContext';

export const ProfileWizard = ({ onComplete }) => {
  const { activeVenture, updateActiveVenture, sampleVenture } = useVenture();
  const [step, setStep] = useState(1);

  // Initialize form state from activeVenture
  const [formData, setFormData] = useState({
    name: activeVenture?.name || '',
    oneLiner: activeVenture?.oneLiner || '',
    problem: activeVenture?.problem || '',
    industry: activeVenture?.industry || 'Technology',
    businessModel: activeVenture?.businessModel || 'subscription',
    targetCustomer: activeVenture?.targetCustomer || 'B2B SMBs',
    geography: activeVenture?.geography || 'India',
    stage: activeVenture?.stage || 'Seed',
    team: {
      foundersCount: activeVenture?.team?.foundersCount ?? 2,
      headcount: activeVenture?.team?.headcount ?? 5,
      keyRoles: activeVenture?.team?.keyRoles || 'Engineering, Product, Sales',
    },
    financialSnapshot: {
      startingCash: activeVenture?.financialSnapshot?.startingCash ?? 1500000,
      monthlyRevenue: activeVenture?.financialSnapshot?.monthlyRevenue ?? 25000,
      revenueGrowthRate: activeVenture?.financialSnapshot?.revenueGrowthRate ?? 8,
      payrollSpend: activeVenture?.financialSnapshot?.payrollSpend ?? 45000,
      marketingSpend: activeVenture?.financialSnapshot?.marketingSpend ?? 12000,
      infrastructureSpend: activeVenture?.financialSnapshot?.infrastructureSpend ?? 4000,
      opsSpend: activeVenture?.financialSnapshot?.opsSpend ?? 5000,
      founderSalary: activeVenture?.financialSnapshot?.founderSalary ?? 10000,
      fundingRaisedSoFar: activeVenture?.financialSnapshot?.fundingRaisedSoFar ?? 0,
      plannedRaise: activeVenture?.financialSnapshot?.plannedRaise ?? 5000000,
    },
    revenueModelDetails: {
      pricing: activeVenture?.revenueModelDetails?.pricing ?? 2500,
      customerCount: activeVenture?.revenueModelDetails?.customerCount ?? 10,
      churnRate: activeVenture?.revenueModelDetails?.churnRate ?? 1.5,
      cac: activeVenture?.revenueModelDetails?.cac ?? 8000,
      grossMargin: activeVenture?.revenueModelDetails?.grossMargin ?? 85,
    },
    isSample: activeVenture?.isSample ?? false,
  });

  const handleFieldChange = (section, field, value) => {
    if (section) {
      setFormData((prev) => ({
        ...prev,
        [section]: {
          ...prev[section],
          [field]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  const handleUseSampleStartup = () => {
    setFormData({
      ...sampleVenture,
      isSample: true,
    });
  };

  const handleFinish = async () => {
    await updateActiveVenture(formData);
    if (onComplete) {
      onComplete();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Header & Sample Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-surface-border pb-4">
        <div>
          <h2 className="text-xl font-bold text-ink-primary flex items-center gap-2">
            <Building2 className="w-5 h-5 text-accent-lime" />
            Startup Profile & Intake Wizard
          </h2>
          <p className="text-xs text-ink-muted mt-1">
            Tell us about your venture once. This single profile anchors your 36-month projections and intelligence reports.
          </p>
        </div>

        <button
          type="button"
          onClick={handleUseSampleStartup}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-lime bg-accent-lime/10 hover:bg-accent-lime/10 border border-accent-lime/40 px-3.5 py-2 rounded-lg transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4 text-accent-lime" />
          Use Sample Startup Data
        </button>
      </div>

      {/* Sample Data Alert Banner */}
      {formData.isSample && (
        <div className="bg-accent-lime/10 border border-accent-lime/40 rounded-xl p-3.5 flex items-center justify-between text-xs text-accent-lime">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-accent-lime shrink-0" />
            <span>
              <strong>Sample Profile Active:</strong> You are currently viewing <em>{formData.name}</em> sample data. Edit any fields below to customize.
            </span>
          </div>
          <span className="text-[10px] uppercase font-bold text-accent-lime bg-accent-lime/10 px-2 py-0.5 rounded border border-accent-lime/40">
            Sample Data
          </span>
        </div>
      )}

      {/* Wizard Progress Indicator */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { num: 1, title: 'Business' },
          { num: 2, title: 'Team' },
          { num: 3, title: 'Financial Snapshot' },
          { num: 4, title: 'Revenue Details' },
        ].map((item) => (
          <div
            key={item.num}
            onClick={() => setStep(item.num)}
            className={`p-3 rounded-lg border text-center cursor-pointer transition-all ${
              step === item.num
                ? 'bg-accent-lime/10 border-accent-lime/40 ring-1 ring-accent-lime/40'
                : step > item.num
                ? 'bg-surface-panel border-accent-lime/40 text-accent-lime'
                : 'bg-surface-panel border-surface-border text-ink-muted hover:border-gray-600'
            }`}
          >
            <div className="text-[10px] uppercase font-mono font-bold tracking-wider mb-0.5">
              Step 0{item.num}
            </div>
            <div className="text-xs font-semibold text-ink-primary truncate">{item.title}</div>
          </div>
        ))}
      </div>

      {/* Step Content Cards */}
      <div className="bg-surface-panel border border-surface-border rounded-xl p-6  space-y-6 text-ink-primary">
        {/* Step 1: Business */}
        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            <h3 className="text-sm font-bold text-ink-primary uppercase tracking-wider border-b border-surface-border pb-2 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-accent-lime" />
              1. Business Overview
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-ink-muted mb-1">
                  Startup / Venture Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => handleFieldChange(null, 'name', e.target.value)}
                  placeholder="e.g. PayFlow India"
                  className="w-full bg-surface-raised border border-surface-border rounded-lg px-3 py-2 text-sm text-ink-primary focus:border-accent-lime/40"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-muted mb-1">
                  Industry / Sector
                </label>
                <input
                  type="text"
                  value={formData.industry}
                  onChange={(e) => handleFieldChange(null, 'industry', e.target.value)}
                  placeholder="e.g. Fintech / SaaS"
                  className="w-full bg-surface-raised border border-surface-border rounded-lg px-3 py-2 text-sm text-ink-primary focus:border-accent-lime/40"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-ink-muted mb-1">
                  One-Line Description
                </label>
                <input
                  type="text"
                  value={formData.oneLiner}
                  onChange={(e) => handleFieldChange(null, 'oneLiner', e.target.value)}
                  placeholder="e.g. Automated B2B payouts and reconciliation for Indian SaaS startups"
                  className="w-full bg-surface-raised border border-surface-border rounded-lg px-3 py-2 text-sm text-ink-primary focus:border-accent-lime/40"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-muted mb-1">
                  Stage
                </label>
                <select
                  value={formData.stage}
                  onChange={(e) => handleFieldChange(null, 'stage', e.target.value)}
                  className="w-full bg-surface-raised border border-surface-border rounded-lg px-3 py-2 text-sm text-ink-primary focus:border-accent-lime/40"
                >
                  <option value="Idea">Idea Stage</option>
                  <option value="Pre-Seed">Pre-Seed</option>
                  <option value="Seed">Seed</option>
                  <option value="Series A">Series A</option>
                  <option value="Growth">Growth</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-muted mb-1">
                  Target Geography
                </label>
                <input
                  type="text"
                  value={formData.geography}
                  onChange={(e) => handleFieldChange(null, 'geography', e.target.value)}
                  placeholder="e.g. India, SE Asia"
                  className="w-full bg-surface-raised border border-surface-border rounded-lg px-3 py-2 text-sm text-ink-primary focus:border-accent-lime/40"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Team */}
        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
            <h3 className="text-sm font-bold text-ink-primary uppercase tracking-wider border-b border-surface-border pb-2 flex items-center gap-2">
              <Users className="w-4 h-4 text-accent-lime" />
              2. Team & Key Roles
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-ink-muted mb-1">
                  Number of Founders
                </label>
                <input
                  type="number"
                  min="1"
                  value={formData.team.foundersCount}
                  onChange={(e) => handleFieldChange('team', 'foundersCount', Number(e.target.value))}
                  className="w-full bg-surface-raised border border-surface-border rounded-lg px-3 py-2 text-sm text-ink-primary font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-muted mb-1">
                  Total Current Headcount
                </label>
                <input
                  type="number"
                  min="1"
                  value={formData.team.headcount}
                  onChange={(e) => handleFieldChange('team', 'headcount', Number(e.target.value))}
                  className="w-full bg-surface-raised border border-surface-border rounded-lg px-3 py-2 text-sm text-ink-primary font-mono"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-ink-muted mb-1">
                  Key Department Roles Covered
                </label>
                <input
                  type="text"
                  value={formData.team.keyRoles}
                  onChange={(e) => handleFieldChange('team', 'keyRoles', e.target.value)}
                  placeholder="e.g. Engineering, Product, Growth Marketing, Sales"
                  className="w-full bg-surface-raised border border-surface-border rounded-lg px-3 py-2 text-sm text-ink-primary focus:border-accent-lime/40"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Financial Snapshot */}
        {step === 3 && (
          <div className="space-y-4 animate-fade-in">
            <h3 className="text-sm font-bold text-ink-primary uppercase tracking-wider border-b border-surface-border pb-2 flex items-center gap-2">
              <IndianRupee className="w-4 h-4 text-accent-lime" />
              3. Baseline Financial Snapshot
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-ink-muted mb-1">
                  Starting Cash (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.financialSnapshot.startingCash}
                  onChange={(e) => handleFieldChange('financialSnapshot', 'startingCash', Number(e.target.value))}
                  className="w-full bg-surface-raised border border-surface-border rounded-lg px-3 py-2 text-sm text-ink-primary font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-muted mb-1">
                  Monthly Revenue (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.financialSnapshot.monthlyRevenue}
                  onChange={(e) => handleFieldChange('financialSnapshot', 'monthlyRevenue', Number(e.target.value))}
                  className="w-full bg-surface-raised border border-surface-border rounded-lg px-3 py-2 text-sm text-ink-primary font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-muted mb-1">
                  Revenue Growth (%/mo)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={formData.financialSnapshot.revenueGrowthRate}
                  onChange={(e) => handleFieldChange('financialSnapshot', 'revenueGrowthRate', Number(e.target.value))}
                  className="w-full bg-surface-raised border border-surface-border rounded-lg px-3 py-2 text-sm text-ink-primary font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-muted mb-1">
                  Base Payroll (₹/mo)
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.financialSnapshot.payrollSpend}
                  onChange={(e) => handleFieldChange('financialSnapshot', 'payrollSpend', Number(e.target.value))}
                  className="w-full bg-surface-raised border border-surface-border rounded-lg px-3 py-2 text-sm text-ink-primary font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-muted mb-1">
                  Marketing Spend (₹/mo)
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.financialSnapshot.marketingSpend}
                  onChange={(e) => handleFieldChange('financialSnapshot', 'marketingSpend', Number(e.target.value))}
                  className="w-full bg-surface-raised border border-surface-border rounded-lg px-3 py-2 text-sm text-ink-primary font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-muted mb-1">
                  Planned Target Raise (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.financialSnapshot.plannedRaise}
                  onChange={(e) => handleFieldChange('financialSnapshot', 'plannedRaise', Number(e.target.value))}
                  className="w-full bg-surface-raised border border-surface-border rounded-lg px-3 py-2 text-sm text-ink-primary font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Revenue Model Details (Optional) */}
        {step === 4 && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex items-center justify-between border-b border-surface-border pb-2">
              <h3 className="text-sm font-bold text-ink-primary uppercase tracking-wider flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-accent-lime" />
                4. Revenue Model Details (Optional)
              </h3>
              <span className="text-[11px] text-ink-muted italic">Enables deeper unit economic math</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-ink-muted mb-1">
                  Avg Pricing / ARPU (₹/mo)
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.revenueModelDetails.pricing}
                  onChange={(e) => handleFieldChange('revenueModelDetails', 'pricing', Number(e.target.value))}
                  className="w-full bg-surface-raised border border-surface-border rounded-lg px-3 py-2 text-sm text-ink-primary font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-muted mb-1">
                  Active Customer Count
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.revenueModelDetails.customerCount}
                  onChange={(e) => handleFieldChange('revenueModelDetails', 'customerCount', Number(e.target.value))}
                  className="w-full bg-surface-raised border border-surface-border rounded-lg px-3 py-2 text-sm text-ink-primary font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-muted mb-1">
                  Monthly Churn Rate (%)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={formData.revenueModelDetails.churnRate}
                  onChange={(e) => handleFieldChange('revenueModelDetails', 'churnRate', Number(e.target.value))}
                  className="w-full bg-surface-raised border border-surface-border rounded-lg px-3 py-2 text-sm text-ink-primary font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-muted mb-1">
                  Gross Margin (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={formData.revenueModelDetails.grossMargin}
                  onChange={(e) => handleFieldChange('revenueModelDetails', 'grossMargin', Number(e.target.value))}
                  className="w-full bg-surface-raised border border-surface-border rounded-lg px-3 py-2 text-sm text-ink-primary font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {/* Wizard Controls */}
        <div className="flex items-center justify-between border-t border-surface-border pt-4">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink-primary bg-surface-raised border border-surface-border px-4 py-2 rounded-lg transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous
          </button>

          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(4, s + 1))}
              className="inline-flex items-center gap-1.5 text-xs font-semibold bg-accent-lime hover:opacity-90 text-accent-ink px-5 py-2 rounded-lg transition-colors cursor-pointer"
            >
              Next Step
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="inline-flex items-center gap-2 text-xs font-bold bg-accent-lime hover:opacity-90 text-accent-ink px-6 py-2.5 rounded-lg transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              Save Venture & View Projections
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
