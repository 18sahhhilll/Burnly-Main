import React, { Suspense } from 'react';
import { useScenario } from '../context/ScenarioContext.jsx';
import { useVenture } from '../context/VentureContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import { ReportSkeleton } from '../components/common/SkeletonLoader.jsx';

const ReportView = React.lazy(() =>
  import('../components/ReportView.jsx').then((m) => ({ default: m.ReportView }))
);

const IntelligencePage = ({ type, subtitle }) => {
  const { activeScenario } = useScenario();
  const { activeVenture } = useVenture();
  const { token } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="space-y-4">
      <p className="text-xs sm:text-sm text-ink-muted">{subtitle}</p>
      <Suspense fallback={<ReportSkeleton />}>
        <ReportView
          type={type}
          activeScenario={activeScenario}
          activeVenture={activeVenture}
          token={token}
          onOpenAuth={() => navigate('/login')}
        />
      </Suspense>
    </div>
  );
};

export const MarketPage = () => (
  <IntelligencePage
    type="market"
    subtitle="TAM, SAM, SOM sizing with industry trends and growth signals."
  />
);

export const CompetitorsPage = () => (
  <IntelligencePage
    type="competitors"
    subtitle="Competitor comparison table, positioning matrix, and gaps you can own."
  />
);

export const RoadmapPage = () => (
  <IntelligencePage
    type="roadmap"
    subtitle="Runway-driven milestones and simulation hiring triggers."
  />
);

export const PitchPage = () => (
  <IntelligencePage
    type="pitch"
    subtitle="8-slide narrative outline auto-filled with your financial figures."
  />
);

export const RiskPage = () => (
  <IntelligencePage
    type="risk"
    subtitle="Financial risk score breakdown and severity × likelihood risk matrix."
  />
);
