import { motion } from 'framer-motion';
import { achievements } from '../data/achievements';

export function Achievements() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {achievements.map((achievement, index) => {
        const Icon = achievement.icon;

        return (
          <motion.article
            key={achievement.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: index * 0.08 }}
            className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/80 p-6 shadow-soft backdrop-blur dark:bg-slate-900/75"
          >
            <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-brand-500/10 blur-2xl" />
            <div className="relative flex items-start gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-300">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{achievement.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  {achievement.description}
                </p>
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}