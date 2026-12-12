export default function ProgressBar({ current, total, label }: { current: number; total: number; label: string }) {
  return (
    <div className="meter" role="progressbar" aria-label={label} aria-valuenow={current} aria-valuemax={total}>
      <span style={{ width: `${(current / total) * 100}%` }} />
    </div>
  );
}
