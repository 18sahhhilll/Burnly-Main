import React from 'react';
import { MetricsOverview } from '../components/MetricsOverview.jsx';
import { InputForm } from '../components/InputForm.jsx';
import { ChartsView } from '../components/ChartsView.jsx';
import { BreakEvenRiskCard } from '../components/BreakEvenRiskCard.jsx';
import { RiskSuggestionsPanel } from '../components/RiskSuggestionsPanel.jsx';
import { AdvisorPanel } from '../components/AdvisorPanel.jsx';
import { useScenario } from '../context/ScenarioContext.jsx';
import { SimulatorSkeleton } from '../components/common/SkeletonLoader.jsx';

export const SimulatorPage = () => {
  const {
    effectiveScenarioData,
    simulationResult,
    handleScenarioDataChange,
  } = useScenario();

  if (!simulationResult) {
    return <SimulatorSkeleton />;
  }

  return (
    <div className="space-y-4">
      <p className="text-xs sm:text-sm text-ink-muted">
        Model your startup&apos;s financials and see 36-month projections update in real time.
      </p>

      {/* 1. Row of 4 metric cards: Cash, Revenue, Net Burn, Runway */}
      <MetricsOverview simulationResult={simulationResult} />

      {/* 2. Large runway chart + narrower column for Break-Even & Risk */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-8">
          <ChartsView monthlyProjections={simulationResult.monthlyProjections} />
        </div>
        <div className="lg:col-span-4">
          <BreakEvenRiskCard simulationResult={simulationResult} />
        </div>
      </div>

      {/* 3. Input form + right column for AI Advice & Risk Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-7">
          <InputForm
            scenarioData={effectiveScenarioData}
            onChange={handleScenarioDataChange}
          />
        </div>
        <div className="lg:col-span-5 space-y-4">
          <AdvisorPanel scenarioData={effectiveScenarioData} />
          <RiskSuggestionsPanel
            scenarioData={effectiveScenarioData}
            simulationResult={simulationResult}
          />
        </div>
      </div>
    </div>
  );
};
