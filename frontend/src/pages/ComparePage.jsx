import React, { Suspense } from 'react';
import { useScenario } from '../context/ScenarioContext.jsx';
import { SkeletonTable } from '../components/common/SkeletonLoader.jsx';

const ScenarioComparison = React.lazy(() =>
  import('../components/ScenarioComparison.jsx').then((m) => ({ default: m.ScenarioComparison }))
);

export const ComparePage = () => {
  const {
    scenarios,
    activeScenarioId,
    setActiveScenarioId,
  } = useScenario();

  return (
    <div className="space-y-4">
      <p className="text-xs sm:text-sm text-ink-muted">
        Evaluate multiple financial models side by side.
      </p>
      <Suspense fallback={<SkeletonTable rows={6} cols={5} />}>
        <ScenarioComparison
          scenarios={scenarios}
          activeScenarioId={activeScenarioId}
          onSelectScenario={(id) => setActiveScenarioId(id)}
          onOpenCreateModal={() => {}}
          onOpenDeleteModal={() => {}}
        />
      </Suspense>
    </div>
  );
};
