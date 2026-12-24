import React from 'react';
import { runSimulation } from '../lib/simulationEngine';
import { CheckCircle, ArrowRight, Layers, Trash2, Plus } from 'lucide-react';

export const ScenarioComparison = ({
  scenarios = [],
  activeScenarioId,
  onSelectScenario,
  onOpenCreateModal,
  onOpenDeleteModal,
}) => {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-surface-border pb-3">
        <div>
          <h2 className="text-base font-semibold text-ink-primary flex items-center gap-2">
            <Layers className="w-4 h-4 text-accent-lime" />
            Scenario Comparison Matrix
          </h2>
          <p className="text-xs text-ink-muted mt-0.5">
            Compare cash runway, break-even month, net burn, and risk score across all your saved models.
          </p>
        </div>

        <button
          onClick={onOpenCreateModal}
          className="inline-flex items-center gap-1.5 text-xs font-semibold bg-accent-lime hover:opacity-90 text-accent-ink px-3.5 py-2 rounded-lg cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Create New Scenario
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {scenarios.map((scenario) => {
          const id = scenario.id || scenario._id;
          const isActive = id === activeScenarioId;
          const result = runSimulation(scenario.data || {});

          return (
            <div
              key={id}
              className={`bg-surface-panel border rounded-xl p-4 flex flex-col justify-between transition-colors relative ${
                isActive
                  ? 'border-accent-lime'
                  : 'border-surface-border hover:border-ink-muted/40'
              }`}
            >
              <div className="flex items-start justify-between mb-3 gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-sm font-semibold text-ink-primary leading-tight">{scenario.title}</h3>
                  {isActive && (
                    <span className="bg-accent-lime text-accent-ink text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> Active
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenDeleteModal(scenario);
                  }}
                  title="Delete Scenario"
                  aria-label="Delete Scenario"
                  className="text-ink-muted hover:text-status-danger p-1 rounded-lg hover:bg-surface-raised transition-colors cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div
                onClick={() => onSelectScenario(id)}
                className="space-y-2 text-xs cursor-pointer"
              >
                <div className="flex justify-between py-1.5 border-b border-surface-border">
                  <span className="text-ink-muted">Runway</span>
                  <span className="font-mono font-semibold text-ink-primary">
                    {result.runwayMonths >= 36 ? '36+ Months' : `${result.runwayMonths} Months`}
                  </span>
                </div>

                <div className="flex justify-between py-1.5 border-b border-surface-border">
                  <span className="text-ink-muted">Break-Even</span>
                  <span className="font-mono font-semibold text-ink-primary">
                    {result.breakEvenMonth ? `Month ${result.breakEvenMonth}` : 'N/A'}
                  </span>
                </div>

                <div className="flex justify-between py-1.5 border-b border-surface-border">
                  <span className="text-ink-muted">Starting Cash</span>
                  <span className="font-mono text-ink-primary">
                    ₹{(Number(scenario.data?.startingCash) || 0).toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between py-1.5 border-b border-surface-border">
                  <span className="text-ink-muted">Initial Net Burn</span>
                  <span className="font-mono text-status-danger">
                    ₹{Math.abs(result.initialBurn).toLocaleString()}/mo
                  </span>
                </div>

                <div className="flex justify-between py-1.5">
                  <span className="text-ink-muted">Risk Level</span>
                  <span
                    className={`font-semibold ${
                      result.riskLevel === 'High'
                        ? 'text-status-danger'
                        : result.riskLevel === 'Medium'
                        ? 'text-status-warning'
                        : 'text-accent-lime'
                    }`}
                  >
                    {result.riskScore}/100 ({result.riskLevel} Risk)
                  </span>
                </div>
              </div>

              <div
                onClick={() => onSelectScenario(id)}
                className="mt-4 pt-3 border-t border-surface-border flex items-center justify-between text-xs text-accent-lime font-medium cursor-pointer"
              >
                <span>{isActive ? 'Currently Editing' : 'Select to Edit'}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
