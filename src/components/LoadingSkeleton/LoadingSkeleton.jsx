/**
 * LoadingSkeleton – matches the holographic theme.
 * Usage: <LoadingSkeleton lines={3} /> or <LoadingSkeleton type="card" />
 */
const shimmer = 'animate-pulse bg-gradient-to-r from-leaf-900/40 via-leaf-800/25 to-leaf-900/40';

export function LoadingSkeleton({ lines = 3, className = '' }) {
  return (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={`h-3 rounded ${shimmer}`}
          style={{ width: `${85 - i * 12}%` }}
        />
      ))}
    </div>
  );
}

export function SkeletonCard({ className = '' }) {
  return (
    <div className={`holo-card ${className}`}>
      <div className={`mb-3 h-3 w-1/3 rounded ${shimmer}`} />
      <div className="space-y-2">
        <div className={`h-8 w-1/2 rounded ${shimmer}`} />
        <div className={`h-3 w-3/4 rounded ${shimmer}`} />
        <div className={`h-3 w-2/3 rounded ${shimmer}`} />
      </div>
    </div>
  );
}

export function SkeletonMetric({ className = '' }) {
  return (
    <div className={`rounded-lg border border-leaf-500/30 bg-leaf-900/25 p-3 ${className}`}>
      <div className={`mb-2 h-2.5 w-16 rounded ${shimmer}`} />
      <div className={`h-6 w-20 rounded ${shimmer}`} />
    </div>
  );
}

export function WeatherSkeleton() {
  return (
    <div className="holo-card">
      <div className={`mb-3 h-3 w-32 rounded ${shimmer}`} />
      <div className="grid grid-cols-3 gap-3">
        {[1, 2, 3].map((i) => (
          <SkeletonMetric key={i} />
        ))}
      </div>
      <div className={`mt-3 h-3 w-3/4 rounded ${shimmer}`} />
    </div>
  );
}

export default LoadingSkeleton;
