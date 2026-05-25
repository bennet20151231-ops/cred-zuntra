import { motion } from 'framer-motion';
import { Star, Shield, Users, TrendingUp } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';

const stats = [
  { icon: Star, label: 'App Store', value: 4.8, suffix: '', prefix: '', color: '#00E676', decimals: 1 },
  { icon: Star, label: 'Play Store', value: 4.7, suffix: '', prefix: '', color: '#00B0FF', decimals: 1 },
  { icon: Shield, label: 'Security Rating', value: 99.4, suffix: '%', prefix: '', color: '#D4AF37', decimals: 1 },
  { icon: Users, label: 'Active Members', value: 9.2, suffix: 'M+', prefix: '', color: '#00E676', decimals: 1 },
  { icon: TrendingUp, label: 'Bills Paid Daily', value: 2.4, suffix: 'M', prefix: '', color: '#00B0FF', decimals: 1 },
  { icon: Shield, label: 'Uptime', value: 99.9, suffix: '%', prefix: '', color: '#D4AF37', decimals: 1 },
];

export default function TrustStats() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-cred-black" />
      <div className="absolute inset-0 bg-radial-cred opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-cred-neon text-xs tracking-[0.3em] uppercase font-medium mb-4 block">
            Trusted by Millions
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white">
            numbers that
            <br />
            <span className="text-gradient-neon">speak for themselves.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          {/* Left - Ratings */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <div className="glass rounded-3xl p-8">
              <h3 className="text-white font-bold text-lg mb-8 tracking-wide">App Ratings</h3>
              <div className="space-y-6">
                {stats.slice(0, 2).map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <stat.icon size={20} style={{ color: stat.color }} />
                      <span className="text-white/60 text-sm">{stat.label}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          size={14}
                          className={s <= Math.floor(stat.value) ? 'fill-cred-gold text-cred-gold' : 'text-white/20'}
                        />
                      ))}
                    </div>
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                      className="text-white font-bold text-xl"
                    />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Real-time counters */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {stats.slice(2).map((stat, i) => (
              <motion.div
                key={stat.label}
                className="glass rounded-2xl p-6 flex items-center gap-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${stat.color}12`, border: `1px solid ${stat.color}25` }}
                >
                  <stat.icon size={22} style={{ color: stat.color }} />
                </div>
                <div className="flex-1">
                  <div className="text-white/40 text-xs tracking-wider uppercase mb-1">{stat.label}</div>
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    prefix={stat.prefix}
                    decimals={stat.decimals}
                    className="text-white font-black text-2xl"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
