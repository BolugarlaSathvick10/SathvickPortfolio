import { motion } from 'framer-motion';
import { FaEnvelope, FaGithub, FaLinkedin, FaArrowRight } from 'react-icons/fa6';
import { socialLinks } from '../data/socialLinks';
import profilePhoto from '../../sathvickdp.jpeg';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export function Hero() {
  return (
    <section id="home" className="scroll-mt-24 px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">
          <motion.div variants={item} className="inline-flex items-center gap-2 rounded-full border border-brand-400/20 bg-brand-500/10 px-4 py-2 text-sm font-semibold text-brand-700 dark:text-brand-300">
            <span className="h-2 w-2 rounded-full bg-brand-500" />
            Available for internships and placements
          </motion.div>

          <motion.div variants={item} className="space-y-5">
            <h1 className="max-w-3xl text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
              Bolugarla Sathvick
            </h1>
            <p className="max-w-2xl text-lg font-semibold text-brand-600 dark:text-brand-300 sm:text-xl">
              Computer Science Student | Full Stack Developer
            </p>
            <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
              Passionate about software development, full-stack web applications, and problem solving.
            </p>
          </motion.div>

          <motion.div variants={item} className="flex flex-col gap-4 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-brand-500"
            >
              View Projects
              <FaArrowRight className="ml-2 h-4 w-4" />
            </a>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:text-brand-300"
            >
              Download Resume
            </a>
          </motion.div>

          <motion.div variants={item} className="flex flex-wrap items-center gap-3">
            {socialLinks.map(({ id, href, icon: Icon, label }) => (
              <a
                key={id}
                href={href}
                target={id === 'email' ? '_self' : '_blank'}
                rel={id === 'email' ? undefined : 'noreferrer'}
                aria-label={label}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/80 text-slate-700 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-600 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:text-brand-300"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </motion.div>

          <motion.div
            variants={item}
            className="grid gap-4 sm:grid-cols-3"
          >
            {[
              { value: 'B.Tech CSE', label: '2023 - 2027' },
              { value: '86%', label: 'Current Score' },
              { value: 'Full Stack', label: 'Focus Area' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-white/10 bg-white/75 p-4 shadow-soft backdrop-blur dark:bg-slate-900/70"
              >
                <p className="text-lg font-bold text-slate-950 dark:text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-lg"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-brand-500/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/80 p-6 shadow-soft backdrop-blur dark:bg-slate-900/80 sm:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_55%)]" />
            <div className="relative grid gap-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">
                    Portfolio Snapshot
                  </p>
                  <p className="mt-2 text-2xl font-black text-slate-950 dark:text-white">
                    Clean. Practical. Responsive.
                  </p>
                </div>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  Open to work
                </span>
              </div>

              <img
                src={profilePhoto}
                alt="Bolugarla Sathvick profile"
                className="w-full rounded-[1.75rem] border border-slate-200/80 bg-slate-100/80 p-2 shadow-inner object-cover dark:border-slate-800 dark:bg-slate-950/70"
              />

              <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
                {[
                  'React.js',
                  'Tailwind CSS',
                  'Node.js',
                  'Problem Solving',
                  'Java',
                  'SQL',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-2xl border border-slate-200 bg-white/80 px-3 py-2 text-center font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}