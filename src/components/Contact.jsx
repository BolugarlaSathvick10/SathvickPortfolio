import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaEnvelope, FaGithub, FaLinkedin, FaLocationDot, FaPaperPlane, FaPhone } from 'react-icons/fa6';

const initialForm = {
  name: '',
  email: '',
  message: '',
};

export function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });

  const validate = () => {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'Name is required.';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!formData.message.trim()) {
      nextErrors.message = 'Message is required.';
    } else if (formData.message.trim().length < 20) {
      nextErrors.message = 'Message should be at least 20 characters.';
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }));
    setStatus({ type: '', message: '' });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validate();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus({ type: 'error', message: 'Please fix the highlighted fields and try again.' });
      return;
    }

    setErrors({});
    setStatus({ type: 'success', message: 'Your message is ready to send. Connect the form to a backend or email service to make it live.' });
    setFormData(initialForm);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        className="space-y-4 rounded-[2rem] border border-white/10 bg-white/80 p-6 shadow-soft backdrop-blur dark:bg-slate-900/75 sm:p-8"
      >
        {[
          {
            label: 'Email',
            value: 'bolugarlasathvick1002@gmail.com',
            icon: FaEnvelope,
            href: 'mailto:bolugarlasathvick1002@gmail.com',
          },
          { label: 'Phone', value: '9059179335', icon: FaPhone, href: 'tel:+919059179335' },
          { label: 'Location', value: 'Tirupati', icon: FaLocationDot },
          {
            label: 'GitHub',
            value: 'github.com/BolugarlaSathvick10',
            icon: FaGithub,
            href: 'https://github.com/BolugarlaSathvick10',
          },
          {
            label: 'LinkedIn',
            value: 'linkedin.com/in/bolugarlasathvick',
            icon: FaLinkedin,
            href: 'https://www.linkedin.com/in/bolugarlasathvick',
          },
          {
            label: 'HackerRank',
            value: 'hackerrank.com/profile/Sathvick',
            icon: FaCode,
            href: 'https://www.hackerrank.com/profile/Sathvick',
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="flex items-center gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-300">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="mt-1 block font-semibold text-slate-900 transition hover:text-brand-600 dark:text-white dark:hover:text-brand-300"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-1 font-semibold text-slate-900 dark:text-white">{item.value}</p>
                )}
              </div>
            </div>
          );
        })}

        <div className="rounded-3xl border border-brand-400/20 bg-brand-500/10 p-5 text-sm leading-7 text-slate-700 dark:text-slate-200">
          For deployment, connect this form to EmailJS, Formspree, or a small backend endpoint so the success message reflects a real submission.
        </div>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        onSubmit={handleSubmit}
        className="rounded-[2rem] border border-white/10 bg-white/80 p-6 shadow-soft backdrop-blur dark:bg-slate-900/75 sm:p-8"
      >
        <div className="grid gap-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200" htmlFor="name">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-400 dark:border-slate-800 dark:bg-slate-950/80 dark:text-white"
              placeholder="Your name"
            />
            {errors.name ? <p className="mt-2 text-sm text-rose-500">{errors.name}</p> : null}
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-400 dark:border-slate-800 dark:bg-slate-950/80 dark:text-white"
              placeholder="Your email address"
            />
            {errors.email ? <p className="mt-2 text-sm text-rose-500">{errors.email}</p> : null}
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="6"
              value={formData.message}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-400 dark:border-slate-800 dark:bg-slate-950/80 dark:text-white"
              placeholder="Write your message here"
            />
            {errors.message ? <p className="mt-2 text-sm text-rose-500">{errors.message}</p> : null}
          </div>

          {status.message ? (
            <div
              className={`rounded-2xl border px-4 py-3 text-sm font-medium ${
                status.type === 'success'
                  ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'border-rose-400/30 bg-rose-500/10 text-rose-700 dark:text-rose-300'
              }`}
            >
              {status.message}
            </div>
          ) : null}

          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-500"
          >
            <FaPaperPlane className="mr-2 h-4 w-4" />
            Send Message
          </button>
        </div>
      </motion.form>
    </div>
  );
}