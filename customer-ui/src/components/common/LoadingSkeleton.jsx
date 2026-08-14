export default function LoadingSkeleton({ className = "" }) {
  return (
    <div className={`animate-pulse rounded-3xl bg-slate-200 ${className}`} />
  );
}
