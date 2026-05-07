import { socialLinks } from '../data/socialLinks';

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Copyright © 2026 Bolugarla Sathvick</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Built with React and Tailwind CSS.</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {socialLinks.map(({ id, href, icon: Icon, label }) => (
            <a
              key={id}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-brand-400 hover:text-brand-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-brand-300"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}