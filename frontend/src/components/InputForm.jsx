import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Users, IndianRupee, TrendingUp, Building, Server } from 'lucide-react';

export const InputForm = ({ scenarioData, onChange }) => {
  const data = scenarioData || {};

  const handleFieldChange = (field, value) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  const handleNumberChange = (field, rawValue) => {
    const num = rawValue === '' ? '' : Math.max(0, Number(rawValue));
    handleFieldChange(field, num);
  };

  // Hiring Timeline Handlers
  const hiringTimeline = Array.isArray(data.hiringTimeline) ? data.hiringTimeline : [];

  const addHireRow = () => {
    const newHire = {
      id: 'hire-' + Date.now(),
      role: 'Software Engineer',
      startMonth: 3,
      count: 1,
      monthlySalary: 8000,
    };
    handleFieldChange('hiringTimeline', [...hiringTimeline, newHire]);
  };

  const updateHireRow = (index, field, value) => {
    const updated = hiringTimeline.map((item, i) => {
      if (i === index) {
        let val = value;
        if (field === 'startMonth') {
          val = Math.min(36, Math.max(1, Number(value) || 1));
        } else if (field === 'count' || field === 'monthlySalary') {
          val = Math.max(0, Number(value) || 0);
        }
        return { ...item, [field]: val };
      }
      return item;
    });
    handleFieldChange('hiringTimeline', updated);
  };

  const removeHireRow = (index) => {
    const updated = hiringTimeline.filter((_, i) => i !== index);
    handleFieldChange('hiringTimeline', updated);
  };

  const inputClass =
    'w-full bg-surface-raised border border-surface-border focus:border-accent-lime focus:ring-1 focus:ring-accent-lime rounded-lg px-3 py-2 text-sm text-ink-primary font-mono transition-colors outline-none';

  return (
    <div className="bg-surface-panel border border-surface-border rounded-xl p-4 space-y-5 text-ink-primary">
      <div className="flex items-center justify-between border-b border-surface-border pb-3 gap-2">
        <h2 className="text-sm sm:text-base font-semibold flex items-center gap-2 text-ink-primary">
          <Building className="w-4 h-4 text-accent-lime shrink-0" />
          Financial Model Inputs
        </h2>
        <span className="text-[11px] font-medium text-accent-lime bg-accent-lime/10 px-2.5 py-1 rounded-full border border-accent-lime/30 shrink-0">
          Live Sync Active
        </span>
      </div>

      {/* 1. Cash & Revenue Section */}
      <div className="space-y-3">
        <h3 className="text-xs uppercase tracking-wider font-medium text-ink-muted flex items-center gap-1.5">
          <IndianRupee className="w-3.5 h-3.5 text-accent-lime" />
          Cash &amp; Revenue
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-ink-muted mb-1">
              Starting Cash (₹)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-ink-muted text-sm">₹</span>
              <input
                type="number"
                min="0"
                value={data.startingCash ?? 0}
                onChange={(e) => handleNumberChange('startingCash', e.target.value)}
                className={`${inputClass} pl-7`}
                placeholder="1000000"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-ink-muted mb-1">
              Monthly Revenue (₹)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-ink-muted text-sm">₹</span>
              <input
                type="number"
                min="0"
                value={data.monthlyRevenue ?? 0}
                onChange={(e) => handleNumberChange('monthlyRevenue', e.target.value)}
                className={`${inputClass} pl-7`}
                placeholder="25000"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-ink-muted mb-1 flex items-center justify-between">
              <span>Growth Rate (%/mo)</span>
              <TrendingUp className="w-3.5 h-3.5 text-chart-green" />
            </label>
            <div className="relative">
              <input
                type="number"
                min="0"
                step="0.5"
                value={data.revenueGrowthRate ?? 0}
                onChange={(e) => handleNumberChange('revenueGrowthRate', e.target.value)}
                className={`${inputClass} pr-7`}
                placeholder="5"
              />
              <span className="absolute right-3 top-2 text-ink-muted text-sm">%</span>
            </div>
          </div>
        </div>
      </div>

      <hr className="border-surface-border" />

      {/* 2. Fixed & Recurring Spend */}
      <div className="space-y-3">
        <h3 className="text-xs uppercase tracking-wider font-medium text-ink-muted flex items-center gap-1.5">
          <Server className="w-3.5 h-3.5 text-chart-green" />
          Recurring Monthly Spend
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-ink-muted mb-1">
              Base Payroll (₹/mo)
            </label>
            <input
              type="number"
              min="0"
              value={data.payrollSpend ?? 0}
              onChange={(e) => handleNumberChange('payrollSpend', e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-ink-muted mb-1">
              Founder Salary (₹/mo)
            </label>
            <input
              type="number"
              min="0"
              value={data.founderSalary ?? 0}
              onChange={(e) => handleNumberChange('founderSalary', e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-ink-muted mb-1">
              Marketing &amp; Growth (₹/mo)
            </label>
            <input
              type="number"
              min="0"
              value={data.marketingSpend ?? 0}
              onChange={(e) => handleNumberChange('marketingSpend', e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-ink-muted mb-1">
              Infrastructure &amp; Cloud (₹/mo)
            </label>
            <input
              type="number"
              min="0"
              value={data.infrastructureSpend ?? 0}
              onChange={(e) => handleNumberChange('infrastructureSpend', e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-ink-muted mb-1">
              Ops &amp; Overhead (₹/mo)
            </label>
            <input
              type="number"
              min="0"
              value={data.opsSpend ?? 0}
              onChange={(e) => handleNumberChange('opsSpend', e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </div>

      <hr className="border-surface-border" />

      {/* 3. Hiring Timeline Section */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-xs uppercase tracking-wider font-medium text-ink-muted flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-accent-lime" />
              Hiring Plan Timeline
            </h3>
            <p className="text-xs text-ink-muted mt-0.5">
              Future headcount additions and start months (1–36)
            </p>
          </div>
          <button
            type="button"
            onClick={addHireRow}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-ink bg-accent-lime hover:opacity-90 px-3 py-1.5 rounded-lg cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Hire Row
          </button>
        </div>

        {hiringTimeline.length === 0 ? (
          <div className="bg-surface-raised/60 border border-dashed border-surface-border rounded-xl p-4 text-center text-xs text-ink-muted">
            No planned hires added yet. Click &quot;Add Hire Row&quot; to model headcount growth over time.
          </div>
        ) : (
          <div className="space-y-2.5">
            <AnimatePresence initial={false}>
              {hiringTimeline.map((hire, index) => (
                <motion.div
                  key={hire.id || index}
                  layout
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.2 }}
                  className="bg-surface-raised border border-surface-border rounded-xl p-3 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center"
                >
                  {/* Role Title */}
                  <div className="sm:col-span-5">
                    <label className="block text-[10px] text-ink-muted uppercase font-medium mb-0.5">
                      Role / Position Title
                    </label>
                    <input
                      type="text"
                      value={hire.role || ''}
                      onChange={(e) => updateHireRow(index, 'role', e.target.value)}
                      placeholder="e.g. Senior Backend Engineer"
                      className="w-full bg-surface-panel border border-surface-border rounded-lg px-2.5 py-1.5 text-xs text-ink-primary focus:outline-none focus:border-accent-lime"
                    />
                  </div>

                  {/* Start Month */}
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] text-ink-muted uppercase font-medium mb-0.5">
                      Start Mo
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="36"
                      value={hire.startMonth ?? 1}
                      onChange={(e) => updateHireRow(index, 'startMonth', e.target.value)}
                      className="w-full bg-surface-panel border border-surface-border rounded-lg px-2 py-1.5 text-xs text-ink-primary text-center font-mono focus:outline-none focus:border-accent-lime"
                    />
                  </div>

                  {/* Count */}
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] text-ink-muted uppercase font-medium mb-0.5">
                      Count
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={hire.count ?? 1}
                      onChange={(e) => updateHireRow(index, 'count', e.target.value)}
                      className="w-full bg-surface-panel border border-surface-border rounded-lg px-2 py-1.5 text-xs text-ink-primary text-center font-mono focus:outline-none focus:border-accent-lime"
                    />
                  </div>

                  {/* Monthly Salary per Hire */}
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] text-ink-muted uppercase font-medium mb-0.5">
                      Salary (₹/mo)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={hire.monthlySalary ?? 0}
                      onChange={(e) => updateHireRow(index, 'monthlySalary', e.target.value)}
                      className="w-full bg-surface-panel border border-surface-border rounded-lg px-2 py-1.5 text-xs text-ink-primary font-mono focus:outline-none focus:border-accent-lime"
                    />
                  </div>

                  {/* Remove button */}
                  <div className="sm:col-span-1 flex justify-end pt-2 sm:pt-0">
                    <button
                      type="button"
                      onClick={() => removeHireRow(index)}
                      title="Remove Hire"
                      aria-label="Remove Hire"
                      className="text-ink-muted hover:text-status-danger p-1.5 rounded-lg hover:bg-surface-panel transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};
