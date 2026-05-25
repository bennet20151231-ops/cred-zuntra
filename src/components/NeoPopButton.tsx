import { motion } from 'framer-motion';

interface NeoPopButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'neon' | 'blue' | 'gold' | 'white';
}

const shadowMap = {
  neon: '5px 5px 0px 0px rgba(0,230,118,1)',
  blue: '5px 5px 0px 0px rgba(0,176,255,1)',
  gold: '5px 5px 0px 0px rgba(212,175,55,1)',
  white: '5px 5px 0px 0px rgba(255,255,255,1)',
};

const borderMap = {
  neon: 'border-cred-neon',
  blue: 'border-cred-blue',
  gold: 'border-cred-gold',
  white: 'border-cred-white',
};

const textColorMap = {
  neon: 'text-cred-neon',
  blue: 'text-cred-blue',
  gold: 'text-cred-gold',
  white: 'text-cred-white',
};

export default function NeoPopButton({ children, className = '', onClick, variant = 'neon' }: NeoPopButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      className={`relative bg-cred-black border-2 ${borderMap[variant]} ${textColorMap[variant]} px-8 py-4 font-semibold text-sm tracking-widest uppercase transition-colors ${className}`}
      style={{ boxShadow: shadowMap[variant] }}
      whileHover={{
        x: 2,
        y: 2,
        boxShadow: '3px 3px 0px 0px rgba(0,230,118,1)',
      }}
      whileTap={{
        x: 5,
        y: 5,
        boxShadow: '0px 0px 0px 0px rgba(0,230,118,1)',
      }}
      transition={{ duration: 0.15 }}
    >
      {children}
    </motion.button>
  );
}
