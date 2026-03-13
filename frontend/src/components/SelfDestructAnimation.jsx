import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const SelfDestructAnimation = ({ active, onComplete }) => {
  const [countdown, setCountdown] = useState(3);
  const [phase, setPhase] = useState('countdown');

  useEffect(() => {
    if (!active) return;
    setCountdown(3);
    setPhase('countdown');
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setPhase('destroy');
          setTimeout(() => {
            setPhase('done');
            onComplete?.();
          }, 1600);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [active, onComplete]);

  if (!active) return null;

  return (
    <div className="glass mt-6 rounded-2xl p-6 text-center">
      {phase === 'countdown' && (
        <>
          <p className="text-sm uppercase tracking-widest text-slate-400">File Downloaded Successfully. This file will now self-destruct.</p>
          <motion.div
            className="mt-4 text-5xl font-semibold text-neon-500"
            key={countdown}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            {countdown}...
          </motion.div>
        </>
      )}
      {phase === 'destroy' && (
        <motion.div
          className="mx-auto mt-6 flex h-24 w-24 items-center justify-center rounded-2xl border border-neon-500/60 bg-neon-500/10"
          animate={{ opacity: [1, 0.6, 0], scale: [1, 1.2, 0.8] }}
          transition={{ duration: 1.4 }}
        >
          <span className="text-3xl text-halo-400">⬢</span>
        </motion.div>
      )}
      {phase === 'done' && (
        <p className="text-sm uppercase tracking-widest text-electric-200">File permanently deleted for security.</p>
      )}
    </div>
  );
};

export default SelfDestructAnimation;
