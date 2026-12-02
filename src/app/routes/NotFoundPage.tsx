import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { useI18n } from '@/hooks/useI18n';
import { useSeo } from '@/hooks/useSeo';

export function NotFoundPage() {
  const { t } = useI18n();

  useSeo({
    title: `${t.notFound.code} | ${t.notFound.title}`,
    description: t.notFound.description,
  });

  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-sm font-semibold text-[var(--accent-primary)]">
        {t.notFound.code}
      </p>
      <h1 className="mt-2 text-3xl font-extrabold text-[var(--text-primary)]">
        {t.notFound.title}
      </h1>
      <p className="mt-3 text-sm text-[var(--text-secondary)]">{t.notFound.description}</p>
      <Link
        to={SITE_CONFIG.routes.home}
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-slate-950"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {t.notFound.backHome}
      </Link>
    </div>
  );
}
