import React from 'react';

export const Skeleton = ({ className = '', ...props }) => (
  <div
    className={`bg-surface-raised animate-pulse rounded-lg ${className}`}
    {...props}
  />
);

export const SkeletonMetrics = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    {[1, 2, 3, 4].map((i) => (
      <div
        key={i}
        className="p-4 bg-surface-panel border border-surface-border rounded-xl space-y-3"
      >
        <div className="flex items-center justify-between">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-4 w-4" />
        </div>
        <Skeleton className="h-7 w-28" />
        <Skeleton className="h-3 w-32" />
      </div>
    ))}
  </div>
);

export const SkeletonChart = ({ height = 'h-72' }) => (
  <div className="p-4 bg-surface-panel border border-surface-border rounded-xl space-y-4">
    <div className="flex items-center justify-between">
      <Skeleton className="h-4 w-44" />
      <div className="flex items-center gap-2">
        <Skeleton className="h-7 w-20" />
        <Skeleton className="h-7 w-20" />
      </div>
    </div>
    <div className={`relative ${height} bg-surface-bg rounded-xl p-4 flex flex-col justify-between overflow-hidden border border-surface-border`}>
      <div className="w-full border-b border-surface-border/40 pb-2" />
      <div className="w-full border-b border-surface-border/40 pb-2" />
      <div className="w-full border-b border-surface-border/40 pb-2" />
    </div>
  </div>
);

export const SkeletonTable = ({ rows = 6, cols = 5 }) => (
  <div className="bg-surface-panel border border-surface-border rounded-xl overflow-hidden">
    <div className="px-4 py-3 border-b border-surface-border flex items-center justify-between">
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-3 w-20" />
    </div>
    <div className="p-4 space-y-3">
      <div className="grid grid-cols-5 gap-4 pb-2 border-b border-surface-border">
        {[...Array(cols)].map((_, i) => (
          <Skeleton key={i} className="h-3 w-full" />
        ))}
      </div>
      {[...Array(rows)].map((_, r) => (
        <div key={r} className="grid grid-cols-5 gap-4 py-2 border-b border-surface-border/40">
          {[...Array(cols)].map((_, c) => (
            <Skeleton key={c} className={`h-3 ${c === 0 ? 'w-16' : 'w-20 ml-auto'}`} />
          ))}
        </div>
      ))}
    </div>
  </div>
);

export const DashboardSkeleton = () => (
  <div className="space-y-4">
    <Skeleton className="h-4 w-72" />
    <SkeletonMetrics />
    <SkeletonChart />
    <SkeletonTable rows={6} cols={5} />
  </div>
);

export const SimulatorSkeleton = () => (
  <div className="space-y-4">
    <Skeleton className="h-4 w-80" />
    <SkeletonMetrics />
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div className="lg:col-span-7 p-4 bg-surface-panel border border-surface-border rounded-xl space-y-4">
        <Skeleton className="h-5 w-40" />
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-9 w-full" />
        ))}
      </div>
      <div className="lg:col-span-5 space-y-4">
        <SkeletonChart />
      </div>
    </div>
  </div>
);

export const ProjectionsSkeleton = () => (
  <div className="space-y-4">
    <Skeleton className="h-4 w-80" />
    <SkeletonTable rows={12} cols={6} />
  </div>
);

export const ReportSkeleton = () => (
  <div className="space-y-4">
    <div className="p-4 bg-surface-panel border border-surface-border rounded-xl flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Skeleton className="w-10 h-10 rounded-xl shrink-0" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-3 w-56" />
        </div>
      </div>
      <Skeleton className="h-8 w-32" />
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="p-4 bg-surface-panel border border-surface-border rounded-xl space-y-2">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-6 w-28" />
        </div>
      ))}
    </div>
    <div className="p-4 bg-surface-panel border border-surface-border rounded-xl space-y-3">
      <Skeleton className="h-4 w-40" />
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-5/6" />
    </div>
  </div>
);
