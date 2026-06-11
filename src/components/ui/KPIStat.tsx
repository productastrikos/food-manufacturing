interface KPIStatProps {
  label: string;
  value: number | string;
  unit?: string;
  trend?: number;
}

export default function KPIStat({ label, value, unit, trend }: KPIStatProps) {
  const trendColor =
    trend !== undefined
      ? trend > 0
        ? 'text-green-400'
        : trend < 0
          ? 'text-red-400'
          : 'text-slate-400'
      : 'text-slate-400';

  return (
    <div>
      <p className="text-sm text-slate-400 mb-2">{label}</p>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-white">
          {value}
          {unit && <span className="text-lg ml-1 text-blue-400">{unit}</span>}
        </span>
        {trend !== undefined && (
          <span className={`text-sm font-medium ${trendColor}`}>
            {trend > 0 ? '↑' : trend < 0 ? '↓' : '→'} {Math.abs(trend)}%
          </span>
        )}
      </div>
    </div>
  );
}
