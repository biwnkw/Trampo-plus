export default function ProgressBar({ value = 0 }) {
  return (
    <div className="progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(value)}>
      <div className="progress-fill" style={{width: `${value}%`}}></div>
    </div>
  );
}
