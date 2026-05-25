import { motion } from 'framer-motion';
import { Shield, Lock, Eye, CheckCircle2 } from 'lucide-react';

const securityPoints = [
  { icon: Lock, text: '256-bit AES encryption' },
  { icon: Eye, text: 'zero data sharing' },
  { icon: Shield, text: 'RBI-compliant infrastructure' },
  { icon: CheckCircle2, text: 'absolute privacy guaranteed' },
];

export default function Security() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-cred-pure" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left - Shield graphic */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              {/* Outer glow */}
              <div
                className="absolute -inset-8 rounded-full opacity-20"
                style={{
                  background: 'radial-gradient(circle, rgba(0,230,118,0.15), transparent 70%)',
                }}
              />
              {/* Shield SVG */}
              <motion.div
                className="relative w-56 h-56 sm:w-72 sm:h-72"
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: 'easeOut' }}
              >
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  <defs>
                    <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00E676" stopOpacity="0.8" />
                      <stop offset="50%" stopColor="#00E676" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#00B0FF" stopOpacity="0.8" />
                    </linearGradient>
                    <linearGradient id="shieldInner" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00E676" stopOpacity="0.05" />
                      <stop offset="100%" stopColor="#00B0FF" stopOpacity="0.05" />
                    </linearGradient>
                  </defs>
                  {/* Shield outline */}
                  <path
                    d="M100 15 L175 55 L175 110 C175 150 140 180 100 195 C60 180 25 150 25 110 L25 55 Z"
                    fill="url(#shieldInner)"
                    stroke="url(#shieldGrad)"
                    strokeWidth="1.5"
                  />
                  {/* Inner shield detail */}
                  <path
                    d="M100 35 L155 65 L155 110 C155 140 130 165 100 178 C70 165 45 140 45 110 L45 65 Z"
                    fill="none"
                    stroke="rgba(0,230,118,0.15)"
                    strokeWidth="1"
                  />
                  {/* Lock icon in center */}
                  <rect x="82" y="95" width="36" height="28" rx="3" fill="none" stroke="url(#shieldGrad)" strokeWidth="2" />
                  <path d="M88 95 L88 82 C88 72 100 65 112 72 L112 82 L112 95" fill="none" stroke="url(#shieldGrad)" strokeWidth="2" />
                  <circle cx="100" cy="109" r="4" fill="#00E676" />
                  {/* Scan lines */}
                  <line x1="60" y1="80" x2="140" y2="80" stroke="rgba(0,230,118,0.06)" strokeWidth="0.5" />
                  <line x1="50" y1="100" x2="150" y2="100" stroke="rgba(0,230,118,0.06)" strokeWidth="0.5" />
                  <line x1="60" y1="120" x2="140" y2="120" stroke="rgba(0,230,118,0.06)" strokeWidth="0.5" />
                  <line x1="70" y1="140" x2="130" y2="140" stroke="rgba(0,230,118,0.06)" strokeWidth="0.5" />
                </svg>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-cred-neon text-xs tracking-[0.3em] uppercase font-medium mb-4 block">
              The Vault
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-6">
              your data.
              <br />
              <span className="text-cred-neon">fort knox.</span>
            </h2>
            <p className="text-cred-muted text-sm md:text-base leading-relaxed mb-10 max-w-lg">
              security isn't a feature we bolt on. it's the foundation we build on.
              every transaction, every data point, every interaction is fortified.
            </p>

            <div className="space-y-5">
              {securityPoints.map((point, i) => (
                <motion.div
                  key={point.text}
                  className="flex items-center gap-4 group"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                >
                  <div className="w-10 h-10 rounded-lg border border-cred-neon/20 bg-cred-neon/[0.05] flex items-center justify-center group-hover:bg-cred-neon/10 transition-colors">
                    <point.icon size={18} className="text-cred-neon" />
                  </div>
                  <span className="text-white/70 text-sm tracking-wide group-hover:text-white transition-colors">
                    {point.text}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mt-12 glass rounded-2xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle2 size={16} className="text-cred-neon" />
                <span className="text-cred-neon text-xs tracking-wider uppercase font-medium">PCI DSS Compliant</span>
              </div>
              <p className="text-white/40 text-xs leading-relaxed">
                certified Level 1 PCI DSS compliant. the highest level of security certification
                for companies that handle credit card data.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
