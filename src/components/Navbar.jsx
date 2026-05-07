import { motion } from 'framer-motion';
import { FaBars, FaXmark } from 'react-icons/fa6';
import { navLinks } from '../data/navLinks';
import { socialLinks } from '../data/socialLinks';
import { ThemeToggle } from './ThemeToggle';

export function Navbar({ activeSection, menuOpen, onMenuToggle, onMenuClose, theme, onThemeToggle }) {
  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mx-auto flex max-w-7xl items-center justify-between rounded-3xl border border-white/10 bg-white/80 px-4 py-3 shadow-soft backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/75"
      >
        <a
          href="#home"
          className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-lg"
          onClick={onMenuClose}
        >
          Bolugarla Sathvick
        </a>

        <div className="hidden items-center gap-2 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;

            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-brand-500 text-white shadow-glow'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 sm:flex">
            {socialLinks.map(({ id, href, icon: Icon, label }) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-brand-300"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>

          <ThemeToggle theme={theme} onToggle={onThemeToggle} />

          <button
            type="button"
            onClick={onMenuToggle}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-brand-400 hover:text-brand-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-brand-300 lg:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <FaXmark className="h-5 w-5" /> : <FaBars className="h-5 w-5" />}
          </button>
        </div>
      </motion.nav>

      {menuOpen ? (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-3 max-w-7xl rounded-3xl border border-white/10 bg-white/95 p-4 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95 lg:hidden"
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;

              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={onMenuClose}
                  className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-brand-500 text-white'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </motion.div>
      ) : null}
    </header>
  );
}