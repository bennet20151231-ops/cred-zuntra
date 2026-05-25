import { motion } from 'framer-motion';
import NeoPopButton from './NeoPopButton';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-cred-black" />
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(0,230,118,0.04) 0%, transparent 50%), radial-gradient(ellipse 60% 50% at 70% 60%, rgba(0,176,255,0.03) 0%, transparent 50%)',
        }}
      />
      {/* Animated orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-[0.02]"
        style={{ background: 'radial-gradient(circle, #00E676, transparent)' }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.02, 0.04, 0.02] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-[0.02]"
        style={{ background: 'radial-gradient(circle, #00B0FF, transparent)' }}
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.02, 0.04, 0.02] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-block text-cred-neon text-xs tracking-[0.3em] uppercase font-medium border border-cred-neon/20 px-4 py-1.5 rounded-full">
            Members-only platform
          </span>
        </motion.div>

        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] tracking-tight mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <span className="text-white">rewards for</span>
          <br />
          <span className="text-gradient-neon">paying your</span>
          <br />
          <span className="text-white">credit card bills.</span>
        </motion.h1>

        <motion.p
          className="text-cred-muted text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12 tracking-wide"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          join 9M+ members who earn rewards and cashbacks
          <br className="hidden sm:block" />
          every day.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          <NeoPopButton variant="neon" className="text-base px-12 py-5">
            Download CRED
          </NeoPopButton>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-cred-neon rounded-full" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
