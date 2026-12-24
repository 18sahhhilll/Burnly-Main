import React, { Suspense } from 'react';
import { useScenario } from '../context/ScenarioContext.jsx';
import { ProjectionsSkeleton } from '../components/common/SkeletonLoader.jsx';

const ProjectionsView = React.lazy(() =>
  import('../components/ProjectionsView.jsx').then((m) => ({ default: m.ProjectionsView }))
);

export const ProjectionsPage = () => {
  const { effectiveScenarioData } = useScenario();

  return (
    <div className="space-y-4">
      <p className="text-xs sm:text-sm text-ink-muted">
        36-month financial forecast table and scenario assumptions.
      </p>
      <Suspense fallback={<ProjectionsSkeleton />}>
        <ProjectionsView scenarioData={effectiveScenarioData} />
      </Suspense>
    </div>
  );
};
