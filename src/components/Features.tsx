import { motion } from 'framer-motion';
import {
  CreditCard,
  Gift,
  TrendingUp,
  Smartphone,
  Coins,
  Percent,
} from 'lucide-react';
import FeatureCard from './FeatureCard';

const features = [
  {
    icon: CreditCard,
    title: 'Credit Card Bills',
    description: 'pay your credit card bills effortlessly. one tap, done. seamless, secure, instant.',
    accent: '#00E676',
  },
  {
    icon: Gift,
    title: 'Rewards',
    description: 'earn rewards on every payment. from luxury brands to daily essentials, your bills pay you back.',
    accent: '#00B0FF',
  },
  {
    icon: TrendingUp,
    title: 'Credit Score',
    description: 'track your credit score in real-time. get personalized insights to improve your financial health.',
    accent: '#D4AF37',
  },
  {
    icon: Smartphone,
    title: 'UPI Payments',
    description: 'send and receive money with UPI. fast, reliable, and always free for CRED members.',
    accent: '#00E676',
  },
  {
    icon: Coins,
    title: 'CRED Coins',
    description: 'win CRED coins on every payment. use them for exclusive deals, cashbacks, and member-only experiences.',
    accent: '#00B0FF',
  },
  {
    icon: Percent,
    title: 'Cashback',
    description: 'direct cashback on every bill payment. real money, not points. credited instantly to your account.',
    accent: '#D4AF37',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Features() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-cred-black" />
      <div className="absolute inset-0 bg-radial-blue opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-cred-blue text-xs tracking-[0.3em] uppercase font-medium mb-4 block">
            Core Features
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white">
            everything you need.
            <br />
            <span className="text-gradient-neon">nothing you don't.</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={itemVariants}>
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                accent={feature.accent}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
