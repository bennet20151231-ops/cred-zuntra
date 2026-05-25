import { motion } from 'framer-motion';

const footerColumns = [
  {
    title: 'Company',
    links: ['About', 'Careers', 'Press', 'Blog'],
  },
  {
    title: 'Product',
    links: ['Features', 'Security', 'Pricing', 'API'],
  },
  {
    title: 'Legal',
    links: ['Privacy', 'Terms', 'Compliance', 'Cookies'],
  },
  {
    title: 'Support',
    links: ['Help Center', 'Contact', 'Community', 'Status'],
  },
];

const socialLinks = [
  { name: 'Twitter', path: 'M22.46 6c-.85.38-1.78.64-2.73.76 1-.6 1.76-1.54 2.12-2.67-.93.55-1.96.95-3.06 1.17-.88-.94-2.13-1.53-3.52-1.53-2.66 0-4.81 2.16-4.81 4.81 0 .38.04.75.13 1.1-4-.2-7.58-2.11-9.96-5.02-.42.72-.66 1.56-.66 2.46 0 1.68.85 3.16 2.14 4.02-.79-.02-1.53-.24-2.18-.6v.06c0 2.35 1.67 4.31 3.88 4.76-.4.1-.83.16-1.27.16-.31 0-.62-.03-.92-.08.63 1.96 2.45 3.39 4.61 3.43-1.69 1.32-3.83 2.1-6.15 2.1-.4 0-.8-.02-1.19-.07 2.19 1.4 4.78 2.22 7.57 2.22 9.07 0 14.02-7.52 14.02-14.02 0-.21 0-.42-.02-.63.96-.7 1.8-1.56 2.46-2.55z' },
  { name: 'LinkedIn', path: 'M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 11-.01-4.13 2.06 2.06 0 01.01 4.13zM7.12 20.45H3.56V9h3.56v11.45z' },
  { name: 'Instagram', path: 'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.97.24 2.43.42.61.24 1.05.52 1.51.98.46.46.74.9.98 1.51.18.46.37 1.26.42 2.43.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.97-.42 2.43a4.05 4.05 0 01-.98 1.51c-.46.46-.9.74-1.51.98-.46.18-1.26.37-2.43.42-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.97-.24-2.43-.42a4.05 4.05 0 01-1.51-.98 4.05 4.05 0 01-.98-1.51c-.18-.46-.37-1.26-.42-2.43C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.24-1.97.42-2.43.24-.61.52-1.05.98-1.51.46-.46.9-.74 1.51-.98.46-.18 1.26-.37 2.43-.42C8.42 2.17 8.8 2.16 12 2.16z' },
  { name: 'YouTube', path: 'M23.5 6.19a3.02 3.02 0 00-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 00.5 6.19 31.59 31.59 0 000 12a31.59 31.59 0 00.5 5.81 3.02 3.02 0 002.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 002.12-2.14A31.59 31.59 0 0024 12a31.59 31.59 0 00-.5-5.81zM9.75 15.02V8.98L15.5 12l-5.75 3.02z' },
];

export default function Footer() {
  return (
    <footer className="relative py-20 px-6 border-t border-white/[0.06]">
      <div className="absolute inset-0 bg-cred-pure" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-10 mb-16">
          {/* Brand column */}
          <div className="col-span-2 sm:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
            <div className="text-white font-black text-xl tracking-[0.2em] mb-4">CRED</div>
            <p className="text-zinc-500 text-xs leading-relaxed max-w-xs">
              rewards for paying credit card bills. a members-only club for the creditworthy.
            </p>
          </div>

          {/* Link columns */}
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4 className="text-white/30 text-xs tracking-[0.2em] uppercase mb-4 font-medium">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-zinc-500 text-sm hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-white/[0.06]">
          <div className="flex items-center gap-5">
            {socialLinks.map((social) => (
              <motion.a
                key={social.name}
                href="#"
                className="text-zinc-600 hover:text-white transition-colors"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.name}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d={social.path} />
                </svg>
              </motion.a>
            ))}
          </div>

          <p className="text-zinc-600 text-xs tracking-wide">
            &copy; 2024 CRED. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
