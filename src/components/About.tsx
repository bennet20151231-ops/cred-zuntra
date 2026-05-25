import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const lines = [
  'feel prestigious.',
  'feel exclusive.',
  'CRED is a club',
  'for the creditworthy.',
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-32 px-6"
    >
      <div className="absolute inset-0 bg-cred-pure" />
      <div className="absolute inset-0 bg-radial-cred opacity-50" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {lines.map((line, i) => {
          const start = i / lines.length;
          const end = (i + 1) / lines.length;
          const opacity = useTransform(scrollYProgress, [start, end], [0.1, 1]);
          const y = useTransform(scrollYProgress, [start, end], [30, 0]);

          const isHighlight = line.includes('CRED') || line.includes('prestigious') || line.includes('exclusive');

          return (
            <motion.div key={i} style={{ opacity, y }} className="mb-4">
              <h2
                className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight tracking-tight ${
                  isHighlight ? 'text-gradient-neon' : 'text-white/40'
                }`}
              >
                {line}
              </h2>
            </motion.div>
          );
        })}

        <motion.div
          style={{ opacity: useTransform(scrollYProgress, [0.7, 1], [0, 1]) }}
          className="mt-16 border-t border-white/10 pt-12"
        >
          <p className="text-cred-muted text-sm md:text-base max-w-2xl leading-relaxed tracking-wide">
            not everyone gets in. only those with a credit score above 750
            qualify for the CRED experience. because trust is earned,
            and rewards should be too.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
