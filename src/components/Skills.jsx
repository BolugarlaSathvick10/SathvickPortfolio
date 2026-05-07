import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills';

export function Skills() {
  return (
    <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
      {skillCategories.map((category, index) => {
        const CategoryIcon = category.icon;

        return (
          <motion.article
            key={category.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: index * 0.08 }}
            className="rounded-[2rem] border border-white/10 bg-white/80 p-6 shadow-soft backdrop-blur transition hover:-translate-y-1 dark:bg-slate-900/75"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-300">
                <CategoryIcon className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{category.title}</h3>
            </div>

            <div className="mt-6 space-y-5">
              {category.items.map((skill) => {
                const SkillIcon = skill.icon;

                return (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-brand-600 dark:bg-slate-950/80 dark:text-brand-300">
                          <SkillIcon className="h-4 w-4" />
                        </span>
                        <p className="font-semibold text-slate-800 dark:text-slate-200">{skill.name}</p>
                      </div>
                      <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">{skill.level}%</span>
                    </div>
                    <div className="mt-3 h-2 rounded-full bg-slate-200 dark:bg-slate-800">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-brand-500 to-cyan-400"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}