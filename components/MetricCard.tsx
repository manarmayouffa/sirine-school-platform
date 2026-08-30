type MetricCardProps = {
  label: string;
  value: string | number;
  description: string;
};

export default function MetricCard({ label, value, description }: MetricCardProps) {
  return (
    <div className="rounded-[1.75rem] bg-slate-50 p-6 shadow-sm">
      <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">{label}</p>
      <p className="mt-4 text-3xl font-semibold text-slate-900">{value}</p>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
    </div>
  );
}
