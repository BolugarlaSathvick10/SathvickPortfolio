import { motion } from 'framer-motion';
import { FaBookOpen, FaLightbulb, FaGraduationCap, FaCode } from 'react-icons/fa6';

const cards = [
  {
    title: 'Education',
    icon: FaGraduationCap,
    content: 'Mohan Babu University\nB.Tech CSE (2023 - 2027)\n86%',
  },
  {
    title: 'Student Focus',
    icon: FaBookOpen,
    content: 'I am building strong foundations in computer science while balancing academic work with practical project experience.',
  },
  {
    title: 'Interests',
    icon: FaLightbulb,
    content: 'Web development\nProblem solving\nJava programming\nFull-stack development',
  },
  {
    title: 'What I Build',
    icon: FaCode,
    content: 'Responsive interfaces, API-driven applications, and user-friendly digital products with a clean implementation style.',
  },
];

export function About() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        className="rounded-[2rem] border border-white/10 bg-white/80 p-6 shadow-soft backdrop-blur dark:bg-slate-900/75 sm:p-8"
      >
        <p className="text-base leading-8 text-slate-600 dark:text-slate-300">
          I am a computer science student who enjoys building practical web applications and solving real-world problems through code. My learning journey focuses on full-stack development, clear problem solving, and creating products that feel polished and easy to use.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.08 }}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-1 hover:border-brand-300 dark:border-slate-800 dark:bg-slate-950/70"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-bold text-slate-900 dark:text-white">{card.title}</h3>
                </div>
                <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600 dark:text-slate-300">
                  {card.content}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        className="grid gap-4 sm:grid-cols-2"
      >
        {[
          { label: 'University', value: 'Mohan Babu University' },
          { label: 'Course', value: 'B.Tech CSE' },
          { label: 'Batch', value: '2023 - 2027' },
          { label: 'Current Score', value: '86%' },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-[2rem] border border-white/10 bg-white/80 p-6 shadow-soft backdrop-blur dark:bg-slate-900/75"
          >
            <p className="text-sm uppercase tracking-[0.25em] text-brand-600 dark:text-brand-300">
              {item.label}
            </p>
            <p className="mt-3 text-lg font-bold text-slate-900 dark:text-white">{item.value}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}