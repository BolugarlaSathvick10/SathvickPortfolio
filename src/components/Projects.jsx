import { motion } from 'framer-motion';
import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6';
import { projects } from '../data/projects';

export function Projects() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {projects.map((project, index) => (
        <motion.article
          key={project.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: index * 0.1 }}
          className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/80 shadow-soft backdrop-blur transition hover:-translate-y-1 dark:bg-slate-900/75"
        >
          <div className="relative h-56 overflow-hidden">
            <img
              src={project.image}
              alt={`${project.title} project placeholder`}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />
            <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-800 dark:bg-slate-950/90 dark:text-slate-100">
              Project {index + 1}
            </div>
          </div>

          <div className="space-y-5 p-6 sm:p-7">
            <div>
              <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={project.githubHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-brand-400 hover:text-brand-600 dark:border-slate-800 dark:text-slate-200 dark:hover:text-brand-300"
              >
                <FaGithub className="mr-2 h-4 w-4" />
                GitHub
              </a>
              <a
                href={project.liveHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-500"
              >
                <FaArrowUpRightFromSquare className="mr-2 h-4 w-4" />
                Live Demo
              </a>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}