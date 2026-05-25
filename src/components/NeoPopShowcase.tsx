import { motion } from 'framer-motion';
import NeoPopButton from './NeoPopButton';

export default function NeoPopShowcase() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-cred-pure" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-cred-gold text-xs tracking-[0.3em] uppercase font-medium mb-4 block">
            NeoPOP Design
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white">
            where design
            <br />
            <span className="text-gradient-gold">meets desire.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Credit Card */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="relative group">
              <motion.div
                className="w-[340px] sm:w-[400px] h-[220px] sm:h-[260px] rounded-2xl p-8 relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 30%, #0f3460 60%, #1a1a2e 100%)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
                whileHover={{ rotateY: 5, rotateX: -3, scale: 1.02 }}
                transition={{ duration: 0.4 }}
              >
                {/* Metallic overlay */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.1) 45%, transparent 60%)',
                  }}
                />
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cred-gold/30 to-transparent" />

                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className="text-cred-gold text-xl font-black tracking-[0.2em]">CRED</div>
                    <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
                      <div className="w-6 h-6 rounded-full border border-cred-gold/40" />
                    </div>
                  </div>
                  <div>
                    <div className="text-white/50 text-sm tracking-[0.3em] mb-1">MEMBER SINCE 2024</div>
                    <div className="text-white text-lg tracking-[0.15em] font-light">XXXX XXXX XXXX 4289</div>
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-white/30 text-[10px] tracking-[0.2em] uppercase">Card Holder</div>
                      <div className="text-white/80 text-sm tracking-wider">CRED MEMBER</div>
                    </div>
                    <div className="text-cred-gold/80 text-2xl font-black italic">VISA</div>
                  </div>
                </div>
              </motion.div>

              {/* Card glow */}
              <div
                className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10"
                style={{
                  background: 'linear-gradient(135deg, rgba(212,175,55,0.15), rgba(0,176,255,0.15))',
                  filter: 'blur(20px)',
                }}
              />
            </div>
          </motion.div>

          {/* Interactive Elements */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass rounded-3xl p-8">
              <h3 className="text-white font-bold text-xl mb-4 tracking-wide">NeoPOP Interface</h3>
              <p className="text-cred-muted text-sm leading-relaxed mb-8">
                bold, functional, uncompromising. every pixel serves a purpose.
                every interaction feels intentional.
              </p>

              <div className="flex flex-wrap gap-4">
                <NeoPopButton variant="neon" className="text-xs px-6 py-3">
                  Pay Bills
                </NeoPopButton>
                <NeoPopButton variant="blue" className="text-xs px-6 py-3">
                  Check Score
                </NeoPopButton>
                <NeoPopButton variant="gold" className="text-xs px-6 py-3">
                  Redeem
                </NeoPopButton>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="border border-cred-neon/20 rounded-2xl p-6 bg-cred-neon/[0.03]">
                <div className="text-cred-neon text-2xl font-black mb-1">12M+</div>
                <div className="text-white/40 text-xs tracking-wider uppercase">Active Users</div>
              </div>
              <div className="border border-cred-blue/20 rounded-2xl p-6 bg-cred-blue/[0.03]">
                <div className="text-cred-blue text-2xl font-black mb-1">$2B+</div>
                <div className="text-white/40 text-xs tracking-wider uppercase">Processed</div>
              </div>
            </div>

            {/* Progress bar element */}
            <div className="glass rounded-2xl p-6">
              <div className="flex justify-between mb-3">
                <span className="text-white/60 text-xs tracking-wider uppercase">Reward Progress</span>
                <span className="text-cred-neon text-xs font-bold">78%</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-cred-neon to-cred-blue rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: '78%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
