import Link from 'next/link';

type SectionHeaderProps = {
  title: string;
  subtitle: string;
  actionLabel?: string;
  actionHref?: string;
};

export default function SectionHeader({ title, subtitle, actionLabel, actionHref }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-school/80">{subtitle}</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">{title}</h1>
      </div>
      {actionLabel && actionHref ? (
        <Link
          href={actionHref}
          className="inline-flex rounded-full bg-school px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#162f60]"
        >
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}
